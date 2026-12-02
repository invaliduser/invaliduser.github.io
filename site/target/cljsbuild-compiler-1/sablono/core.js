// Compiled by ClojureScript 1.10.520 {:static-fns true}
goog.provide('sablono.core');
goog.require('cljs.core');
goog.require('clojure.string');
goog.require('goog.string');
goog.require('sablono.normalize');
goog.require('sablono.util');
goog.require('sablono.interpreter');
goog.require('goog.dom');
/**
 * Add an optional attribute argument to a function that returns a element vector.
 */
sablono.core.wrap_attrs = (function sablono$core$wrap_attrs(func){
return (function() { 
var G__41300__delegate = function (args){
if(cljs.core.map_QMARK_(cljs.core.first(args))){
var vec__41297 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(func,cljs.core.rest(args));
var seq__41298 = cljs.core.seq(vec__41297);
var first__41299 = cljs.core.first(seq__41298);
var seq__41298__$1 = cljs.core.next(seq__41298);
var tag = first__41299;
var body = seq__41298__$1;
if(cljs.core.map_QMARK_(cljs.core.first(body))){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [tag,cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.first(body),cljs.core.first(args)], 0))], null),cljs.core.rest(body));
} else {
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [tag,cljs.core.first(args)], null),body);
}
} else {
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(func,args);
}
};
var G__41300 = function (var_args){
var args = null;
if (arguments.length > 0) {
var G__41301__i = 0, G__41301__a = new Array(arguments.length -  0);
while (G__41301__i < G__41301__a.length) {G__41301__a[G__41301__i] = arguments[G__41301__i + 0]; ++G__41301__i;}
  args = new cljs.core.IndexedSeq(G__41301__a,0,null);
} 
return G__41300__delegate.call(this,args);};
G__41300.cljs$lang$maxFixedArity = 0;
G__41300.cljs$lang$applyTo = (function (arglist__41302){
var args = cljs.core.seq(arglist__41302);
return G__41300__delegate(args);
});
G__41300.cljs$core$IFn$_invoke$arity$variadic = G__41300__delegate;
return G__41300;
})()
;
});
sablono.core.update_arglists = (function sablono$core$update_arglists(arglists){
var iter__4523__auto__ = (function sablono$core$update_arglists_$_iter__41303(s__41304){
return (new cljs.core.LazySeq(null,(function (){
var s__41304__$1 = s__41304;
while(true){
var temp__5720__auto__ = cljs.core.seq(s__41304__$1);
if(temp__5720__auto__){
var s__41304__$2 = temp__5720__auto__;
if(cljs.core.chunked_seq_QMARK_(s__41304__$2)){
var c__4521__auto__ = cljs.core.chunk_first(s__41304__$2);
var size__4522__auto__ = cljs.core.count(c__4521__auto__);
var b__41306 = cljs.core.chunk_buffer(size__4522__auto__);
if((function (){var i__41305 = (0);
while(true){
if((i__41305 < size__4522__auto__)){
var args = cljs.core._nth.cljs$core$IFn$_invoke$arity$2(c__4521__auto__,i__41305);
cljs.core.chunk_append(b__41306,cljs.core.vec(cljs.core.cons(new cljs.core.Symbol(null,"attr-map?","attr-map?",116307443,null),args)));

var G__41307 = (i__41305 + (1));
i__41305 = G__41307;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__41306),sablono$core$update_arglists_$_iter__41303(cljs.core.chunk_rest(s__41304__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__41306),null);
}
} else {
var args = cljs.core.first(s__41304__$2);
return cljs.core.cons(cljs.core.vec(cljs.core.cons(new cljs.core.Symbol(null,"attr-map?","attr-map?",116307443,null),args)),sablono$core$update_arglists_$_iter__41303(cljs.core.rest(s__41304__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__4523__auto__(arglists);
});
/**
 * Include a list of external stylesheet files.
 */
sablono.core.include_css = (function sablono$core$include_css(var_args){
var args__4736__auto__ = [];
var len__4730__auto___41313 = arguments.length;
var i__4731__auto___41314 = (0);
while(true){
if((i__4731__auto___41314 < len__4730__auto___41313)){
args__4736__auto__.push((arguments[i__4731__auto___41314]));

var G__41315 = (i__4731__auto___41314 + (1));
i__4731__auto___41314 = G__41315;
continue;
} else {
}
break;
}

var argseq__4737__auto__ = ((((0) < args__4736__auto__.length))?(new cljs.core.IndexedSeq(args__4736__auto__.slice((0)),(0),null)):null);
return sablono.core.include_css.cljs$core$IFn$_invoke$arity$variadic(argseq__4737__auto__);
});

sablono.core.include_css.cljs$core$IFn$_invoke$arity$variadic = (function (styles){
var iter__4523__auto__ = (function sablono$core$iter__41309(s__41310){
return (new cljs.core.LazySeq(null,(function (){
var s__41310__$1 = s__41310;
while(true){
var temp__5720__auto__ = cljs.core.seq(s__41310__$1);
if(temp__5720__auto__){
var s__41310__$2 = temp__5720__auto__;
if(cljs.core.chunked_seq_QMARK_(s__41310__$2)){
var c__4521__auto__ = cljs.core.chunk_first(s__41310__$2);
var size__4522__auto__ = cljs.core.count(c__4521__auto__);
var b__41312 = cljs.core.chunk_buffer(size__4522__auto__);
if((function (){var i__41311 = (0);
while(true){
if((i__41311 < size__4522__auto__)){
var style = cljs.core._nth.cljs$core$IFn$_invoke$arity$2(c__4521__auto__,i__41311);
cljs.core.chunk_append(b__41312,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"link","link",-1769163468),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),"text/css",new cljs.core.Keyword(null,"href","href",-793805698),sablono.util.as_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([style], 0)),new cljs.core.Keyword(null,"rel","rel",1378823488),"stylesheet"], null)], null));

var G__41316 = (i__41311 + (1));
i__41311 = G__41316;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__41312),sablono$core$iter__41309(cljs.core.chunk_rest(s__41310__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__41312),null);
}
} else {
var style = cljs.core.first(s__41310__$2);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"link","link",-1769163468),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),"text/css",new cljs.core.Keyword(null,"href","href",-793805698),sablono.util.as_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([style], 0)),new cljs.core.Keyword(null,"rel","rel",1378823488),"stylesheet"], null)], null),sablono$core$iter__41309(cljs.core.rest(s__41310__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__4523__auto__(styles);
});

sablono.core.include_css.cljs$lang$maxFixedArity = (0);

/** @this {Function} */
sablono.core.include_css.cljs$lang$applyTo = (function (seq41308){
var self__4718__auto__ = this;
return self__4718__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq41308));
});

/**
 * Include the JavaScript library at `src`.
 */
sablono.core.include_js = (function sablono$core$include_js(src){
var G__41317 = goog.dom.getDocument().body;
var G__41318 = (function (){var G__41319 = "script";
var G__41320 = ({"src": src});
return goog.dom.createDom(G__41319,G__41320);
})();
return goog.dom.appendChild(G__41317,G__41318);
});
/**
 * Include Facebook's React JavaScript library.
 */
sablono.core.include_react = (function sablono$core$include_react(){
return sablono.core.include_js("http://fb.me/react-0.12.2.js");
});
/**
 * Wraps some content in a HTML hyperlink with the supplied URL.
 */
sablono.core.link_to41321 = (function sablono$core$link_to41321(var_args){
var args__4736__auto__ = [];
var len__4730__auto___41324 = arguments.length;
var i__4731__auto___41325 = (0);
while(true){
if((i__4731__auto___41325 < len__4730__auto___41324)){
args__4736__auto__.push((arguments[i__4731__auto___41325]));

var G__41326 = (i__4731__auto___41325 + (1));
i__4731__auto___41325 = G__41326;
continue;
} else {
}
break;
}

var argseq__4737__auto__ = ((((1) < args__4736__auto__.length))?(new cljs.core.IndexedSeq(args__4736__auto__.slice((1)),(0),null)):null);
return sablono.core.link_to41321.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__4737__auto__);
});

sablono.core.link_to41321.cljs$core$IFn$_invoke$arity$variadic = (function (url,content){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"a","a",-2123407586),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"href","href",-793805698),sablono.util.as_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([url], 0))], null),content], null);
});

sablono.core.link_to41321.cljs$lang$maxFixedArity = (1);

/** @this {Function} */
sablono.core.link_to41321.cljs$lang$applyTo = (function (seq41322){
var G__41323 = cljs.core.first(seq41322);
var seq41322__$1 = cljs.core.next(seq41322);
var self__4717__auto__ = this;
return self__4717__auto__.cljs$core$IFn$_invoke$arity$variadic(G__41323,seq41322__$1);
});


sablono.core.link_to = sablono.core.wrap_attrs(sablono.core.link_to41321);
/**
 * Wraps some content in a HTML hyperlink with the supplied e-mail
 *   address. If no content provided use the e-mail address as content.
 */
sablono.core.mail_to41327 = (function sablono$core$mail_to41327(var_args){
var args__4736__auto__ = [];
var len__4730__auto___41334 = arguments.length;
var i__4731__auto___41335 = (0);
while(true){
if((i__4731__auto___41335 < len__4730__auto___41334)){
args__4736__auto__.push((arguments[i__4731__auto___41335]));

var G__41336 = (i__4731__auto___41335 + (1));
i__4731__auto___41335 = G__41336;
continue;
} else {
}
break;
}

var argseq__4737__auto__ = ((((1) < args__4736__auto__.length))?(new cljs.core.IndexedSeq(args__4736__auto__.slice((1)),(0),null)):null);
return sablono.core.mail_to41327.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__4737__auto__);
});

sablono.core.mail_to41327.cljs$core$IFn$_invoke$arity$variadic = (function (e_mail,p__41330){
var vec__41331 = p__41330;
var content = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__41331,(0),null);
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"a","a",-2123407586),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"href","href",-793805698),["mailto:",cljs.core.str.cljs$core$IFn$_invoke$arity$1(e_mail)].join('')], null),(function (){var or__4131__auto__ = content;
if(cljs.core.truth_(or__4131__auto__)){
return or__4131__auto__;
} else {
return e_mail;
}
})()], null);
});

