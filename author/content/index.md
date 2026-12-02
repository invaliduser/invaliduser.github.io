# Documents with little programs

Thi is the new site's authoring playground. [A prose-only page](/about.html) ships no JavaScript.

Everything outside fences is **Markdown**. HTML works too:

<details><summary>A raw HTML escape hatch</summary>This is ordinary HTML.</details>

## Source, displayed

```cljs
(map inc (range 5))
```

## Hiccup, built into HTML

```build-time-clj :render
(def numbers (range 5))
[:table
 [:thead [:tr [:th "n"] [:th "n²"]]]
 (for [n numbers] [:tr [:td n] [:td (* n n)]])]
```

A later build block can reuse the earlier definitions:

```build-time-clj :render
[:p "Sum: " (reduce + numbers)]
```

## A compiled widget

Each block has its own `root`, with shared definitions across blocks.

```cljs :runtime
(defn button! [element label]
  (let [button (js/document.createElement "button")
        clicks (atom 0)]
    (set! (.-textContent button) label)
    (.addEventListener button "click"
      (fn [] (set! (.-textContent button) (str "Clicks: " (swap! clicks inc)))))
    (.append element button)))
(button! root "Click me")
```

```cljs :runtime
(button! root "An independent button")
```

## Editable examples

Click Eval on the first example, then on the second. They share a Scittle namespace.

```cljs :evalable
(def greeting "Hello from SCI")
greeting
```

```cljs :evalable
(str greeting "!")
```
