// Compiled by ClojureScript 1.10.520 {:static-fns true}
goog.provide('rum.core');
goog.require('cljs.core');
goog.require('goog.object');
goog.require('sablono.core');
goog.require('rum.cursor');
goog.require('rum.util');
goog.require('rum.derived_atom');
/**
 * Given React component, returns Rum state associated with it.
 */
rum.core.state = (function rum$core$state(comp){
var G__41884 = comp.state;
var G__41885 = ":rum/state";
return goog.object.get(G__41884,G__41885);
});
rum.core.extend_BANG_ = (function rum$core$extend_BANG_(obj,props){
var seq__41886 = cljs.core.seq(props);
var chunk__41888 = null;
var count__41889 = (0);
var i__41890 = (0);
while(true){
if((i__41890 < count__41889)){
var vec__41904 = chunk__41888.cljs$core$IIndexed$_nth$arity$2(null,i__41890);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__41904,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__41904,(1),null);
if((!((v == null)))){
var G__41907_41916 = obj;
var G__41908_41917 = cljs.core.name(k);
var G__41909_41918 = cljs.core.clj__GT_js(v);
goog.object.set(G__41907_41916,G__41908_41917,G__41909_41918);


var G__41919 = seq__41886;
var G__41920 = chunk__41888;
var G__41921 = count__41889;
var G__41922 = (i__41890 + (1));
seq__41886 = G__41919;
chunk__41888 = G__41920;
count__41889 = G__41921;
i__41890 = G__41922;
continue;
} else {
var G__41923 = seq__41886;
var G__41924 = chunk__41888;
var G__41925 = count__41889;
var G__41926 = (i__41890 + (1));
seq__41886 = G__41923;
chunk__41888 = G__41924;
count__41889 = G__41925;
i__41890 = G__41926;
continue;
}
} else {
var temp__5720__auto__ = cljs.core.seq(seq__41886);
if(temp__5720__auto__){
var seq__41886__$1 = temp__5720__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__41886__$1)){
var c__4550__auto__ = cljs.core.chunk_first(seq__41886__$1);
var G__41927 = cljs.core.chunk_rest(seq__41886__$1);
var G__41928 = c__4550__auto__;
var G__41929 = cljs.core.count(c__4550__auto__);
var G__41930 = (0);
seq__41886 = G__41927;
chunk__41888 = G__41928;
count__41889 = G__41929;
i__41890 = G__41930;
continue;
} else {
var vec__41910 = cljs.core.first(seq__41886__$1);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__41910,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__41910,(1),null);
if((!((v == null)))){
var G__41913_41931 = obj;
var G__41914_41932 = cljs.core.name(k);
var G__41915_41933 = cljs.core.clj__GT_js(v);
goog.object.set(G__41913_41931,G__41914_41932,G__41915_41933);


var G__41934 = cljs.core.next(seq__41886__$1);
var G__41935 = null;
var G__41936 = (0);
var G__41937 = (0);
seq__41886 = G__41934;
chunk__41888 = G__41935;
count__41889 = G__41936;
i__41890 = G__41937;
continue;
} else {
var G__41938 = cljs.core.next(seq__41886__$1);
var G__41939 = null;
var G__41940 = (0);
var G__41941 = (0);
seq__41886 = G__41938;
chunk__41888 = G__41939;
count__41889 = G__41940;
i__41890 = G__41941;
continue;
}
}
} else {
return null;
}
}
break;
}
});
rum.core.build_class = (function rum$core$build_class(render,mixins,display_name){
var init = rum.util.collect(new cljs.core.Keyword(null,"init","init",-1875481434),mixins);
var will_mount = rum.util.collect_STAR_(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"will-mount","will-mount",-434633071),new cljs.core.Keyword(null,"before-render","before-render",71256781)], null),mixins);
var render__$1 = render;
var wrap_render = rum.util.collect(new cljs.core.Keyword(null,"wrap-render","wrap-render",1782000986),mixins);
var wrapped_render = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(((function (init,will_mount,render__$1,wrap_render){
return (function (p1__41943_SHARP_,p2__41942_SHARP_){
return (p2__41942_SHARP_.cljs$core$IFn$_invoke$arity$1 ? p2__41942_SHARP_.cljs$core$IFn$_invoke$arity$1(p1__41943_SHARP_) : p2__41942_SHARP_.call(null,p1__41943_SHARP_));
});})(init,will_mount,render__$1,wrap_render))
,render__$1,wrap_render);
var did_mount = rum.util.collect_STAR_(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"did-mount","did-mount",918232960),new cljs.core.Keyword(null,"after-render","after-render",1997533433)], null),mixins);
var did_remount = rum.util.collect(new cljs.core.Keyword(null,"did-remount","did-remount",1362550500),mixins);
var should_update = rum.util.collect(new cljs.core.Keyword(null,"should-update","should-update",-1292781795),mixins);
var will_update = rum.util.collect_STAR_(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"will-update","will-update",328062998),new cljs.core.Keyword(null,"before-render","before-render",71256781)], null),mixins);
var did_update = rum.util.collect_STAR_(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"did-update","did-update",-2143702256),new cljs.core.Keyword(null,"after-render","after-render",1997533433)], null),mixins);
var did_catch = rum.util.collect(new cljs.core.Keyword(null,"did-catch","did-catch",2139522313),mixins);
var will_unmount = rum.util.collect(new cljs.core.Keyword(null,"will-unmount","will-unmount",-808051550),mixins);
var child_context = rum.util.collect(new cljs.core.Keyword(null,"child-context","child-context",-1375270295),mixins);
var class_props = cljs.core.reduce.cljs$core$IFn$_invoke$arity$2(cljs.core.merge,rum.util.collect(new cljs.core.Keyword(null,"class-properties","class-properties",1351279702),mixins));
var static_props = cljs.core.reduce.cljs$core$IFn$_invoke$arity$2(cljs.core.merge,rum.util.collect(new cljs.core.Keyword(null,"static-properties","static-properties",-577838503),mixins));
var ctor = ((function (init,will_mount,render__$1,wrap_render,wrapped_render,did_mount,did_remount,should_update,will_update,did_update,did_catch,will_unmount,child_context,class_props,static_props){
return (function (props){
var this$ = this;
var G__41948_41985 = this$;
var G__41949_41986 = "state";
var G__41950_41987 = ({":rum/state": cljs.core.volatile_BANG_(rum.util.call_all.cljs$core$IFn$_invoke$arity$variadic(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(goog.object.get(props,":rum/initial-state"),new cljs.core.Keyword("rum","react-component","rum/react-component",-1879897248),this$),init,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([props], 0)))});
goog.object.set(G__41948_41985,G__41949_41986,G__41950_41987);

return React.Component.call(this$,props);
});})(init,will_mount,render__$1,wrap_render,wrapped_render,did_mount,did_remount,should_update,will_update,did_update,did_catch,will_unmount,child_context,class_props,static_props))
;
var _ = goog.inherits(ctor,React.Component);
var prototype = goog.object.get(ctor,"prototype");
if(cljs.core.empty_QMARK_(will_mount)){
} else {
var G__41951_41988 = prototype;
var G__41952_41989 = "componentWillMount";
var G__41953_41990 = ((function (G__41951_41988,G__41952_41989,init,will_mount,render__$1,wrap_render,wrapped_render,did_mount,did_remount,should_update,will_update,did_update,did_catch,will_unmount,child_context,class_props,static_props,ctor,_,prototype){
return (function (){
var this$ = this;
return cljs.core._vreset_BANG_(rum.core.state(this$),rum.util.call_all(cljs.core._deref(rum.core.state(this$)),will_mount));
});})(G__41951_41988,G__41952_41989,init,will_mount,render__$1,wrap_render,wrapped_render,did_mount,did_remount,should_update,will_update,did_update,did_catch,will_unmount,child_context,class_props,static_props,ctor,_,prototype))
;
goog.object.set(G__41951_41988,G__41952_41989,G__41953_41990);
}