sablono.core.mail_to41327.cljs$lang$maxFixedArity = (1);

/** @this {Function} */
sablono.core.mail_to41327.cljs$lang$applyTo = (function (seq41328){
var G__41329 = cljs.core.first(seq41328);
var seq41328__$1 = cljs.core.next(seq41328);
var self__4717__auto__ = this;
return self__4717__auto__.cljs$core$IFn$_invoke$arity$variadic(G__41329,seq41328__$1);
});


sablono.core.mail_to = sablono.core.wrap_attrs(sablono.core.mail_to41327);
/**
 * Wrap a collection in an unordered list.
 */
sablono.core.unordered_list41337 = (function sablono$core$unordered_list41337(coll){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ul","ul",-1349521403),(function (){var iter__4523__auto__ = (function sablono$core$unordered_list41337_$_iter__41338(s__41339){
return (new cljs.core.LazySeq(null,(function (){
var s__41339__$1 = s__41339;
while(true){
var temp__5720__auto__ = cljs.core.seq(s__41339__$1);
if(temp__5720__auto__){
var s__41339__$2 = temp__5720__auto__;
if(cljs.core.chunked_seq_QMARK_(s__41339__$2)){
var c__4521__auto__ = cljs.core.chunk_first(s__41339__$2);
var size__4522__auto__ = cljs.core.count(c__4521__auto__);
var b__41341 = cljs.core.chunk_buffer(size__4522__auto__);
if((function (){var i__41340 = (0);
while(true){
if((i__41340 < size__4522__auto__)){
var x = cljs.core._nth.cljs$core$IFn$_invoke$arity$2(c__4521__auto__,i__41340);
cljs.core.chunk_append(b__41341,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"li","li",723558921),x], null));

var G__41342 = (i__41340 + (1));
i__41340 = G__41342;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__41341),sablono$core$unordered_list41337_$_iter__41338(cljs.core.chunk_rest(s__41339__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__41341),null);
}
} else {
var x = cljs.core.first(s__41339__$2);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"li","li",723558921),x], null),sablono$core$unordered_list41337_$_iter__41338(cljs.core.rest(s__41339__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__4523__auto__(coll);
})()], null);
});

sablono.core.unordered_list = sablono.core.wrap_attrs(sablono.core.unordered_list41337);
/**
 * Wrap a collection in an ordered list.
 */
sablono.core.ordered_list41343 = (function sablono$core$ordered_list41343(coll){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ol","ol",932524051),(function (){var iter__4523__auto__ = (function sablono$core$ordered_list41343_$_iter__41344(s__41345){
return (new cljs.core.LazySeq(null,(function (){
var s__41345__$1 = s__41345;
while(true){
var temp__5720__auto__ = cljs.core.seq(s__41345__$1);
if(temp__5720__auto__){
var s__41345__$2 = temp__5720__auto__;
if(cljs.core.chunked_seq_QMARK_(s__41345__$2)){
var c__4521__auto__ = cljs.core.chunk_first(s__41345__$2);
var size__4522__auto__ = cljs.core.count(c__4521__auto__);
var b__41347 = cljs.core.chunk_buffer(size__4522__auto__);
if((function (){var i__41346 = (0);
while(true){
if((i__41346 < size__4522__auto__)){
var x = cljs.core._nth.cljs$core$IFn$_invoke$arity$2(c__4521__auto__,i__41346);
cljs.core.chunk_append(b__41347,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"li","li",723558921),x], null));

var G__41348 = (i__41346 + (1));
i__41346 = G__41348;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__41347),sablono$core$ordered_list41343_$_iter__41344(cljs.core.chunk_rest(s__41345__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__41347),null);
}
} else {
var x = cljs.core.first(s__41345__$2);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"li","li",723558921),x], null),sablono$core$ordered_list41343_$_iter__41344(cljs.core.rest(s__41345__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__4523__auto__(coll);
})()], null);
});

sablono.core.ordered_list = sablono.core.wrap_attrs(sablono.core.ordered_list41343);
/**
 * Create an image element.
 */
sablono.core.image41349 = (function sablono$core$image41349(var_args){
var G__41351 = arguments.length;
switch (G__41351) {
case 1:
return sablono.core.image41349.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return sablono.core.image41349.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

sablono.core.image41349.cljs$core$IFn$_invoke$arity$1 = (function (src){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"img","img",1442687358),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"src","src",-1651076051),sablono.util.as_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([src], 0))], null)], null);
});

