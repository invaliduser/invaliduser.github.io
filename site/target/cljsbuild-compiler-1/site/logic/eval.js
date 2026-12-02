// Compiled by ClojureScript 1.10.520 {:static-fns true}
goog.provide('site.logic.eval');
goog.require('cljs.core');
goog.require('rum.core');
goog.require('cljs.tools.reader');
goog.require('cljs.js');
goog.require('cljs.env');
goog.require('cljs.pprint');
goog.require('clojure.string');
site.logic.eval.eval_form_from_string_BANG_ = (function site$logic$eval$eval_form_from_string_BANG_(s){
return cljs.js.eval.cljs$core$IFn$_invoke$arity$4(cljs.js.empty_state.cljs$core$IFn$_invoke$arity$0(),cljs.tools.reader.read_string.cljs$core$IFn$_invoke$arity$1(s),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"eval","eval",-1103567905),cljs.js.js_eval,new cljs.core.Keyword(null,"source-map","source-map",1706252311),true,new cljs.core.Keyword(null,"context","context",-830191113),new cljs.core.Keyword(null,"expr","expr",745722291)], null),(function (result){
return result;
}));
});
site.logic.eval.effs_BANG_ = site.logic.eval.eval_form_from_string_BANG_;
site.logic.eval.parit = rum.core.build_defc((function (code){
return React.createElement("div",null,sablono.interpreter.create_element("textarea",({"value": rum.core.react(code), "onChange": (function (p1__44681_SHARP_){
return cljs.core.reset_BANG_(code,p1__44681_SHARP_.target.value);
})})),React.createElement("button",({"type": "button", "onClick": (function (){
var G__44682 = cljs.core.deref(code);
return (site.logic.eval.effs_BANG_.cljs$core$IFn$_invoke$arity$1 ? site.logic.eval.effs_BANG_.cljs$core$IFn$_invoke$arity$1(G__44682) : site.logic.eval.effs_BANG_.call(null,G__44682));
})}),"Eval"));
}),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [rum.core.reactive], null),"parit");
site.logic.eval.visible_parit = rum.core.build_defcs((function (state,code){
var map__44684 = state;
var map__44684__$1 = (((((!((map__44684 == null))))?(((((map__44684.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__44684.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__44684):map__44684);
var result = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44684__$1,new cljs.core.Keyword(null,"result","result",1415092211));
return React.createElement("div",({"style": ({"width": "50%"})}),React.createElement("div",({"style": ({"display": "flex"})}),React.createElement("div",({"style": ({"flex": (1)})}),sablono.interpreter.create_element("textarea",({"style": ({"width": "100%"}), "value": rum.core.react(code), "onChange": ((function (map__44684,map__44684__$1,result){
return (function (p1__44683_SHARP_){
return cljs.core.reset_BANG_(code,p1__44683_SHARP_.target.value);
});})(map__44684,map__44684__$1,result))
})),React.createElement("div",({"style": ({"display": "flex", "justifyContent": "center", "alignItems": "center"})}),React.createElement("button",({"onClick": ((function (map__44684,map__44684__$1,result){
return (function (){
return cljs.core.reset_BANG_(result,(function (){var G__44686 = cljs.core.deref(code);
return (site.logic.eval.effs_BANG_.cljs$core$IFn$_invoke$arity$1 ? site.logic.eval.effs_BANG_.cljs$core$IFn$_invoke$arity$1(G__44686) : site.logic.eval.effs_BANG_.call(null,G__44686));
})());
});})(map__44684,map__44684__$1,result))
}),"Eval"))),React.createElement("div",({"style": ({"flex": (1)})}),React.createElement("div",null,(function (){var attrs44687 = (function (){var s = cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"value","value",305978217).cljs$core$IFn$_invoke$arity$1(rum.core.react(result)));
if(clojure.string.blank_QMARK_(s)){
return "";
} else {
return ["=> ",s].join('');
}
})();
return cljs.core.apply.cljs$core$IFn$_invoke$arity$4(React.createElement,"span",((cljs.core.map_QMARK_(attrs44687))?sablono.interpreter.attributes(attrs44687):null),((cljs.core.map_QMARK_(attrs44687))?null:new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [sablono.interpreter.interpret(attrs44687)], null)));
})()))));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [rum.core.local.cljs$core$IFn$_invoke$arity$2(null,new cljs.core.Keyword(null,"result","result",1415092211)),rum.core.reactive], null),"visible-parit");