if(cljs.core.empty_QMARK_(did_mount)){
} else {
var G__41954_41991 = prototype;
var G__41955_41992 = "componentDidMount";
var G__41956_41993 = ((function (G__41954_41991,G__41955_41992,init,will_mount,render__$1,wrap_render,wrapped_render,did_mount,did_remount,should_update,will_update,did_update,did_catch,will_unmount,child_context,class_props,static_props,ctor,_,prototype){
return (function (){
var this$ = this;
return cljs.core._vreset_BANG_(rum.core.state(this$),rum.util.call_all(cljs.core._deref(rum.core.state(this$)),did_mount));
});})(G__41954_41991,G__41955_41992,init,will_mount,render__$1,wrap_render,wrapped_render,did_mount,did_remount,should_update,will_update,did_update,did_catch,will_unmount,child_context,class_props,static_props,ctor,_,prototype))
;
goog.object.set(G__41954_41991,G__41955_41992,G__41956_41993);
}

var G__41957_41994 = prototype;
var G__41958_41995 = "componentWillReceiveProps";
var G__41959_41996 = ((function (G__41957_41994,G__41958_41995,init,will_mount,render__$1,wrap_render,wrapped_render,did_mount,did_remount,should_update,will_update,did_update,did_catch,will_unmount,child_context,class_props,static_props,ctor,_,prototype){
return (function (next_props){
var this$ = this;
var old_state = cljs.core.deref(rum.core.state(this$));
var state = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([old_state,goog.object.get(next_props,":rum/initial-state")], 0));
var next_state = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(((function (old_state,state,this$,G__41957_41994,G__41958_41995,init,will_mount,render__$1,wrap_render,wrapped_render,did_mount,did_remount,should_update,will_update,did_update,did_catch,will_unmount,child_context,class_props,static_props,ctor,_,prototype){
return (function (p1__41945_SHARP_,p2__41944_SHARP_){
return (p2__41944_SHARP_.cljs$core$IFn$_invoke$arity$2 ? p2__41944_SHARP_.cljs$core$IFn$_invoke$arity$2(old_state,p1__41945_SHARP_) : p2__41944_SHARP_.call(null,old_state,p1__41945_SHARP_));
});})(old_state,state,this$,G__41957_41994,G__41958_41995,init,will_mount,render__$1,wrap_render,wrapped_render,did_mount,did_remount,should_update,will_update,did_update,did_catch,will_unmount,child_context,class_props,static_props,ctor,_,prototype))
,state,did_remount);
return this$.setState(({":rum/state": cljs.core.volatile_BANG_(next_state)}));
});})(G__41957_41994,G__41958_41995,init,will_mount,render__$1,wrap_render,wrapped_render,did_mount,did_remount,should_update,will_update,did_update,did_catch,will_unmount,child_context,class_props,static_props,ctor,_,prototype))
;
goog.object.set(G__41957_41994,G__41958_41995,G__41959_41996);

if(cljs.core.empty_QMARK_(should_update)){
} else {
var G__41960_41997 = prototype;
var G__41961_41998 = "shouldComponentUpdate";
var G__41962_41999 = ((function (G__41960_41997,G__41961_41998,init,will_mount,render__$1,wrap_render,wrapped_render,did_mount,did_remount,should_update,will_update,did_update,did_catch,will_unmount,child_context,class_props,static_props,ctor,_,prototype){
return (function (next_props,next_state){
var this$ = this;
var old_state = cljs.core.deref(rum.core.state(this$));
var new_state = cljs.core.deref(goog.object.get(next_state,":rum/state"));
var or__4131__auto__ = cljs.core.some(((function (old_state,new_state,this$,G__41960_41997,G__41961_41998,init,will_mount,render__$1,wrap_render,wrapped_render,did_mount,did_remount,should_update,will_update,did_update,did_catch,will_unmount,child_context,class_props,static_props,ctor,_,prototype){
return (function (p1__41946_SHARP_){
return (p1__41946_SHARP_.cljs$core$IFn$_invoke$arity$2 ? p1__41946_SHARP_.cljs$core$IFn$_invoke$arity$2(old_state,new_state) : p1__41946_SHARP_.call(null,old_state,new_state));
});})(old_state,new_state,this$,G__41960_41997,G__41961_41998,init,will_mount,render__$1,wrap_render,wrapped_render,did_mount,did_remount,should_update,will_update,did_update,did_catch,will_unmount,child_context,class_props,static_props,ctor,_,prototype))
,should_update);
if(cljs.core.truth_(or__4131__auto__)){
return or__4131__auto__;
} else {
return false;
}
});})(G__41960_41997,G__41961_41998,init,will_mount,render__$1,wrap_render,wrapped_render,did_mount,did_remount,should_update,will_update,did_update,did_catch,will_unmount,child_context,class_props,static_props,ctor,_,prototype))
;
goog.object.set(G__41960_41997,G__41961_41998,G__41962_41999);
}

if(cljs.core.empty_QMARK_(will_update)){
} else {
var G__41963_42000 = prototype;
var G__41964_42001 = "componentWillUpdate";
var G__41965_42002 = ((function (G__41963_42000,G__41964_42001,init,will_mount,render__$1,wrap_render,wrapped_render,did_mount,did_remount,should_update,will_update,did_update,did_catch,will_unmount,child_context,class_props,static_props,ctor,_,prototype){
return (function (___$1,next_state){
var this$ = this;
var new_state = goog.object.get(next_state,":rum/state");
return cljs.core._vreset_BANG_(new_state,rum.util.call_all(cljs.core._deref(new_state),will_update));
});})(G__41963_42000,G__41964_42001,init,will_mount,render__$1,wrap_render,wrapped_render,did_mount,did_remount,should_update,will_update,did_update,did_catch,will_unmount,child_context,class_props,static_props,ctor,_,prototype))
;
goog.object.set(G__41963_42000,G__41964_42001,G__41965_42002);
}

