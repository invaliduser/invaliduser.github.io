// Compiled by ClojureScript 1.10.520 {:static-fns true}
goog.provide('clojure.data');
goog.require('cljs.core');
goog.require('clojure.set');
/**
 * Internal helper for diff.
 */
clojure.data.atom_diff = (function clojure$data$atom_diff(a,b){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(a,b)){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [null,null,a], null);
} else {
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [a,b,null], null);
}
});
/**
 * Convert an associative-by-numeric-index collection into
 * an equivalent vector, with nil for any missing keys
 */
clojure.data.vectorize = (function clojure$data$vectorize(m){
if(cljs.core.seq(m)){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (result,p__35122){
var vec__35123 = p__35122;
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35123,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35123,(1),null);
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(result,k,v);
}),cljs.core.vec(cljs.core.repeat.cljs$core$IFn$_invoke$arity$2(cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.max,cljs.core.keys(m)),null)),m);
} else {
return null;
}
});
/**
 * Diff associative things a and b, comparing only the key k.
 */
clojure.data.diff_associative_key = (function clojure$data$diff_associative_key(a,b,k){
var va = cljs.core.get.cljs$core$IFn$_invoke$arity$2(a,k);
var vb = cljs.core.get.cljs$core$IFn$_invoke$arity$2(b,k);
var vec__35126 = clojure.data.diff(va,vb);
var a_STAR_ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35126,(0),null);
var b_STAR_ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35126,(1),null);
var ab = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35126,(2),null);
var in_a = cljs.core.contains_QMARK_(a,k);
var in_b = cljs.core.contains_QMARK_(b,k);
var same = ((in_a) && (in_b) && ((((!((ab == null)))) || ((((va == null)) && ((vb == null)))))));
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [((((in_a) && ((((!((a_STAR_ == null)))) || ((!(same)))))))?cljs.core.PersistentArrayMap.createAsIfByAssoc([k,a_STAR_]):null),((((in_b) && ((((!((b_STAR_ == null)))) || ((!(same)))))))?cljs.core.PersistentArrayMap.createAsIfByAssoc([k,b_STAR_]):null),((same)?cljs.core.PersistentArrayMap.createAsIfByAssoc([k,ab]):null)], null);
});
/**
 * Diff associative things a and b, comparing only keys in ks (if supplied).
 */
clojure.data.diff_associative = (function clojure$data$diff_associative(var_args){
var G__35130 = arguments.length;
switch (G__35130) {
case 2:
return clojure.data.diff_associative.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return clojure.data.diff_associative.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

clojure.data.diff_associative.cljs$core$IFn$_invoke$arity$2 = (function (a,b){
return clojure.data.diff_associative.cljs$core$IFn$_invoke$arity$3(a,b,clojure.set.union.cljs$core$IFn$_invoke$arity$2(cljs.core.keys(a),cljs.core.keys(b)));
});

clojure.data.diff_associative.cljs$core$IFn$_invoke$arity$3 = (function (a,b,ks){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (diff1,diff2){
return cljs.core.doall.cljs$core$IFn$_invoke$arity$1(cljs.core.map.cljs$core$IFn$_invoke$arity$3(cljs.core.merge,diff1,diff2));
}),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [null,null,null], null),cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.partial.cljs$core$IFn$_invoke$arity$3(clojure.data.diff_associative_key,a,b),ks));
});

clojure.data.diff_associative.cljs$lang$maxFixedArity = 3;

clojure.data.diff_sequential = (function clojure$data$diff_sequential(a,b){
return cljs.core.vec(cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.data.vectorize,clojure.data.diff_associative.cljs$core$IFn$_invoke$arity$3(((cljs.core.vector_QMARK_(a))?a:cljs.core.vec(a)),((cljs.core.vector_QMARK_(b))?b:cljs.core.vec(b)),cljs.core.range.cljs$core$IFn$_invoke$arity$1((function (){var x__4219__auto__ = cljs.core.count(a);
var y__4220__auto__ = cljs.core.count(b);
return ((x__4219__auto__ > y__4220__auto__) ? x__4219__auto__ : y__4220__auto__);
})()))));
});
clojure.data.diff_set = (function clojure$data$diff_set(a,b){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.not_empty(clojure.set.difference.cljs$core$IFn$_invoke$arity$2(a,b)),cljs.core.not_empty(clojure.set.difference.cljs$core$IFn$_invoke$arity$2(b,a)),cljs.core.not_empty(clojure.set.intersection.cljs$core$IFn$_invoke$arity$2(a,b))], null);
});

