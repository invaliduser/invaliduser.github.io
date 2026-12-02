// Compiled by ClojureScript 1.10.520 {:static-fns true}
goog.provide('markdown.core');
goog.require('cljs.core');
goog.require('markdown.common');
goog.require('markdown.links');
goog.require('markdown.transformers');
markdown.core.init_transformer = (function markdown$core$init_transformer(p__31750){
var map__31751 = p__31750;
var map__31751__$1 = (((((!((map__31751 == null))))?(((((map__31751.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__31751.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__31751):map__31751);
var replacement_transformers = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31751__$1,new cljs.core.Keyword(null,"replacement-transformers","replacement-transformers",-2028552897));
var custom_transformers = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31751__$1,new cljs.core.Keyword(null,"custom-transformers","custom-transformers",1440601790));
var inhibit_separator = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31751__$1,new cljs.core.Keyword(null,"inhibit-separator","inhibit-separator",1268116222));
return ((function (map__31751,map__31751__$1,replacement_transformers,custom_transformers,inhibit_separator){
return (function (html,line,next_line,state){
var _STAR_inhibit_separator_STAR__orig_val__31753 = markdown.common._STAR_inhibit_separator_STAR_;
var _STAR_inhibit_separator_STAR__temp_val__31754 = inhibit_separator;
markdown.common._STAR_inhibit_separator_STAR_ = _STAR_inhibit_separator_STAR__temp_val__31754;

try{var vec__31755 = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(((function (_STAR_inhibit_separator_STAR__orig_val__31753,_STAR_inhibit_separator_STAR__temp_val__31754,map__31751,map__31751__$1,replacement_transformers,custom_transformers,inhibit_separator){
return (function (p__31758,transformer){
var vec__31759 = p__31758;
var text = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__31759,(0),null);
var state__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__31759,(1),null);
var G__31762 = text;
var G__31763 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(state__$1,new cljs.core.Keyword(null,"next-line","next-line",-1187000287),next_line);
return (transformer.cljs$core$IFn$_invoke$arity$2 ? transformer.cljs$core$IFn$_invoke$arity$2(G__31762,G__31763) : transformer.call(null,G__31762,G__31763));
});})(_STAR_inhibit_separator_STAR__orig_val__31753,_STAR_inhibit_separator_STAR__temp_val__31754,map__31751,map__31751__$1,replacement_transformers,custom_transformers,inhibit_separator))
,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [line,state], null),(function (){var or__4131__auto__ = replacement_transformers;
if(cljs.core.truth_(or__4131__auto__)){
return or__4131__auto__;
} else {
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(markdown.transformers.transformer_vector,custom_transformers);
}
})());
var text = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__31755,(0),null);
var new_state = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__31755,(1),null);
html.append(text);

return new_state;
}finally {markdown.common._STAR_inhibit_separator_STAR_ = _STAR_inhibit_separator_STAR__orig_val__31753;
}});
;})(map__31751,map__31751__$1,replacement_transformers,custom_transformers,inhibit_separator))
});
/**
 * Removed from cljs.core 0.0-1885, Ref. http://goo.gl/su7Xkj
 */
markdown.core.format = (function markdown$core$format(var_args){
var args__4736__auto__ = [];
var len__4730__auto___31766 = arguments.length;
var i__4731__auto___31767 = (0);
while(true){
if((i__4731__auto___31767 < len__4730__auto___31766)){
args__4736__auto__.push((arguments[i__4731__auto___31767]));

var G__31768 = (i__4731__auto___31767 + (1));
i__4731__auto___31767 = G__31768;
continue;
} else {
}
break;
}

var argseq__4737__auto__ = ((((1) < args__4736__auto__.length))?(new cljs.core.IndexedSeq(args__4736__auto__.slice((1)),(0),null)):null);
return markdown.core.format.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__4737__auto__);
});

markdown.core.format.cljs$core$IFn$_invoke$arity$variadic = (function (fmt,args){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(goog.string.format,fmt,args);
});

markdown.core.format.cljs$lang$maxFixedArity = (1);

/** @this {Function} */
markdown.core.format.cljs$lang$applyTo = (function (seq31764){
var G__31765 = cljs.core.first(seq31764);
var seq31764__$1 = cljs.core.next(seq31764);
var self__4717__auto__ = this;
return self__4717__auto__.cljs$core$IFn$_invoke$arity$variadic(G__31765,seq31764__$1);
});