var G__41966_42003 = prototype;
var G__41967_42004 = "render";
var G__41968_42005 = ((function (G__41966_42003,G__41967_42004,init,will_mount,render__$1,wrap_render,wrapped_render,did_mount,did_remount,should_update,will_update,did_update,did_catch,will_unmount,child_context,class_props,static_props,ctor,_,prototype){
return (function (){
var this$ = this;
var state = rum.core.state(this$);
var vec__41969 = (function (){var G__41972 = cljs.core.deref(state);
return (wrapped_render.cljs$core$IFn$_invoke$arity$1 ? wrapped_render.cljs$core$IFn$_invoke$arity$1(G__41972) : wrapped_render.call(null,G__41972));
})();
var dom = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__41969,(0),null);
var next_state = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__41969,(1),null);
cljs.core.vreset_BANG_(state,next_state);

return dom;
});})(G__41966_42003,G__41967_42004,init,will_mount,render__$1,wrap_render,wrapped_render,did_mount,did_remount,should_update,will_update,did_update,did_catch,will_unmount,child_context,class_props,static_props,ctor,_,prototype))
;
goog.object.set(G__41966_42003,G__41967_42004,G__41968_42005);

if(cljs.core.empty_QMARK_(did_update)){
} else {
var G__41973_42006 = prototype;
var G__41974_42007 = "componentDidUpdate";
var G__41975_42008 = ((function (G__41973_42006,G__41974_42007,init,will_mount,render__$1,wrap_render,wrapped_render,did_mount,did_remount,should_update,will_update,did_update,did_catch,will_unmount,child_context,class_props,static_props,ctor,_,prototype){
return (function (___$1,___$2){
var this$ = this;
return cljs.core._vreset_BANG_(rum.core.state(this$),rum.util.call_all(cljs.core._deref(rum.core.state(this$)),did_update));
});})(G__41973_42006,G__41974_42007,init,will_mount,render__$1,wrap_render,wrapped_render,did_mount,did_remount,should_update,will_update,did_update,did_catch,will_unmount,child_context,class_props,static_props,ctor,_,prototype))
;
goog.object.set(G__41973_42006,G__41974_42007,G__41975_42008);
}

if(cljs.core.empty_QMARK_(did_catch)){
} else {
var G__41976_42009 = prototype;
var G__41977_42010 = "componentDidCatch";
var G__41978_42011 = ((function (G__41976_42009,G__41977_42010,init,will_mount,render__$1,wrap_render,wrapped_render,did_mount,did_remount,should_update,will_update,did_update,did_catch,will_unmount,child_context,class_props,static_props,ctor,_,prototype){
return (function (error,info){
var this$ = this;
cljs.core._vreset_BANG_(rum.core.state(this$),rum.util.call_all.cljs$core$IFn$_invoke$arity$variadic(cljs.core._deref(rum.core.state(this$)),did_catch,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([error,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword("rum","component-stack","rum/component-stack",2037541138),goog.object.get(info,"componentStack")], null)], 0)));

return this$.forceUpdate();
});})(G__41976_42009,G__41977_42010,init,will_mount,render__$1,wrap_render,wrapped_render,did_mount,did_remount,should_update,will_update,did_update,did_catch,will_unmount,child_context,class_props,static_props,ctor,_,prototype))
;
goog.object.set(G__41976_42009,G__41977_42010,G__41978_42011);
}

var G__41979_42012 = prototype;
var G__41980_42013 = "componentWillUnmount";
var G__41981_42014 = ((function (G__41979_42012,G__41980_42013,init,will_mount,render__$1,wrap_render,wrapped_render,did_mount,did_remount,should_update,will_update,did_update,did_catch,will_unmount,child_context,class_props,static_props,ctor,_,prototype){
return (function (){
var this$ = this;
if(cljs.core.empty_QMARK_(will_unmount)){
} else {
cljs.core._vreset_BANG_(rum.core.state(this$),rum.util.call_all(cljs.core._deref(rum.core.state(this$)),will_unmount));
}

return goog.object.set(this$,":rum/unmounted?",true);
});})(G__41979_42012,G__41980_42013,init,will_mount,render__$1,wrap_render,wrapped_render,did_mount,did_remount,should_update,will_update,did_update,did_catch,will_unmount,child_context,class_props,static_props,ctor,_,prototype))
;
goog.object.set(G__41979_42012,G__41980_42013,G__41981_42014);

if(cljs.core.empty_QMARK_(child_context)){
} else {
var G__41982_42015 = prototype;
var G__41983_42016 = "getChildContext";
var G__41984_42017 = ((function (G__41982_42015,G__41983_42016,init,will_mount,render__$1,wrap_render,wrapped_render,did_mount,did_remount,should_update,will_update,did_update,did_catch,will_unmount,child_context,class_props,static_props,ctor,_,prototype){
return (function (){
var this$ = this;
var state = cljs.core.deref(rum.core.state(this$));
return cljs.core.clj__GT_js(cljs.core.transduce.cljs$core$IFn$_invoke$arity$4(cljs.core.map.cljs$core$IFn$_invoke$arity$1(((function (state,this$,G__41982_42015,G__41983_42016,init,will_mount,render__$1,wrap_render,wrapped_render,did_mount,did_remount,should_update,will_update,did_update,did_catch,will_unmount,child_context,class_props,static_props,ctor,_,prototype){
return (function (p1__41947_SHARP_){
return (p1__41947_SHARP_.cljs$core$IFn$_invoke$arity$1 ? p1__41947_SHARP_.cljs$core$IFn$_invoke$arity$1(state) : p1__41947_SHARP_.call(null,state));
});})(state,this$,G__41982_42015,G__41983_42016,init,will_mount,render__$1,wrap_render,wrapped_render,did_mount,did_remount,should_update,will_update,did_update,did_catch,will_unmount,child_context,class_props,static_props,ctor,_,prototype))
),cljs.core.merge,cljs.core.PersistentArrayMap.EMPTY,child_context));
});})(G__41982_42015,G__41983_42016,init,will_mount,render__$1,wrap_render,wrapped_render,did_mount,did_remount,should_update,will_update,did_update,did_catch,will_unmount,child_context,class_props,static_props,ctor,_,prototype))
;
goog.object.set(G__41982_42015,G__41983_42016,G__41984_42017);
}