sablono.core.image41349.cljs$core$IFn$_invoke$arity$2 = (function (src,alt){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"img","img",1442687358),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"src","src",-1651076051),sablono.util.as_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([src], 0)),new cljs.core.Keyword(null,"alt","alt",-3214426),alt], null)], null);
});

sablono.core.image41349.cljs$lang$maxFixedArity = 2;


sablono.core.image = sablono.core.wrap_attrs(sablono.core.image41349);
sablono.core._STAR_group_STAR_ = cljs.core.PersistentVector.EMPTY;
/**
 * Create a field name from the supplied argument the current field group.
 */
sablono.core.make_name = (function sablono$core$make_name(name){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$2((function (p1__41353_SHARP_,p2__41354_SHARP_){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__41353_SHARP_),"[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(p2__41354_SHARP_),"]"].join('');
}),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(sablono.core._STAR_group_STAR_,sablono.util.as_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([name], 0))));
});
/**
 * Create a field id from the supplied argument and current field group.
 */
sablono.core.make_id = (function sablono$core$make_id(name){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$2((function (p1__41355_SHARP_,p2__41356_SHARP_){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__41355_SHARP_),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(p2__41356_SHARP_)].join('');
}),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(sablono.core._STAR_group_STAR_,sablono.util.as_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([name], 0))));
});
/**
 * Creates a new <input> element.
 */
sablono.core.input_field_STAR_ = (function sablono$core$input_field_STAR_(var_args){
var G__41358 = arguments.length;
switch (G__41358) {
case 2:
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$2 = (function (type,name){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"input","input",556931961),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),type,new cljs.core.Keyword(null,"name","name",1843675177),sablono.core.make_name(name),new cljs.core.Keyword(null,"id","id",-1388402092),sablono.core.make_id(name)], null)], null);
});

sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$3 = (function (type,name,value){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"input","input",556931961),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),type,new cljs.core.Keyword(null,"name","name",1843675177),sablono.core.make_name(name),new cljs.core.Keyword(null,"id","id",-1388402092),sablono.core.make_id(name),new cljs.core.Keyword(null,"value","value",305978217),(function (){var or__4131__auto__ = value;
if(cljs.core.truth_(or__4131__auto__)){
return or__4131__auto__;
} else {
return undefined;
}
})()], null)], null);
});

sablono.core.input_field_STAR_.cljs$lang$maxFixedArity = 3;

/**
 * Creates a color input field.
 */
