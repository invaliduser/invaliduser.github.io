// Compiled by ClojureScript 1.10.520 {:static-fns true}
goog.provide('site.logic.routes');
goog.require('cljs.core');
goog.require('reitit.frontend.easy');
goog.require('reitit.frontend');
goog.require('site.pages.ds_exhibit');
goog.require('site.pages.front');
goog.require('site.pages.clojure_intro');
goog.require('site.utils');
site.logic.routes.page_atom = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(site.pages.front.splash);
site.logic.routes.routes = new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["/index.html",new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword("site.logic.routes","def","site.logic.routes/def",1869087895),new cljs.core.Keyword(null,"view","view",1247994814),site.pages.clojure_intro.finished_tutorial], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["/",new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword("site.logic.routes","frontpage","site.logic.routes/frontpage",-86628105),new cljs.core.Keyword(null,"view","view",1247994814),site.pages.front.splash], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["/datascript",new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword("site.logic.routes","datascript","site.logic.routes/datascript",1934908550),new cljs.core.Keyword(null,"view","view",1247994814),site.pages.ds_exhibit.component], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["/clj-tutorial",new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword("site.logic.routes","clj-tutorial","site.logic.routes/clj-tutorial",-500637385),new cljs.core.Keyword(null,"view","view",1247994814),site.pages.clojure_intro.finished_tutorial], null)], null)], null);
site.logic.routes.init_BANG_ = (function site$logic$routes$init_BANG_(){
return reitit.frontend.easy.start_BANG_(reitit.frontend.router.cljs$core$IFn$_invoke$arity$1(site.logic.routes.routes),(function (m){
return cljs.core.reset_BANG_(site.logic.routes.page_atom,(function (){var or__4131__auto__ = m;
if(cljs.core.truth_(or__4131__auto__)){
return or__4131__auto__;
} else {
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"view","view",1247994814),site.pages.front.splash], null)], null);
}
})());
}),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"use-fragment","use-fragment",-1617737154),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(window.location.hostname,"invaliduser.github.io"))?false:true)], null));
});