rum.core.extend_BANG_(prototype,class_props);

goog.object.set(ctor,"displayName",display_name);

rum.core.extend_BANG_(ctor,static_props);

return ctor;
});
rum.core.build_ctor = (function rum$core$build_ctor(render,mixins,display_name){
var class$ = rum.core.build_class(render,mixins,display_name);
var key_fn = cljs.core.first(rum.util.collect(new cljs.core.Keyword(null,"key-fn","key-fn",-636154479),mixins));
var ctor = (((!((key_fn == null))))?((function (class$,key_fn){
return (function() { 
var G__42018__delegate = function (args){
var props = ({":rum/initial-state": new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword("rum","args","rum/args",1315791754),args], null), "key": cljs.core.apply.cljs$core$IFn$_invoke$arity$2(key_fn,args)});
return React.createElement(class$,props);
};
var G__42018 = function (var_args){
var args = null;
if (arguments.length > 0) {
var G__42019__i = 0, G__42019__a = new Array(arguments.length -  0);
while (G__42019__i < G__42019__a.length) {G__42019__a[G__42019__i] = arguments[G__42019__i + 0]; ++G__42019__i;}
  args = new cljs.core.IndexedSeq(G__42019__a,0,null);
} 
return G__42018__delegate.call(this,args);};
G__42018.cljs$lang$maxFixedArity = 0;
G__42018.cljs$lang$applyTo = (function (arglist__42020){
var args = cljs.core.seq(arglist__42020);
return G__42018__delegate(args);
});
G__42018.cljs$core$IFn$_invoke$arity$variadic = G__42018__delegate;
return G__42018;
})()
;})(class$,key_fn))
:((function (class$,key_fn){
return (function() { 
var G__42021__delegate = function (args){
var props = ({":rum/initial-state": new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword("rum","args","rum/args",1315791754),args], null)});
return React.createElement(class$,props);
};
var G__42021 = function (var_args){
var args = null;
if (arguments.length > 0) {
var G__42022__i = 0, G__42022__a = new Array(arguments.length -  0);
while (G__42022__i < G__42022__a.length) {G__42022__a[G__42022__i] = arguments[G__42022__i + 0]; ++G__42022__i;}
  args = new cljs.core.IndexedSeq(G__42022__a,0,null);
} 
return G__42021__delegate.call(this,args);};
G__42021.cljs$lang$maxFixedArity = 0;
G__42021.cljs$lang$applyTo = (function (arglist__42023){
var args = cljs.core.seq(arglist__42023);
return G__42021__delegate(args);
});
G__42021.cljs$core$IFn$_invoke$arity$variadic = G__42021__delegate;
return G__42021;
})()
;})(class$,key_fn))
);
return cljs.core.with_meta(ctor,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword("rum","class","rum/class",-2030775258),class$], null));
});
rum.core.build_defc = (function rum$core$build_defc(render_body,mixins,display_name){
if(cljs.core.empty_QMARK_(mixins)){
var class$ = (function (props){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(render_body,(props[":rum/args"]));
});
var _ = (class$["displayName"] = display_name);
var ctor = ((function (class$,_){
return (function() { 
var G__42024__delegate = function (args){
return React.createElement(class$,({":rum/args": args}));
};
var G__42024 = function (var_args){
var args = null;
if (arguments.length > 0) {
var G__42025__i = 0, G__42025__a = new Array(arguments.length -  0);
while (G__42025__i < G__42025__a.length) {G__42025__a[G__42025__i] = arguments[G__42025__i + 0]; ++G__42025__i;}
  args = new cljs.core.IndexedSeq(G__42025__a,0,null);
} 
return G__42024__delegate.call(this,args);};
G__42024.cljs$lang$maxFixedArity = 0;
G__42024.cljs$lang$applyTo = (function (arglist__42026){
var args = cljs.core.seq(arglist__42026);
return G__42024__delegate(args);
});
G__42024.cljs$core$IFn$_invoke$arity$variadic = G__42024__delegate;
return G__42024;
})()
;})(class$,_))
;
return cljs.core.with_meta(ctor,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword("rum","class","rum/class",-2030775258),class$], null));
} else {
var render = (function (state){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.apply.cljs$core$IFn$_invoke$arity$2(render_body,new cljs.core.Keyword("rum","args","rum/args",1315791754).cljs$core$IFn$_invoke$arity$1(state)),state], null);
});
return rum.core.build_ctor(render,mixins,display_name);
}
});
rum.core.build_defcs = (function rum$core$build_defcs(render_body,mixins,display_name){
var render = (function (state){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.apply.cljs$core$IFn$_invoke$arity$3(render_body,state,new cljs.core.Keyword("rum","args","rum/args",1315791754).cljs$core$IFn$_invoke$arity$1(state)),state], null);
});
return rum.core.build_ctor(render,mixins,display_name);
});
rum.core.build_defcc = (function rum$core$build_defcc(render_body,mixins,display_name){
var render = (function (state){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.apply.cljs$core$IFn$_invoke$arity$3(render_body,new cljs.core.Keyword("rum","react-component","rum/react-component",-1879897248).cljs$core$IFn$_invoke$arity$1(state),new cljs.core.Keyword("rum","args","rum/args",1315791754).cljs$core$IFn$_invoke$arity$1(state)),state], null);
});
return rum.core.build_ctor(render,mixins,display_name);
});
rum.core.schedule = (function (){var or__4131__auto__ = (function (){var and__4120__auto__ = (typeof window !== 'undefined');
if(and__4120__auto__){
var or__4131__auto__ = window.requestAnimationFrame;
if(cljs.core.truth_(or__4131__auto__)){
return or__4131__auto__;
} else {
var or__4131__auto____$1 = window.webkitRequestAnimationFrame;
if(cljs.core.truth_(or__4131__auto____$1)){
return or__4131__auto____$1;
} else {
var or__4131__auto____$2 = window.mozRequestAnimationFrame;
if(cljs.core.truth_(or__4131__auto____$2)){
return or__4131__auto____$2;
} else {
return window.msRequestAnimationFrame;
}
}
}
} else {
return and__4120__auto__;
}
})();
if(cljs.core.truth_(or__4131__auto__)){
return or__4131__auto__;
} else {
return ((function (or__4131__auto__){
return (function (p1__42027_SHARP_){
return setTimeout(p1__42027_SHARP_,(16));
});
;})(or__4131__auto__))
}
})();
rum.core.batch = (function (){var or__4131__auto__ = (((typeof ReactNative !== 'undefined'))?ReactNative.unstable_batchedUpdates:null);
if(cljs.core.truth_(or__4131__auto__)){
return or__4131__auto__;
} else {
var or__4131__auto____$1 = (((typeof ReactDOM !== 'undefined'))?ReactDOM.unstable_batchedUpdates:null);
if(cljs.core.truth_(or__4131__auto____$1)){
return or__4131__auto____$1;
} else {
return ((function (or__4131__auto____$1,or__4131__auto__){
return (function (f,a){
return (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(a) : f.call(null,a));
});
;})(or__4131__auto____$1,or__4131__auto__))
}
}
})();
rum.core.empty_queue = cljs.core.PersistentVector.EMPTY;
rum.core.render_queue = cljs.core.volatile_BANG_(rum.core.empty_queue);
rum.core.render_all = (function rum$core$render_all(queue){
var seq__42028 = cljs.core.seq(queue);
var chunk__42030 = null;
var count__42031 = (0);
var i__42032 = (0);
while(true){
if((i__42032 < count__42031)){
var comp = chunk__42030.cljs$core$IIndexed$_nth$arity$2(null,i__42032);
if((((!((comp == null)))) && (cljs.core.not(goog.object.get(comp,":rum/unmounted?"))))){
comp.forceUpdate();


var G__42034 = seq__42028;
var G__42035 = chunk__42030;
var G__42036 = count__42031;
var G__42037 = (i__42032 + (1));
seq__42028 = G__42034;
chunk__42030 = G__42035;
count__42031 = G__42036;
i__42032 = G__42037;
continue;
} else {
var G__42038 = seq__42028;
var G__42039 = chunk__42030;
var G__42040 = count__42031;
var G__42041 = (i__42032 + (1));
seq__42028 = G__42038;
chunk__42030 = G__42039;
count__42031 = G__42040;
i__42032 = G__42041;
continue;
}
} else {
var temp__5720__auto__ = cljs.core.seq(seq__42028);
if(temp__5720__auto__){
var seq__42028__$1 = temp__5720__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__42028__$1)){
var c__4550__auto__ = cljs.core.chunk_first(seq__42028__$1);
var G__42042 = cljs.core.chunk_rest(seq__42028__$1);
var G__42043 = c__4550__auto__;
var G__42044 = cljs.core.count(c__4550__auto__);
var G__42045 = (0);
seq__42028 = G__42042;
chunk__42030 = G__42043;
count__42031 = G__42044;
i__42032 = G__42045;
continue;
} else {
var comp = cljs.core.first(seq__42028__$1);
if((((!((comp == null)))) && (cljs.core.not(goog.object.get(comp,":rum/unmounted?"))))){
comp.forceUpdate();


var G__42046 = cljs.core.next(seq__42028__$1);
var G__42047 = null;
var G__42048 = (0);
var G__42049 = (0);
seq__42028 = G__42046;
chunk__42030 = G__42047;
count__42031 = G__42048;
i__42032 = G__42049;
continue;
} else {
var G__42050 = cljs.core.next(seq__42028__$1);
var G__42051 = null;
var G__42052 = (0);
var G__42053 = (0);
seq__42028 = G__42050;
chunk__42030 = G__42051;
count__42031 = G__42052;
i__42032 = G__42053;
continue;
}
}
} else {
return null;
}
}
break;
}
});
rum.core.render = (function rum$core$render(){
var queue = cljs.core.deref(rum.core.render_queue);
cljs.core.vreset_BANG_(rum.core.render_queue,rum.core.empty_queue);

return (rum.core.batch.cljs$core$IFn$_invoke$arity$2 ? rum.core.batch.cljs$core$IFn$_invoke$arity$2(rum.core.render_all,queue) : rum.core.batch.call(null,rum.core.render_all,queue));
});
/**
 * Schedules react component to be rendered on next animation frame.
 */