sablono.core.color_field41360 = (function sablono$core$color_field41360(var_args){
var G__41362 = arguments.length;
switch (G__41362) {
case 1:
return sablono.core.color_field41360.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return sablono.core.color_field41360.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

sablono.core.color_field41360.cljs$core$IFn$_invoke$arity$1 = (function (name__41287__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$2(cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"color","color",-1642760596,null)),name__41287__auto__);
});

sablono.core.color_field41360.cljs$core$IFn$_invoke$arity$2 = (function (name__41287__auto__,value__41288__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$3(cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"color","color",-1642760596,null)),name__41287__auto__,value__41288__auto__);
});

sablono.core.color_field41360.cljs$lang$maxFixedArity = 2;


sablono.core.color_field = sablono.core.wrap_attrs(sablono.core.color_field41360);

/**
 * Creates a date input field.
 */
sablono.core.date_field41363 = (function sablono$core$date_field41363(var_args){
var G__41365 = arguments.length;
switch (G__41365) {
case 1:
return sablono.core.date_field41363.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return sablono.core.date_field41363.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

sablono.core.date_field41363.cljs$core$IFn$_invoke$arity$1 = (function (name__41287__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$2(cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"date","date",177097065,null)),name__41287__auto__);
});

sablono.core.date_field41363.cljs$core$IFn$_invoke$arity$2 = (function (name__41287__auto__,value__41288__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$3(cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"date","date",177097065,null)),name__41287__auto__,value__41288__auto__);
});

sablono.core.date_field41363.cljs$lang$maxFixedArity = 2;


sablono.core.date_field = sablono.core.wrap_attrs(sablono.core.date_field41363);

/**
 * Creates a datetime input field.
 */
sablono.core.datetime_field41366 = (function sablono$core$datetime_field41366(var_args){
var G__41368 = arguments.length;
switch (G__41368) {
case 1:
return sablono.core.datetime_field41366.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return sablono.core.datetime_field41366.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

sablono.core.datetime_field41366.cljs$core$IFn$_invoke$arity$1 = (function (name__41287__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$2(cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"datetime","datetime",2135207229,null)),name__41287__auto__);
});

sablono.core.datetime_field41366.cljs$core$IFn$_invoke$arity$2 = (function (name__41287__auto__,value__41288__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$3(cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"datetime","datetime",2135207229,null)),name__41287__auto__,value__41288__auto__);
});

sablono.core.datetime_field41366.cljs$lang$maxFixedArity = 2;


sablono.core.datetime_field = sablono.core.wrap_attrs(sablono.core.datetime_field41366);

/**
 * Creates a datetime-local input field.
 */
sablono.core.datetime_local_field41369 = (function sablono$core$datetime_local_field41369(var_args){
var G__41371 = arguments.length;
switch (G__41371) {
case 1:
return sablono.core.datetime_local_field41369.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return sablono.core.datetime_local_field41369.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

sablono.core.datetime_local_field41369.cljs$core$IFn$_invoke$arity$1 = (function (name__41287__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$2(cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"datetime-local","datetime-local",-507312697,null)),name__41287__auto__);
});

sablono.core.datetime_local_field41369.cljs$core$IFn$_invoke$arity$2 = (function (name__41287__auto__,value__41288__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$3(cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"datetime-local","datetime-local",-507312697,null)),name__41287__auto__,value__41288__auto__);
});

sablono.core.datetime_local_field41369.cljs$lang$maxFixedArity = 2;


sablono.core.datetime_local_field = sablono.core.wrap_attrs(sablono.core.datetime_local_field41369);

/**
 * Creates a email input field.
 */
sablono.core.email_field41372 = (function sablono$core$email_field41372(var_args){
var G__41374 = arguments.length;
switch (G__41374) {
case 1:
return sablono.core.email_field41372.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return sablono.core.email_field41372.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

sablono.core.email_field41372.cljs$core$IFn$_invoke$arity$1 = (function (name__41287__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$2(cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"email","email",-1238619063,null)),name__41287__auto__);
});

sablono.core.email_field41372.cljs$core$IFn$_invoke$arity$2 = (function (name__41287__auto__,value__41288__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$3(cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"email","email",-1238619063,null)),name__41287__auto__,value__41288__auto__);
});

sablono.core.email_field41372.cljs$lang$maxFixedArity = 2;


sablono.core.email_field = sablono.core.wrap_attrs(sablono.core.email_field41372);

/**
 * Creates a file input field.
 */
sablono.core.file_field41375 = (function sablono$core$file_field41375(var_args){
var G__41377 = arguments.length;
switch (G__41377) {
case 1:
return sablono.core.file_field41375.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return sablono.core.file_field41375.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

sablono.core.file_field41375.cljs$core$IFn$_invoke$arity$1 = (function (name__41287__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$2(cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"file","file",370885649,null)),name__41287__auto__);
});

sablono.core.file_field41375.cljs$core$IFn$_invoke$arity$2 = (function (name__41287__auto__,value__41288__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$3(cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"file","file",370885649,null)),name__41287__auto__,value__41288__auto__);
});

sablono.core.file_field41375.cljs$lang$maxFixedArity = 2;


sablono.core.file_field = sablono.core.wrap_attrs(sablono.core.file_field41375);

/**
 * Creates a hidden input field.
 */
sablono.core.hidden_field41378 = (function sablono$core$hidden_field41378(var_args){
var G__41380 = arguments.length;
switch (G__41380) {
case 1:
return sablono.core.hidden_field41378.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return sablono.core.hidden_field41378.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

sablono.core.hidden_field41378.cljs$core$IFn$_invoke$arity$1 = (function (name__41287__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$2(cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"hidden","hidden",1328025435,null)),name__41287__auto__);
});

sablono.core.hidden_field41378.cljs$core$IFn$_invoke$arity$2 = (function (name__41287__auto__,value__41288__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$3(cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"hidden","hidden",1328025435,null)),name__41287__auto__,value__41288__auto__);
});

