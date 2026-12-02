(ns author.core
  (:require [clojure.repl :as repl :refer [doc apropos]]
            [babashka.fs :as fs]
            [babashka.process :as p]
            [cheshire.core :as json]
            [clojure.string :as str]
            [hiccup2.core :as h]
            [markdown.core :as md]
            [org.httpkit.server :as http]))

(def output "../docs")
(def staging ".build")
(def status (atom {:version 0 :error nil}))
(def scittle "https://cdn.jsdelivr.net/npm/scittle@0.8.34/dist/scittle.js")

(defn run! [& args]
  (let [r @(p/process args {:out :string :err :string})]
    (when-not (zero? (:exit r))
      (throw (ex-info (str/join "\n" (remove str/blank? [(:out r) (:err r)])) {:command args})))
    (:out r)))

(defn write! [path content]
  (fs/create-dirs (fs/parent path))
  (spit (str path) content))

(defn clean! []
  (doseq [dir [output staging ".build-old"]] (fs/delete-tree dir)))

;; Preserve ordinary fences verbatim; only our three special fences execute.
(defn read-article [file]
  (let [lines (str/split-lines (slurp (str file)))]
    (loop [i 0 result []]
      (if (>= i (count lines)) result
        (if-let [[_ indent marker info] (re-matches #"^( {0,3})(`{3,}|~{3,})(.*)$" (lines i))]
          (let [end (first (filter #(re-matches (re-pattern (str " {0,3}" (first marker) "{" (count marker) ",}\\s*")) (lines %))
                                   (range (inc i) (count lines))))
                kind (str/trim info)]
            (when-not end (throw (ex-info (str file ":" (inc i) ": Unclosed fence") {})))
            (recur (inc end)
                   (conj result {:kind kind :file (str file) :line (+ i 2)
                                 :code (str/join "\n" (subvec lines (inc i) end))
                                 :raw (str/join "\n" (subvec lines i (inc end)))})))
          (recur (inc i) (conj result {:text (lines i)})))))))

(defn article-name [file]
  (-> (str (fs/relativize "content" file)) (str/replace #"\\" "/") (str/replace #"\.md$" "")))

(defn article-title [file]
  (or (second (re-find #"(?m)^# (.+)$" (slurp (str file))))
      (article-name file)))

(defn writings []
  (->> (fs/glob "content/writings" "**")
       (filter #(and (fs/regular-file? %) (str/ends-with? (str %) ".md")))
       (map (fn [file] {:title (article-title file)
                       :url (str "/" (article-name file) ".html")}))
       (sort-by (juxt #(str/lower-case (:title %)) :url))))

(defn article-ns [name]
  (symbol (str "article.p" (subs (str/replace (str (java.util.UUID/nameUUIDFromBytes (.getBytes name))) "-" "") 0 16))))

(defn layout [title body scripts dev?]
  (str "<!doctype html>\n"
       (h/html [:html {:lang "en"}
                [:head [:meta {:charset "utf-8"}]
                 [:meta {:name "viewport" :content "width=device-width, initial-scale=1"}]
                 [:title title] [:link {:rel "stylesheet" :href "/assets/site.css"}]]
                [:body [:main (h/raw body)]
                 (for [s scripts] [:script s])
                 (when dev? [:script {:src "/__author/dev.js" :defer true}])]])))

(defn render-markdown [source replacements]
  ;; Keep executable HTML and generated fragments out of Markdown's prose passes.
  (let [source (str/replace source #"(?ims)^ {0,3}<(script|style|pre|textarea)\b[^>]*>.*?</\1\s*>"
                            (fn [[html]]
                              (let [token (str "AUTHORHTML" (count @replacements) "END")]
                                (swap! replacements assoc token html)
                                (str "\n\n" token "\n\n"))))]
    (reduce-kv (fn [html token fragment]
                 (-> html (str/replace (str "<p>" token "</p>") fragment)
                     (str/replace token fragment)))
               (md/md-to-html-string source) @replacements)))

(defn build-page [file dev?]
  (let [name (article-name file)
        parts (read-article file)
        ns-name (article-ns name)
        build-ns (create-ns (symbol (str ns-name ".build")))
        runtime (atom [])
        evalable? (atom false)
        n (atom 0)
        replacements (atom {})
        embed! (fn [html]
                 (let [token (str "AUTHORHTML" (count @replacements) "END")]
                   (swap! replacements assoc token html)
                   (str "\n\n" token "\n\n")))
        title (article-title file)]
    (try
      (binding [*ns* build-ns]
        (refer 'clojure.core)
        (require '[clojure.repl :as repl :refer [doc apropos]])
        (let [body (render-markdown
                    (str/join "\n"
                      (for [{:keys [kind code text raw line] :as part} parts]
                        (if text text
                          (let [id (str "block-" (swap! n inc))]
                            (case kind
                              "build-time-clj :render"
                              (try (embed! (str (h/html (load-string code))))
                                   (catch Exception e (throw (ex-info (str file ":" line ": build-time-clj :render\n" (.getMessage e)) {} e))))
                              "cljs :runtime"
                              (do (swap! runtime conj (assoc part :id id))
                                  (embed! (str "<div id=\"" id "\" class=\"widget\"></div>")))
                              "cljs :evalable"
                              (do (reset! evalable? true)
                                  (embed! (str (h/html [:section {:class "evalable"}
                                                    [:textarea {:aria-label "Editable Clojure example" :spellcheck "false" :rows (max 3 (count (str/split-lines code)))} code]
                                                    [:button {:type "button"} "Eval"]
                                                    [:pre {:aria-live "polite"}]]))))
                              (embed! (str (h/html
                                             [:pre [:code {:class (when-not (str/blank? kind)
                                                                    (str "language-" (first (str/split kind #"\s+"))))}
                                                    (str code "\n")]])))))))) replacements)
              scripts (concat
                        (when (seq @runtime) [{:type "module" :src (str "/assets/articles/" name ".js")}])
                        (when @evalable? [{:src scittle :defer true}
                                          {:src "/assets/eval.js" :defer true :data-ns (str ns-name ".eval")}]))]
          (when (seq @runtime)
            (when-not (fs/exists? "node_modules/squint-cljs") (run! "npm" "ci" "--no-audit" "--no-fund"))
            (let [input (str staging "/.runtime.json")
                  target (str staging "/assets/articles/" name ".js")]
              (write! input (json/generate-string @runtime))
              (fs/create-dirs (fs/parent target))
              (run! "node" "compile.mjs" input target)
              (fs/delete input))
            (fs/create-dirs (str staging "/assets/squint"))
            (doseq [f ["core.js" "string.js" "src"]]
              (if (= f "src")
                (fs/copy-tree (str "node_modules/squint-cljs/" f) (str staging "/assets/squint/" f) {:replace-existing true})
                (fs/copy (str "node_modules/squint-cljs/" f) (str staging "/assets/squint/" f) {:replace-existing true}))))
          (write! (str staging "/" name ".html") (layout title body scripts dev?))))
      (finally (remove-ns (clojure.core/ns-name build-ns))))))

(defn build-unlocked! [dev?]
   (fs/delete-tree staging)
   (fs/create-dirs staging)
   (try
     (when (fs/exists? "assets") (fs/copy-tree "assets" (str staging "/assets")))
     (doseq [file (sort (fs/glob "content" "**")) :when (fs/regular-file? file)]
       (if (str/ends-with? (str file) ".md")
         (build-page file dev?)
         (let [target (fs/path staging (fs/relativize "content" file))]
           (fs/create-dirs (fs/parent target)) (fs/copy file target))))
     (write! (str staging "/.nojekyll") "")
     (fs/delete-tree ".build-old")
     (when (fs/exists? output) (fs/move output ".build-old"))
     (fs/move staging output)
     (fs/delete-tree ".build-old")
     (swap! status #(hash-map :version (inc (:version %)) :error nil))
     (println "Built ../docs/")
     (catch Exception e
       (swap! status assoc :error (.getMessage e))
       (throw e))))

(defn build!
  ([] (build! false))
  ([dev?]
   ;; Channel close releases the process-wide lock, including after exceptions.
   (with-open [channel (java.nio.channels.FileChannel/open
                         (fs/path ".build.lock")
                         (into-array java.nio.file.OpenOption
                                     [java.nio.file.StandardOpenOption/CREATE
                                      java.nio.file.StandardOpenOption/WRITE]))]
     (.lock channel)
     (build-unlocked! dev?))))

(def mime {"html" "text/html; charset=utf-8" "css" "text/css" "js" "text/javascript" "json" "application/json" "svg" "image/svg+xml" "png" "image/png" "jpg" "image/jpeg" "jpeg" "image/jpeg" "webp" "image/webp" "gif" "image/gif" "ico" "image/x-icon" "woff2" "font/woff2" "pdf" "application/pdf"})

(defn handler [{:keys [uri]}]
  (cond
    (= uri "/whoami") {:status 200 :body "author: Markdown + Clojure static-site preview"}
    (= uri "/__author/status") {:status 200 :headers {"Content-Type" "application/json" "Cache-Control" "no-store"} :body (json/generate-string @status)}
    (= uri "/__author/dev.js") {:status 200 :headers {"Content-Type" "text/javascript"} :body (slurp "dev.js")}
    :else
    (let [base (fs/normalize (fs/absolutize output))
          path (fs/normalize (fs/path base (str/replace (java.net.URLDecoder/decode uri "UTF-8") #"^/+" "")))
          path (if (fs/directory? path) (fs/path path "index.html") path)]
      (if (and (.startsWith path base) (fs/regular-file? path))
        {:status 200 :headers {"Content-Type" (get mime (fs/extension path) "application/octet-stream") "Cache-Control" "no-store"} :body (fs/file path)}
        {:status 404 :headers {"Content-Type" "text/html"} :body (str "<h1>404</h1><script src='/__author/dev.js' defer></script>")}))))

(defn snapshot []
  (into {} (for [file (concat (fs/glob "content" "**") (fs/glob "assets" "**") ["compile.mjs" "dev.js" "package-lock.json"])
                 :when (fs/regular-file? file)]
             [(str file) [(fs/last-modified-time file) (fs/size file)]])))

(defn dev! [port]
  (try (build! true) (catch Exception e (binding [*out* *err*] (println (.getMessage e)))))
  (http/run-server handler {:ip "127.0.0.1" :port port})
  (println (str "Author preview: http://localhost:" port " (Ctrl-C to stop)"))
  (loop [previous (snapshot)]
    (Thread/sleep 250)
    (let [current (snapshot)]
      (when (not= previous current)
        (Thread/sleep 100)
        (try (build! true) (catch Exception e (binding [*out* *err*] (println (.getMessage e))))))
      (recur current))))

(defn publish! [args]
  (build!)
  (run! "git" "add" "-A" "--" "..")
  (when-not (str/blank? (run! "git" "diff" "--cached" "--name-only"))
    (println (run! "git" "commit" "-m" (if (seq args) (str/join " " args) "Publish site"))))
  (println (run! "git" "push")))
