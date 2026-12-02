// Compiled by ClojureScript 1.10.520 {:static-fns true}
goog.provide('site.pages.front');
goog.require('cljs.core');
goog.require('rum.core');
goog.require('site.utils');
site.pages.front.socials = new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"hn","hn",-2035355300),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["hn","https://news.ycombinator.com/threads?id=invalidOrTaken"], null),new cljs.core.Keyword(null,"twitter","twitter",-589267671),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["twitter","https://twitter.com/DanBell"], null),new cljs.core.Keyword(null,"github","github",567794498),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["github","https://github.com/invaliduser/"], null),new cljs.core.Keyword(null,"serious-blog","serious-blog",1818039814),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["blog","https://thecobraeffect.blogspot.com"], null),new cljs.core.Keyword(null,"tao","tao",-186857782),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["overwatch/sc2/hots","https://calmongames.wordpress.com"], null)], null);
site.pages.front.socials_snippet = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),(function (){var iter__4523__auto__ = (function site$pages$front$iter__44694(s__44695){
return (new cljs.core.LazySeq(null,(function (){
var s__44695__$1 = s__44695;
while(true){
var temp__5720__auto__ = cljs.core.seq(s__44695__$1);
if(temp__5720__auto__){
var s__44695__$2 = temp__5720__auto__;
if(cljs.core.chunked_seq_QMARK_(s__44695__$2)){
var c__4521__auto__ = cljs.core.chunk_first(s__44695__$2);
var size__4522__auto__ = cljs.core.count(c__4521__auto__);
var b__44697 = cljs.core.chunk_buffer(size__4522__auto__);
if((function (){var i__44696 = (0);
while(true){
if((i__44696 < size__4522__auto__)){
var vec__44698 = cljs.core._nth.cljs$core$IFn$_invoke$arity$2(c__4521__auto__,i__44696);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44698,(0),null);
var vec__44701 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44698,(1),null);
var s = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44701,(0),null);
var a = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44701,(1),null);
cljs.core.chunk_append(b__44697,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),k], null)," ",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"a","a",-2123407586),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"href","href",-793805698),a], null),s], null)], null));

var G__44710 = (i__44696 + (1));
i__44696 = G__44710;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__44697),site$pages$front$iter__44694(cljs.core.chunk_rest(s__44695__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__44697),null);
}
} else {
var vec__44704 = cljs.core.first(s__44695__$2);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44704,(0),null);
var vec__44707 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44704,(1),null);
var s = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44707,(0),null);
var a = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44707,(1),null);
return cljs.core.cons(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),k], null)," ",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"a","a",-2123407586),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"href","href",-793805698),a], null),s], null)], null),site$pages$front$iter__44694(cljs.core.rest(s__44695__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__4523__auto__(site.pages.front.socials);
})()], null);
site.pages.front.byline = site.utils.mth("software guy (clojure).  likes: abstraction, clarity.  dislikes: local maxima, [Moloch](https://web.archive.org/web/20200618191519/https://slatestarcodex.com/2014/07/30/meditations-on-moloch/)");
site.pages.front.intro = new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),site.pages.front.socials_snippet,site.pages.front.byline], null);
site.pages.front.splash = rum.core.build_defc((function (){
var attrs44711 = site.pages.front.intro;
return cljs.core.apply.cljs$core$IFn$_invoke$arity$4(React.createElement,"div",((cljs.core.map_QMARK_(attrs44711))?sablono.interpreter.attributes(attrs44711):null),((cljs.core.map_QMARK_(attrs44711))?null:new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [sablono.interpreter.interpret(attrs44711)], null)));
}),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [rum.core.static$], null),"splash");
