// Compiled by ClojureScript 1.10.520 {:static-fns true}
goog.provide('cljs.source_map');
goog.require('cljs.core');
goog.require('goog.object');
goog.require('clojure.string');
goog.require('clojure.set');
goog.require('cljs.source_map.base64_vlq');
/**
 * Take a seq of source file names and return a map from
 * file number to integer index. For reverse source maps.
 */
cljs.source_map.indexed_sources = (function cljs$source_map$indexed_sources(sources){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (m,p__29115){
var vec__29116 = p__29115;
var i = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29116,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29116,(1),null);
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m,v,i);
}),cljs.core.PersistentArrayMap.EMPTY,cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2((function (a,b){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [a,b], null);
}),sources));
});
/**
 * Take a seq of source file names and return a comparator
 * that can be used to construct a sorted map. For reverse
 * source maps.
 */
cljs.source_map.source_compare = (function cljs$source_map$source_compare(sources){
var sources__$1 = cljs.source_map.indexed_sources(sources);
return ((function (sources__$1){
return (function (a,b){
return cljs.core.compare((sources__$1.cljs$core$IFn$_invoke$arity$1 ? sources__$1.cljs$core$IFn$_invoke$arity$1(a) : sources__$1.call(null,a)),(sources__$1.cljs$core$IFn$_invoke$arity$1 ? sources__$1.cljs$core$IFn$_invoke$arity$1(b) : sources__$1.call(null,b)));
});
;})(sources__$1))
});
/**
 * Take a source map segment represented as a vector
 * and return a map.
 */
cljs.source_map.seg__GT_map = (function cljs$source_map$seg__GT_map(seg,source_map){
var vec__29119 = seg;
var gcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29119,(0),null);
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29119,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29119,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29119,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29119,(4),null);
return new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"gcol","gcol",309250807),gcol,new cljs.core.Keyword(null,"source","source",-433931539),(goog.object.get(source_map,"sources")[source]),new cljs.core.Keyword(null,"line","line",212345235),line,new cljs.core.Keyword(null,"col","col",-1959363084),col,new cljs.core.Keyword(null,"name","name",1843675177),(function (){var temp__5720__auto__ = new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(seg));
if(cljs.core.truth_(temp__5720__auto__)){
var name__$1 = temp__5720__auto__;
return (goog.object.get(source_map,"names")[name__$1]);
} else {
return null;
}
})()], null);
});
/**
 * Combine a source map segment vector and a relative
 * source map segment vector and combine them to get
 * an absolute segment posititon information as a vector.
 */
cljs.source_map.seg_combine = (function cljs$source_map$seg_combine(seg,relseg){
var vec__29122 = seg;
var gcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29122,(0),null);
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29122,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29122,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29122,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29122,(4),null);
var vec__29125 = relseg;
var rgcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29125,(0),null);
var rsource = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29125,(1),null);
var rline = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29125,(2),null);
var rcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29125,(3),null);
var rname = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29125,(4),null);
var nseg = new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [(gcol + rgcol),((function (){var or__4131__auto__ = source;
if(cljs.core.truth_(or__4131__auto__)){
return or__4131__auto__;
} else {
return (0);
}
})() + rsource),((function (){var or__4131__auto__ = line;
if(cljs.core.truth_(or__4131__auto__)){
return or__4131__auto__;
} else {
return (0);
}
})() + rline),((function (){var or__4131__auto__ = col;
if(cljs.core.truth_(or__4131__auto__)){
return or__4131__auto__;
} else {
return (0);
}
})() + rcol),((function (){var or__4131__auto__ = name;
if(cljs.core.truth_(or__4131__auto__)){
return or__4131__auto__;
} else {
return (0);
}
})() + rname)], null);
if(cljs.core.truth_(name)){
return cljs.core.with_meta(nseg,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"name","name",1843675177),(name + rname)], null));
} else {
return nseg;
}
});
/**
 * Helper for decode-reverse. Take a reverse source map and
 *   update it with a segment map.
 */
cljs.source_map.update_reverse_result = (function cljs$source_map$update_reverse_result(result,segmap,gline){
var map__29128 = segmap;
var map__29128__$1 = (((((!((map__29128 == null))))?(((((map__29128.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__29128.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__29128):map__29128);
var gcol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__29128__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__29128__$1,new cljs.core.Keyword(null,"source","source",-433931539));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__29128__$1,new cljs.core.Keyword(null,"line","line",212345235));
var col = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__29128__$1,new cljs.core.Keyword(null,"col","col",-1959363084));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__29128__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var d = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"gline","gline",-1086242431),gline,new cljs.core.Keyword(null,"gcol","gcol",309250807),gcol], null);
var d__$1 = (cljs.core.truth_(name)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(d,new cljs.core.Keyword(null,"name","name",1843675177),name):d);
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(result,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [source], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (map__29128,map__29128__$1,gcol,source,line,col,name,d,d__$1){
return (function (m){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(m,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [line], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (map__29128,map__29128__$1,gcol,source,line,col,name,d,d__$1){
return (function (m__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(m__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [col], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (map__29128,map__29128__$1,gcol,source,line,col,name,d,d__$1){
return (function (v){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(v,d__$1);
});})(map__29128,map__29128__$1,gcol,source,line,col,name,d,d__$1))
,cljs.core.PersistentVector.EMPTY));
});})(map__29128,map__29128__$1,gcol,source,line,col,name,d,d__$1))
,cljs.core.sorted_map()));
});})(map__29128,map__29128__$1,gcol,source,line,col,name,d,d__$1))
,cljs.core.sorted_map()));
});
/**
 * Convert a v3 source map JSON object into a reverse source map
 *   mapping original ClojureScript source locations to the generated
 *   JavaScript.
 */
cljs.source_map.decode_reverse = (function cljs$source_map$decode_reverse(var_args){
var G__29131 = arguments.length;
switch (G__29131) {
case 1:
return cljs.source_map.decode_reverse.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.source_map.decode_reverse.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

cljs.source_map.decode_reverse.cljs$core$IFn$_invoke$arity$1 = (function (source_map){
return cljs.source_map.decode_reverse.cljs$core$IFn$_invoke$arity$2(goog.object.get(source_map,"mappings"),source_map);
});

cljs.source_map.decode_reverse.cljs$core$IFn$_invoke$arity$2 = (function (mappings,source_map){
var sources = goog.object.get(source_map,"sources");
var relseg_init = new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(0),(0),(0),(0)], null);
var lines = cljs.core.seq(clojure.string.split.cljs$core$IFn$_invoke$arity$2(mappings,/;/));
var gline = (0);
var lines__$1 = lines;
var relseg = relseg_init;
var result = cljs.core.sorted_map_by(cljs.source_map.source_compare(sources));
while(true){
if(lines__$1){
var line = cljs.core.first(lines__$1);
var vec__29135 = ((clojure.string.blank_QMARK_(line))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result,relseg], null):(function (){var segs = cljs.core.seq(clojure.string.split.cljs$core$IFn$_invoke$arity$2(line,/,/));
var segs__$1 = segs;
var relseg__$1 = relseg;
var result__$1 = result;
while(true){
if(segs__$1){
var seg = cljs.core.first(segs__$1);
var nrelseg = cljs.source_map.seg_combine(cljs.source_map.base64_vlq.decode(seg),relseg__$1);
var G__29139 = cljs.core.next(segs__$1);
var G__29140 = nrelseg;
var G__29141 = cljs.source_map.update_reverse_result(result__$1,cljs.source_map.seg__GT_map(nrelseg,source_map),gline);
segs__$1 = G__29139;
relseg__$1 = G__29140;
result__$1 = G__29141;
continue;
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result__$1,relseg__$1], null);
}
break;
}
})());
var result__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29135,(0),null);
var relseg__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29135,(1),null);
var G__29142 = (gline + (1));
var G__29143 = cljs.core.next(lines__$1);
var G__29144 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(relseg__$1,(0),(0));
var G__29145 = result__$1;
gline = G__29142;
lines__$1 = G__29143;
relseg = G__29144;
result = G__29145;
continue;
} else {
return result;
}
break;
}
});

cljs.source_map.decode_reverse.cljs$lang$maxFixedArity = 2;

/**
 * Helper for decode. Take a source map and update it based on a
 *   segment map.
 */
