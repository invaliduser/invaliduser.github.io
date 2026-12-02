// Compiled by ClojureScript 1.10.520 {:static-fns true}
goog.provide('rum.derived_atom');
goog.require('cljs.core');
rum.derived_atom.derived_atom = (function rum$derived_atom$derived_atom(var_args){
var G__39522 = arguments.length;
switch (G__39522) {
case 3:
return rum.derived_atom.derived_atom.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return rum.derived_atom.derived_atom.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

rum.derived_atom.derived_atom.cljs$core$IFn$_invoke$arity$3 = (function (refs,key,f){
return rum.derived_atom.derived_atom.cljs$core$IFn$_invoke$arity$4(refs,key,f,cljs.core.PersistentArrayMap.EMPTY);
});

rum.derived_atom.derived_atom.cljs$core$IFn$_invoke$arity$4 = (function (refs,key,f,opts){
var map__39523 = opts;
var map__39523__$1 = (((((!((map__39523 == null))))?(((((map__39523.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__39523.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__39523):map__39523);
var ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39523__$1,new cljs.core.Keyword(null,"ref","ref",1289896967));
var check_equals_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__39523__$1,new cljs.core.Keyword(null,"check-equals?","check-equals?",-2005755315),true);
var recalc = (function (){var G__39525 = cljs.core.count(refs);
switch (G__39525) {
case (1):
var vec__39526 = refs;
var a = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39526,(0),null);
return ((function (vec__39526,a,G__39525,map__39523,map__39523__$1,ref,check_equals_QMARK_){
return (function (){
var G__39529 = cljs.core.deref(a);
return (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(G__39529) : f.call(null,G__39529));
});
;})(vec__39526,a,G__39525,map__39523,map__39523__$1,ref,check_equals_QMARK_))

break;
case (2):
var vec__39530 = refs;
var a = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39530,(0),null);
var b = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39530,(1),null);
return ((function (vec__39530,a,b,G__39525,map__39523,map__39523__$1,ref,check_equals_QMARK_){
return (function (){
var G__39533 = cljs.core.deref(a);
var G__39534 = cljs.core.deref(b);
return (f.cljs$core$IFn$_invoke$arity$2 ? f.cljs$core$IFn$_invoke$arity$2(G__39533,G__39534) : f.call(null,G__39533,G__39534));
});
;})(vec__39530,a,b,G__39525,map__39523,map__39523__$1,ref,check_equals_QMARK_))

break;
case (3):
var vec__39535 = refs;
var a = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39535,(0),null);
var b = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39535,(1),null);
var c = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39535,(2),null);
return ((function (vec__39535,a,b,c,G__39525,map__39523,map__39523__$1,ref,check_equals_QMARK_){
return (function (){
var G__39538 = cljs.core.deref(a);
var G__39539 = cljs.core.deref(b);
var G__39540 = cljs.core.deref(c);
return (f.cljs$core$IFn$_invoke$arity$3 ? f.cljs$core$IFn$_invoke$arity$3(G__39538,G__39539,G__39540) : f.call(null,G__39538,G__39539,G__39540));
});
;})(vec__39535,a,b,c,G__39525,map__39523,map__39523__$1,ref,check_equals_QMARK_))

break;
default:
return ((function (G__39525,map__39523,map__39523__$1,ref,check_equals_QMARK_){
return (function (){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(f,cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.deref,refs));
});
;})(G__39525,map__39523,map__39523__$1,ref,check_equals_QMARK_))

}
})();
var sink = (cljs.core.truth_(ref)?(function (){var G__39541 = ref;
cljs.core.reset_BANG_(G__39541,(recalc.cljs$core$IFn$_invoke$arity$0 ? recalc.cljs$core$IFn$_invoke$arity$0() : recalc.call(null)));

return G__39541;
})():cljs.core.atom.cljs$core$IFn$_invoke$arity$1((recalc.cljs$core$IFn$_invoke$arity$0 ? recalc.cljs$core$IFn$_invoke$arity$0() : recalc.call(null))));
var watch = (cljs.core.truth_(check_equals_QMARK_)?((function (map__39523,map__39523__$1,ref,check_equals_QMARK_,recalc,sink){
return (function (_,___$1,___$2,___$3){
var new_val = (recalc.cljs$core$IFn$_invoke$arity$0 ? recalc.cljs$core$IFn$_invoke$arity$0() : recalc.call(null));
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(sink),new_val)){
return cljs.core.reset_BANG_(sink,new_val);
} else {
return null;
}
});})(map__39523,map__39523__$1,ref,check_equals_QMARK_,recalc,sink))
:((function (map__39523,map__39523__$1,ref,check_equals_QMARK_,recalc,sink){
return (function (_,___$1,___$2,___$3){
return cljs.core.reset_BANG_(sink,(recalc.cljs$core$IFn$_invoke$arity$0 ? recalc.cljs$core$IFn$_invoke$arity$0() : recalc.call(null)));
});})(map__39523,map__39523__$1,ref,check_equals_QMARK_,recalc,sink))
);
var seq__39542_39548 = cljs.core.seq(refs);
var chunk__39543_39549 = null;
var count__39544_39550 = (0);
var i__39545_39551 = (0);
while(true){
if((i__39545_39551 < count__39544_39550)){
var ref_39552__$1 = chunk__39543_39549.cljs$core$IIndexed$_nth$arity$2(null,i__39545_39551);
cljs.core.add_watch(ref_39552__$1,key,watch);


var G__39553 = seq__39542_39548;
var G__39554 = chunk__39543_39549;
var G__39555 = count__39544_39550;
var G__39556 = (i__39545_39551 + (1));
seq__39542_39548 = G__39553;
chunk__39543_39549 = G__39554;
count__39544_39550 = G__39555;
i__39545_39551 = G__39556;
continue;
} else {
var temp__5720__auto___39557 = cljs.core.seq(seq__39542_39548);
if(temp__5720__auto___39557){
var seq__39542_39558__$1 = temp__5720__auto___39557;
if(cljs.core.chunked_seq_QMARK_(seq__39542_39558__$1)){
var c__4550__auto___39559 = cljs.core.chunk_first(seq__39542_39558__$1);
var G__39560 = cljs.core.chunk_rest(seq__39542_39558__$1);
var G__39561 = c__4550__auto___39559;
var G__39562 = cljs.core.count(c__4550__auto___39559);
var G__39563 = (0);
seq__39542_39548 = G__39560;
chunk__39543_39549 = G__39561;
count__39544_39550 = G__39562;
i__39545_39551 = G__39563;
continue;
} else {
var ref_39564__$1 = cljs.core.first(seq__39542_39558__$1);
cljs.core.add_watch(ref_39564__$1,key,watch);


var G__39565 = cljs.core.next(seq__39542_39558__$1);
var G__39566 = null;
var G__39567 = (0);
var G__39568 = (0);
seq__39542_39548 = G__39565;
chunk__39543_39549 = G__39566;
count__39544_39550 = G__39567;
i__39545_39551 = G__39568;
continue;
}
} else {
}
}
break;
}

return sink;
});

rum.derived_atom.derived_atom.cljs$lang$maxFixedArity = 4;