rum.core.request_render = (function rum$core$request_render(component){
if(cljs.core.empty_QMARK_(cljs.core.deref(rum.core.render_queue))){
(rum.core.schedule.cljs$core$IFn$_invoke$arity$1 ? rum.core.schedule.cljs$core$IFn$_invoke$arity$1(rum.core.render) : rum.core.schedule.call(null,rum.core.render));
} else {
}

return rum.core.render_queue.cljs$core$IVolatile$_vreset_BANG_$arity$2(null,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(rum.core.render_queue.cljs$core$IDeref$_deref$arity$1(null),component));
});
/**
 * Add element to the DOM tree. Idempotent. Subsequent mounts will just update element.
 */
rum.core.mount = (function rum$core$mount(element,node){
ReactDOM.render(element,node);

return null;
});
/**
 * Removes component from the DOM tree.
 */
rum.core.unmount = (function rum$core$unmount(node){
return ReactDOM.unmountComponentAtNode(node);
});
/**
 * Same as [[mount]] but must be called on DOM tree already rendered by a server via [[render-html]].
 */
rum.core.hydrate = (function rum$core$hydrate(element,node){
return ReactDOM.hydrate(element,node);
});
/**
 * Render `element` in a DOM `node` that is ouside of current DOM hierarchy.
 */
rum.core.portal = (function rum$core$portal(element,node){
return ReactDOM.createPortal(element,node);
});
/**
 * Adds React key to element.
 * 
 * ```
 * (rum/defc label [text] [:div text])
 * 
 * (-> (label)
 *     (rum/with-key "abc")
 *     (rum/mount js/document.body))
 * ```
 */
rum.core.with_key = (function rum$core$with_key(element,key){
return React.cloneElement(element,({"key": key}),null);
});
/**
 * Adds React ref (string or callback) to element.
 * 
 * ```
 * (rum/defc label [text] [:div text])
 * 
 * (-> (label)
 *     (rum/with-ref "abc")
 *     (rum/mount js/document.body))
 * ```
 */
rum.core.with_ref = (function rum$core$with_ref(element,ref){
return React.cloneElement(element,({"ref": ref}),null);
});
/**
 * Given state, returns top-level DOM node of component. Call it during lifecycle callbacks. Can’t be called during render.
 */
rum.core.dom_node = (function rum$core$dom_node(state){
return ReactDOM.findDOMNode(new cljs.core.Keyword("rum","react-component","rum/react-component",-1879897248).cljs$core$IFn$_invoke$arity$1(state));
});
/**
 * Given state and ref handle, returns React component.
 */
rum.core.ref = (function rum$core$ref(state,key){
return ((new cljs.core.Keyword("rum","react-component","rum/react-component",-1879897248).cljs$core$IFn$_invoke$arity$1(state)["refs"])[cljs.core.name(key)]);
});
/**
 * Given state and ref handle, returns DOM node associated with ref.
 */