cljs.source_map.update_result = (function cljs$source_map$update_result(result,segmap,gline){
var map__29147 = segmap;
var map__29147__$1 = (((((!((map__29147 == null))))?(((((map__29147.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__29147.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__29147):map__29147);
var gcol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__29147__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__29147__$1,new cljs.core.Keyword(null,"source","source",-433931539));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__29147__$1,new cljs.core.Keyword(null,"line","line",212345235));
var col = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__29147__$1,new cljs.core.Keyword(null,"col","col",-1959363084));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__29147__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var d = new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line,new cljs.core.Keyword(null,"col","col",-1959363084),col,new cljs.core.Keyword(null,"source","source",-433931539),source], null);
var d__$1 = (cljs.core.truth_(name)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(d,new cljs.core.Keyword(null,"name","name",1843675177),name):d);
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(result,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (map__29147,map__29147__$1,gcol,source,line,col,name,d,d__$1){
return (function (m){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(m,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (map__29147,map__29147__$1,gcol,source,line,col,name,d,d__$1){
return (function (p1__29146_SHARP_){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(p1__29146_SHARP_,d__$1);
});})(map__29147,map__29147__$1,gcol,source,line,col,name,d,d__$1))
,cljs.core.PersistentVector.EMPTY));
});})(map__29147,map__29147__$1,gcol,source,line,col,name,d,d__$1))
,cljs.core.sorted_map()));
});
/**
 * Convert a v3 source map JSON object into a source map mapping
 *   generated JavaScript source locations to the original
 *   ClojureScript.
 */
cljs.source_map.decode = (function cljs$source_map$decode(var_args){
var G__29150 = arguments.length;
switch (G__29150) {
case 1:
return cljs.source_map.decode.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.source_map.decode.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

cljs.source_map.decode.cljs$core$IFn$_invoke$arity$1 = (function (source_map){
return cljs.source_map.decode.cljs$core$IFn$_invoke$arity$2(goog.object.get(source_map,"mappings"),source_map);
});

cljs.source_map.decode.cljs$core$IFn$_invoke$arity$2 = (function (mappings,source_map){
var sources = goog.object.get(source_map,"sources");
var relseg_init = new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(0),(0),(0),(0)], null);
var lines = cljs.core.seq(clojure.string.split.cljs$core$IFn$_invoke$arity$2(mappings,/;/));
var gline = (0);
var lines__$1 = lines;
var relseg = relseg_init;
var result = cljs.core.PersistentArrayMap.EMPTY;
while(true){
if(lines__$1){
var line = cljs.core.first(lines__$1);
var vec__29154 = ((clojure.string.blank_QMARK_(line))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result,relseg], null):(function (){var segs = cljs.core.seq(clojure.string.split.cljs$core$IFn$_invoke$arity$2(line,/,/));
var segs__$1 = segs;
var relseg__$1 = relseg;
var result__$1 = result;
while(true){
if(segs__$1){
var seg = cljs.core.first(segs__$1);
var nrelseg = cljs.source_map.seg_combine(cljs.source_map.base64_vlq.decode(seg),relseg__$1);
var G__29158 = cljs.core.next(segs__$1);
var G__29159 = nrelseg;
var G__29160 = cljs.source_map.update_result(result__$1,cljs.source_map.seg__GT_map(nrelseg,source_map),gline);
segs__$1 = G__29158;
relseg__$1 = G__29159;
result__$1 = G__29160;
continue;
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [result__$1,relseg__$1], null);
}
break;
}
})());
var result__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29154,(0),null);
var relseg__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29154,(1),null);
var G__29161 = (gline + (1));
var G__29162 = cljs.core.next(lines__$1);
var G__29163 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(relseg__$1,(0),(0));
var G__29164 = result__$1;
gline = G__29161;
lines__$1 = G__29162;
relseg = G__29163;
result = G__29164;
continue;
} else {
return result;
}
break;
}
});

cljs.source_map.decode.cljs$lang$maxFixedArity = 2;

/**
 * Take a nested sorted map encoding line and column information
 * for a file and return a vector of vectors of encoded segments.
 * Each vector represents a line, and the internal vectors are segments
 * representing the contents of the line.
 */
cljs.source_map.lines__GT_segs = (function cljs$source_map$lines__GT_segs(lines){
var relseg = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(0),(0),(0),(0)], null));
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(((function (relseg){
return (function (segs,cols){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(relseg,((function (relseg){
return (function (p__29165){
var vec__29166 = p__29165;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29166,(0),null);
var source = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29166,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29166,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29166,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29166,(4),null);
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),source,line,col,name], null);
});})(relseg))
);

return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(segs,cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(((function (relseg){
return (function (cols__$1,p__29169){
var vec__29170 = p__29169;
var gcol = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29170,(0),null);
var sidx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29170,(1),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29170,(2),null);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29170,(3),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29170,(4),null);
var seg = vec__29170;
var offset = cljs.core.map.cljs$core$IFn$_invoke$arity$3(cljs.core._,seg,cljs.core.deref(relseg));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(relseg,((function (offset,vec__29170,gcol,sidx,line,col,name,seg,relseg){
return (function (p__29173){
var vec__29174 = p__29173;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29174,(0),null);
var ___$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29174,(1),null);
var ___$2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29174,(2),null);
var ___$3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29174,(3),null);
var lname = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29174,(4),null);
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol,sidx,line,col,(function (){var or__4131__auto__ = name;
if(cljs.core.truth_(or__4131__auto__)){
return or__4131__auto__;
} else {
return lname;
}
})()], null);
});})(offset,vec__29170,gcol,sidx,line,col,name,seg,relseg))
);

return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cols__$1,cljs.source_map.base64_vlq.encode(offset));
});})(relseg))
,cljs.core.PersistentVector.EMPTY,cols));
});})(relseg))
,cljs.core.PersistentVector.EMPTY,lines);
});
/**
 * Take an internal source map representation represented as nested
 * sorted maps of file, line, column and return a source map v3 JSON
 * string.
 */
cljs.source_map.encode = (function cljs$source_map$encode(m,opts){
var lines = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.PersistentVector.EMPTY], null));
var names__GT_idx = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var name_idx = cljs.core.atom.cljs$core$IFn$_invoke$arity$1((0));
var preamble_lines = cljs.core.take.cljs$core$IFn$_invoke$arity$2((function (){var or__4131__auto__ = new cljs.core.Keyword(null,"preamble-line-count","preamble-line-count",-659949744).cljs$core$IFn$_invoke$arity$1(opts);
if(cljs.core.truth_(or__4131__auto__)){
return or__4131__auto__;
} else {
return (0);
}
})(),cljs.core.repeat.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentVector.EMPTY));
var info__GT_segv = ((function (lines,names__GT_idx,name_idx,preamble_lines){
return (function (info,source_idx,line,col){
var segv = new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"gcol","gcol",309250807).cljs$core$IFn$_invoke$arity$1(info),source_idx,line,col], null);
var temp__5718__auto__ = new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(info);
if(cljs.core.truth_(temp__5718__auto__)){
var name = temp__5718__auto__;
var idx = (function (){var temp__5718__auto____$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(names__GT_idx),name);
if(cljs.core.truth_(temp__5718__auto____$1)){
var idx = temp__5718__auto____$1;
return idx;
} else {
var cidx = cljs.core.deref(name_idx);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(names__GT_idx,cljs.core.assoc,name,cidx);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(name_idx,cljs.core.inc);

return cidx;
}
})();
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(segv,idx);
} else {
return segv;
}
});})(lines,names__GT_idx,name_idx,preamble_lines))
;
var encode_cols = ((function (lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (infos,source_idx,line,col){
var seq__29180 = cljs.core.seq(infos);
var chunk__29181 = null;
var count__29182 = (0);
var i__29183 = (0);
while(true){
if((i__29183 < count__29182)){
var info = chunk__29181.cljs$core$IIndexed$_nth$arity$2(null,i__29183);
var segv_29537 = info__GT_segv(info,source_idx,line,col);
var gline_29538 = new cljs.core.Keyword(null,"gline","gline",-1086242431).cljs$core$IFn$_invoke$arity$1(info);
var lc_29539 = cljs.core.count(cljs.core.deref(lines));
if((gline_29538 > (lc_29539 - (1)))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__29180,chunk__29181,count__29182,i__29183,segv_29537,gline_29538,lc_29539,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.into.cljs$core$IFn$_invoke$arity$2(lines__$1,cljs.core.repeat.cljs$core$IFn$_invoke$arity$2(((gline_29538 - (lc_29539 - (1))) - (1)),cljs.core.PersistentVector.EMPTY)),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [segv_29537], null));
});})(seq__29180,chunk__29181,count__29182,i__29183,segv_29537,gline_29538,lc_29539,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
} else {
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__29180,chunk__29181,count__29182,i__29183,segv_29537,gline_29538,lc_29539,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(lines__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_29538], null),cljs.core.conj,segv_29537);
});})(seq__29180,chunk__29181,count__29182,i__29183,segv_29537,gline_29538,lc_29539,info,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
}