markdown.core.parse_references = (function markdown$core$parse_references(lines){
var references = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var seq__31769_31773 = cljs.core.seq(lines);
var chunk__31770_31774 = null;
var count__31771_31775 = (0);
var i__31772_31776 = (0);
while(true){
if((i__31772_31776 < count__31771_31775)){
var line_31777 = chunk__31770_31774.cljs$core$IIndexed$_nth$arity$2(null,i__31772_31776);
markdown.links.parse_reference_link(line_31777,references);


var G__31778 = seq__31769_31773;
var G__31779 = chunk__31770_31774;
var G__31780 = count__31771_31775;
var G__31781 = (i__31772_31776 + (1));
seq__31769_31773 = G__31778;
chunk__31770_31774 = G__31779;
count__31771_31775 = G__31780;
i__31772_31776 = G__31781;
continue;
} else {
var temp__5720__auto___31782 = cljs.core.seq(seq__31769_31773);
if(temp__5720__auto___31782){
var seq__31769_31783__$1 = temp__5720__auto___31782;
if(cljs.core.chunked_seq_QMARK_(seq__31769_31783__$1)){
var c__4550__auto___31784 = cljs.core.chunk_first(seq__31769_31783__$1);
var G__31785 = cljs.core.chunk_rest(seq__31769_31783__$1);
var G__31786 = c__4550__auto___31784;
var G__31787 = cljs.core.count(c__4550__auto___31784);
var G__31788 = (0);
seq__31769_31773 = G__31785;
chunk__31770_31774 = G__31786;
count__31771_31775 = G__31787;
i__31772_31776 = G__31788;
continue;
} else {
var line_31789 = cljs.core.first(seq__31769_31783__$1);
markdown.links.parse_reference_link(line_31789,references);


var G__31790 = cljs.core.next(seq__31769_31783__$1);
var G__31791 = null;
var G__31792 = (0);
var G__31793 = (0);
seq__31769_31773 = G__31790;
chunk__31770_31774 = G__31791;
count__31771_31775 = G__31792;
i__31772_31776 = G__31793;
continue;
}
} else {
}
}
break;
}

return cljs.core.deref(references);
});
markdown.core.parse_footnotes = (function markdown$core$parse_footnotes(lines){
var footnotes = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"next-fn-id","next-fn-id",738579636),(1),new cljs.core.Keyword(null,"processed","processed",800622264),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"unprocessed","unprocessed",766771972),cljs.core.PersistentArrayMap.EMPTY], null));
var seq__31794_31798 = cljs.core.seq(lines);
var chunk__31795_31799 = null;
var count__31796_31800 = (0);
var i__31797_31801 = (0);
while(true){
if((i__31797_31801 < count__31796_31800)){
var line_31802 = chunk__31795_31799.cljs$core$IIndexed$_nth$arity$2(null,i__31797_31801);
markdown.links.parse_footnote_link(line_31802,footnotes);


var G__31803 = seq__31794_31798;
var G__31804 = chunk__31795_31799;
var G__31805 = count__31796_31800;
var G__31806 = (i__31797_31801 + (1));
seq__31794_31798 = G__31803;
chunk__31795_31799 = G__31804;
count__31796_31800 = G__31805;
i__31797_31801 = G__31806;
continue;
} else {
var temp__5720__auto___31807 = cljs.core.seq(seq__31794_31798);
if(temp__5720__auto___31807){
var seq__31794_31808__$1 = temp__5720__auto___31807;
if(cljs.core.chunked_seq_QMARK_(seq__31794_31808__$1)){
var c__4550__auto___31809 = cljs.core.chunk_first(seq__31794_31808__$1);
var G__31810 = cljs.core.chunk_rest(seq__31794_31808__$1);
var G__31811 = c__4550__auto___31809;
var G__31812 = cljs.core.count(c__4550__auto___31809);
var G__31813 = (0);
seq__31794_31798 = G__31810;
chunk__31795_31799 = G__31811;
count__31796_31800 = G__31812;
i__31797_31801 = G__31813;
continue;
} else {
var line_31814 = cljs.core.first(seq__31794_31808__$1);
markdown.links.parse_footnote_link(line_31814,footnotes);


var G__31815 = cljs.core.next(seq__31794_31808__$1);
var G__31816 = null;
var G__31817 = (0);
var G__31818 = (0);
seq__31794_31798 = G__31815;
chunk__31795_31799 = G__31816;
count__31796_31800 = G__31817;
i__31797_31801 = G__31818;
continue;
}
} else {
}
}
break;
}

