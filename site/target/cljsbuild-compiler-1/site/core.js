// Compiled by ClojureScript 1.10.520 {:static-fns true}
goog.provide('site.core');
goog.require('cljs.core');
goog.require('rum.core');
goog.require('site.logic.routes');
site.logic.routes.init_BANG_();
site.core.main = rum.core.build_defc((function (){
var component_f = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(rum.core.react(site.logic.routes.page_atom),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.Keyword(null,"view","view",1247994814)], null));
var attrs44815 = (component_f.cljs$core$IFn$_invoke$arity$0 ? component_f.cljs$core$IFn$_invoke$arity$0() : component_f.call(null));
return cljs.core.apply.cljs$core$IFn$_invoke$arity$4(React.createElement,"div",((cljs.core.map_QMARK_(attrs44815))?sablono.interpreter.attributes(attrs44815):null),((cljs.core.map_QMARK_(attrs44815))?null:new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [sablono.interpreter.interpret(attrs44815)], null)));
}),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [rum.core.reactive], null),"main");
rum.core.mount((site.core.main.cljs$core$IFn$_invoke$arity$0 ? site.core.main.cljs$core$IFn$_invoke$arity$0() : site.core.main.call(null)),document.querySelector("#app"));