var G__29540 = seq__29180;
var G__29541 = chunk__29181;
var G__29542 = count__29182;
var G__29543 = (i__29183 + (1));
seq__29180 = G__29540;
chunk__29181 = G__29541;
count__29182 = G__29542;
i__29183 = G__29543;
continue;
} else {
var temp__5720__auto__ = cljs.core.seq(seq__29180);
if(temp__5720__auto__){
var seq__29180__$1 = temp__5720__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__29180__$1)){
var c__4550__auto__ = cljs.core.chunk_first(seq__29180__$1);
var G__29544 = cljs.core.chunk_rest(seq__29180__$1);
var G__29545 = c__4550__auto__;
var G__29546 = cljs.core.count(c__4550__auto__);
var G__29547 = (0);
seq__29180 = G__29544;
chunk__29181 = G__29545;
count__29182 = G__29546;
i__29183 = G__29547;
continue;
} else {
var info = cljs.core.first(seq__29180__$1);
var segv_29548 = info__GT_segv(info,source_idx,line,col);
var gline_29549 = new cljs.core.Keyword(null,"gline","gline",-1086242431).cljs$core$IFn$_invoke$arity$1(info);
var lc_29550 = cljs.core.count(cljs.core.deref(lines));
if((gline_29549 > (lc_29550 - (1)))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__29180,chunk__29181,count__29182,i__29183,segv_29548,gline_29549,lc_29550,info,seq__29180__$1,temp__5720__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.into.cljs$core$IFn$_invoke$arity$2(lines__$1,cljs.core.repeat.cljs$core$IFn$_invoke$arity$2(((gline_29549 - (lc_29550 - (1))) - (1)),cljs.core.PersistentVector.EMPTY)),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [segv_29548], null));
});})(seq__29180,chunk__29181,count__29182,i__29183,segv_29548,gline_29549,lc_29550,info,seq__29180__$1,temp__5720__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
} else {
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(lines,((function (seq__29180,chunk__29181,count__29182,i__29183,segv_29548,gline_29549,lc_29550,info,seq__29180__$1,temp__5720__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv){
return (function (lines__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(lines__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_29549], null),cljs.core.conj,segv_29548);
});})(seq__29180,chunk__29181,count__29182,i__29183,segv_29548,gline_29549,lc_29550,info,seq__29180__$1,temp__5720__auto__,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
);
}


var G__29551 = cljs.core.next(seq__29180__$1);
var G__29552 = null;
var G__29553 = (0);
var G__29554 = (0);
seq__29180 = G__29551;
chunk__29181 = G__29552;
count__29182 = G__29553;
i__29183 = G__29554;
continue;
}
} else {
return null;
}
}
break;
}
});})(lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv))
;
var seq__29184_29555 = cljs.core.seq(cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(((function (lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv,encode_cols){
return (function (i,v){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [i,v], null);
});})(lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv,encode_cols))
,m));
var chunk__29185_29556 = null;
var count__29186_29557 = (0);
var i__29187_29558 = (0);
while(true){
if((i__29187_29558 < count__29186_29557)){
var vec__29360_29559 = chunk__29185_29556.cljs$core$IIndexed$_nth$arity$2(null,i__29187_29558);
var source_idx_29560 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29360_29559,(0),null);
var vec__29363_29561 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29360_29559,(1),null);
var __29562 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29363_29561,(0),null);
var lines_29563__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29363_29561,(1),null);
var seq__29366_29564 = cljs.core.seq(lines_29563__$1);
var chunk__29367_29565 = null;
var count__29368_29566 = (0);
var i__29369_29567 = (0);
while(true){
if((i__29369_29567 < count__29368_29566)){
var vec__29408_29568 = chunk__29367_29565.cljs$core$IIndexed$_nth$arity$2(null,i__29369_29567);
var line_29569 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29408_29568,(0),null);
var cols_29570 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29408_29568,(1),null);
var seq__29411_29571 = cljs.core.seq(cols_29570);
var chunk__29412_29572 = null;
var count__29413_29573 = (0);
var i__29414_29574 = (0);
while(true){
if((i__29414_29574 < count__29413_29573)){
var vec__29421_29575 = chunk__29412_29572.cljs$core$IIndexed$_nth$arity$2(null,i__29414_29574);
var col_29576 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29421_29575,(0),null);
var infos_29577 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29421_29575,(1),null);
encode_cols(infos_29577,source_idx_29560,line_29569,col_29576);


var G__29578 = seq__29411_29571;
var G__29579 = chunk__29412_29572;
var G__29580 = count__29413_29573;
var G__29581 = (i__29414_29574 + (1));
seq__29411_29571 = G__29578;
chunk__29412_29572 = G__29579;
count__29413_29573 = G__29580;
i__29414_29574 = G__29581;
continue;
} else {
var temp__5720__auto___29582 = cljs.core.seq(seq__29411_29571);
if(temp__5720__auto___29582){
var seq__29411_29583__$1 = temp__5720__auto___29582;
if(cljs.core.chunked_seq_QMARK_(seq__29411_29583__$1)){
var c__4550__auto___29584 = cljs.core.chunk_first(seq__29411_29583__$1);
var G__29585 = cljs.core.chunk_rest(seq__29411_29583__$1);
var G__29586 = c__4550__auto___29584;
var G__29587 = cljs.core.count(c__4550__auto___29584);
var G__29588 = (0);
seq__29411_29571 = G__29585;
chunk__29412_29572 = G__29586;
count__29413_29573 = G__29587;
i__29414_29574 = G__29588;
continue;
} else {
var vec__29424_29589 = cljs.core.first(seq__29411_29583__$1);
var col_29590 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29424_29589,(0),null);
var infos_29591 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29424_29589,(1),null);
encode_cols(infos_29591,source_idx_29560,line_29569,col_29590);


var G__29592 = cljs.core.next(seq__29411_29583__$1);
var G__29593 = null;
var G__29594 = (0);
var G__29595 = (0);
seq__29411_29571 = G__29592;
chunk__29412_29572 = G__29593;
count__29413_29573 = G__29594;
i__29414_29574 = G__29595;
continue;
}
} else {
}
}
break;
}


var G__29596 = seq__29366_29564;
var G__29597 = chunk__29367_29565;
var G__29598 = count__29368_29566;
var G__29599 = (i__29369_29567 + (1));
seq__29366_29564 = G__29596;
chunk__29367_29565 = G__29597;
count__29368_29566 = G__29598;
i__29369_29567 = G__29599;
continue;
} else {
var temp__5720__auto___29600 = cljs.core.seq(seq__29366_29564);
if(temp__5720__auto___29600){
var seq__29366_29601__$1 = temp__5720__auto___29600;
if(cljs.core.chunked_seq_QMARK_(seq__29366_29601__$1)){
var c__4550__auto___29602 = cljs.core.chunk_first(seq__29366_29601__$1);
var G__29603 = cljs.core.chunk_rest(seq__29366_29601__$1);
var G__29604 = c__4550__auto___29602;
var G__29605 = cljs.core.count(c__4550__auto___29602);
var G__29606 = (0);
seq__29366_29564 = G__29603;
chunk__29367_29565 = G__29604;
count__29368_29566 = G__29605;
i__29369_29567 = G__29606;
continue;
} else {
var vec__29427_29607 = cljs.core.first(seq__29366_29601__$1);
var line_29608 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29427_29607,(0),null);
var cols_29609 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29427_29607,(1),null);
var seq__29430_29610 = cljs.core.seq(cols_29609);
var chunk__29431_29611 = null;
var count__29432_29612 = (0);
var i__29433_29613 = (0);
while(true){
if((i__29433_29613 < count__29432_29612)){
var vec__29440_29614 = chunk__29431_29611.cljs$core$IIndexed$_nth$arity$2(null,i__29433_29613);
var col_29615 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29440_29614,(0),null);
var infos_29616 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29440_29614,(1),null);
encode_cols(infos_29616,source_idx_29560,line_29608,col_29615);


var G__29617 = seq__29430_29610;
var G__29618 = chunk__29431_29611;
var G__29619 = count__29432_29612;
var G__29620 = (i__29433_29613 + (1));
seq__29430_29610 = G__29617;
chunk__29431_29611 = G__29618;
count__29432_29612 = G__29619;
i__29433_29613 = G__29620;
continue;
} else {
var temp__5720__auto___29621__$1 = cljs.core.seq(seq__29430_29610);
if(temp__5720__auto___29621__$1){
var seq__29430_29622__$1 = temp__5720__auto___29621__$1;
if(cljs.core.chunked_seq_QMARK_(seq__29430_29622__$1)){
var c__4550__auto___29623 = cljs.core.chunk_first(seq__29430_29622__$1);
var G__29624 = cljs.core.chunk_rest(seq__29430_29622__$1);
var G__29625 = c__4550__auto___29623;
var G__29626 = cljs.core.count(c__4550__auto___29623);
var G__29627 = (0);
seq__29430_29610 = G__29624;
chunk__29431_29611 = G__29625;
count__29432_29612 = G__29626;
i__29433_29613 = G__29627;
continue;
} else {
var vec__29443_29628 = cljs.core.first(seq__29430_29622__$1);
var col_29629 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29443_29628,(0),null);
var infos_29630 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29443_29628,(1),null);
encode_cols(infos_29630,source_idx_29560,line_29608,col_29629);


var G__29631 = cljs.core.next(seq__29430_29622__$1);
var G__29632 = null;
var G__29633 = (0);
var G__29634 = (0);
seq__29430_29610 = G__29631;
chunk__29431_29611 = G__29632;
count__29432_29612 = G__29633;
i__29433_29613 = G__29634;
continue;
}
} else {
}
}
break;
}