/**
 * Implementation detail. Subject to change.
 * @interface
 */
clojure.data.EqualityPartition = function(){};

/**
 * Implementation detail. Subject to change.
 */
clojure.data.equality_partition = (function clojure$data$equality_partition(x){
if((((!((x == null)))) && ((!((x.clojure$data$EqualityPartition$equality_partition$arity$1 == null)))))){
return x.clojure$data$EqualityPartition$equality_partition$arity$1(x);
} else {
var x__4433__auto__ = (((x == null))?null:x);
var m__4434__auto__ = (clojure.data.equality_partition[goog.typeOf(x__4433__auto__)]);
if((!((m__4434__auto__ == null)))){
return (m__4434__auto__.cljs$core$IFn$_invoke$arity$1 ? m__4434__auto__.cljs$core$IFn$_invoke$arity$1(x) : m__4434__auto__.call(null,x));
} else {
var m__4431__auto__ = (clojure.data.equality_partition["_"]);
if((!((m__4431__auto__ == null)))){
return (m__4431__auto__.cljs$core$IFn$_invoke$arity$1 ? m__4431__auto__.cljs$core$IFn$_invoke$arity$1(x) : m__4431__auto__.call(null,x));
} else {
throw cljs.core.missing_protocol("EqualityPartition.equality-partition",x);
}
}
}
});


/**
 * Implementation detail. Subject to change.
 * @interface
 */
clojure.data.Diff = function(){};

/**
 * Implementation detail. Subject to change.
 */
clojure.data.diff_similar = (function clojure$data$diff_similar(a,b){
if((((!((a == null)))) && ((!((a.clojure$data$Diff$diff_similar$arity$2 == null)))))){
return a.clojure$data$Diff$diff_similar$arity$2(a,b);
} else {
var x__4433__auto__ = (((a == null))?null:a);
var m__4434__auto__ = (clojure.data.diff_similar[goog.typeOf(x__4433__auto__)]);
if((!((m__4434__auto__ == null)))){
return (m__4434__auto__.cljs$core$IFn$_invoke$arity$2 ? m__4434__auto__.cljs$core$IFn$_invoke$arity$2(a,b) : m__4434__auto__.call(null,a,b));
} else {
var m__4431__auto__ = (clojure.data.diff_similar["_"]);
if((!((m__4431__auto__ == null)))){
return (m__4431__auto__.cljs$core$IFn$_invoke$arity$2 ? m__4431__auto__.cljs$core$IFn$_invoke$arity$2(a,b) : m__4431__auto__.call(null,a,b));
} else {
throw cljs.core.missing_protocol("Diff.diff-similar",a);
}
}
}
});

goog.object.set(clojure.data.EqualityPartition,"null",true);

var G__35132_35156 = clojure.data.equality_partition;
var G__35133_35157 = "null";
var G__35134_35158 = ((function (G__35132_35156,G__35133_35157){
return (function (x){
return new cljs.core.Keyword(null,"atom","atom",-397043653);
});})(G__35132_35156,G__35133_35157))
;
goog.object.set(G__35132_35156,G__35133_35157,G__35134_35158);

goog.object.set(clojure.data.EqualityPartition,"string",true);

var G__35135_35159 = clojure.data.equality_partition;
var G__35136_35160 = "string";
var G__35137_35161 = ((function (G__35135_35159,G__35136_35160){
return (function (x){
return new cljs.core.Keyword(null,"atom","atom",-397043653);
});})(G__35135_35159,G__35136_35160))
;
goog.object.set(G__35135_35159,G__35136_35160,G__35137_35161);

goog.object.set(clojure.data.EqualityPartition,"number",true);