sablono.core.hidden_field41378.cljs$lang$maxFixedArity = 2;


sablono.core.hidden_field = sablono.core.wrap_attrs(sablono.core.hidden_field41378);

/**
 * Creates a month input field.
 */
sablono.core.month_field41381 = (function sablono$core$month_field41381(var_args){
var G__41383 = arguments.length;
switch (G__41383) {
case 1:
return sablono.core.month_field41381.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return sablono.core.month_field41381.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

sablono.core.month_field41381.cljs$core$IFn$_invoke$arity$1 = (function (name__41287__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$2(cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"month","month",-319717006,null)),name__41287__auto__);
});

sablono.core.month_field41381.cljs$core$IFn$_invoke$arity$2 = (function (name__41287__auto__,value__41288__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$3(cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"month","month",-319717006,null)),name__41287__auto__,value__41288__auto__);
});

sablono.core.month_field41381.cljs$lang$maxFixedArity = 2;


sablono.core.month_field = sablono.core.wrap_attrs(sablono.core.month_field41381);

/**
 * Creates a number input field.
 */
sablono.core.number_field41384 = (function sablono$core$number_field41384(var_args){
var G__41386 = arguments.length;
switch (G__41386) {
case 1:
return sablono.core.number_field41384.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return sablono.core.number_field41384.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

sablono.core.number_field41384.cljs$core$IFn$_invoke$arity$1 = (function (name__41287__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$2(cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"number","number",-1084057331,null)),name__41287__auto__);
});

sablono.core.number_field41384.cljs$core$IFn$_invoke$arity$2 = (function (name__41287__auto__,value__41288__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$3(cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"number","number",-1084057331,null)),name__41287__auto__,value__41288__auto__);
});

sablono.core.number_field41384.cljs$lang$maxFixedArity = 2;


sablono.core.number_field = sablono.core.wrap_attrs(sablono.core.number_field41384);

/**
 * Creates a password input field.
 */
sablono.core.password_field41387 = (function sablono$core$password_field41387(var_args){
var G__41389 = arguments.length;
switch (G__41389) {
case 1:
return sablono.core.password_field41387.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return sablono.core.password_field41387.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

sablono.core.password_field41387.cljs$core$IFn$_invoke$arity$1 = (function (name__41287__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$2(cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"password","password",2057553998,null)),name__41287__auto__);
});

sablono.core.password_field41387.cljs$core$IFn$_invoke$arity$2 = (function (name__41287__auto__,value__41288__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$3(cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"password","password",2057553998,null)),name__41287__auto__,value__41288__auto__);
});

sablono.core.password_field41387.cljs$lang$maxFixedArity = 2;


sablono.core.password_field = sablono.core.wrap_attrs(sablono.core.password_field41387);

/**
 * Creates a range input field.
 */
sablono.core.range_field41390 = (function sablono$core$range_field41390(var_args){
var G__41392 = arguments.length;
switch (G__41392) {
case 1:
return sablono.core.range_field41390.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return sablono.core.range_field41390.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

sablono.core.range_field41390.cljs$core$IFn$_invoke$arity$1 = (function (name__41287__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$2(cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"range","range",-1014743483,null)),name__41287__auto__);
});

sablono.core.range_field41390.cljs$core$IFn$_invoke$arity$2 = (function (name__41287__auto__,value__41288__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$3(cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"range","range",-1014743483,null)),name__41287__auto__,value__41288__auto__);
});

sablono.core.range_field41390.cljs$lang$maxFixedArity = 2;


sablono.core.range_field = sablono.core.wrap_attrs(sablono.core.range_field41390);

/**
 * Creates a search input field.
 */
sablono.core.search_field41393 = (function sablono$core$search_field41393(var_args){
var G__41395 = arguments.length;
switch (G__41395) {
case 1:
return sablono.core.search_field41393.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return sablono.core.search_field41393.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

sablono.core.search_field41393.cljs$core$IFn$_invoke$arity$1 = (function (name__41287__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$2(cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"search","search",-1089495947,null)),name__41287__auto__);
});

sablono.core.search_field41393.cljs$core$IFn$_invoke$arity$2 = (function (name__41287__auto__,value__41288__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$3(cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"search","search",-1089495947,null)),name__41287__auto__,value__41288__auto__);
});

sablono.core.search_field41393.cljs$lang$maxFixedArity = 2;


sablono.core.search_field = sablono.core.wrap_attrs(sablono.core.search_field41393);

/**
 * Creates a tel input field.
 */
sablono.core.tel_field41396 = (function sablono$core$tel_field41396(var_args){
var G__41398 = arguments.length;
switch (G__41398) {
case 1:
return sablono.core.tel_field41396.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return sablono.core.tel_field41396.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

sablono.core.tel_field41396.cljs$core$IFn$_invoke$arity$1 = (function (name__41287__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$2(cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"tel","tel",1864669686,null)),name__41287__auto__);
});

sablono.core.tel_field41396.cljs$core$IFn$_invoke$arity$2 = (function (name__41287__auto__,value__41288__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$3(cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"tel","tel",1864669686,null)),name__41287__auto__,value__41288__auto__);
});

sablono.core.tel_field41396.cljs$lang$maxFixedArity = 2;


sablono.core.tel_field = sablono.core.wrap_attrs(sablono.core.tel_field41396);

/**
 * Creates a text input field.
 */