var G__29635 = cljs.core.next(seq__29366_29601__$1);
var G__29636 = null;
var G__29637 = (0);
var G__29638 = (0);
seq__29366_29564 = G__29635;
chunk__29367_29565 = G__29636;
count__29368_29566 = G__29637;
i__29369_29567 = G__29638;
continue;
}
} else {
}
}
break;
}


var G__29639 = seq__29184_29555;
var G__29640 = chunk__29185_29556;
var G__29641 = count__29186_29557;
var G__29642 = (i__29187_29558 + (1));
seq__29184_29555 = G__29639;
chunk__29185_29556 = G__29640;
count__29186_29557 = G__29641;
i__29187_29558 = G__29642;
continue;
} else {
var temp__5720__auto___29643 = cljs.core.seq(seq__29184_29555);
if(temp__5720__auto___29643){
var seq__29184_29644__$1 = temp__5720__auto___29643;
if(cljs.core.chunked_seq_QMARK_(seq__29184_29644__$1)){
var c__4550__auto___29645 = cljs.core.chunk_first(seq__29184_29644__$1);
var G__29646 = cljs.core.chunk_rest(seq__29184_29644__$1);
var G__29647 = c__4550__auto___29645;
var G__29648 = cljs.core.count(c__4550__auto___29645);
var G__29649 = (0);
seq__29184_29555 = G__29646;
chunk__29185_29556 = G__29647;
count__29186_29557 = G__29648;
i__29187_29558 = G__29649;
continue;
} else {
var vec__29446_29650 = cljs.core.first(seq__29184_29644__$1);
var source_idx_29651 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29446_29650,(0),null);
var vec__29449_29652 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29446_29650,(1),null);
var __29653 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29449_29652,(0),null);
var lines_29654__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29449_29652,(1),null);
var seq__29452_29655 = cljs.core.seq(lines_29654__$1);
var chunk__29453_29656 = null;
var count__29454_29657 = (0);
var i__29455_29658 = (0);
while(true){
if((i__29455_29658 < count__29454_29657)){
var vec__29494_29659 = chunk__29453_29656.cljs$core$IIndexed$_nth$arity$2(null,i__29455_29658);
var line_29660 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29494_29659,(0),null);
var cols_29661 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29494_29659,(1),null);
var seq__29497_29662 = cljs.core.seq(cols_29661);
var chunk__29498_29663 = null;
var count__29499_29664 = (0);
var i__29500_29665 = (0);
while(true){
if((i__29500_29665 < count__29499_29664)){
var vec__29507_29666 = chunk__29498_29663.cljs$core$IIndexed$_nth$arity$2(null,i__29500_29665);
var col_29667 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29507_29666,(0),null);
var infos_29668 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29507_29666,(1),null);
encode_cols(infos_29668,source_idx_29651,line_29660,col_29667);


var G__29669 = seq__29497_29662;
var G__29670 = chunk__29498_29663;
var G__29671 = count__29499_29664;
var G__29672 = (i__29500_29665 + (1));
seq__29497_29662 = G__29669;
chunk__29498_29663 = G__29670;
count__29499_29664 = G__29671;
i__29500_29665 = G__29672;
continue;
} else {
var temp__5720__auto___29673__$1 = cljs.core.seq(seq__29497_29662);
if(temp__5720__auto___29673__$1){
var seq__29497_29674__$1 = temp__5720__auto___29673__$1;
if(cljs.core.chunked_seq_QMARK_(seq__29497_29674__$1)){
var c__4550__auto___29675 = cljs.core.chunk_first(seq__29497_29674__$1);
var G__29676 = cljs.core.chunk_rest(seq__29497_29674__$1);
var G__29677 = c__4550__auto___29675;
var G__29678 = cljs.core.count(c__4550__auto___29675);
var G__29679 = (0);
seq__29497_29662 = G__29676;
chunk__29498_29663 = G__29677;
count__29499_29664 = G__29678;
i__29500_29665 = G__29679;
continue;
} else {
var vec__29510_29680 = cljs.core.first(seq__29497_29674__$1);
var col_29681 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29510_29680,(0),null);
var infos_29682 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29510_29680,(1),null);
encode_cols(infos_29682,source_idx_29651,line_29660,col_29681);


var G__29683 = cljs.core.next(seq__29497_29674__$1);
var G__29684 = null;
var G__29685 = (0);
var G__29686 = (0);
seq__29497_29662 = G__29683;
chunk__29498_29663 = G__29684;
count__29499_29664 = G__29685;
i__29500_29665 = G__29686;
continue;
}
} else {
}
}
break;
}


var G__29687 = seq__29452_29655;
var G__29688 = chunk__29453_29656;
var G__29689 = count__29454_29657;
var G__29690 = (i__29455_29658 + (1));
seq__29452_29655 = G__29687;
chunk__29453_29656 = G__29688;
count__29454_29657 = G__29689;
i__29455_29658 = G__29690;
continue;
} else {
var temp__5720__auto___29691__$1 = cljs.core.seq(seq__29452_29655);
if(temp__5720__auto___29691__$1){
var seq__29452_29692__$1 = temp__5720__auto___29691__$1;
if(cljs.core.chunked_seq_QMARK_(seq__29452_29692__$1)){
var c__4550__auto___29693 = cljs.core.chunk_first(seq__29452_29692__$1);
var G__29694 = cljs.core.chunk_rest(seq__29452_29692__$1);
var G__29695 = c__4550__auto___29693;
var G__29696 = cljs.core.count(c__4550__auto___29693);
var G__29697 = (0);
seq__29452_29655 = G__29694;
chunk__29453_29656 = G__29695;
count__29454_29657 = G__29696;
i__29455_29658 = G__29697;
continue;
} else {
var vec__29513_29698 = cljs.core.first(seq__29452_29692__$1);
var line_29699 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29513_29698,(0),null);
var cols_29700 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29513_29698,(1),null);
var seq__29516_29701 = cljs.core.seq(cols_29700);
var chunk__29517_29702 = null;
var count__29518_29703 = (0);
var i__29519_29704 = (0);
while(true){
if((i__29519_29704 < count__29518_29703)){
var vec__29526_29705 = chunk__29517_29702.cljs$core$IIndexed$_nth$arity$2(null,i__29519_29704);
var col_29706 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29526_29705,(0),null);
var infos_29707 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29526_29705,(1),null);
encode_cols(infos_29707,source_idx_29651,line_29699,col_29706);


var G__29708 = seq__29516_29701;
var G__29709 = chunk__29517_29702;
var G__29710 = count__29518_29703;
var G__29711 = (i__29519_29704 + (1));
seq__29516_29701 = G__29708;
chunk__29517_29702 = G__29709;
count__29518_29703 = G__29710;
i__29519_29704 = G__29711;
continue;
} else {
var temp__5720__auto___29712__$2 = cljs.core.seq(seq__29516_29701);
if(temp__5720__auto___29712__$2){
var seq__29516_29713__$1 = temp__5720__auto___29712__$2;
if(cljs.core.chunked_seq_QMARK_(seq__29516_29713__$1)){
var c__4550__auto___29714 = cljs.core.chunk_first(seq__29516_29713__$1);
var G__29715 = cljs.core.chunk_rest(seq__29516_29713__$1);
var G__29716 = c__4550__auto___29714;
var G__29717 = cljs.core.count(c__4550__auto___29714);
var G__29718 = (0);
seq__29516_29701 = G__29715;
chunk__29517_29702 = G__29716;
count__29518_29703 = G__29717;
i__29519_29704 = G__29718;
continue;
} else {
var vec__29529_29719 = cljs.core.first(seq__29516_29713__$1);
var col_29720 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29529_29719,(0),null);
var infos_29721 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29529_29719,(1),null);
encode_cols(infos_29721,source_idx_29651,line_29699,col_29720);


var G__29722 = cljs.core.next(seq__29516_29713__$1);
var G__29723 = null;
var G__29724 = (0);
var G__29725 = (0);
seq__29516_29701 = G__29722;
chunk__29517_29702 = G__29723;
count__29518_29703 = G__29724;
i__29519_29704 = G__29725;
continue;
}
} else {
}
}
break;
}