rum.core.ref_node = (function rum$core$ref_node(state,key){
return ReactDOM.findDOMNode(rum.core.ref(state,cljs.core.name(key)));
});
/**
 * Mixin. Will avoid re-render if none of component’s arguments have changed. Does equality check (`=`) on all arguments.
 *   
 * ```
 * (rum/defc label < rum/static
 *   [text]
 *   [:div text])
 *   
 * (rum/mount (label "abc") js/document.body)
 * 
 * ;; def != abc, will re-render
 * (rum/mount (label "def") js/document.body)
 * 
 * ;; def == def, won’t re-render
 * (rum/mount (label "def") js/document.body)
 * ```
 */
rum.core.static$ = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"should-update","should-update",-1292781795),(function (old_state,new_state){
return cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("rum","args","rum/args",1315791754).cljs$core$IFn$_invoke$arity$1(old_state),new cljs.core.Keyword("rum","args","rum/args",1315791754).cljs$core$IFn$_invoke$arity$1(new_state));
})], null);
/**
 * Mixin constructor. Adds an atom to component’s state that can be used to keep stuff during component’s lifecycle. Component will be re-rendered if atom’s value changes. Atom is stored under user-provided key or under `:rum/local` by default.
 *   
 * ```
 * (rum/defcs counter < (rum/local 0 :cnt)
 *   [state label]
 *   (let [*cnt (:cnt state)]
 *     [:div {:on-click (fn [_] (swap! *cnt inc))}
 *       label @*cnt]))
 * 
 * (rum/mount (counter "Click count: "))
 * ```
 */
rum.core.local = (function rum$core$local(var_args){
var G__42055 = arguments.length;
switch (G__42055) {
case 1:
return rum.core.local.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return rum.core.local.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

rum.core.local.cljs$core$IFn$_invoke$arity$1 = (function (initial){
return rum.core.local.cljs$core$IFn$_invoke$arity$2(initial,new cljs.core.Keyword("rum","local","rum/local",-1497916586));
});

rum.core.local.cljs$core$IFn$_invoke$arity$2 = (function (initial,key){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"will-mount","will-mount",-434633071),(function (state){
var local_state = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(initial);
var component = new cljs.core.Keyword("rum","react-component","rum/react-component",-1879897248).cljs$core$IFn$_invoke$arity$1(state);
cljs.core.add_watch(local_state,key,((function (local_state,component){
return (function (_,___$1,___$2,___$3){
return rum.core.request_render(component);
});})(local_state,component))
);

return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(state,key,local_state);
})], null);
});

rum.core.local.cljs$lang$maxFixedArity = 2;

/**
 * Mixin. Works in conjunction with [[react]].
 *   
 * ```
 * (rum/defc comp < rum/reactive
 *   [*counter]
 *   [:div (rum/react counter)])
 * 
 * (def *counter (atom 0))
 * (rum/mount (comp *counter) js/document.body)
 * (swap! *counter inc) ;; will force comp to re-render
 * ```
 */