sablono.core.text_field41399 = (function sablono$core$text_field41399(var_args){
var G__41401 = arguments.length;
switch (G__41401) {
case 1:
return sablono.core.text_field41399.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return sablono.core.text_field41399.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

sablono.core.text_field41399.cljs$core$IFn$_invoke$arity$1 = (function (name__41287__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$2(cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"text","text",-150030170,null)),name__41287__auto__);
});

sablono.core.text_field41399.cljs$core$IFn$_invoke$arity$2 = (function (name__41287__auto__,value__41288__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$3(cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"text","text",-150030170,null)),name__41287__auto__,value__41288__auto__);
});

sablono.core.text_field41399.cljs$lang$maxFixedArity = 2;


sablono.core.text_field = sablono.core.wrap_attrs(sablono.core.text_field41399);

/**
 * Creates a time input field.
 */
sablono.core.time_field41402 = (function sablono$core$time_field41402(var_args){
var G__41404 = arguments.length;
switch (G__41404) {
case 1:
return sablono.core.time_field41402.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return sablono.core.time_field41402.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

sablono.core.time_field41402.cljs$core$IFn$_invoke$arity$1 = (function (name__41287__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$2(cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"time","time",-1268547887,null)),name__41287__auto__);
});

sablono.core.time_field41402.cljs$core$IFn$_invoke$arity$2 = (function (name__41287__auto__,value__41288__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$3(cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"time","time",-1268547887,null)),name__41287__auto__,value__41288__auto__);
});

sablono.core.time_field41402.cljs$lang$maxFixedArity = 2;


sablono.core.time_field = sablono.core.wrap_attrs(sablono.core.time_field41402);

/**
 * Creates a url input field.
 */
sablono.core.url_field41405 = (function sablono$core$url_field41405(var_args){
var G__41407 = arguments.length;
switch (G__41407) {
case 1:
return sablono.core.url_field41405.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return sablono.core.url_field41405.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

sablono.core.url_field41405.cljs$core$IFn$_invoke$arity$1 = (function (name__41287__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$2(cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"url","url",1916828573,null)),name__41287__auto__);
});

sablono.core.url_field41405.cljs$core$IFn$_invoke$arity$2 = (function (name__41287__auto__,value__41288__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$3(cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"url","url",1916828573,null)),name__41287__auto__,value__41288__auto__);
});

sablono.core.url_field41405.cljs$lang$maxFixedArity = 2;


sablono.core.url_field = sablono.core.wrap_attrs(sablono.core.url_field41405);

/**
 * Creates a week input field.
 */
sablono.core.week_field41408 = (function sablono$core$week_field41408(var_args){
var G__41410 = arguments.length;
switch (G__41410) {
case 1:
return sablono.core.week_field41408.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return sablono.core.week_field41408.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

sablono.core.week_field41408.cljs$core$IFn$_invoke$arity$1 = (function (name__41287__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$2(cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"week","week",314058249,null)),name__41287__auto__);
});

sablono.core.week_field41408.cljs$core$IFn$_invoke$arity$2 = (function (name__41287__auto__,value__41288__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$3(cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"week","week",314058249,null)),name__41287__auto__,value__41288__auto__);
});

sablono.core.week_field41408.cljs$lang$maxFixedArity = 2;


sablono.core.week_field = sablono.core.wrap_attrs(sablono.core.week_field41408);
sablono.core.file_upload = sablono.core.file_field;
/**
 * Creates a check box.
 */
sablono.core.check_box41428 = (function sablono$core$check_box41428(var_args){
var G__41430 = arguments.length;
switch (G__41430) {
case 1:
return sablono.core.check_box41428.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return sablono.core.check_box41428.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return sablono.core.check_box41428.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

sablono.core.check_box41428.cljs$core$IFn$_invoke$arity$1 = (function (name){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"input","input",556931961),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),"checkbox",new cljs.core.Keyword(null,"name","name",1843675177),sablono.core.make_name(name),new cljs.core.Keyword(null,"id","id",-1388402092),sablono.core.make_id(name)], null)], null);
});

sablono.core.check_box41428.cljs$core$IFn$_invoke$arity$2 = (function (name,checked_QMARK_){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"input","input",556931961),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"checkbox",new cljs.core.Keyword(null,"name","name",1843675177),sablono.core.make_name(name),new cljs.core.Keyword(null,"id","id",-1388402092),sablono.core.make_id(name),new cljs.core.Keyword(null,"checked","checked",-50955819),checked_QMARK_], null)], null);
});

sablono.core.check_box41428.cljs$core$IFn$_invoke$arity$3 = (function (name,checked_QMARK_,value){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"input","input",556931961),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),"checkbox",new cljs.core.Keyword(null,"name","name",1843675177),sablono.core.make_name(name),new cljs.core.Keyword(null,"id","id",-1388402092),sablono.core.make_id(name),new cljs.core.Keyword(null,"value","value",305978217),value,new cljs.core.Keyword(null,"checked","checked",-50955819),checked_QMARK_], null)], null);
});

sablono.core.check_box41428.cljs$lang$maxFixedArity = 3;


sablono.core.check_box = sablono.core.wrap_attrs(sablono.core.check_box41428);
/**
 * Creates a radio button.
 */
sablono.core.radio_button41432 = (function sablono$core$radio_button41432(var_args){
var G__41434 = arguments.length;
switch (G__41434) {
case 1:
return sablono.core.radio_button41432.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return sablono.core.radio_button41432.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return sablono.core.radio_button41432.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

sablono.core.radio_button41432.cljs$core$IFn$_invoke$arity$1 = (function (group){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"input","input",556931961),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),"radio",new cljs.core.Keyword(null,"name","name",1843675177),sablono.core.make_name(group),new cljs.core.Keyword(null,"id","id",-1388402092),sablono.core.make_id(sablono.util.as_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([group], 0)))], null)], null);
});