var G__29726 = cljs.core.next(seq__29452_29692__$1);
var G__29727 = null;
var G__29728 = (0);
var G__29729 = (0);
seq__29452_29655 = G__29726;
chunk__29453_29656 = G__29727;
count__29454_29657 = G__29728;
i__29455_29658 = G__29729;
continue;
}
} else {
}
}
break;
}


var G__29730 = cljs.core.next(seq__29184_29644__$1);
var G__29731 = null;
var G__29732 = (0);
var G__29733 = (0);
seq__29184_29555 = G__29730;
chunk__29185_29556 = G__29731;
count__29186_29557 = G__29732;
i__29187_29558 = G__29733;
continue;
}
} else {
}
}
break;
}

var source_map_file_contents = (function (){var G__29532 = ({"version": (3), "file": new cljs.core.Keyword(null,"file","file",-1269645878).cljs$core$IFn$_invoke$arity$1(opts), "sources": (function (){var paths = cljs.core.keys(m);
var f = cljs.core.comp.cljs$core$IFn$_invoke$arity$2(((new cljs.core.Keyword(null,"source-map-timestamp","source-map-timestamp",1973015633).cljs$core$IFn$_invoke$arity$1(opts) === true)?((function (paths,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv,encode_cols){
return (function (p1__29177_SHARP_){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__29177_SHARP_),"?rel=",cljs.core.str.cljs$core$IFn$_invoke$arity$1((new Date()).valueOf())].join('');
});})(paths,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv,encode_cols))
:cljs.core.identity),((function (paths,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv,encode_cols){
return (function (p1__29178_SHARP_){
return cljs.core.last(clojure.string.split.cljs$core$IFn$_invoke$arity$2(p1__29178_SHARP_,/\//));
});})(paths,lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv,encode_cols))
);
return cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.map.cljs$core$IFn$_invoke$arity$2(f,paths));
})(), "lineCount": new cljs.core.Keyword(null,"lines","lines",-700165781).cljs$core$IFn$_invoke$arity$1(opts), "mappings": clojure.string.join.cljs$core$IFn$_invoke$arity$2(";",cljs.core.map.cljs$core$IFn$_invoke$arity$2(((function (lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv,encode_cols){
return (function (p1__29179_SHARP_){
return clojure.string.join.cljs$core$IFn$_invoke$arity$2(",",p1__29179_SHARP_);
});})(lines,names__GT_idx,name_idx,preamble_lines,info__GT_segv,encode_cols))
,cljs.source_map.lines__GT_segs(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(preamble_lines,cljs.core.deref(lines))))), "names": cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.set.map_invert(cljs.core.deref(names__GT_idx)),cljs.core.range.cljs$core$IFn$_invoke$arity$1(cljs.core.count(cljs.core.deref(names__GT_idx)))))});
if(cljs.core.truth_(new cljs.core.Keyword(null,"sources-content","sources-content",1729970239).cljs$core$IFn$_invoke$arity$1(opts))){
var G__29533 = G__29532;
var G__29534_29734 = G__29533;
var G__29535_29735 = "sourcesContent";
var G__29536_29736 = cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"sources-content","sources-content",1729970239).cljs$core$IFn$_invoke$arity$1(opts));
goog.object.set(G__29534_29734,G__29535_29735,G__29536_29736);

return G__29533;
} else {
return G__29532;
}
})();
return JSON.stringify(source_map_file_contents);
});
/**
 * Merge an internal source map representation of a single
 * ClojureScript file mapping original to generated with a
 * second source map mapping original JS to generated JS.
 * The is to support source maps that work through multiple
 * compilation steps like Google Closure optimization passes.
 */
cljs.source_map.merge_source_maps = (function cljs$source_map$merge_source_maps(cljs_map,js_map){
var line_map_seq = cljs.core.seq(cljs_map);
var new_lines = cljs.core.sorted_map();
while(true){
if(line_map_seq){
var vec__29737 = cljs.core.first(line_map_seq);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29737,(0),null);
var col_map = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29737,(1),null);
var new_cols = (function (){var col_map_seq = cljs.core.seq(col_map);
var new_cols = cljs.core.sorted_map();
while(true){
if(col_map_seq){
var vec__29740 = cljs.core.first(col_map_seq);
var col = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29740,(0),null);
var infos = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29740,(1),null);
var G__29746 = cljs.core.next(col_map_seq);
var G__29747 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(new_cols,col,cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(((function (col_map_seq,new_cols,line_map_seq,new_lines,vec__29740,col,infos,vec__29737,line,col_map){
return (function (v,p__29743){
var map__29744 = p__29743;
var map__29744__$1 = (((((!((map__29744 == null))))?(((((map__29744.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__29744.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__29744):map__29744);
var gline = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__29744__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__29744__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(v,cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(js_map,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline,gcol], null)));
});})(col_map_seq,new_cols,line_map_seq,new_lines,vec__29740,col,infos,vec__29737,line,col_map))
,cljs.core.PersistentVector.EMPTY,infos));
col_map_seq = G__29746;
new_cols = G__29747;
continue;
} else {
return new_cols;
}
break;
}
})();
var G__29748 = cljs.core.next(line_map_seq);
var G__29749 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(new_lines,line,new_cols);
line_map_seq = G__29748;
new_lines = G__29749;
continue;
} else {
return new_lines;
}
break;
}
});
/**
 * Given a ClojureScript to JavaScript source map, invert it. Useful when
 * mapping JavaScript stack traces when environment support is unavailable.
 */
cljs.source_map.invert_reverse_map = (function cljs$source_map$invert_reverse_map(reverse_map){
var inverted = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.sorted_map());
var seq__29750_30022 = cljs.core.seq(reverse_map);
var chunk__29751_30023 = null;
var count__29752_30024 = (0);
var i__29753_30025 = (0);
while(true){
if((i__29753_30025 < count__29752_30024)){
var vec__29888_30026 = chunk__29751_30023.cljs$core$IIndexed$_nth$arity$2(null,i__29753_30025);
var line_30027 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29888_30026,(0),null);
var columns_30028 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29888_30026,(1),null);
var seq__29891_30029 = cljs.core.seq(columns_30028);
var chunk__29892_30030 = null;
var count__29893_30031 = (0);
var i__29894_30032 = (0);
while(true){
if((i__29894_30032 < count__29893_30031)){
var vec__29925_30033 = chunk__29892_30030.cljs$core$IIndexed$_nth$arity$2(null,i__29894_30032);
var column_30034 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29925_30033,(0),null);
var column_info_30035 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29925_30033,(1),null);
var seq__29928_30036 = cljs.core.seq(column_info_30035);
var chunk__29929_30037 = null;
var count__29930_30038 = (0);
var i__29931_30039 = (0);
while(true){
if((i__29931_30039 < count__29930_30038)){
var map__29936_30040 = chunk__29929_30037.cljs$core$IIndexed$_nth$arity$2(null,i__29931_30039);
var map__29936_30041__$1 = (((((!((map__29936_30040 == null))))?(((((map__29936_30040.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__29936_30040.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__29936_30040):map__29936_30040);
var gline_30042 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__29936_30041__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_30043 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__29936_30041__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_30044 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__29936_30041__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_30042], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__29928_30036,chunk__29929_30037,count__29930_30038,i__29931_30039,seq__29891_30029,chunk__29892_30030,count__29893_30031,i__29894_30032,seq__29750_30022,chunk__29751_30023,count__29752_30024,i__29753_30025,map__29936_30040,map__29936_30041__$1,gline_30042,gcol_30043,name_30044,vec__29925_30033,column_30034,column_info_30035,vec__29888_30026,line_30027,columns_30028,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_30043], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_30027,new cljs.core.Keyword(null,"col","col",-1959363084),column_30034,new cljs.core.Keyword(null,"name","name",1843675177),name_30044], null));
});})(seq__29928_30036,chunk__29929_30037,count__29930_30038,i__29931_30039,seq__29891_30029,chunk__29892_30030,count__29893_30031,i__29894_30032,seq__29750_30022,chunk__29751_30023,count__29752_30024,i__29753_30025,map__29936_30040,map__29936_30041__$1,gline_30042,gcol_30043,name_30044,vec__29925_30033,column_30034,column_info_30035,vec__29888_30026,line_30027,columns_30028,inverted))
,cljs.core.sorted_map()));


