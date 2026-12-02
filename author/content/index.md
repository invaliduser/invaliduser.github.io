# invaliduser

```build-time-clj :render
(require '[clojure.edn :as edn]
         '[hiccup2.core :as h]
         '[markdown.core :as md])

(let [{:keys [socials byline]} (edn/read-string (slurp "content/front_data.edn"))]
  [:div
   [:nav (interpose " · " (for [[_ [label url]] socials] [:a {:href url} label]))]
   (h/raw (md/md-to-html-string byline))])
```

## Writings

```build-time-clj :render
(require '[author.core :as site])

[:ul (for [{:keys [title url]} (site/writings)]
       [:li [:a {:href url} title]])]
```
