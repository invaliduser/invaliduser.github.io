# Author

Markdown files become complete HTML documents. Clojure fences add static output,
compiled widgets, or editable examples. Ordinary pages need no JavaScript.

Requires Babashka and Node/npm. From this directory:

```sh
bb build
bb dev                 # http://localhost:8000
bb dev 8080            # optional port
bb clean
bb publish "Write about something"
```

The first runtime-widget build installs the locked Squint dependency with `npm ci`.
Babashka downloads its Markdown dependency on first use.

`bb publish` builds, stages **all repository changes**, commits them with your
message (default: `Publish site`), and runs `git push`. If there are no changes it
still pushes. A failed build stops publication; a failed push leaves the local
commit available to retry. It uses the current branch and its configured upstream.

## Write

Put articles in `content/`. `content/index.md` becomes `/index.html` (also `/`);
`content/notes/example.md` becomes `/notes/example.html`. The first Markdown H1
supplies the page title. Link using normal Markdown: `[example](/notes/example.html)`.

The homepage reads your profile from `content/front_data.edn`. Put writings in
`content/writings/`, including subdirectories: the homepage automatically lists
all Markdown writings, sorted alphabetically by title. The builder exposes their
`:title` and `:url` through `(author.core/writings)`. The list is generated in HTML;
`content/index.md` stays as you wrote it.

Non-Markdown files in `content/` keep their paths. Files in `assets/` appear under
`/assets/`. Images, CSS, raw HTML, and raw script tags work. Paths target this
GitHub Pages user site's domain root.

See `content/examples.md` for working examples of every fence:

| Fence | Result |
|---|---|
| `cljs` | Displayed source |
| `build-time-clj :render` | Evaluate in Babashka; render the last value as Hiccup |
| `cljs :runtime` | Compile with Squint; execute in the browser |
| `cljs :evalable` | Editable source; Eval runs it through Scittle/SCI |

Use top-level fences, outside lists and blockquotes. Each environment shares
article-local definitions in document order. Build namespaces start fresh on every
build. Evalable definitions exist after you click Eval. Runtime and evaluator code
have different language semantics and never share Clojure definitions.

Every runtime block gets its own lexically scoped DOM element named `root`;
functions and definitions can be reused by later runtime blocks. Runtime fences
are compiled together as one ES module per article. Avoid adding `ns` forms:
the tool supplies the article boundary. Use `require` for browser-compatible
imports, for example:

```cljs :runtime
(require '["https://cdn.jsdelivr.net/npm/d3@7.9.0/+esm" :as d3])
(-> (d3/select root) (.append "p") (.text "Hello from D3"))
```

Use pinned browser URLs or local `/assets/` ES modules, rather than bare npm
imports. Shared Squint library files are emitted separately from article modules.
Scittle is pinned to 0.8.34 on jsDelivr and loaded only by evalable pages.
For Scittle, load a browser library with a raw script tag before the examples;
its global is accessible through JS interop, such as `js/d3`. ES-module bindings
are not automatically globals. Local vendored libraries work the same way.

## Develop

`bb dev` watches content, assets, and compiler helpers. It rebuilds the whole site
and refreshes open pages, preserving scroll and resetting running widgets. Errors
appear in the terminal and a development-only browser notice. Failed builds leave
the last successful output in place. Stop with Ctrl-C. Restart after changing the
Babashka tool or dependency configuration.

`bb build` produces repo-root `docs/`, without development scripts. Generated
output is committed; npm dependencies and temporary build files are ignored.
`bb dev` also writes to `docs/`, adding development scripts; `bb publish` rebuilds
without those scripts before committing. Concurrent builds use a filesystem lock.

Small functions live in `src/author/core.clj`. For inspection:

```sh
bb -e '(require (quote [author.core :as a])) (prn (a/read-article "content/index.md"))'
```

`build-page` builds into the staging directory; `build!` builds and replaces the
published directory only after success. Build-time code executes with the same
permissions as your shell: these are your own executable documents.

## Deploy

In GitHub's repository Settings → Pages, select **Deploy from a branch**, then
choose your publishing branch and the **`/docs`** folder. `bb publish` builds
locally into repo-root `docs/`, commits source and generated output together,
and pushes. Pages serves the committed output; `.nojekyll` skips Jekyll processing.

Use `bb publish` after editing content: an ordinary Git push does not rebuild it.
The examples article is a playground for the authoring system.