var G__30045 = seq__29928_30036;
var G__30046 = chunk__29929_30037;
var G__30047 = count__29930_30038;
var G__30048 = (i__29931_30039 + (1));
seq__29928_30036 = G__30045;
chunk__29929_30037 = G__30046;
count__29930_30038 = G__30047;
i__29931_30039 = G__30048;
continue;
} else {
var temp__5720__auto___30049 = cljs.core.seq(seq__29928_30036);
if(temp__5720__auto___30049){
var seq__29928_30050__$1 = temp__5720__auto___30049;
if(cljs.core.chunked_seq_QMARK_(seq__29928_30050__$1)){
var c__4550__auto___30051 = cljs.core.chunk_first(seq__29928_30050__$1);
var G__30052 = cljs.core.chunk_rest(seq__29928_30050__$1);
var G__30053 = c__4550__auto___30051;
var G__30054 = cljs.core.count(c__4550__auto___30051);
var G__30055 = (0);
seq__29928_30036 = G__30052;
chunk__29929_30037 = G__30053;
count__29930_30038 = G__30054;
i__29931_30039 = G__30055;
continue;
} else {
var map__29938_30056 = cljs.core.first(seq__29928_30050__$1);
var map__29938_30057__$1 = (((((!((map__29938_30056 == null))))?(((((map__29938_30056.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__29938_30056.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__29938_30056):map__29938_30056);
var gline_30058 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__29938_30057__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_30059 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__29938_30057__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_30060 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__29938_30057__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_30058], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__29928_30036,chunk__29929_30037,count__29930_30038,i__29931_30039,seq__29891_30029,chunk__29892_30030,count__29893_30031,i__29894_30032,seq__29750_30022,chunk__29751_30023,count__29752_30024,i__29753_30025,map__29938_30056,map__29938_30057__$1,gline_30058,gcol_30059,name_30060,seq__29928_30050__$1,temp__5720__auto___30049,vec__29925_30033,column_30034,column_info_30035,vec__29888_30026,line_30027,columns_30028,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_30059], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_30027,new cljs.core.Keyword(null,"col","col",-1959363084),column_30034,new cljs.core.Keyword(null,"name","name",1843675177),name_30060], null));
});})(seq__29928_30036,chunk__29929_30037,count__29930_30038,i__29931_30039,seq__29891_30029,chunk__29892_30030,count__29893_30031,i__29894_30032,seq__29750_30022,chunk__29751_30023,count__29752_30024,i__29753_30025,map__29938_30056,map__29938_30057__$1,gline_30058,gcol_30059,name_30060,seq__29928_30050__$1,temp__5720__auto___30049,vec__29925_30033,column_30034,column_info_30035,vec__29888_30026,line_30027,columns_30028,inverted))
,cljs.core.sorted_map()));


var G__30061 = cljs.core.next(seq__29928_30050__$1);
var G__30062 = null;
var G__30063 = (0);
var G__30064 = (0);
seq__29928_30036 = G__30061;
chunk__29929_30037 = G__30062;
count__29930_30038 = G__30063;
i__29931_30039 = G__30064;
continue;
}
} else {
}
}
break;
}


var G__30065 = seq__29891_30029;
var G__30066 = chunk__29892_30030;
var G__30067 = count__29893_30031;
var G__30068 = (i__29894_30032 + (1));
seq__29891_30029 = G__30065;
chunk__29892_30030 = G__30066;
count__29893_30031 = G__30067;
i__29894_30032 = G__30068;
continue;
} else {
var temp__5720__auto___30069 = cljs.core.seq(seq__29891_30029);
if(temp__5720__auto___30069){
var seq__29891_30070__$1 = temp__5720__auto___30069;
if(cljs.core.chunked_seq_QMARK_(seq__29891_30070__$1)){
var c__4550__auto___30071 = cljs.core.chunk_first(seq__29891_30070__$1);
var G__30072 = cljs.core.chunk_rest(seq__29891_30070__$1);
var G__30073 = c__4550__auto___30071;
var G__30074 = cljs.core.count(c__4550__auto___30071);
var G__30075 = (0);
seq__29891_30029 = G__30072;
chunk__29892_30030 = G__30073;
count__29893_30031 = G__30074;
i__29894_30032 = G__30075;
continue;
} else {
var vec__29940_30076 = cljs.core.first(seq__29891_30070__$1);
var column_30077 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29940_30076,(0),null);
var column_info_30078 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29940_30076,(1),null);
var seq__29943_30079 = cljs.core.seq(column_info_30078);
var chunk__29944_30080 = null;
var count__29945_30081 = (0);
var i__29946_30082 = (0);
while(true){
if((i__29946_30082 < count__29945_30081)){
var map__29951_30083 = chunk__29944_30080.cljs$core$IIndexed$_nth$arity$2(null,i__29946_30082);
var map__29951_30084__$1 = (((((!((map__29951_30083 == null))))?(((((map__29951_30083.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__29951_30083.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__29951_30083):map__29951_30083);
var gline_30085 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__29951_30084__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_30086 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__29951_30084__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_30087 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__29951_30084__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_30085], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__29943_30079,chunk__29944_30080,count__29945_30081,i__29946_30082,seq__29891_30029,chunk__29892_30030,count__29893_30031,i__29894_30032,seq__29750_30022,chunk__29751_30023,count__29752_30024,i__29753_30025,map__29951_30083,map__29951_30084__$1,gline_30085,gcol_30086,name_30087,vec__29940_30076,column_30077,column_info_30078,seq__29891_30070__$1,temp__5720__auto___30069,vec__29888_30026,line_30027,columns_30028,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_30086], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_30027,new cljs.core.Keyword(null,"col","col",-1959363084),column_30077,new cljs.core.Keyword(null,"name","name",1843675177),name_30087], null));
});})(seq__29943_30079,chunk__29944_30080,count__29945_30081,i__29946_30082,seq__29891_30029,chunk__29892_30030,count__29893_30031,i__29894_30032,seq__29750_30022,chunk__29751_30023,count__29752_30024,i__29753_30025,map__29951_30083,map__29951_30084__$1,gline_30085,gcol_30086,name_30087,vec__29940_30076,column_30077,column_info_30078,seq__29891_30070__$1,temp__5720__auto___30069,vec__29888_30026,line_30027,columns_30028,inverted))
,cljs.core.sorted_map()));