var G__35138_35162 = clojure.data.equality_partition;
var G__35139_35163 = "number";
var G__35140_35164 = ((function (G__35138_35162,G__35139_35163){
return (function (x){
return new cljs.core.Keyword(null,"atom","atom",-397043653);
});})(G__35138_35162,G__35139_35163))
;
goog.object.set(G__35138_35162,G__35139_35163,G__35140_35164);

goog.object.set(clojure.data.EqualityPartition,"array",true);

var G__35141_35165 = clojure.data.equality_partition;
var G__35142_35166 = "array";
var G__35143_35167 = ((function (G__35141_35165,G__35142_35166){
return (function (x){
return new cljs.core.Keyword(null,"sequential","sequential",-1082983960);
});})(G__35141_35165,G__35142_35166))
;
goog.object.set(G__35141_35165,G__35142_35166,G__35143_35167);

goog.object.set(clojure.data.EqualityPartition,"function",true);

var G__35144_35168 = clojure.data.equality_partition;
var G__35145_35169 = "function";
var G__35146_35170 = ((function (G__35144_35168,G__35145_35169){
return (function (x){
return new cljs.core.Keyword(null,"atom","atom",-397043653);
});})(G__35144_35168,G__35145_35169))
;
goog.object.set(G__35144_35168,G__35145_35169,G__35146_35170);

goog.object.set(clojure.data.EqualityPartition,"boolean",true);

var G__35147_35171 = clojure.data.equality_partition;
var G__35148_35172 = "boolean";
var G__35149_35173 = ((function (G__35147_35171,G__35148_35172){
return (function (x){
return new cljs.core.Keyword(null,"atom","atom",-397043653);
});})(G__35147_35171,G__35148_35172))
;
goog.object.set(G__35147_35171,G__35148_35172,G__35149_35173);

goog.object.set(clojure.data.EqualityPartition,"_",true);

var G__35150_35174 = clojure.data.equality_partition;
var G__35151_35175 = "_";
var G__35152_35176 = ((function (G__35150_35174,G__35151_35175){
return (function (x){
if((((!((x == null))))?(((((x.cljs$lang$protocol_mask$partition0$ & (1024))) || ((cljs.core.PROTOCOL_SENTINEL === x.cljs$core$IMap$))))?true:(((!x.cljs$lang$protocol_mask$partition0$))?cljs.core.native_satisfies_QMARK_(cljs.core.IMap,x):false)):cljs.core.native_satisfies_QMARK_(cljs.core.IMap,x))){
return new cljs.core.Keyword(null,"map","map",1371690461);
} else {
if((((!((x == null))))?(((((x.cljs$lang$protocol_mask$partition0$ & (4096))) || ((cljs.core.PROTOCOL_SENTINEL === x.cljs$core$ISet$))))?true:(((!x.cljs$lang$protocol_mask$partition0$))?cljs.core.native_satisfies_QMARK_(cljs.core.ISet,x):false)):cljs.core.native_satisfies_QMARK_(cljs.core.ISet,x))){
return new cljs.core.Keyword(null,"set","set",304602554);
} else {
if((((!((x == null))))?(((((x.cljs$lang$protocol_mask$partition0$ & (16777216))) || ((cljs.core.PROTOCOL_SENTINEL === x.cljs$core$ISequential$))))?true:(((!x.cljs$lang$protocol_mask$partition0$))?cljs.core.native_satisfies_QMARK_(cljs.core.ISequential,x):false)):cljs.core.native_satisfies_QMARK_(cljs.core.ISequential,x))){
return new cljs.core.Keyword(null,"sequential","sequential",-1082983960);
} else {
return new cljs.core.Keyword(null,"atom","atom",-397043653);

}
}
}
});})(G__35150_35174,G__35151_35175))
;
goog.object.set(G__35150_35174,G__35151_35175,G__35152_35176);
goog.object.set(clojure.data.Diff,"null",true);

var G__35177_35201 = clojure.data.diff_similar;
var G__35178_35202 = "null";
var G__35179_35203 = ((function (G__35177_35201,G__35178_35202){
return (function (a,b){
return clojure.data.atom_diff(a,b);
});})(G__35177_35201,G__35178_35202))
;
goog.object.set(G__35177_35201,G__35178_35202,G__35179_35203);