rum.core.reactive = new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"init","init",-1875481434),(function (state,props){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(state,new cljs.core.Keyword("rum.reactive","key","rum.reactive/key",-803425142),cljs.core.random_uuid());
}),new cljs.core.Keyword(null,"wrap-render","wrap-render",1782000986),(function (render_fn){
return (function (state){
var _STAR_reactions_STAR__orig_val__42057 = rum.core._STAR_reactions_STAR_;
var _STAR_reactions_STAR__temp_val__42058 = cljs.core.volatile_BANG_(cljs.core.PersistentHashSet.EMPTY);
rum.core._STAR_reactions_STAR_ = _STAR_reactions_STAR__temp_val__42058;

try{var comp = new cljs.core.Keyword("rum","react-component","rum/react-component",-1879897248).cljs$core$IFn$_invoke$arity$1(state);
var old_reactions = new cljs.core.Keyword("rum.reactive","refs","rum.reactive/refs",-814076325).cljs$core$IFn$_invoke$arity$2(state,cljs.core.PersistentHashSet.EMPTY);
var vec__42059 = (render_fn.cljs$core$IFn$_invoke$arity$1 ? render_fn.cljs$core$IFn$_invoke$arity$1(state) : render_fn.call(null,state));
var dom = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42059,(0),null);
var next_state = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__42059,(1),null);
var new_reactions = cljs.core.deref(rum.core._STAR_reactions_STAR_);
var key = new cljs.core.Keyword("rum.reactive","key","rum.reactive/key",-803425142).cljs$core$IFn$_invoke$arity$1(state);
var seq__42062_42074 = cljs.core.seq(old_reactions);
var chunk__42063_42075 = null;
var count__42064_42076 = (0);
var i__42065_42077 = (0);
while(true){
if((i__42065_42077 < count__42064_42076)){
var ref_42078 = chunk__42063_42075.cljs$core$IIndexed$_nth$arity$2(null,i__42065_42077);
if(cljs.core.contains_QMARK_(new_reactions,ref_42078)){
} else {
cljs.core.remove_watch(ref_42078,key);
}


var G__42079 = seq__42062_42074;
var G__42080 = chunk__42063_42075;
var G__42081 = count__42064_42076;
var G__42082 = (i__42065_42077 + (1));
seq__42062_42074 = G__42079;
chunk__42063_42075 = G__42080;
count__42064_42076 = G__42081;
i__42065_42077 = G__42082;
continue;
} else {
var temp__5720__auto___42083 = cljs.core.seq(seq__42062_42074);
if(temp__5720__auto___42083){
var seq__42062_42084__$1 = temp__5720__auto___42083;
if(cljs.core.chunked_seq_QMARK_(seq__42062_42084__$1)){
var c__4550__auto___42085 = cljs.core.chunk_first(seq__42062_42084__$1);
var G__42086 = cljs.core.chunk_rest(seq__42062_42084__$1);
var G__42087 = c__4550__auto___42085;
var G__42088 = cljs.core.count(c__4550__auto___42085);
var G__42089 = (0);
seq__42062_42074 = G__42086;
chunk__42063_42075 = G__42087;
count__42064_42076 = G__42088;
i__42065_42077 = G__42089;
continue;
} else {
var ref_42090 = cljs.core.first(seq__42062_42084__$1);
if(cljs.core.contains_QMARK_(new_reactions,ref_42090)){
} else {
cljs.core.remove_watch(ref_42090,key);
}


var G__42091 = cljs.core.next(seq__42062_42084__$1);
var G__42092 = null;
var G__42093 = (0);
var G__42094 = (0);
seq__42062_42074 = G__42091;
chunk__42063_42075 = G__42092;
count__42064_42076 = G__42093;
i__42065_42077 = G__42094;
continue;
}
} else {
}
}
break;
}

var seq__42066_42095 = cljs.core.seq(new_reactions);
var chunk__42067_42096 = null;
var count__42068_42097 = (0);
var i__42069_42098 = (0);
while(true){
if((i__42069_42098 < count__42068_42097)){
var ref_42099 = chunk__42067_42096.cljs$core$IIndexed$_nth$arity$2(null,i__42069_42098);
if(cljs.core.contains_QMARK_(old_reactions,ref_42099)){
} else {
cljs.core.add_watch(ref_42099,key,((function (seq__42066_42095,chunk__42067_42096,count__42068_42097,i__42069_42098,ref_42099,comp,old_reactions,vec__42059,dom,next_state,new_reactions,key,_STAR_reactions_STAR__orig_val__42057,_STAR_reactions_STAR__temp_val__42058){
return (function (_,___$1,___$2,___$3){
return rum.core.request_render(comp);
});})(seq__42066_42095,chunk__42067_42096,count__42068_42097,i__42069_42098,ref_42099,comp,old_reactions,vec__42059,dom,next_state,new_reactions,key,_STAR_reactions_STAR__orig_val__42057,_STAR_reactions_STAR__temp_val__42058))
);
}


var G__42100 = seq__42066_42095;
var G__42101 = chunk__42067_42096;
var G__42102 = count__42068_42097;
var G__42103 = (i__42069_42098 + (1));
seq__42066_42095 = G__42100;
chunk__42067_42096 = G__42101;
count__42068_42097 = G__42102;
i__42069_42098 = G__42103;
continue;
} else {
var temp__5720__auto___42104 = cljs.core.seq(seq__42066_42095);
if(temp__5720__auto___42104){
var seq__42066_42105__$1 = temp__5720__auto___42104;
if(cljs.core.chunked_seq_QMARK_(seq__42066_42105__$1)){
var c__4550__auto___42106 = cljs.core.chunk_first(seq__42066_42105__$1);
var G__42107 = cljs.core.chunk_rest(seq__42066_42105__$1);
var G__42108 = c__4550__auto___42106;
var G__42109 = cljs.core.count(c__4550__auto___42106);
var G__42110 = (0);
seq__42066_42095 = G__42107;
chunk__42067_42096 = G__42108;
count__42068_42097 = G__42109;
i__42069_42098 = G__42110;
continue;
} else {
var ref_42111 = cljs.core.first(seq__42066_42105__$1);
if(cljs.core.contains_QMARK_(old_reactions,ref_42111)){
} else {
cljs.core.add_watch(ref_42111,key,((function (seq__42066_42095,chunk__42067_42096,count__42068_42097,i__42069_42098,ref_42111,seq__42066_42105__$1,temp__5720__auto___42104,comp,old_reactions,vec__42059,dom,next_state,new_reactions,key,_STAR_reactions_STAR__orig_val__42057,_STAR_reactions_STAR__temp_val__42058){
return (function (_,___$1,___$2,___$3){
return rum.core.request_render(comp);
});})(seq__42066_42095,chunk__42067_42096,count__42068_42097,i__42069_42098,ref_42111,seq__42066_42105__$1,temp__5720__auto___42104,comp,old_reactions,vec__42059,dom,next_state,new_reactions,key,_STAR_reactions_STAR__orig_val__42057,_STAR_reactions_STAR__temp_val__42058))
);
}


var G__42112 = cljs.core.next(seq__42066_42105__$1);
var G__42113 = null;
var G__42114 = (0);
var G__42115 = (0);
seq__42066_42095 = G__42112;
chunk__42067_42096 = G__42113;
count__42068_42097 = G__42114;
i__42069_42098 = G__42115;
continue;
}
} else {
}
}
break;
}

return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [dom,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(next_state,new cljs.core.Keyword("rum.reactive","refs","rum.reactive/refs",-814076325),new_reactions)], null);
}finally {rum.core._STAR_reactions_STAR_ = _STAR_reactions_STAR__orig_val__42057;
}});
}),new cljs.core.Keyword(null,"will-unmount","will-unmount",-808051550),(function (state){
var key_42116 = new cljs.core.Keyword("rum.reactive","key","rum.reactive/key",-803425142).cljs$core$IFn$_invoke$arity$1(state);
var seq__42070_42117 = cljs.core.seq(new cljs.core.Keyword("rum.reactive","refs","rum.reactive/refs",-814076325).cljs$core$IFn$_invoke$arity$1(state));
var chunk__42071_42118 = null;
var count__42072_42119 = (0);
var i__42073_42120 = (0);
while(true){
if((i__42073_42120 < count__42072_42119)){
var ref_42121 = chunk__42071_42118.cljs$core$IIndexed$_nth$arity$2(null,i__42073_42120);
cljs.core.remove_watch(ref_42121,key_42116);


var G__42122 = seq__42070_42117;
var G__42123 = chunk__42071_42118;
var G__42124 = count__42072_42119;
var G__42125 = (i__42073_42120 + (1));
seq__42070_42117 = G__42122;
chunk__42071_42118 = G__42123;
count__42072_42119 = G__42124;
i__42073_42120 = G__42125;
continue;
} else {
var temp__5720__auto___42126 = cljs.core.seq(seq__42070_42117);
if(temp__5720__auto___42126){
var seq__42070_42127__$1 = temp__5720__auto___42126;
if(cljs.core.chunked_seq_QMARK_(seq__42070_42127__$1)){
var c__4550__auto___42128 = cljs.core.chunk_first(seq__42070_42127__$1);
var G__42129 = cljs.core.chunk_rest(seq__42070_42127__$1);
var G__42130 = c__4550__auto___42128;
var G__42131 = cljs.core.count(c__4550__auto___42128);
var G__42132 = (0);
seq__42070_42117 = G__42129;
chunk__42071_42118 = G__42130;
count__42072_42119 = G__42131;
i__42073_42120 = G__42132;
continue;
} else {
var ref_42133 = cljs.core.first(seq__42070_42127__$1);
cljs.core.remove_watch(ref_42133,key_42116);


var G__42134 = cljs.core.next(seq__42070_42127__$1);
var G__42135 = null;
var G__42136 = (0);
var G__42137 = (0);
seq__42070_42117 = G__42134;
chunk__42071_42118 = G__42135;
count__42072_42119 = G__42136;
i__42073_42120 = G__42137;
continue;
}
} else {
}
}
break;
}

return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(state,new cljs.core.Keyword("rum.reactive","refs","rum.reactive/refs",-814076325),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword("rum.reactive","key","rum.reactive/key",-803425142)], 0));
})], null);
/**
 * Works in conjunction with [[reactive]] mixin. Use this function instead of `deref` inside render, and your component will subscribe to changes happening to the derefed atom.
 */