var G__30088 = seq__29943_30079;
var G__30089 = chunk__29944_30080;
var G__30090 = count__29945_30081;
var G__30091 = (i__29946_30082 + (1));
seq__29943_30079 = G__30088;
chunk__29944_30080 = G__30089;
count__29945_30081 = G__30090;
i__29946_30082 = G__30091;
continue;
} else {
var temp__5720__auto___30092__$1 = cljs.core.seq(seq__29943_30079);
if(temp__5720__auto___30092__$1){
var seq__29943_30093__$1 = temp__5720__auto___30092__$1;
if(cljs.core.chunked_seq_QMARK_(seq__29943_30093__$1)){
var c__4550__auto___30094 = cljs.core.chunk_first(seq__29943_30093__$1);
var G__30095 = cljs.core.chunk_rest(seq__29943_30093__$1);
var G__30096 = c__4550__auto___30094;
var G__30097 = cljs.core.count(c__4550__auto___30094);
var G__30098 = (0);
seq__29943_30079 = G__30095;
chunk__29944_30080 = G__30096;
count__29945_30081 = G__30097;
i__29946_30082 = G__30098;
continue;
} else {
var map__29953_30099 = cljs.core.first(seq__29943_30093__$1);
var map__29953_30100__$1 = (((((!((map__29953_30099 == null))))?(((((map__29953_30099.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__29953_30099.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__29953_30099):map__29953_30099);
var gline_30101 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__29953_30100__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_30102 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__29953_30100__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_30103 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__29953_30100__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_30101], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__29943_30079,chunk__29944_30080,count__29945_30081,i__29946_30082,seq__29891_30029,chunk__29892_30030,count__29893_30031,i__29894_30032,seq__29750_30022,chunk__29751_30023,count__29752_30024,i__29753_30025,map__29953_30099,map__29953_30100__$1,gline_30101,gcol_30102,name_30103,seq__29943_30093__$1,temp__5720__auto___30092__$1,vec__29940_30076,column_30077,column_info_30078,seq__29891_30070__$1,temp__5720__auto___30069,vec__29888_30026,line_30027,columns_30028,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_30102], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_30027,new cljs.core.Keyword(null,"col","col",-1959363084),column_30077,new cljs.core.Keyword(null,"name","name",1843675177),name_30103], null));
});})(seq__29943_30079,chunk__29944_30080,count__29945_30081,i__29946_30082,seq__29891_30029,chunk__29892_30030,count__29893_30031,i__29894_30032,seq__29750_30022,chunk__29751_30023,count__29752_30024,i__29753_30025,map__29953_30099,map__29953_30100__$1,gline_30101,gcol_30102,name_30103,seq__29943_30093__$1,temp__5720__auto___30092__$1,vec__29940_30076,column_30077,column_info_30078,seq__29891_30070__$1,temp__5720__auto___30069,vec__29888_30026,line_30027,columns_30028,inverted))
,cljs.core.sorted_map()));


var G__30104 = cljs.core.next(seq__29943_30093__$1);
var G__30105 = null;
var G__30106 = (0);
var G__30107 = (0);
seq__29943_30079 = G__30104;
chunk__29944_30080 = G__30105;
count__29945_30081 = G__30106;
i__29946_30082 = G__30107;
continue;
}
} else {
}
}
break;
}


var G__30108 = cljs.core.next(seq__29891_30070__$1);
var G__30109 = null;
var G__30110 = (0);
var G__30111 = (0);
seq__29891_30029 = G__30108;
chunk__29892_30030 = G__30109;
count__29893_30031 = G__30110;
i__29894_30032 = G__30111;
continue;
}
} else {
}
}
break;
}


var G__30112 = seq__29750_30022;
var G__30113 = chunk__29751_30023;
var G__30114 = count__29752_30024;
var G__30115 = (i__29753_30025 + (1));
seq__29750_30022 = G__30112;
chunk__29751_30023 = G__30113;
count__29752_30024 = G__30114;
i__29753_30025 = G__30115;
continue;
} else {
var temp__5720__auto___30116 = cljs.core.seq(seq__29750_30022);
if(temp__5720__auto___30116){
var seq__29750_30117__$1 = temp__5720__auto___30116;
if(cljs.core.chunked_seq_QMARK_(seq__29750_30117__$1)){
var c__4550__auto___30118 = cljs.core.chunk_first(seq__29750_30117__$1);
var G__30119 = cljs.core.chunk_rest(seq__29750_30117__$1);
var G__30120 = c__4550__auto___30118;
var G__30121 = cljs.core.count(c__4550__auto___30118);
var G__30122 = (0);
seq__29750_30022 = G__30119;
chunk__29751_30023 = G__30120;
count__29752_30024 = G__30121;
i__29753_30025 = G__30122;
continue;
} else {
var vec__29955_30123 = cljs.core.first(seq__29750_30117__$1);
var line_30124 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29955_30123,(0),null);
var columns_30125 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29955_30123,(1),null);
var seq__29958_30126 = cljs.core.seq(columns_30125);
var chunk__29959_30127 = null;
var count__29960_30128 = (0);
var i__29961_30129 = (0);
while(true){
if((i__29961_30129 < count__29960_30128)){
var vec__29992_30130 = chunk__29959_30127.cljs$core$IIndexed$_nth$arity$2(null,i__29961_30129);
var column_30131 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29992_30130,(0),null);
var column_info_30132 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29992_30130,(1),null);
var seq__29995_30133 = cljs.core.seq(column_info_30132);
var chunk__29996_30134 = null;
var count__29997_30135 = (0);
var i__29998_30136 = (0);
while(true){
if((i__29998_30136 < count__29997_30135)){
var map__30003_30137 = chunk__29996_30134.cljs$core$IIndexed$_nth$arity$2(null,i__29998_30136);
var map__30003_30138__$1 = (((((!((map__30003_30137 == null))))?(((((map__30003_30137.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__30003_30137.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__30003_30137):map__30003_30137);
var gline_30139 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30003_30138__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_30140 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30003_30138__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_30141 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30003_30138__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_30139], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__29995_30133,chunk__29996_30134,count__29997_30135,i__29998_30136,seq__29958_30126,chunk__29959_30127,count__29960_30128,i__29961_30129,seq__29750_30022,chunk__29751_30023,count__29752_30024,i__29753_30025,map__30003_30137,map__30003_30138__$1,gline_30139,gcol_30140,name_30141,vec__29992_30130,column_30131,column_info_30132,vec__29955_30123,line_30124,columns_30125,seq__29750_30117__$1,temp__5720__auto___30116,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_30140], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_30124,new cljs.core.Keyword(null,"col","col",-1959363084),column_30131,new cljs.core.Keyword(null,"name","name",1843675177),name_30141], null));
});})(seq__29995_30133,chunk__29996_30134,count__29997_30135,i__29998_30136,seq__29958_30126,chunk__29959_30127,count__29960_30128,i__29961_30129,seq__29750_30022,chunk__29751_30023,count__29752_30024,i__29753_30025,map__30003_30137,map__30003_30138__$1,gline_30139,gcol_30140,name_30141,vec__29992_30130,column_30131,column_info_30132,vec__29955_30123,line_30124,columns_30125,seq__29750_30117__$1,temp__5720__auto___30116,inverted))
,cljs.core.sorted_map()));


var G__30142 = seq__29995_30133;
var G__30143 = chunk__29996_30134;
var G__30144 = count__29997_30135;
var G__30145 = (i__29998_30136 + (1));
seq__29995_30133 = G__30142;
chunk__29996_30134 = G__30143;
count__29997_30135 = G__30144;
i__29998_30136 = G__30145;
continue;
} else {
var temp__5720__auto___30146__$1 = cljs.core.seq(seq__29995_30133);
if(temp__5720__auto___30146__$1){
var seq__29995_30147__$1 = temp__5720__auto___30146__$1;
if(cljs.core.chunked_seq_QMARK_(seq__29995_30147__$1)){
var c__4550__auto___30148 = cljs.core.chunk_first(seq__29995_30147__$1);
var G__30149 = cljs.core.chunk_rest(seq__29995_30147__$1);
var G__30150 = c__4550__auto___30148;
var G__30151 = cljs.core.count(c__4550__auto___30148);
var G__30152 = (0);
seq__29995_30133 = G__30149;
chunk__29996_30134 = G__30150;
count__29997_30135 = G__30151;
i__29998_30136 = G__30152;
continue;
} else {
var map__30005_30153 = cljs.core.first(seq__29995_30147__$1);
var map__30005_30154__$1 = (((((!((map__30005_30153 == null))))?(((((map__30005_30153.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__30005_30153.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__30005_30153):map__30005_30153);
var gline_30155 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30005_30154__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_30156 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30005_30154__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_30157 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30005_30154__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_30155], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__29995_30133,chunk__29996_30134,count__29997_30135,i__29998_30136,seq__29958_30126,chunk__29959_30127,count__29960_30128,i__29961_30129,seq__29750_30022,chunk__29751_30023,count__29752_30024,i__29753_30025,map__30005_30153,map__30005_30154__$1,gline_30155,gcol_30156,name_30157,seq__29995_30147__$1,temp__5720__auto___30146__$1,vec__29992_30130,column_30131,column_info_30132,vec__29955_30123,line_30124,columns_30125,seq__29750_30117__$1,temp__5720__auto___30116,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_30156], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_30124,new cljs.core.Keyword(null,"col","col",-1959363084),column_30131,new cljs.core.Keyword(null,"name","name",1843675177),name_30157], null));
});})(seq__29995_30133,chunk__29996_30134,count__29997_30135,i__29998_30136,seq__29958_30126,chunk__29959_30127,count__29960_30128,i__29961_30129,seq__29750_30022,chunk__29751_30023,count__29752_30024,i__29753_30025,map__30005_30153,map__30005_30154__$1,gline_30155,gcol_30156,name_30157,seq__29995_30147__$1,temp__5720__auto___30146__$1,vec__29992_30130,column_30131,column_info_30132,vec__29955_30123,line_30124,columns_30125,seq__29750_30117__$1,temp__5720__auto___30116,inverted))
,cljs.core.sorted_map()));