sablono.core.radio_button41432.cljs$core$IFn$_invoke$arity$2 = (function (group,checked_QMARK_){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"input","input",556931961),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"radio",new cljs.core.Keyword(null,"name","name",1843675177),sablono.core.make_name(group),new cljs.core.Keyword(null,"id","id",-1388402092),sablono.core.make_id(sablono.util.as_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([group], 0))),new cljs.core.Keyword(null,"checked","checked",-50955819),checked_QMARK_], null)], null);
});

sablono.core.radio_button41432.cljs$core$IFn$_invoke$arity$3 = (function (group,checked_QMARK_,value){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"input","input",556931961),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),"radio",new cljs.core.Keyword(null,"name","name",1843675177),sablono.core.make_name(group),new cljs.core.Keyword(null,"id","id",-1388402092),sablono.core.make_id([cljs.core.str.cljs$core$IFn$_invoke$arity$1(sablono.util.as_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([group], 0))),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(sablono.util.as_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([value], 0)))].join('')),new cljs.core.Keyword(null,"value","value",305978217),value,new cljs.core.Keyword(null,"checked","checked",-50955819),checked_QMARK_], null)], null);
});

sablono.core.radio_button41432.cljs$lang$maxFixedArity = 3;


sablono.core.radio_button = sablono.core.wrap_attrs(sablono.core.radio_button41432);
sablono.core.hash_key = (function sablono$core$hash_key(x){
var G__41436 = cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([x], 0));
return goog.string.hashCode(G__41436);
});
/**
 * Creates a seq of option tags from a collection.
 */
sablono.core.select_options41437 = (function sablono$core$select_options41437(coll){
var iter__4523__auto__ = (function sablono$core$select_options41437_$_iter__41438(s__41439){
return (new cljs.core.LazySeq(null,(function (){
var s__41439__$1 = s__41439;
while(true){
var temp__5720__auto__ = cljs.core.seq(s__41439__$1);
if(temp__5720__auto__){
var s__41439__$2 = temp__5720__auto__;
if(cljs.core.chunked_seq_QMARK_(s__41439__$2)){
var c__4521__auto__ = cljs.core.chunk_first(s__41439__$2);
var size__4522__auto__ = cljs.core.count(c__4521__auto__);
var b__41441 = cljs.core.chunk_buffer(size__4522__auto__);
if((function (){var i__41440 = (0);
while(true){
if((i__41440 < size__4522__auto__)){
var x = cljs.core._nth.cljs$core$IFn$_invoke$arity$2(c__4521__auto__,i__41440);
cljs.core.chunk_append(b__41441,((cljs.core.sequential_QMARK_(x))?(function (){var vec__41442 = x;
var text = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__41442,(0),null);
var val = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__41442,(1),null);
var disabled_QMARK_ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__41442,(2),null);
var disabled_QMARK___$1 = cljs.core.boolean$(disabled_QMARK_);
if(cljs.core.sequential_QMARK_(val)){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"optgroup","optgroup",1738282218),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"key","key",-1516042587),sablono.core.hash_key(text),new cljs.core.Keyword(null,"label","label",1718410804),text], null),(sablono.core.select_options41437.cljs$core$IFn$_invoke$arity$1 ? sablono.core.select_options41437.cljs$core$IFn$_invoke$arity$1(val) : sablono.core.select_options41437.call(null,val))], null);
} else {
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"disabled","disabled",-1529784218),disabled_QMARK___$1,new cljs.core.Keyword(null,"key","key",-1516042587),sablono.core.hash_key(val),new cljs.core.Keyword(null,"value","value",305978217),val], null),text], null);
}
})():new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"key","key",-1516042587),sablono.core.hash_key(x),new cljs.core.Keyword(null,"value","value",305978217),x], null),x], null)));

var G__41448 = (i__41440 + (1));
i__41440 = G__41448;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__41441),sablono$core$select_options41437_$_iter__41438(cljs.core.chunk_rest(s__41439__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__41441),null);
}
} else {
var x = cljs.core.first(s__41439__$2);
return cljs.core.cons(((cljs.core.sequential_QMARK_(x))?(function (){var vec__41445 = x;
var text = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__41445,(0),null);
var val = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__41445,(1),null);
var disabled_QMARK_ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__41445,(2),null);
var disabled_QMARK___$1 = cljs.core.boolean$(disabled_QMARK_);
if(cljs.core.sequential_QMARK_(val)){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"optgroup","optgroup",1738282218),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"key","key",-1516042587),sablono.core.hash_key(text),new cljs.core.Keyword(null,"label","label",1718410804),text], null),(sablono.core.select_options41437.cljs$core$IFn$_invoke$arity$1 ? sablono.core.select_options41437.cljs$core$IFn$_invoke$arity$1(val) : sablono.core.select_options41437.call(null,val))], null);
} else {
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"disabled","disabled",-1529784218),disabled_QMARK___$1,new cljs.core.Keyword(null,"key","key",-1516042587),sablono.core.hash_key(val),new cljs.core.Keyword(null,"value","value",305978217),val], null),text], null);
}
})():new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"key","key",-1516042587),sablono.core.hash_key(x),new cljs.core.Keyword(null,"value","value",305978217),x], null),x], null)),sablono$core$select_options41437_$_iter__41438(cljs.core.rest(s__41439__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__4523__auto__(coll);
});

sablono.core.select_options = sablono.core.wrap_attrs(sablono.core.select_options41437);
/**
 * Creates a drop-down box using the <select> tag.
 */