return cljs.core.deref(footnotes);
});
markdown.core.parse_metadata = (function markdown$core$parse_metadata(lines){
var vec__31820 = cljs.core.split_with((function (p1__31819_SHARP_){
return cljs.core.not_empty(p1__31819_SHARP_.trim());
}),lines);
var metadata = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__31820,(0),null);
var lines__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__31820,(1),null);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [markdown.transformers.parse_metadata_headers(metadata),lines__$1], null);
});
/**
 * processes input text line by line and outputs an HTML string
 */
markdown.core.md_to_html_string_STAR_ = (function markdown$core$md_to_html_string_STAR_(text,params){
var _STAR_substring_STAR__orig_val__31823 = markdown.common._STAR_substring_STAR_;
var _STAR_formatter_STAR__orig_val__31824 = markdown.transformers._STAR_formatter_STAR_;
var _STAR_substring_STAR__temp_val__31825 = ((function (_STAR_substring_STAR__orig_val__31823,_STAR_formatter_STAR__orig_val__31824){
return (function (s,n){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.str,cljs.core.drop.cljs$core$IFn$_invoke$arity$2(n,s));
});})(_STAR_substring_STAR__orig_val__31823,_STAR_formatter_STAR__orig_val__31824))
;
var _STAR_formatter_STAR__temp_val__31826 = markdown.core.format;
markdown.common._STAR_substring_STAR_ = _STAR_substring_STAR__temp_val__31825;

markdown.transformers._STAR_formatter_STAR_ = _STAR_formatter_STAR__temp_val__31826;

try{var params__$1 = (cljs.core.truth_(params)?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.partial.cljs$core$IFn$_invoke$arity$2(cljs.core.assoc,cljs.core.PersistentArrayMap.EMPTY),params):null);
var lines = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(text),"\n"].join('').split("\n");
var html = (new goog.string.StringBuffer(""));
var references = (cljs.core.truth_(new cljs.core.Keyword(null,"reference-links?","reference-links?",-2003778981).cljs$core$IFn$_invoke$arity$1(params__$1))?markdown.core.parse_references(lines):null);
var footnotes = (cljs.core.truth_(new cljs.core.Keyword(null,"footnotes?","footnotes?",-1590157845).cljs$core$IFn$_invoke$arity$1(params__$1))?markdown.core.parse_footnotes(lines):null);
var vec__31827 = (cljs.core.truth_(new cljs.core.Keyword(null,"parse-meta?","parse-meta?",-1938948742).cljs$core$IFn$_invoke$arity$1(params__$1))?markdown.core.parse_metadata(lines):new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [null,lines], null));
var metadata = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__31827,(0),null);
var lines__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__31827,(1),null);
var transformer = markdown.core.init_transformer(params__$1);
var G__31833_31867 = lines__$1;
var vec__31834_31868 = G__31833_31867;
var seq__31835_31869 = cljs.core.seq(vec__31834_31868);
var first__31836_31870 = cljs.core.first(seq__31835_31869);
var seq__31835_31871__$1 = cljs.core.next(seq__31835_31869);
var line_31872 = first__31836_31870;
var more_31873 = seq__31835_31871__$1;
var state_31874 = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"clojurescript","clojurescript",-299769403),true,new cljs.core.Keyword(null,"references","references",882562509),references,new cljs.core.Keyword(null,"footnotes","footnotes",-1842778205),footnotes,new cljs.core.Keyword(null,"last-line-empty?","last-line-empty?",1279111527),true], null),params__$1], 0));
var G__31833_31875__$1 = G__31833_31867;
var state_31876__$1 = state_31874;
while(true){
var vec__31852_31877 = G__31833_31875__$1;
var seq__31853_31878 = cljs.core.seq(vec__31852_31877);
var first__31854_31879 = cljs.core.first(seq__31853_31878);
var seq__31853_31880__$1 = cljs.core.next(seq__31853_31878);
var line_31881__$1 = first__31854_31879;
var more_31882__$1 = seq__31853_31880__$1;
var state_31883__$2 = state_31876__$1;
var line_31884__$2 = (cljs.core.truth_(new cljs.core.Keyword(null,"skip-next-line?","skip-next-line?",1683617749).cljs$core$IFn$_invoke$arity$1(state_31883__$2))?"":line_31881__$1);
var state_31885__$3 = (cljs.core.truth_(new cljs.core.Keyword(null,"buf","buf",-213913340).cljs$core$IFn$_invoke$arity$1(state_31883__$2))?(function (){var G__31855 = html;
var G__31856 = new cljs.core.Keyword(null,"buf","buf",-213913340).cljs$core$IFn$_invoke$arity$1(state_31883__$2);
var G__31857 = new cljs.core.Keyword(null,"next-line","next-line",-1187000287).cljs$core$IFn$_invoke$arity$1(state_31883__$2);
var G__31858 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(state_31883__$2,new cljs.core.Keyword(null,"buf","buf",-213913340),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"lists","lists",-884730684),new cljs.core.Keyword(null,"next-line","next-line",-1187000287)], 0)),new cljs.core.Keyword(null,"last-line-empty?","last-line-empty?",1279111527),true);
return (transformer.cljs$core$IFn$_invoke$arity$4 ? transformer.cljs$core$IFn$_invoke$arity$4(G__31855,G__31856,G__31857,G__31858) : transformer.call(null,G__31855,G__31856,G__31857,G__31858));
})():state_31883__$2);
if(cljs.core.truth_(cljs.core.not_empty(more_31882__$1))){
var G__31886 = more_31882__$1;
var G__31887 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3((function (){var G__31859 = html;
var G__31860 = line_31884__$2;
var G__31861 = cljs.core.first(more_31882__$1);
var G__31862 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(state_31885__$3,new cljs.core.Keyword(null,"skip-next-line?","skip-next-line?",1683617749));
return (transformer.cljs$core$IFn$_invoke$arity$4 ? transformer.cljs$core$IFn$_invoke$arity$4(G__31859,G__31860,G__31861,G__31862) : transformer.call(null,G__31859,G__31860,G__31861,G__31862));
})(),new cljs.core.Keyword(null,"last-line-empty?","last-line-empty?",1279111527),cljs.core.empty_QMARK_(line_31884__$2.trim()));
G__31833_31875__$1 = G__31886;
state_31876__$1 = G__31887;
continue;
} else {
var G__31863_31888 = html.append(markdown.transformers.footer(new cljs.core.Keyword(null,"footnotes","footnotes",-1842778205).cljs$core$IFn$_invoke$arity$1(state_31885__$3)));
var G__31864_31889 = line_31884__$2;
var G__31865_31890 = "";
var G__31866_31891 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(state_31885__$3,new cljs.core.Keyword(null,"eof","eof",-489063237),true);
(transformer.cljs$core$IFn$_invoke$arity$4 ? transformer.cljs$core$IFn$_invoke$arity$4(G__31863_31888,G__31864_31889,G__31865_31890,G__31866_31891) : transformer.call(null,G__31863_31888,G__31864_31889,G__31865_31890,G__31866_31891));
}
break;
}