var G__30158 = cljs.core.next(seq__29995_30147__$1);
var G__30159 = null;
var G__30160 = (0);
var G__30161 = (0);
seq__29995_30133 = G__30158;
chunk__29996_30134 = G__30159;
count__29997_30135 = G__30160;
i__29998_30136 = G__30161;
continue;
}
} else {
}
}
break;
}


var G__30162 = seq__29958_30126;
var G__30163 = chunk__29959_30127;
var G__30164 = count__29960_30128;
var G__30165 = (i__29961_30129 + (1));
seq__29958_30126 = G__30162;
chunk__29959_30127 = G__30163;
count__29960_30128 = G__30164;
i__29961_30129 = G__30165;
continue;
} else {
var temp__5720__auto___30166__$1 = cljs.core.seq(seq__29958_30126);
if(temp__5720__auto___30166__$1){
var seq__29958_30167__$1 = temp__5720__auto___30166__$1;
if(cljs.core.chunked_seq_QMARK_(seq__29958_30167__$1)){
var c__4550__auto___30168 = cljs.core.chunk_first(seq__29958_30167__$1);
var G__30169 = cljs.core.chunk_rest(seq__29958_30167__$1);
var G__30170 = c__4550__auto___30168;
var G__30171 = cljs.core.count(c__4550__auto___30168);
var G__30172 = (0);
seq__29958_30126 = G__30169;
chunk__29959_30127 = G__30170;
count__29960_30128 = G__30171;
i__29961_30129 = G__30172;
continue;
} else {
var vec__30007_30173 = cljs.core.first(seq__29958_30167__$1);
var column_30174 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__30007_30173,(0),null);
var column_info_30175 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__30007_30173,(1),null);
var seq__30010_30176 = cljs.core.seq(column_info_30175);
var chunk__30011_30177 = null;
var count__30012_30178 = (0);
var i__30013_30179 = (0);
while(true){
if((i__30013_30179 < count__30012_30178)){
var map__30018_30180 = chunk__30011_30177.cljs$core$IIndexed$_nth$arity$2(null,i__30013_30179);
var map__30018_30181__$1 = (((((!((map__30018_30180 == null))))?(((((map__30018_30180.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__30018_30180.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__30018_30180):map__30018_30180);
var gline_30182 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30018_30181__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_30183 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30018_30181__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_30184 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30018_30181__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_30182], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__30010_30176,chunk__30011_30177,count__30012_30178,i__30013_30179,seq__29958_30126,chunk__29959_30127,count__29960_30128,i__29961_30129,seq__29750_30022,chunk__29751_30023,count__29752_30024,i__29753_30025,map__30018_30180,map__30018_30181__$1,gline_30182,gcol_30183,name_30184,vec__30007_30173,column_30174,column_info_30175,seq__29958_30167__$1,temp__5720__auto___30166__$1,vec__29955_30123,line_30124,columns_30125,seq__29750_30117__$1,temp__5720__auto___30116,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_30183], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_30124,new cljs.core.Keyword(null,"col","col",-1959363084),column_30174,new cljs.core.Keyword(null,"name","name",1843675177),name_30184], null));
});})(seq__30010_30176,chunk__30011_30177,count__30012_30178,i__30013_30179,seq__29958_30126,chunk__29959_30127,count__29960_30128,i__29961_30129,seq__29750_30022,chunk__29751_30023,count__29752_30024,i__29753_30025,map__30018_30180,map__30018_30181__$1,gline_30182,gcol_30183,name_30184,vec__30007_30173,column_30174,column_info_30175,seq__29958_30167__$1,temp__5720__auto___30166__$1,vec__29955_30123,line_30124,columns_30125,seq__29750_30117__$1,temp__5720__auto___30116,inverted))
,cljs.core.sorted_map()));


var G__30185 = seq__30010_30176;
var G__30186 = chunk__30011_30177;
var G__30187 = count__30012_30178;
var G__30188 = (i__30013_30179 + (1));
seq__30010_30176 = G__30185;
chunk__30011_30177 = G__30186;
count__30012_30178 = G__30187;
i__30013_30179 = G__30188;
continue;
} else {
var temp__5720__auto___30189__$2 = cljs.core.seq(seq__30010_30176);
if(temp__5720__auto___30189__$2){
var seq__30010_30190__$1 = temp__5720__auto___30189__$2;
if(cljs.core.chunked_seq_QMARK_(seq__30010_30190__$1)){
var c__4550__auto___30191 = cljs.core.chunk_first(seq__30010_30190__$1);
var G__30192 = cljs.core.chunk_rest(seq__30010_30190__$1);
var G__30193 = c__4550__auto___30191;
var G__30194 = cljs.core.count(c__4550__auto___30191);
var G__30195 = (0);
seq__30010_30176 = G__30192;
chunk__30011_30177 = G__30193;
count__30012_30178 = G__30194;
i__30013_30179 = G__30195;
continue;
} else {
var map__30020_30196 = cljs.core.first(seq__30010_30190__$1);
var map__30020_30197__$1 = (((((!((map__30020_30196 == null))))?(((((map__30020_30196.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__30020_30196.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__30020_30196):map__30020_30196);
var gline_30198 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30020_30197__$1,new cljs.core.Keyword(null,"gline","gline",-1086242431));
var gcol_30199 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30020_30197__$1,new cljs.core.Keyword(null,"gcol","gcol",309250807));
var name_30200 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30020_30197__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(inverted,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gline_30198], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (seq__30010_30176,chunk__30011_30177,count__30012_30178,i__30013_30179,seq__29958_30126,chunk__29959_30127,count__29960_30128,i__29961_30129,seq__29750_30022,chunk__29751_30023,count__29752_30024,i__29753_30025,map__30020_30196,map__30020_30197__$1,gline_30198,gcol_30199,name_30200,seq__30010_30190__$1,temp__5720__auto___30189__$2,vec__30007_30173,column_30174,column_info_30175,seq__29958_30167__$1,temp__5720__auto___30166__$1,vec__29955_30123,line_30124,columns_30125,seq__29750_30117__$1,temp__5720__auto___30116,inverted){
return (function (columns__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(columns__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [gcol_30199], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"line","line",212345235),line_30124,new cljs.core.Keyword(null,"col","col",-1959363084),column_30174,new cljs.core.Keyword(null,"name","name",1843675177),name_30200], null));
});})(seq__30010_30176,chunk__30011_30177,count__30012_30178,i__30013_30179,seq__29958_30126,chunk__29959_30127,count__29960_30128,i__29961_30129,seq__29750_30022,chunk__29751_30023,count__29752_30024,i__29753_30025,map__30020_30196,map__30020_30197__$1,gline_30198,gcol_30199,name_30200,seq__30010_30190__$1,temp__5720__auto___30189__$2,vec__30007_30173,column_30174,column_info_30175,seq__29958_30167__$1,temp__5720__auto___30166__$1,vec__29955_30123,line_30124,columns_30125,seq__29750_30117__$1,temp__5720__auto___30116,inverted))
,cljs.core.sorted_map()));


var G__30201 = cljs.core.next(seq__30010_30190__$1);
var G__30202 = null;
var G__30203 = (0);
var G__30204 = (0);
seq__30010_30176 = G__30201;
chunk__30011_30177 = G__30202;
count__30012_30178 = G__30203;
i__30013_30179 = G__30204;
continue;
}
} else {
}
}
break;
}


var G__30205 = cljs.core.next(seq__29958_30167__$1);
var G__30206 = null;
var G__30207 = (0);
var G__30208 = (0);
seq__29958_30126 = G__30205;
chunk__29959_30127 = G__30206;
count__29960_30128 = G__30207;
i__29961_30129 = G__30208;
continue;
}
} else {
}
}
break;
}


var G__30209 = cljs.core.next(seq__29750_30117__$1);
var G__30210 = null;
var G__30211 = (0);
var G__30212 = (0);
seq__29750_30022 = G__30209;
chunk__29751_30023 = G__30210;
count__29752_30024 = G__30211;
i__29753_30025 = G__30212;
continue;
}
} else {
}
}
break;
}

return cljs.core.deref(inverted);
});