sablono.core.drop_down41449 = (function sablono$core$drop_down41449(var_args){
var G__41451 = arguments.length;
switch (G__41451) {
case 2:
return sablono.core.drop_down41449.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return sablono.core.drop_down41449.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

sablono.core.drop_down41449.cljs$core$IFn$_invoke$arity$2 = (function (name,options){
return sablono.core.drop_down41449.cljs$core$IFn$_invoke$arity$3(name,options,null);
});

sablono.core.drop_down41449.cljs$core$IFn$_invoke$arity$3 = (function (name,options,selected){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"select","select",1147833503),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),sablono.core.make_name(name),new cljs.core.Keyword(null,"id","id",-1388402092),sablono.core.make_id(name)], null),(sablono.core.select_options.cljs$core$IFn$_invoke$arity$2 ? sablono.core.select_options.cljs$core$IFn$_invoke$arity$2(options,selected) : sablono.core.select_options.call(null,options,selected))], null);
});

sablono.core.drop_down41449.cljs$lang$maxFixedArity = 3;


sablono.core.drop_down = sablono.core.wrap_attrs(sablono.core.drop_down41449);
/**
 * Creates a text area element.
 */
sablono.core.text_area41453 = (function sablono$core$text_area41453(var_args){
var G__41455 = arguments.length;
switch (G__41455) {
case 1:
return sablono.core.text_area41453.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return sablono.core.text_area41453.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

sablono.core.text_area41453.cljs$core$IFn$_invoke$arity$1 = (function (name){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"textarea","textarea",-650375824),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),sablono.core.make_name(name),new cljs.core.Keyword(null,"id","id",-1388402092),sablono.core.make_id(name)], null)], null);
});

sablono.core.text_area41453.cljs$core$IFn$_invoke$arity$2 = (function (name,value){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"textarea","textarea",-650375824),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"name","name",1843675177),sablono.core.make_name(name),new cljs.core.Keyword(null,"id","id",-1388402092),sablono.core.make_id(name),new cljs.core.Keyword(null,"value","value",305978217),(function (){var or__4131__auto__ = value;
if(cljs.core.truth_(or__4131__auto__)){
return or__4131__auto__;
} else {
return undefined;
}
})()], null)], null);
});

sablono.core.text_area41453.cljs$lang$maxFixedArity = 2;


sablono.core.text_area = sablono.core.wrap_attrs(sablono.core.text_area41453);
/**
 * Creates a label for an input field with the supplied name.
 */
sablono.core.label41457 = (function sablono$core$label41457(name,text){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"htmlFor","htmlFor",-1050291720),sablono.core.make_id(name)], null),text], null);
});

sablono.core.label = sablono.core.wrap_attrs(sablono.core.label41457);
/**
 * Creates a submit button.
 */
sablono.core.submit_button41458 = (function sablono$core$submit_button41458(text){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"input","input",556931961),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),"submit",new cljs.core.Keyword(null,"value","value",305978217),text], null)], null);
});

sablono.core.submit_button = sablono.core.wrap_attrs(sablono.core.submit_button41458);
/**
 * Creates a form reset button.
 */
sablono.core.reset_button41459 = (function sablono$core$reset_button41459(text){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"input","input",556931961),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),"reset",new cljs.core.Keyword(null,"value","value",305978217),text], null)], null);
});

sablono.core.reset_button = sablono.core.wrap_attrs(sablono.core.reset_button41459);
/**
 * Create a form that points to a particular method and route.
 *   e.g. (form-to [:put "/post"]
 *       ...)
 */
sablono.core.form_to41460 = (function sablono$core$form_to41460(var_args){
var args__4736__auto__ = [];
var len__4730__auto___41470 = arguments.length;
var i__4731__auto___41471 = (0);
while(true){
if((i__4731__auto___41471 < len__4730__auto___41470)){
args__4736__auto__.push((arguments[i__4731__auto___41471]));

var G__41472 = (i__4731__auto___41471 + (1));
i__4731__auto___41471 = G__41472;
continue;
} else {
}
break;
}

var argseq__4737__auto__ = ((((1) < args__4736__auto__.length))?(new cljs.core.IndexedSeq(args__4736__auto__.slice((1)),(0),null)):null);
return sablono.core.form_to41460.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__4737__auto__);
});

sablono.core.form_to41460.cljs$core$IFn$_invoke$arity$variadic = (function (p__41463,body){
var vec__41464 = p__41463;
var method = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__41464,(0),null);
var action = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__41464,(1),null);
var method_str = clojure.string.upper_case(cljs.core.name(method));
var action_uri = sablono.util.to_uri(action);
return cljs.core.vec(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(((cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"get","get",1683182755),null,new cljs.core.Keyword(null,"post","post",269697687),null], null), null),method))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"form","form",-1624062471),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"method","method",55703592),method_str,new cljs.core.Keyword(null,"action","action",-811238024),action_uri], null)], null):new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"form","form",-1624062471),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"method","method",55703592),"POST",new cljs.core.Keyword(null,"action","action",-811238024),action_uri], null),(function (){var G__41467 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),(3735928559)], null);
var G__41468 = "_method";
var G__41469 = method_str;
return (sablono.core.hidden_field.cljs$core$IFn$_invoke$arity$3 ? sablono.core.hidden_field.cljs$core$IFn$_invoke$arity$3(G__41467,G__41468,G__41469) : sablono.core.hidden_field.call(null,G__41467,G__41468,G__41469));
})()], null)),body));
});

sablono.core.form_to41460.cljs$lang$maxFixedArity = (1);

/** @this {Function} */
sablono.core.form_to41460.cljs$lang$applyTo = (function (seq41461){
var G__41462 = cljs.core.first(seq41461);
var seq41461__$1 = cljs.core.next(seq41461);
var self__4717__auto__ = this;
return self__4717__auto__.cljs$core$IFn$_invoke$arity$variadic(G__41462,seq41461__$1);
});


sablono.core.form_to = sablono.core.wrap_attrs(sablono.core.form_to41460);