return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"metadata","metadata",1799301597),metadata,new cljs.core.Keyword(null,"html","html",-998796897),html.toString()], null);
}finally {markdown.transformers._STAR_formatter_STAR_ = _STAR_formatter_STAR__orig_val__31824;

markdown.common._STAR_substring_STAR_ = _STAR_substring_STAR__orig_val__31823;
}});
markdown.core.md__GT_html = (function markdown$core$md__GT_html(var_args){
var args__4736__auto__ = [];
var len__4730__auto___31894 = arguments.length;
var i__4731__auto___31895 = (0);
while(true){
if((i__4731__auto___31895 < len__4730__auto___31894)){
args__4736__auto__.push((arguments[i__4731__auto___31895]));

var G__31896 = (i__4731__auto___31895 + (1));
i__4731__auto___31895 = G__31896;
continue;
} else {
}
break;
}

var argseq__4737__auto__ = ((((1) < args__4736__auto__.length))?(new cljs.core.IndexedSeq(args__4736__auto__.slice((1)),(0),null)):null);
return markdown.core.md__GT_html.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__4737__auto__);
});

markdown.core.md__GT_html.cljs$core$IFn$_invoke$arity$variadic = (function (text,params){
return new cljs.core.Keyword(null,"html","html",-998796897).cljs$core$IFn$_invoke$arity$1(markdown.core.md_to_html_string_STAR_(text,params));
});

markdown.core.md__GT_html.cljs$lang$maxFixedArity = (1);

/** @this {Function} */
markdown.core.md__GT_html.cljs$lang$applyTo = (function (seq31892){
var G__31893 = cljs.core.first(seq31892);
var seq31892__$1 = cljs.core.next(seq31892);
var self__4717__auto__ = this;
return self__4717__auto__.cljs$core$IFn$_invoke$arity$variadic(G__31893,seq31892__$1);
});