rum.core.react = (function rum$core$react(ref){
if(cljs.core.truth_(rum.core._STAR_reactions_STAR_)){
} else {
throw (new Error(["Assert failed: ","rum.core/react is only supported in conjunction with rum.core/reactive","\n","*reactions*"].join('')));
}

cljs.core._vreset_BANG_(rum.core._STAR_reactions_STAR_,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core._deref(rum.core._STAR_reactions_STAR_),ref));

return cljs.core.deref(ref);
});
/**
 * Use this to create “chains” and acyclic graphs of dependent atoms.
 * 
 *           [[derived-atom]] will:
 *        
 *           - Take N “source” refs.
 *           - Set up a watch on each of them.
 *           - Create “sink” atom.
 *           - When any of source refs changes:
 *              - re-run function `f`, passing N dereferenced values of source refs.
 *              - `reset!` result of `f` to the sink atom.
 *           - Return sink atom.
 * 
 *           Example:
 * 
 *           ```
 *           (def *a (atom 0))
 *           (def *b (atom 1))
 *           (def *x (derived-atom [*a *b] ::key
 *                     (fn [a b]
 *                       (str a ":" b))))
 *           
 *           (type *x)  ;; => clojure.lang.Atom
 *           (deref *x) ;; => "0:1"
 *           
 *           (swap! *a inc)
 *           (deref *x) ;; => "1:1"
 *           
 *           (reset! *b 7)
 *           (deref *x) ;; => "1:7"
 *           ```
 * 
 *           Arguments:
 *        
 *           - `refs` - sequence of source refs,
 *           - `key`  - unique key to register watcher, same as in `clojure.core/add-watch`,
 *           - `f`    - function that must accept N arguments (same as number of source refs) and return a value to be written to the sink ref. Note: `f` will be called with already dereferenced values,
 *           - `opts` - optional. Map of:
 *             - `:ref` - use this as sink ref. By default creates new atom,
 *             - `:check-equals?` - Defaults to `true`. If equality check should be run on each source update: `(= @sink (f new-vals))`. When result of recalculating `f` equals to the old value, `reset!` won’t be called. Set to `false` if checking for equality can be expensive.
 */
rum.core.derived_atom = rum.derived_atom.derived_atom;
/**
 * Given atom with deep nested value and path inside it, creates an atom-like structure
 * that can be used separately from main atom, but will sync changes both ways:
 *   
 * ```
 * (def db (atom { :users { "Ivan" { :age 30 }}}))
 * 
 * (def ivan (rum/cursor db [:users "Ivan"]))
 * (deref ivan) ;; => { :age 30 }
 * 
 * (swap! ivan update :age inc) ;; => { :age 31 }
 * (deref db) ;; => { :users { "Ivan" { :age 31 }}}
 * 
 * (swap! db update-in [:users "Ivan" :age] inc)
 * ;; => { :users { "Ivan" { :age 32 }}}
 * 
 * (deref ivan) ;; => { :age 32 }
 * ```
 *   
 * Returned value supports `deref`, `swap!`, `reset!`, watches and metadata.
 *   
 * The only supported option is `:meta`
 */
rum.core.cursor_in = (function rum$core$cursor_in(var_args){
var args__4736__auto__ = [];
var len__4730__auto___42144 = arguments.length;
var i__4731__auto___42145 = (0);
while(true){
if((i__4731__auto___42145 < len__4730__auto___42144)){
args__4736__auto__.push((arguments[i__4731__auto___42145]));

var G__42146 = (i__4731__auto___42145 + (1));
i__4731__auto___42145 = G__42146;
continue;
} else {
}
break;
}

var argseq__4737__auto__ = ((((2) < args__4736__auto__.length))?(new cljs.core.IndexedSeq(args__4736__auto__.slice((2)),(0),null)):null);
return rum.core.cursor_in.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),argseq__4737__auto__);
});

rum.core.cursor_in.cljs$core$IFn$_invoke$arity$variadic = (function (ref,path,p__42141){
var map__42142 = p__42141;
var map__42142__$1 = (((((!((map__42142 == null))))?(((((map__42142.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__42142.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__42142):map__42142);
var options = map__42142__$1;
if((ref instanceof rum.cursor.Cursor)){
return (new rum.cursor.Cursor(ref.ref,cljs.core.into.cljs$core$IFn$_invoke$arity$2(ref.path,path),new cljs.core.Keyword(null,"meta","meta",1499536964).cljs$core$IFn$_invoke$arity$1(options)));
} else {
return (new rum.cursor.Cursor(ref,path,new cljs.core.Keyword(null,"meta","meta",1499536964).cljs$core$IFn$_invoke$arity$1(options)));
}
});

rum.core.cursor_in.cljs$lang$maxFixedArity = (2);

/** @this {Function} */
rum.core.cursor_in.cljs$lang$applyTo = (function (seq42138){
var G__42139 = cljs.core.first(seq42138);
var seq42138__$1 = cljs.core.next(seq42138);
var G__42140 = cljs.core.first(seq42138__$1);
var seq42138__$2 = cljs.core.next(seq42138__$1);
var self__4717__auto__ = this;
return self__4717__auto__.cljs$core$IFn$_invoke$arity$variadic(G__42139,G__42140,seq42138__$2);
});

/**
 * Same as [[cursor-in]] but accepts single key instead of path vector.
 */
rum.core.cursor = (function rum$core$cursor(var_args){
var args__4736__auto__ = [];
var len__4730__auto___42150 = arguments.length;
var i__4731__auto___42151 = (0);
while(true){
if((i__4731__auto___42151 < len__4730__auto___42150)){
args__4736__auto__.push((arguments[i__4731__auto___42151]));

var G__42152 = (i__4731__auto___42151 + (1));
i__4731__auto___42151 = G__42152;
continue;
} else {
}
break;
}

var argseq__4737__auto__ = ((((2) < args__4736__auto__.length))?(new cljs.core.IndexedSeq(args__4736__auto__.slice((2)),(0),null)):null);
return rum.core.cursor.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),argseq__4737__auto__);
});

rum.core.cursor.cljs$core$IFn$_invoke$arity$variadic = (function (ref,key,options){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$4(rum.core.cursor_in,ref,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [key], null),options);
});

rum.core.cursor.cljs$lang$maxFixedArity = (2);

/** @this {Function} */
rum.core.cursor.cljs$lang$applyTo = (function (seq42147){
var G__42148 = cljs.core.first(seq42147);
var seq42147__$1 = cljs.core.next(seq42147);
var G__42149 = cljs.core.first(seq42147__$1);
var seq42147__$2 = cljs.core.next(seq42147__$1);
var self__4717__auto__ = this;
return self__4717__auto__.cljs$core$IFn$_invoke$arity$variadic(G__42148,G__42149,seq42147__$2);
});