goog.object.set(clojure.data.Diff,"string",true);

var G__35180_35204 = clojure.data.diff_similar;
var G__35181_35205 = "string";
var G__35182_35206 = ((function (G__35180_35204,G__35181_35205){
return (function (a,b){
return clojure.data.atom_diff(a,b);
});})(G__35180_35204,G__35181_35205))
;
goog.object.set(G__35180_35204,G__35181_35205,G__35182_35206);

goog.object.set(clojure.data.Diff,"number",true);

var G__35183_35207 = clojure.data.diff_similar;
var G__35184_35208 = "number";
var G__35185_35209 = ((function (G__35183_35207,G__35184_35208){
return (function (a,b){
return clojure.data.atom_diff(a,b);
});})(G__35183_35207,G__35184_35208))
;
goog.object.set(G__35183_35207,G__35184_35208,G__35185_35209);

goog.object.set(clojure.data.Diff,"array",true);

var G__35186_35210 = clojure.data.diff_similar;
var G__35187_35211 = "array";
var G__35188_35212 = ((function (G__35186_35210,G__35187_35211){
return (function (a,b){
return clojure.data.diff_sequential(a,b);
});})(G__35186_35210,G__35187_35211))
;
goog.object.set(G__35186_35210,G__35187_35211,G__35188_35212);

goog.object.set(clojure.data.Diff,"function",true);

var G__35189_35213 = clojure.data.diff_similar;
var G__35190_35214 = "function";
var G__35191_35215 = ((function (G__35189_35213,G__35190_35214){
return (function (a,b){
return clojure.data.atom_diff(a,b);
});})(G__35189_35213,G__35190_35214))
;
goog.object.set(G__35189_35213,G__35190_35214,G__35191_35215);

goog.object.set(clojure.data.Diff,"boolean",true);

var G__35192_35216 = clojure.data.diff_similar;
var G__35193_35217 = "boolean";
var G__35194_35218 = ((function (G__35192_35216,G__35193_35217){
return (function (a,b){
return clojure.data.atom_diff(a,b);
});})(G__35192_35216,G__35193_35217))
;
goog.object.set(G__35192_35216,G__35193_35217,G__35194_35218);

goog.object.set(clojure.data.Diff,"_",true);

var G__35195_35219 = clojure.data.diff_similar;
var G__35196_35220 = "_";
var G__35197_35221 = ((function (G__35195_35219,G__35196_35220){
return (function (a,b){
var fexpr__35199 = (function (){var G__35200 = clojure.data.equality_partition(a);
var G__35200__$1 = (((G__35200 instanceof cljs.core.Keyword))?G__35200.fqn:null);
switch (G__35200__$1) {
case "atom":
return clojure.data.atom_diff;

break;
case "set":
return clojure.data.diff_set;

break;
case "sequential":
return clojure.data.diff_sequential;

break;
case "map":
return clojure.data.diff_associative;

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__35200__$1)].join('')));

}
})();
return (fexpr__35199.cljs$core$IFn$_invoke$arity$2 ? fexpr__35199.cljs$core$IFn$_invoke$arity$2(a,b) : fexpr__35199.call(null,a,b));
});})(G__35195_35219,G__35196_35220))
;
goog.object.set(G__35195_35219,G__35196_35220,G__35197_35221);
/**
 * Recursively compares a and b, returning a tuple of
 *   [things-only-in-a things-only-in-b things-in-both].
 *   Comparison rules:
 * 
 *   * For equal a and b, return [nil nil a].
 *   * Maps are subdiffed where keys match and values differ.
 *   * Sets are never subdiffed.
 *   * All sequential things are treated as associative collections
 *  by their indexes, with results returned as vectors.
 *   * Everything else (including strings!) is treated as
 *  an atom and compared for equality.
 */
clojure.data.diff = (function clojure$data$diff(a,b){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(a,b)){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [null,null,a], null);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(clojure.data.equality_partition(a),clojure.data.equality_partition(b))){
return clojure.data.diff_similar(a,b);
} else {
return clojure.data.atom_diff(a,b);
}
}
});