markdown.core.md__GT_html_with_meta = (function markdown$core$md__GT_html_with_meta(var_args){
var args__4736__auto__ = [];
var len__4730__auto___31899 = arguments.length;
var i__4731__auto___31900 = (0);
while(true){
if((i__4731__auto___31900 < len__4730__auto___31899)){
args__4736__auto__.push((arguments[i__4731__auto___31900]));

var G__31901 = (i__4731__auto___31900 + (1));
i__4731__auto___31900 = G__31901;
continue;
} else {
}
break;
}

var argseq__4737__auto__ = ((((1) < args__4736__auto__.length))?(new cljs.core.IndexedSeq(args__4736__auto__.slice((1)),(0),null)):null);
return markdown.core.md__GT_html_with_meta.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__4737__auto__);
});

markdown.core.md__GT_html_with_meta.cljs$core$IFn$_invoke$arity$variadic = (function (text,params){
return markdown.core.md_to_html_string_STAR_(text,cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"parse-meta?","parse-meta?",-1938948742),true], null),params));
});

markdown.core.md__GT_html_with_meta.cljs$lang$maxFixedArity = (1);

/** @this {Function} */
markdown.core.md__GT_html_with_meta.cljs$lang$applyTo = (function (seq31897){
var G__31898 = cljs.core.first(seq31897);
var seq31897__$1 = cljs.core.next(seq31897);
var self__4717__auto__ = this;
return self__4717__auto__.cljs$core$IFn$_invoke$arity$variadic(G__31898,seq31897__$1);
});

/**
 * Js accessible wrapper
 */
markdown.core.mdToHtml = (function markdown$core$mdToHtml(var_args){
var args__4736__auto__ = [];
var len__4730__auto___31903 = arguments.length;
var i__4731__auto___31904 = (0);
while(true){
if((i__4731__auto___31904 < len__4730__auto___31903)){
args__4736__auto__.push((arguments[i__4731__auto___31904]));

var G__31905 = (i__4731__auto___31904 + (1));
i__4731__auto___31904 = G__31905;
continue;
} else {
}
break;
}

var argseq__4737__auto__ = ((((0) < args__4736__auto__.length))?(new cljs.core.IndexedSeq(args__4736__auto__.slice((0)),(0),null)):null);
return markdown.core.mdToHtml.cljs$core$IFn$_invoke$arity$variadic(argseq__4737__auto__);
});
goog.exportSymbol('markdown.core.mdToHtml', markdown.core.mdToHtml);

markdown.core.mdToHtml.cljs$core$IFn$_invoke$arity$variadic = (function (params){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(markdown.core.md__GT_html,params);
});

markdown.core.mdToHtml.cljs$lang$maxFixedArity = (0);

/** @this {Function} */
markdown.core.mdToHtml.cljs$lang$applyTo = (function (seq31902){
var self__4718__auto__ = this;
return self__4718__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq31902));
});

/**
 * Js accessible wrapper
 */
markdown.core.mdToHtmlWithMeta = (function markdown$core$mdToHtmlWithMeta(var_args){
var args__4736__auto__ = [];
var len__4730__auto___31907 = arguments.length;
var i__4731__auto___31908 = (0);
while(true){
if((i__4731__auto___31908 < len__4730__auto___31907)){
args__4736__auto__.push((arguments[i__4731__auto___31908]));

var G__31909 = (i__4731__auto___31908 + (1));
i__4731__auto___31908 = G__31909;
continue;
} else {
}
break;
}

var argseq__4737__auto__ = ((((0) < args__4736__auto__.length))?(new cljs.core.IndexedSeq(args__4736__auto__.slice((0)),(0),null)):null);
return markdown.core.mdToHtmlWithMeta.cljs$core$IFn$_invoke$arity$variadic(argseq__4737__auto__);
});
goog.exportSymbol('markdown.core.mdToHtmlWithMeta', markdown.core.mdToHtmlWithMeta);

markdown.core.mdToHtmlWithMeta.cljs$core$IFn$_invoke$arity$variadic = (function (params){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(markdown.core.md__GT_html_with_meta,params);
});

markdown.core.mdToHtmlWithMeta.cljs$lang$maxFixedArity = (0);

/** @this {Function} */
markdown.core.mdToHtmlWithMeta.cljs$lang$applyTo = (function (seq31906){
var self__4718__auto__ = this;
return self__4718__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq31906));
});

