// Compiled by ClojureScript 1.10.520 {:static-fns true}
goog.provide('cljs.compiler');
goog.require('cljs.core');
goog.require('goog.string');
goog.require('clojure.string');
goog.require('clojure.set');
goog.require('cljs.tools.reader');
goog.require('cljs.env');
goog.require('cljs.analyzer');
goog.require('cljs.source_map');
goog.require('goog.string.StringBuffer');
cljs.compiler.js_reserved = cljs.analyzer.js_reserved;
cljs.compiler.es5_GT__EQ_ = cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentHashSet.EMPTY,cljs.core.comp.cljs$core$IFn$_invoke$arity$1(cljs.core.mapcat.cljs$core$IFn$_invoke$arity$1((function (lang){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [lang,cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(clojure.string.replace(cljs.core.name(lang),/^ecmascript/,"es"))], null);
}))),new cljs.core.PersistentVector(null, 9, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ecmascript5","ecmascript5",342717552),new cljs.core.Keyword(null,"ecmascript5-strict","ecmascript5-strict",888234811),new cljs.core.Keyword(null,"ecmascript6","ecmascript6",723864898),new cljs.core.Keyword(null,"ecmascript6-strict","ecmascript6-strict",-786049555),new cljs.core.Keyword(null,"ecmascript-2015","ecmascript-2015",-902254444),new cljs.core.Keyword(null,"ecmascript6-typed","ecmascript6-typed",-1978203054),new cljs.core.Keyword(null,"ecmascript-2016","ecmascript-2016",471574729),new cljs.core.Keyword(null,"ecmascript-2017","ecmascript-2017",620145058),new cljs.core.Keyword(null,"ecmascript-next","ecmascript-next",-1935155962)], null));
cljs.compiler._STAR_recompiled_STAR_ = null;
cljs.compiler._STAR_inputs_STAR_ = null;
cljs.compiler._STAR_source_map_data_STAR_ = null;
cljs.compiler._STAR_source_map_data_gen_col_STAR_ = null;
cljs.compiler._STAR_lexical_renames_STAR_ = cljs.core.PersistentArrayMap.EMPTY;
cljs.compiler.cljs_reserved_file_names = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 1, ["deps.cljs",null], null), null);
/**
 * Gets the part up to the first `.` of a namespace.
 * Returns the empty string for nil.
 * Returns the entire string if no `.` in namespace
 */
cljs.compiler.get_first_ns_segment = (function cljs$compiler$get_first_ns_segment(ns){
var ns__$1 = cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns);
var idx = ns__$1.indexOf(".");
if(((-1) === idx)){
return ns__$1;
} else {
return cljs.core.subs.cljs$core$IFn$_invoke$arity$3(ns__$1,(0),idx);
}
});
cljs.compiler.find_ns_starts_with = (function cljs$compiler$find_ns_starts_with(needle){
return cljs.core.reduce_kv((function (xs,ns,_){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(needle,cljs.compiler.get_first_ns_segment(ns))){
return cljs.core.reduced(needle);
} else {
return null;
}
}),null,new cljs.core.Keyword("cljs.analyzer","namespaces","cljs.analyzer/namespaces",-260788927).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(cljs.env._STAR_compiler_STAR_)));
});
cljs.compiler.shadow_depth = (function cljs$compiler$shadow_depth(s){
var map__30231 = s;
var map__30231__$1 = (((((!((map__30231 == null))))?(((((map__30231.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__30231.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__30231):map__30231);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30231__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30231__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var d = (0);
var G__30234 = info;
var map__30235 = G__30234;
var map__30235__$1 = (((((!((map__30235 == null))))?(((((map__30235.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__30235.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__30235):map__30235);
var shadow = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30235__$1,new cljs.core.Keyword(null,"shadow","shadow",873231803));
var d__$1 = d;
var G__30234__$1 = G__30234;
while(true){
var d__$2 = d__$1;
var map__30239 = G__30234__$1;
var map__30239__$1 = (((((!((map__30239 == null))))?(((((map__30239.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__30239.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__30239):map__30239);
var shadow__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30239__$1,new cljs.core.Keyword(null,"shadow","shadow",873231803));
if(cljs.core.truth_(shadow__$1)){
var G__30241 = (d__$2 + (1));
var G__30242 = shadow__$1;
d__$1 = G__30241;
G__30234__$1 = G__30242;
continue;
} else {
if(cljs.core.truth_((cljs.compiler.find_ns_starts_with.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.find_ns_starts_with.cljs$core$IFn$_invoke$arity$1(cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)) : cljs.compiler.find_ns_starts_with.call(null,cljs.core.str.cljs$core$IFn$_invoke$arity$1(name))))){
return (d__$2 + (1));
} else {
return d__$2;

}
}
break;
}
});
cljs.compiler.hash_scope = (function cljs$compiler$hash_scope(s){
return cljs.core.hash_combine(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(s).cljs$core$IHash$_hash$arity$1(null),cljs.compiler.shadow_depth(s));
});
cljs.compiler.fn_self_name = (function cljs$compiler$fn_self_name(p__30243){
var map__30244 = p__30243;
var map__30244__$1 = (((((!((map__30244 == null))))?(((((map__30244.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__30244.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__30244):map__30244);
var name_var = map__30244__$1;
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30244__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30244__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var name__$1 = clojure.string.replace(cljs.core.str.cljs$core$IFn$_invoke$arity$1(name),"..","_DOT__DOT_");
var map__30246 = info;
var map__30246__$1 = (((((!((map__30246 == null))))?(((((map__30246.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__30246.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__30246):map__30246);
var ns = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30246__$1,new cljs.core.Keyword(null,"ns","ns",441598760));
var fn_scope = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30246__$1,new cljs.core.Keyword(null,"fn-scope","fn-scope",-865664859));
var scoped_name = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.str,cljs.core.interpose.cljs$core$IFn$_invoke$arity$2("_$_",cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.comp.cljs$core$IFn$_invoke$arity$2(cljs.core.str,new cljs.core.Keyword(null,"name","name",1843675177)),fn_scope),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [name__$1], null))));
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((function (){var G__30248 = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.replace(cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns),".","$")),"$",cljs.core.str.cljs$core$IFn$_invoke$arity$1(scoped_name)].join('');
return (cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(G__30248) : cljs.compiler.munge.call(null,G__30248));
})());
});
cljs.compiler.munge_reserved = (function cljs$compiler$munge_reserved(reserved){
return (function (s){
if((!((cljs.core.get.cljs$core$IFn$_invoke$arity$2(reserved,s) == null)))){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(s),"$"].join('');
} else {
return s;
}
});
});
cljs.compiler.munge = (function cljs$compiler$munge(var_args){
var G__30250 = arguments.length;
switch (G__30250) {
case 1:
return cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.compiler.munge.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1 = (function (s){
return cljs.compiler.munge.cljs$core$IFn$_invoke$arity$2(s,cljs.compiler.js_reserved);
});

cljs.compiler.munge.cljs$core$IFn$_invoke$arity$2 = (function (s,reserved){
if(cljs.analyzer.cljs_map_QMARK_(s)){
var name_var = s;
var name = new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(name_var);
var field = new cljs.core.Keyword(null,"field","field",-1302436500).cljs$core$IFn$_invoke$arity$1(name_var);
var info = new cljs.core.Keyword(null,"info","info",-317069002).cljs$core$IFn$_invoke$arity$1(name_var);
if((!((new cljs.core.Keyword(null,"fn-self-name","fn-self-name",1461143531).cljs$core$IFn$_invoke$arity$1(info) == null)))){
return cljs.compiler.fn_self_name(s);
} else {
var depth = cljs.compiler.shadow_depth(s);
var code = cljs.compiler.hash_scope(s);
var renamed = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.compiler._STAR_lexical_renames_STAR_,code);
var name__$1 = ((field === true)?["self__.",cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)].join(''):(((!((renamed == null))))?renamed:name
));
var munged_name = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$2(name__$1,reserved);
if(((field === true) || ((depth === (0))))){
return munged_name;
} else {
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1([cljs.core.str.cljs$core$IFn$_invoke$arity$1(munged_name),"__$",cljs.core.str.cljs$core$IFn$_invoke$arity$1(depth)].join(''));
}
}
} else {
var ss = clojure.string.replace(cljs.core.str.cljs$core$IFn$_invoke$arity$1(s),"..","_DOT__DOT_");
var ss__$1 = clojure.string.replace(ss,(new RegExp("\\/(.)")),".$1");
var rf = cljs.compiler.munge_reserved(reserved);
var ss__$2 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(rf,clojure.string.split.cljs$core$IFn$_invoke$arity$2(ss__$1,/\./));
var ss__$3 = clojure.string.join.cljs$core$IFn$_invoke$arity$2(".",ss__$2);
var ms = (function (){var fexpr__30251 = new cljs.core.Var(function(){return cljs.core.munge_str;},new cljs.core.Symbol("cljs.core","munge-str","cljs.core/munge-str",-301346665,null),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"private","private",-558947994),new cljs.core.Keyword(null,"ns","ns",441598760),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"arglists","arglists",1661989754),new cljs.core.Keyword(null,"doc","doc",1913296891),new cljs.core.Keyword(null,"test","test",577538877)],[true,new cljs.core.Symbol(null,"cljs.core","cljs.core",770546058,null),new cljs.core.Symbol(null,"munge-str","munge-str",-2042069652,null),"cljs/core.cljs",17,1,11478,11478,cljs.core.list(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"name","name",-810760592,null)], null)),null,(cljs.core.truth_(cljs.core.munge_str)?cljs.core.munge_str.cljs$lang$test:null)]));
return (fexpr__30251.cljs$core$IFn$_invoke$arity$1 ? fexpr__30251.cljs$core$IFn$_invoke$arity$1(ss__$3) : fexpr__30251.call(null,ss__$3));
})();
if((s instanceof cljs.core.Symbol)){
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(ms);
} else {
return ms;
}
}
});

cljs.compiler.munge.cljs$lang$maxFixedArity = 2;

cljs.compiler.comma_sep = (function cljs$compiler$comma_sep(xs){
return cljs.core.interpose.cljs$core$IFn$_invoke$arity$2(",",xs);
});
cljs.compiler.escape_char = (function cljs$compiler$escape_char(c){
var cp = goog.string.hashCode(c);
var G__30253 = cp;
switch (G__30253) {
case (34):
return "\\\"";

break;
case (92):
return "\\\\";

break;
case (8):
return "\\b";

break;
case (12):
return "\\f";

break;
case (10):
return "\\n";

break;
case (13):
return "\\r";

break;
case (9):
return "\\t";

break;
default:
if(((((31) < cp)) && ((cp < (127))))){
return c;
} else {
var unpadded = cp.toString((16));
var pad = cljs.core.subs.cljs$core$IFn$_invoke$arity$2("0000",unpadded.length);
return ["\\u",cljs.core.str.cljs$core$IFn$_invoke$arity$1(pad),cljs.core.str.cljs$core$IFn$_invoke$arity$1(unpadded)].join('');
}

}
});
cljs.compiler.escape_string = (function cljs$compiler$escape_string(s){
var sb = (new goog.string.StringBuffer());
var seq__30255_30259 = cljs.core.seq(s);
var chunk__30256_30260 = null;
var count__30257_30261 = (0);
var i__30258_30262 = (0);
while(true){
if((i__30258_30262 < count__30257_30261)){
var c_30263 = chunk__30256_30260.cljs$core$IIndexed$_nth$arity$2(null,i__30258_30262);
sb.append(cljs.compiler.escape_char(c_30263));


var G__30264 = seq__30255_30259;
var G__30265 = chunk__30256_30260;
var G__30266 = count__30257_30261;
var G__30267 = (i__30258_30262 + (1));
seq__30255_30259 = G__30264;
chunk__30256_30260 = G__30265;
count__30257_30261 = G__30266;
i__30258_30262 = G__30267;
continue;
} else {
var temp__5720__auto___30268 = cljs.core.seq(seq__30255_30259);
if(temp__5720__auto___30268){
var seq__30255_30269__$1 = temp__5720__auto___30268;
if(cljs.core.chunked_seq_QMARK_(seq__30255_30269__$1)){
var c__4550__auto___30270 = cljs.core.chunk_first(seq__30255_30269__$1);
var G__30271 = cljs.core.chunk_rest(seq__30255_30269__$1);
var G__30272 = c__4550__auto___30270;
var G__30273 = cljs.core.count(c__4550__auto___30270);
var G__30274 = (0);
seq__30255_30259 = G__30271;
chunk__30256_30260 = G__30272;
count__30257_30261 = G__30273;
i__30258_30262 = G__30274;
continue;
} else {
var c_30275 = cljs.core.first(seq__30255_30269__$1);
sb.append(cljs.compiler.escape_char(c_30275));


var G__30276 = cljs.core.next(seq__30255_30269__$1);
var G__30277 = null;
var G__30278 = (0);
var G__30279 = (0);
seq__30255_30259 = G__30276;
chunk__30256_30260 = G__30277;
count__30257_30261 = G__30278;
i__30258_30262 = G__30279;
continue;
}
} else {
}
}
break;
}

return sb.toString();
});
cljs.compiler.wrap_in_double_quotes = (function cljs$compiler$wrap_in_double_quotes(x){
return ["\"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(x),"\""].join('');
});
if((typeof cljs !== 'undefined') && (typeof cljs.compiler !== 'undefined') && (typeof cljs.compiler.emit_STAR_ !== 'undefined')){
} else {
cljs.compiler.emit_STAR_ = (function (){var method_table__4613__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var prefer_table__4614__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var method_cache__4615__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var cached_hierarchy__4616__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var hierarchy__4617__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"hierarchy","hierarchy",-1053470341),(function (){var fexpr__30280 = cljs.core.get_global_hierarchy;
return (fexpr__30280.cljs$core$IFn$_invoke$arity$0 ? fexpr__30280.cljs$core$IFn$_invoke$arity$0() : fexpr__30280.call(null));
})());
return (new cljs.core.MultiFn(cljs.core.symbol.cljs$core$IFn$_invoke$arity$2("cljs.compiler","emit*"),new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"default","default",-1987822328),hierarchy__4617__auto__,method_table__4613__auto__,prefer_table__4614__auto__,method_cache__4615__auto__,cached_hierarchy__4616__auto__));
})();
}
cljs.compiler.emit = (function cljs$compiler$emit(ast){
if(cljs.core.truth_(cljs.compiler._STAR_source_map_data_STAR_)){
var map__30281_30288 = ast;
var map__30281_30289__$1 = (((((!((map__30281_30288 == null))))?(((((map__30281_30288.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__30281_30288.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__30281_30288):map__30281_30288);
var env_30290 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30281_30289__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
if(cljs.core.truth_(new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(env_30290))){
var map__30283_30291 = env_30290;
var map__30283_30292__$1 = (((((!((map__30283_30291 == null))))?(((((map__30283_30291.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__30283_30291.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__30283_30291):map__30283_30291);
var line_30293 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30283_30292__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column_30294 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30283_30292__$1,new cljs.core.Keyword(null,"column","column",2078222095));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(cljs.compiler._STAR_source_map_data_STAR_,((function (map__30283_30291,map__30283_30292__$1,line_30293,column_30294,map__30281_30288,map__30281_30289__$1,env_30290){
return (function (m){
var minfo = (function (){var G__30285 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"gcol","gcol",309250807),new cljs.core.Keyword(null,"gen-col","gen-col",1901918303).cljs$core$IFn$_invoke$arity$1(m),new cljs.core.Keyword(null,"gline","gline",-1086242431),new cljs.core.Keyword(null,"gen-line","gen-line",589592125).cljs$core$IFn$_invoke$arity$1(m)], null);
if(cljs.core.truth_((function (){var G__30287 = new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(ast);
var fexpr__30286 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"binding","binding",539932593),null,new cljs.core.Keyword(null,"var","var",-769682797),null,new cljs.core.Keyword(null,"js-var","js-var",-1177899142),null,new cljs.core.Keyword(null,"local","local",-1497766724),null], null), null);
return (fexpr__30286.cljs$core$IFn$_invoke$arity$1 ? fexpr__30286.cljs$core$IFn$_invoke$arity$1(G__30287) : fexpr__30286.call(null,G__30287));
})())){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__30285,new cljs.core.Keyword(null,"name","name",1843675177),cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"info","info",-317069002).cljs$core$IFn$_invoke$arity$1(ast))));
} else {
return G__30285;
}
})();
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(m,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"source-map","source-map",1706252311),(line_30293 - (1))], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (minfo,map__30283_30291,map__30283_30292__$1,line_30293,column_30294,map__30281_30288,map__30281_30289__$1,env_30290){
return (function (line__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(line__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(cljs.core.truth_(column_30294)?(column_30294 - (1)):(0))], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(((function (minfo,map__30283_30291,map__30283_30292__$1,line_30293,column_30294,map__30281_30288,map__30281_30289__$1,env_30290){
return (function (column__$1){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(column__$1,minfo);
});})(minfo,map__30283_30291,map__30283_30292__$1,line_30293,column_30294,map__30281_30288,map__30281_30289__$1,env_30290))
,cljs.core.PersistentVector.EMPTY));
});})(minfo,map__30283_30291,map__30283_30292__$1,line_30293,column_30294,map__30281_30288,map__30281_30289__$1,env_30290))
,cljs.core.sorted_map()));
});})(map__30283_30291,map__30283_30292__$1,line_30293,column_30294,map__30281_30288,map__30281_30289__$1,env_30290))
);
} else {
}
} else {
}

return (cljs.compiler.emit_STAR_.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.emit_STAR_.cljs$core$IFn$_invoke$arity$1(ast) : cljs.compiler.emit_STAR_.call(null,ast));
});
cljs.compiler.emits = (function cljs$compiler$emits(var_args){
var G__30303 = arguments.length;
switch (G__30303) {
case 0:
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
case 5:
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]));

break;
default:
var args_arr__4751__auto__ = [];
var len__4730__auto___30310 = arguments.length;
var i__4731__auto___30311 = (0);
while(true){
if((i__4731__auto___30311 < len__4730__auto___30310)){
args_arr__4751__auto__.push((arguments[i__4731__auto___30311]));

var G__30312 = (i__4731__auto___30311 + (1));
i__4731__auto___30311 = G__30312;
continue;
} else {
}
break;
}

var argseq__4752__auto__ = (new cljs.core.IndexedSeq(args_arr__4751__auto__.slice((5)),(0),null));
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),argseq__4752__auto__);

}
});

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$0 = (function (){
return null;
});

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1 = (function (a){
if((a == null)){
} else {
if(cljs.analyzer.cljs_map_QMARK_(a)){
cljs.compiler.emit(a);
} else {
if(cljs.analyzer.cljs_seq_QMARK_(a)){
cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.compiler.emits,a);
} else {
if(goog.isFunction(a)){
(a.cljs$core$IFn$_invoke$arity$0 ? a.cljs$core$IFn$_invoke$arity$0() : a.call(null));
} else {
var s_30313 = (function (){var G__30304 = a;
if((!(typeof a === 'string'))){
return G__30304.toString();
} else {
return G__30304;
}
})();
var temp__5724__auto___30314 = cljs.compiler._STAR_source_map_data_STAR_;
if((temp__5724__auto___30314 == null)){
} else {
var sm_data_30315 = temp__5724__auto___30314;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(sm_data_30315,cljs.core.update,new cljs.core.Keyword(null,"gen-col","gen-col",1901918303),((function (sm_data_30315,temp__5724__auto___30314,s_30313){
return (function (p1__30295_SHARP_){
return (p1__30295_SHARP_ + s_30313.length);
});})(sm_data_30315,temp__5724__auto___30314,s_30313))
);
}

cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([s_30313], 0));

}
}
}
}

return null;
});

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$2 = (function (a,b){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(a);

return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(b);
});

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3 = (function (a,b,c){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(a);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(b);

return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(c);
});

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4 = (function (a,b,c,d){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(a);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(b);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(c);

return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(d);
});

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5 = (function (a,b,c,d,e){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(a);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(b);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(c);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(d);

return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(e);
});

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic = (function (a,b,c,d,e,xs){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(a);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(b);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(c);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(d);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(e);

var seq__30305 = cljs.core.seq(xs);
var chunk__30306 = null;
var count__30307 = (0);
var i__30308 = (0);
while(true){
if((i__30308 < count__30307)){
var x = chunk__30306.cljs$core$IIndexed$_nth$arity$2(null,i__30308);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x);


var G__30316 = seq__30305;
var G__30317 = chunk__30306;
var G__30318 = count__30307;
var G__30319 = (i__30308 + (1));
seq__30305 = G__30316;
chunk__30306 = G__30317;
count__30307 = G__30318;
i__30308 = G__30319;
continue;
} else {
var temp__5720__auto__ = cljs.core.seq(seq__30305);
if(temp__5720__auto__){
var seq__30305__$1 = temp__5720__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__30305__$1)){
var c__4550__auto__ = cljs.core.chunk_first(seq__30305__$1);
var G__30320 = cljs.core.chunk_rest(seq__30305__$1);
var G__30321 = c__4550__auto__;
var G__30322 = cljs.core.count(c__4550__auto__);
var G__30323 = (0);
seq__30305 = G__30320;
chunk__30306 = G__30321;
count__30307 = G__30322;
i__30308 = G__30323;
continue;
} else {
var x = cljs.core.first(seq__30305__$1);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x);


var G__30324 = cljs.core.next(seq__30305__$1);
var G__30325 = null;
var G__30326 = (0);
var G__30327 = (0);
seq__30305 = G__30324;
chunk__30306 = G__30325;
count__30307 = G__30326;
i__30308 = G__30327;
continue;
}
} else {
return null;
}
}
break;
}
});

/** @this {Function} */
cljs.compiler.emits.cljs$lang$applyTo = (function (seq30297){
var G__30298 = cljs.core.first(seq30297);
var seq30297__$1 = cljs.core.next(seq30297);
var G__30299 = cljs.core.first(seq30297__$1);
var seq30297__$2 = cljs.core.next(seq30297__$1);
var G__30300 = cljs.core.first(seq30297__$2);
var seq30297__$3 = cljs.core.next(seq30297__$2);
var G__30301 = cljs.core.first(seq30297__$3);
var seq30297__$4 = cljs.core.next(seq30297__$3);
var G__30302 = cljs.core.first(seq30297__$4);
var seq30297__$5 = cljs.core.next(seq30297__$4);
var self__4717__auto__ = this;
return self__4717__auto__.cljs$core$IFn$_invoke$arity$variadic(G__30298,G__30299,G__30300,G__30301,G__30302,seq30297__$5);
});

cljs.compiler.emits.cljs$lang$maxFixedArity = (5);

cljs.compiler._emitln = (function cljs$compiler$_emitln(){
cljs.core.newline.cljs$core$IFn$_invoke$arity$0();

if(cljs.core.truth_(cljs.compiler._STAR_source_map_data_STAR_)){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(cljs.compiler._STAR_source_map_data_STAR_,(function (p__30328){
var map__30329 = p__30328;
var map__30329__$1 = (((((!((map__30329 == null))))?(((((map__30329.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__30329.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__30329):map__30329);
var m = map__30329__$1;
var gen_line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30329__$1,new cljs.core.Keyword(null,"gen-line","gen-line",589592125));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(m,new cljs.core.Keyword(null,"gen-line","gen-line",589592125),(gen_line + (1)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"gen-col","gen-col",1901918303),(0)], 0));
}));
} else {
}

return null;
});
cljs.compiler.emitln = (function cljs$compiler$emitln(var_args){
var G__30338 = arguments.length;
switch (G__30338) {
case 0:
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
case 5:
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]));

break;
default:
var args_arr__4751__auto__ = [];
var len__4730__auto___30344 = arguments.length;
var i__4731__auto___30345 = (0);
while(true){
if((i__4731__auto___30345 < len__4730__auto___30344)){
args_arr__4751__auto__.push((arguments[i__4731__auto___30345]));

var G__30346 = (i__4731__auto___30345 + (1));
i__4731__auto___30345 = G__30346;
continue;
} else {
}
break;
}

var argseq__4752__auto__ = (new cljs.core.IndexedSeq(args_arr__4751__auto__.slice((5)),(0),null));
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),argseq__4752__auto__);

}
});

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$0 = (function (){
return cljs.compiler._emitln();
});

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1 = (function (a){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(a);

return cljs.compiler._emitln();
});

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2 = (function (a,b){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(a);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(b);

return cljs.compiler._emitln();
});

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3 = (function (a,b,c){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(a);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(b);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(c);

return cljs.compiler._emitln();
});

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4 = (function (a,b,c,d){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(a);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(b);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(c);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(d);

return cljs.compiler._emitln();
});

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5 = (function (a,b,c,d,e){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(a);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(b);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(c);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(d);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(e);

return cljs.compiler._emitln();
});

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic = (function (a,b,c,d,e,xs){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(a);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(b);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(c);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(d);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(e);

var seq__30339_30347 = cljs.core.seq(xs);
var chunk__30340_30348 = null;
var count__30341_30349 = (0);
var i__30342_30350 = (0);
while(true){
if((i__30342_30350 < count__30341_30349)){
var x_30351 = chunk__30340_30348.cljs$core$IIndexed$_nth$arity$2(null,i__30342_30350);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x_30351);


var G__30352 = seq__30339_30347;
var G__30353 = chunk__30340_30348;
var G__30354 = count__30341_30349;
var G__30355 = (i__30342_30350 + (1));
seq__30339_30347 = G__30352;
chunk__30340_30348 = G__30353;
count__30341_30349 = G__30354;
i__30342_30350 = G__30355;
continue;
} else {
var temp__5720__auto___30356 = cljs.core.seq(seq__30339_30347);
if(temp__5720__auto___30356){
var seq__30339_30357__$1 = temp__5720__auto___30356;
if(cljs.core.chunked_seq_QMARK_(seq__30339_30357__$1)){
var c__4550__auto___30358 = cljs.core.chunk_first(seq__30339_30357__$1);
var G__30359 = cljs.core.chunk_rest(seq__30339_30357__$1);
var G__30360 = c__4550__auto___30358;
var G__30361 = cljs.core.count(c__4550__auto___30358);
var G__30362 = (0);
seq__30339_30347 = G__30359;
chunk__30340_30348 = G__30360;
count__30341_30349 = G__30361;
i__30342_30350 = G__30362;
continue;
} else {
var x_30363 = cljs.core.first(seq__30339_30357__$1);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(x_30363);


var G__30364 = cljs.core.next(seq__30339_30357__$1);
var G__30365 = null;
var G__30366 = (0);
var G__30367 = (0);
seq__30339_30347 = G__30364;
chunk__30340_30348 = G__30365;
count__30341_30349 = G__30366;
i__30342_30350 = G__30367;
continue;
}
} else {
}
}
break;
}

return cljs.compiler._emitln();
});

/** @this {Function} */
cljs.compiler.emitln.cljs$lang$applyTo = (function (seq30332){
var G__30333 = cljs.core.first(seq30332);
var seq30332__$1 = cljs.core.next(seq30332);
var G__30334 = cljs.core.first(seq30332__$1);
var seq30332__$2 = cljs.core.next(seq30332__$1);
var G__30335 = cljs.core.first(seq30332__$2);
var seq30332__$3 = cljs.core.next(seq30332__$2);
var G__30336 = cljs.core.first(seq30332__$3);
var seq30332__$4 = cljs.core.next(seq30332__$3);
var G__30337 = cljs.core.first(seq30332__$4);
var seq30332__$5 = cljs.core.next(seq30332__$4);
var self__4717__auto__ = this;
return self__4717__auto__.cljs$core$IFn$_invoke$arity$variadic(G__30333,G__30334,G__30335,G__30336,G__30337,seq30332__$5);
});

cljs.compiler.emitln.cljs$lang$maxFixedArity = (5);

cljs.compiler.emit_str = (function cljs$compiler$emit_str(expr){
var sb__4661__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__30368_30372 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__30369_30373 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__30370_30374 = true;
var _STAR_print_fn_STAR__temp_val__30371_30375 = ((function (_STAR_print_newline_STAR__orig_val__30368_30372,_STAR_print_fn_STAR__orig_val__30369_30373,_STAR_print_newline_STAR__temp_val__30370_30374,sb__4661__auto__){
return (function (x__4662__auto__){
return sb__4661__auto__.append(x__4662__auto__);
});})(_STAR_print_newline_STAR__orig_val__30368_30372,_STAR_print_fn_STAR__orig_val__30369_30373,_STAR_print_newline_STAR__temp_val__30370_30374,sb__4661__auto__))
;
cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__30370_30374;

cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__30371_30375;

try{cljs.compiler.emit(expr);
}finally {cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__30369_30373;

cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__30368_30372;
}
return cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__4661__auto__);
});
if((typeof cljs !== 'undefined') && (typeof cljs.compiler !== 'undefined') && (typeof cljs.compiler.emit_constant_STAR_ !== 'undefined')){
} else {
cljs.compiler.emit_constant_STAR_ = (function (){var method_table__4613__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var prefer_table__4614__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var method_cache__4615__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var cached_hierarchy__4616__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var hierarchy__4617__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"hierarchy","hierarchy",-1053470341),(function (){var fexpr__30376 = cljs.core.get_global_hierarchy;
return (fexpr__30376.cljs$core$IFn$_invoke$arity$0 ? fexpr__30376.cljs$core$IFn$_invoke$arity$0() : fexpr__30376.call(null));
})());
return (new cljs.core.MultiFn(cljs.core.symbol.cljs$core$IFn$_invoke$arity$2("cljs.compiler","emit-constant*"),cljs.core.type,new cljs.core.Keyword(null,"default","default",-1987822328),hierarchy__4617__auto__,method_table__4613__auto__,prefer_table__4614__auto__,method_cache__4615__auto__,cached_hierarchy__4616__auto__));
})();
}









cljs.compiler.all_distinct_QMARK_ = (function cljs$compiler$all_distinct_QMARK_(xs){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.distinct_QMARK_,xs);
});
cljs.compiler.emit_constant_no_meta = (function cljs$compiler$emit_constant_no_meta(x){
if(cljs.analyzer.cljs_seq_QMARK_(x)){
return (cljs.compiler.emit_list.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.emit_list.cljs$core$IFn$_invoke$arity$2(x,cljs.compiler.emit_constants_comma_sep) : cljs.compiler.emit_list.call(null,x,cljs.compiler.emit_constants_comma_sep));
} else {
if(cljs.core.record_QMARK_(x)){
var vec__30377 = cljs.analyzer.record_ns_PLUS_name(x);
var ns = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__30377,(0),null);
var name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__30377,(1),null);
var G__30380 = ns;
var G__30381 = name;
var G__30382 = ((function (G__30380,G__30381,vec__30377,ns,name){
return (function (){
var G__30383 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,x);
return (cljs.compiler.emit_constant.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.emit_constant.cljs$core$IFn$_invoke$arity$1(G__30383) : cljs.compiler.emit_constant.call(null,G__30383));
});})(G__30380,G__30381,vec__30377,ns,name))
;
return (cljs.compiler.emit_record_value.cljs$core$IFn$_invoke$arity$3 ? cljs.compiler.emit_record_value.cljs$core$IFn$_invoke$arity$3(G__30380,G__30381,G__30382) : cljs.compiler.emit_record_value.call(null,G__30380,G__30381,G__30382));
} else {
if(cljs.analyzer.cljs_map_QMARK_(x)){
var G__30384 = cljs.core.keys(x);
var G__30385 = cljs.core.vals(x);
var G__30386 = cljs.compiler.emit_constants_comma_sep;
var G__30387 = cljs.compiler.all_distinct_QMARK_;
return (cljs.compiler.emit_map.cljs$core$IFn$_invoke$arity$4 ? cljs.compiler.emit_map.cljs$core$IFn$_invoke$arity$4(G__30384,G__30385,G__30386,G__30387) : cljs.compiler.emit_map.call(null,G__30384,G__30385,G__30386,G__30387));
} else {
if(cljs.analyzer.cljs_vector_QMARK_(x)){
return (cljs.compiler.emit_vector.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.emit_vector.cljs$core$IFn$_invoke$arity$2(x,cljs.compiler.emit_constants_comma_sep) : cljs.compiler.emit_vector.call(null,x,cljs.compiler.emit_constants_comma_sep));
} else {
if(cljs.analyzer.cljs_set_QMARK_(x)){
return (cljs.compiler.emit_set.cljs$core$IFn$_invoke$arity$3 ? cljs.compiler.emit_set.cljs$core$IFn$_invoke$arity$3(x,cljs.compiler.emit_constants_comma_sep,cljs.compiler.all_distinct_QMARK_) : cljs.compiler.emit_set.call(null,x,cljs.compiler.emit_constants_comma_sep,cljs.compiler.all_distinct_QMARK_));
} else {
return (cljs.compiler.emit_constant_STAR_.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.emit_constant_STAR_.cljs$core$IFn$_invoke$arity$1(x) : cljs.compiler.emit_constant_STAR_.call(null,x));

}
}
}
}
}
});
cljs.compiler.emit_constant = (function cljs$compiler$emit_constant(v){
var m = cljs.analyzer.elide_irrelevant_meta(cljs.core.meta(v));
if((!((cljs.core.seq(m) == null)))){
var G__30388 = ((function (m){
return (function (){
return cljs.compiler.emit_constant_no_meta(v);
});})(m))
;
var G__30389 = ((function (G__30388,m){
return (function (){
return cljs.compiler.emit_constant_no_meta(m);
});})(G__30388,m))
;
return (cljs.compiler.emit_with_meta.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.emit_with_meta.cljs$core$IFn$_invoke$arity$2(G__30388,G__30389) : cljs.compiler.emit_with_meta.call(null,G__30388,G__30389));
} else {
return cljs.compiler.emit_constant_no_meta(v);
}
});
cljs.compiler.emit_constant_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"default","default",-1987822328),(function (x){
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2(["failed compiling constant: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(x),"; ",cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.type(x)], 0))," is not a valid ClojureScript constant."].join(''),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"constant","constant",-379609303),x,new cljs.core.Keyword(null,"type","type",1174270348),cljs.core.type(x),new cljs.core.Keyword("clojure.error","phase","clojure.error/phase",275140358),new cljs.core.Keyword(null,"compilation","compilation",-1328774561)], null));
}));
cljs.compiler.emit_constant_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,null,(function (x){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("null");
}));
cljs.compiler.emit_constant_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,Number,(function (x){
if(cljs.core.truth_(isNaN(x))){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("NaN");
} else {
if(cljs.core.not(isFinite(x))){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1((((x > (0)))?"Infinity":"-Infinity"));
} else {
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("(",x,")");

}
}
}));
cljs.compiler.emit_constant_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,String,(function (x){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(cljs.compiler.wrap_in_double_quotes(cljs.compiler.escape_string(x)));
}));
cljs.compiler.emit_constant_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,Boolean,(function (x){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(x)?"true":"false"));
}));
cljs.compiler.emit_constant_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,RegExp,(function (x){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("",cljs.core.str.cljs$core$IFn$_invoke$arity$1(x))){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("(new RegExp(\"\"))");
} else {
var vec__30390 = cljs.core.re_find(/^(?:\(\?([idmsux]*)\))?(.*)/,cljs.core.str.cljs$core$IFn$_invoke$arity$1(x));
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__30390,(0),null);
var flags = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__30390,(1),null);
var pattern = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__30390,(2),null);
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(pattern);
}
}));
cljs.compiler.emits_keyword = (function cljs$compiler$emits_keyword(kw){
var ns = cljs.core.namespace(kw);
var name = cljs.core.name(kw);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("new cljs.core.Keyword(");

cljs.compiler.emit_constant(ns);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");

cljs.compiler.emit_constant(name);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");

cljs.compiler.emit_constant((cljs.core.truth_(ns)?[ns,"/",name].join(''):name));

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");

cljs.compiler.emit_constant(cljs.core.hash(kw));

return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(")");
});
cljs.compiler.emits_symbol = (function cljs$compiler$emits_symbol(sym){
var ns = cljs.core.namespace(sym);
var name = cljs.core.name(sym);
var symstr = (((!((ns == null))))?[ns,"/",name].join(''):name);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("new cljs.core.Symbol(");

cljs.compiler.emit_constant(ns);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");

cljs.compiler.emit_constant(name);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");

cljs.compiler.emit_constant(symstr);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");

cljs.compiler.emit_constant(cljs.core.hash(sym));

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");

cljs.compiler.emit_constant(null);

return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(")");
});
cljs.compiler.emit_constant_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,cljs.core.Keyword,(function (x){
var temp__5718__auto__ = (function (){var and__4120__auto__ = new cljs.core.Keyword(null,"emit-constants","emit-constants",-476585410).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"options","options",99638489).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(cljs.env._STAR_compiler_STAR_)));
if(cljs.core.truth_(and__4120__auto__)){
var G__30393 = new cljs.core.Keyword("cljs.analyzer","constant-table","cljs.analyzer/constant-table",-114131889).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(cljs.env._STAR_compiler_STAR_));
return (x.cljs$core$IFn$_invoke$arity$1 ? x.cljs$core$IFn$_invoke$arity$1(G__30393) : x.call(null,G__30393));
} else {
return and__4120__auto__;
}
})();
if(cljs.core.truth_(temp__5718__auto__)){
var value = temp__5718__auto__;
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$2("cljs.core.",value);
} else {
return cljs.compiler.emits_keyword(x);
}
}));
cljs.compiler.emit_constant_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,cljs.core.Symbol,(function (x){
var temp__5718__auto__ = (function (){var and__4120__auto__ = new cljs.core.Keyword(null,"emit-constants","emit-constants",-476585410).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"options","options",99638489).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(cljs.env._STAR_compiler_STAR_)));
if(cljs.core.truth_(and__4120__auto__)){
var G__30394 = new cljs.core.Keyword("cljs.analyzer","constant-table","cljs.analyzer/constant-table",-114131889).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(cljs.env._STAR_compiler_STAR_));
return (x.cljs$core$IFn$_invoke$arity$1 ? x.cljs$core$IFn$_invoke$arity$1(G__30394) : x.call(null,G__30394));
} else {
return and__4120__auto__;
}
})();
if(cljs.core.truth_(temp__5718__auto__)){
var value = temp__5718__auto__;
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$2("cljs.core.",value);
} else {
return cljs.compiler.emits_symbol(x);
}
}));
cljs.compiler.emit_constants_comma_sep = (function cljs$compiler$emit_constants_comma_sep(cs){
return (function (){
return cljs.core.doall.cljs$core$IFn$_invoke$arity$1(cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2((function (i,m){
if(cljs.core.even_QMARK_(i)){
return cljs.compiler.emit_constant(m);
} else {
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(m);
}
}),cljs.compiler.comma_sep(cs)));
});
});
cljs.compiler.array_map_threshold = (8);
cljs.compiler.emit_constant_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,Date,(function (date){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("new Date(",date.getTime(),")");
}));
cljs.compiler.emit_constant_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,cljs.core.UUID,(function (uuid){
var uuid_str = uuid.toString();
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("new cljs.core.UUID(\"",uuid_str,"\", ",cljs.core.hash(uuid_str),")");
}));
cljs.compiler.emit_constant_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,cljs.tagged_literals.JSValue,(function (v){
var items = v.val;
if(cljs.core.map_QMARK_(items)){
var G__30396 = items;
var G__30397 = ((function (G__30396,items){
return (function (p1__30395_SHARP_){
return ((function (G__30396,items){
return (function (){
return cljs.compiler.emit_constant(p1__30395_SHARP_);
});
;})(G__30396,items))
});})(G__30396,items))
;
return (cljs.compiler.emit_js_object.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.emit_js_object.cljs$core$IFn$_invoke$arity$2(G__30396,G__30397) : cljs.compiler.emit_js_object.call(null,G__30396,G__30397));
} else {
return (cljs.compiler.emit_js_array.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.emit_js_array.cljs$core$IFn$_invoke$arity$2(items,cljs.compiler.emit_constants_comma_sep) : cljs.compiler.emit_js_array.call(null,items,cljs.compiler.emit_constants_comma_sep));
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"no-op","no-op",-93046065),(function (m){
return null;
}));
cljs.compiler.emit_var = (function cljs$compiler$emit_var(p__30399){
var map__30400 = p__30399;
var map__30400__$1 = (((((!((map__30400 == null))))?(((((map__30400.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__30400.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__30400):map__30400);
var ast = map__30400__$1;
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30400__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30400__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30400__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var temp__5718__auto__ = new cljs.core.Keyword(null,"const-expr","const-expr",-1379382292).cljs$core$IFn$_invoke$arity$1(ast);
if(cljs.core.truth_(temp__5718__auto__)){
var const_expr = temp__5718__auto__;
return cljs.compiler.emit(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(const_expr,new cljs.core.Keyword(null,"env","env",-1815813235),env));
} else {
var map__30402 = cljs.core.deref(cljs.env._STAR_compiler_STAR_);
var map__30402__$1 = (((((!((map__30402 == null))))?(((((map__30402.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__30402.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__30402):map__30402);
var cenv = map__30402__$1;
var options = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30402__$1,new cljs.core.Keyword(null,"options","options",99638489));
var var_name = new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(info);
var info__$1 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.namespace(var_name),"js"))?(function (){var js_module_name = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cenv,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"js-module-index","js-module-index",2072061931),cljs.core.name(var_name),new cljs.core.Keyword(null,"name","name",1843675177)], null));
var or__4131__auto__ = js_module_name;
if(cljs.core.truth_(or__4131__auto__)){
return or__4131__auto__;
} else {
return cljs.core.name(var_name);
}
})():info);
if(cljs.core.truth_(new cljs.core.Keyword(null,"binding-form?","binding-form?",1728940169).cljs$core$IFn$_invoke$arity$1(ast))){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ast));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"statement","statement",-32780863),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
return null;
} else {
var reserved = (function (){var G__30404 = cljs.compiler.js_reserved;
if(cljs.core.truth_((function (){var and__4120__auto__ = (function (){var G__30406 = new cljs.core.Keyword(null,"language-out","language-out",334619882).cljs$core$IFn$_invoke$arity$1(options);
return (cljs.compiler.es5_GT__EQ_.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.es5_GT__EQ_.cljs$core$IFn$_invoke$arity$1(G__30406) : cljs.compiler.es5_GT__EQ_.call(null,G__30406));
})();
if(cljs.core.truth_(and__4120__auto__)){
return (!((cljs.core.namespace(var_name) == null)));
} else {
return and__4120__auto__;
}
})())){
return clojure.set.difference.cljs$core$IFn$_invoke$arity$2(G__30404,cljs.analyzer.es5_allowed);
} else {
return G__30404;
}
})();
var js_module = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cenv,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"js-namespaces","js-namespaces",-471353612),(function (){var or__4131__auto__ = cljs.core.namespace(var_name);
if(cljs.core.truth_(or__4131__auto__)){
return or__4131__auto__;
} else {
return cljs.core.name(var_name);
}
})()], null));
var info__$2 = (function (){var G__30407 = info__$1;
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(form,new cljs.core.Symbol("js","-Infinity","js/-Infinity",958706333,null))){
return cljs.compiler.munge.cljs$core$IFn$_invoke$arity$2(G__30407,reserved);
} else {
return G__30407;
}
})();
var env__30223__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__30223__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

var G__30408_30409 = new cljs.core.Keyword(null,"module-type","module-type",1392760304).cljs$core$IFn$_invoke$arity$1(js_module);
var G__30408_30410__$1 = (((G__30408_30409 instanceof cljs.core.Keyword))?G__30408_30409.fqn:null);
switch (G__30408_30410__$1) {
case "commonjs":
if(cljs.core.truth_(cljs.core.namespace(var_name))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$2(cljs.core.namespace(var_name),reserved),"[\"default\"].",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$2(cljs.core.name(var_name),reserved));
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$2(cljs.core.name(var_name),reserved),"[\"default\"]");
}

break;
case "es6":
if(cljs.core.truth_((function (){var and__4120__auto__ = cljs.core.namespace(var_name);
if(cljs.core.truth_(and__4120__auto__)){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("default",cljs.core.name(var_name));
} else {
return and__4120__auto__;
}
})())){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$2(cljs.core.namespace(var_name),reserved),"[\"default\"]");
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(info__$2);
}

break;
default:
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(info__$2);

}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__30223__auto__))){
return null;
} else {
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
}
}
}
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"var","var",-769682797),(function (expr){
return cljs.compiler.emit_var(expr);
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"binding","binding",539932593),(function (expr){
return cljs.compiler.emit_var(expr);
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"js-var","js-var",-1177899142),(function (expr){
return cljs.compiler.emit_var(expr);
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"local","local",-1497766724),(function (expr){
return cljs.compiler.emit_var(expr);
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"the-var","the-var",1428415613),(function (p__30412){
var map__30413 = p__30412;
var map__30413__$1 = (((((!((map__30413 == null))))?(((((map__30413.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__30413.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__30413):map__30413);
var arg = map__30413__$1;
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30413__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var var$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30413__$1,new cljs.core.Keyword(null,"var","var",-769682797));
var sym = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30413__$1,new cljs.core.Keyword(null,"sym","sym",-1444860305));
var meta = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30413__$1,new cljs.core.Keyword(null,"meta","meta",1499536964));
if(cljs.analyzer.ast_QMARK_(sym)){
} else {
throw (new Error("Assert failed: (ana/ast? sym)"));
}

if(cljs.analyzer.ast_QMARK_(meta)){
} else {
throw (new Error("Assert failed: (ana/ast? meta)"));
}

var map__30415 = new cljs.core.Keyword(null,"info","info",-317069002).cljs$core$IFn$_invoke$arity$1(var$);
var map__30415__$1 = (((((!((map__30415 == null))))?(((((map__30415.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__30415.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__30415):map__30415);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30415__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var env__30223__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__30223__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic("new cljs.core.Var(function(){return ",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name),";},",sym,",",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([meta,")"], 0));

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__30223__auto__))){
return null;
} else {
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
}
}));
cljs.compiler.emit_with_meta = (function cljs$compiler$emit_with_meta(expr,meta){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("cljs.core.with_meta(",expr,",",meta,")");
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"with-meta","with-meta",-1566856820),(function (p__30417){
var map__30418 = p__30417;
var map__30418__$1 = (((((!((map__30418 == null))))?(((((map__30418.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__30418.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__30418):map__30418);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30418__$1,new cljs.core.Keyword(null,"expr","expr",745722291));
var meta = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30418__$1,new cljs.core.Keyword(null,"meta","meta",1499536964));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30418__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var env__30223__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__30223__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

cljs.compiler.emit_with_meta(expr,meta);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__30223__auto__))){
return null;
} else {
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
}
}));
cljs.compiler.distinct_keys_QMARK_ = (function cljs$compiler$distinct_keys_QMARK_(keys){
var keys__$1 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.analyzer.unwrap_quote,keys);
return ((cljs.core.every_QMARK_(((function (keys__$1){
return (function (p1__30420_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(p1__30420_SHARP_),new cljs.core.Keyword(null,"const","const",1709929842));
});})(keys__$1))
,keys__$1)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.count(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentHashSet.EMPTY,keys__$1)),cljs.core.count(keys__$1))));
});
cljs.compiler.emit_map = (function cljs$compiler$emit_map(keys,vals,comma_sep,distinct_keys_QMARK_){
if((cljs.core.count(keys) === (0))){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("cljs.core.PersistentArrayMap.EMPTY");
} else {
if((cljs.core.count(keys) <= cljs.compiler.array_map_threshold)){
if(cljs.core.truth_((distinct_keys_QMARK_.cljs$core$IFn$_invoke$arity$1 ? distinct_keys_QMARK_.cljs$core$IFn$_invoke$arity$1(keys) : distinct_keys_QMARK_.call(null,keys)))){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("new cljs.core.PersistentArrayMap(null, ",cljs.core.count(keys),", [",(function (){var G__30421 = cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(keys,vals);
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__30421) : comma_sep.call(null,G__30421));
})(),"], null)");
} else {
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("cljs.core.PersistentArrayMap.createAsIfByAssoc([",(function (){var G__30422 = cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(keys,vals);
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__30422) : comma_sep.call(null,G__30422));
})(),"])");
}
} else {
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("cljs.core.PersistentHashMap.fromArrays([",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(keys) : comma_sep.call(null,keys)),"],[",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(vals) : comma_sep.call(null,vals)),"])");

}
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"map","map",1371690461),(function (p__30423){
var map__30424 = p__30423;
var map__30424__$1 = (((((!((map__30424 == null))))?(((((map__30424.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__30424.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__30424):map__30424);
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30424__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var keys = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30424__$1,new cljs.core.Keyword(null,"keys","keys",1068423698));
var vals = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30424__$1,new cljs.core.Keyword(null,"vals","vals",768058733));
var env__30223__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__30223__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

cljs.compiler.emit_map(keys,vals,cljs.compiler.comma_sep,cljs.compiler.distinct_keys_QMARK_);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__30223__auto__))){
return null;
} else {
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
}
}));
cljs.compiler.emit_list = (function cljs$compiler$emit_list(items,comma_sep){
if(cljs.core.empty_QMARK_(items)){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("cljs.core.List.EMPTY");
} else {
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("cljs.core.list(",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(items) : comma_sep.call(null,items)),")");
}
});
cljs.compiler.emit_vector = (function cljs$compiler$emit_vector(items,comma_sep){
if(cljs.core.empty_QMARK_(items)){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("cljs.core.PersistentVector.EMPTY");
} else {
var cnt = cljs.core.count(items);
if((cnt < (32))){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("new cljs.core.PersistentVector(null, ",cnt,", 5, cljs.core.PersistentVector.EMPTY_NODE, [",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(items) : comma_sep.call(null,items)),"], null)");
} else {
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("cljs.core.PersistentVector.fromArray([",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(items) : comma_sep.call(null,items)),"], true)");
}
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"vector","vector",1902966158),(function (p__30426){
var map__30427 = p__30426;
var map__30427__$1 = (((((!((map__30427 == null))))?(((((map__30427.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__30427.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__30427):map__30427);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30427__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30427__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var env__30223__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__30223__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

cljs.compiler.emit_vector(items,cljs.compiler.comma_sep);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__30223__auto__))){
return null;
} else {
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
}
}));
cljs.compiler.distinct_constants_QMARK_ = (function cljs$compiler$distinct_constants_QMARK_(items){
var items__$1 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.analyzer.unwrap_quote,items);
return ((cljs.core.every_QMARK_(((function (items__$1){
return (function (p1__30429_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(p1__30429_SHARP_),new cljs.core.Keyword(null,"const","const",1709929842));
});})(items__$1))
,items__$1)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.count(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentHashSet.EMPTY,items__$1)),cljs.core.count(items__$1))));
});
cljs.compiler.emit_set = (function cljs$compiler$emit_set(items,comma_sep,distinct_constants_QMARK_){
if(cljs.core.empty_QMARK_(items)){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("cljs.core.PersistentHashSet.EMPTY");
} else {
if(cljs.core.truth_((distinct_constants_QMARK_.cljs$core$IFn$_invoke$arity$1 ? distinct_constants_QMARK_.cljs$core$IFn$_invoke$arity$1(items) : distinct_constants_QMARK_.call(null,items)))){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, ",cljs.core.count(items),", [",(function (){var G__30430 = cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(items,cljs.core.repeat.cljs$core$IFn$_invoke$arity$1("null"));
return (comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(G__30430) : comma_sep.call(null,G__30430));
})(),"], null), null)");
} else {
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("cljs.core.PersistentHashSet.createAsIfByAssoc([",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(items) : comma_sep.call(null,items)),"])");

}
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"set","set",304602554),(function (p__30431){
var map__30432 = p__30431;
var map__30432__$1 = (((((!((map__30432 == null))))?(((((map__30432.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__30432.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__30432):map__30432);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30432__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30432__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var env__30223__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__30223__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

cljs.compiler.emit_set(items,cljs.compiler.comma_sep,cljs.compiler.distinct_constants_QMARK_);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__30223__auto__))){
return null;
} else {
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
}
}));
cljs.compiler.emit_js_object = (function cljs$compiler$emit_js_object(items,emit_js_object_val){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("({");

var temp__5720__auto___30456 = cljs.core.seq(items);
if(temp__5720__auto___30456){
var items_30457__$1 = temp__5720__auto___30456;
var vec__30434_30458 = items_30457__$1;
var seq__30435_30459 = cljs.core.seq(vec__30434_30458);
var first__30436_30460 = cljs.core.first(seq__30435_30459);
var seq__30435_30461__$1 = cljs.core.next(seq__30435_30459);
var vec__30437_30462 = first__30436_30460;
var k_30463 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__30437_30462,(0),null);
var v_30464 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__30437_30462,(1),null);
var r_30465 = seq__30435_30461__$1;
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4("\"",cljs.core.name(k_30463),"\": ",(emit_js_object_val.cljs$core$IFn$_invoke$arity$1 ? emit_js_object_val.cljs$core$IFn$_invoke$arity$1(v_30464) : emit_js_object_val.call(null,v_30464)));

var seq__30440_30466 = cljs.core.seq(r_30465);
var chunk__30441_30467 = null;
var count__30442_30468 = (0);
var i__30443_30469 = (0);
while(true){
if((i__30443_30469 < count__30442_30468)){
var vec__30450_30470 = chunk__30441_30467.cljs$core$IIndexed$_nth$arity$2(null,i__30443_30469);
var k_30471__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__30450_30470,(0),null);
var v_30472__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__30450_30470,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4(", \"",cljs.core.name(k_30471__$1),"\": ",(emit_js_object_val.cljs$core$IFn$_invoke$arity$1 ? emit_js_object_val.cljs$core$IFn$_invoke$arity$1(v_30472__$1) : emit_js_object_val.call(null,v_30472__$1)));


var G__30473 = seq__30440_30466;
var G__30474 = chunk__30441_30467;
var G__30475 = count__30442_30468;
var G__30476 = (i__30443_30469 + (1));
seq__30440_30466 = G__30473;
chunk__30441_30467 = G__30474;
count__30442_30468 = G__30475;
i__30443_30469 = G__30476;
continue;
} else {
var temp__5720__auto___30477__$1 = cljs.core.seq(seq__30440_30466);
if(temp__5720__auto___30477__$1){
var seq__30440_30478__$1 = temp__5720__auto___30477__$1;
if(cljs.core.chunked_seq_QMARK_(seq__30440_30478__$1)){
var c__4550__auto___30479 = cljs.core.chunk_first(seq__30440_30478__$1);
var G__30480 = cljs.core.chunk_rest(seq__30440_30478__$1);
var G__30481 = c__4550__auto___30479;
var G__30482 = cljs.core.count(c__4550__auto___30479);
var G__30483 = (0);
seq__30440_30466 = G__30480;
chunk__30441_30467 = G__30481;
count__30442_30468 = G__30482;
i__30443_30469 = G__30483;
continue;
} else {
var vec__30453_30484 = cljs.core.first(seq__30440_30478__$1);
var k_30485__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__30453_30484,(0),null);
var v_30486__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__30453_30484,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4(", \"",cljs.core.name(k_30485__$1),"\": ",(emit_js_object_val.cljs$core$IFn$_invoke$arity$1 ? emit_js_object_val.cljs$core$IFn$_invoke$arity$1(v_30486__$1) : emit_js_object_val.call(null,v_30486__$1)));


var G__30487 = cljs.core.next(seq__30440_30478__$1);
var G__30488 = null;
var G__30489 = (0);
var G__30490 = (0);
seq__30440_30466 = G__30487;
chunk__30441_30467 = G__30488;
count__30442_30468 = G__30489;
i__30443_30469 = G__30490;
continue;
}
} else {
}
}
break;
}
} else {
}

return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("})");
});
cljs.compiler.emit_js_array = (function cljs$compiler$emit_js_array(items,comma_sep){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("[",(comma_sep.cljs$core$IFn$_invoke$arity$1 ? comma_sep.cljs$core$IFn$_invoke$arity$1(items) : comma_sep.call(null,items)),"]");
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"js-object","js-object",1830199158),(function (p__30491){
var map__30492 = p__30491;
var map__30492__$1 = (((((!((map__30492 == null))))?(((((map__30492.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__30492.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__30492):map__30492);
var keys = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30492__$1,new cljs.core.Keyword(null,"keys","keys",1068423698));
var vals = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30492__$1,new cljs.core.Keyword(null,"vals","vals",768058733));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30492__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var env__30223__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__30223__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

cljs.compiler.emit_js_object(cljs.core.map.cljs$core$IFn$_invoke$arity$3(cljs.core.vector,keys,vals),cljs.core.identity);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__30223__auto__))){
return null;
} else {
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"js-array","js-array",-1210185421),(function (p__30494){
var map__30495 = p__30494;
var map__30495__$1 = (((((!((map__30495 == null))))?(((((map__30495.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__30495.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__30495):map__30495);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30495__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30495__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var env__30223__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__30223__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

cljs.compiler.emit_js_array(items,cljs.compiler.comma_sep);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__30223__auto__))){
return null;
} else {
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
}
}));
cljs.compiler.emit_record_value = (function cljs$compiler$emit_record_value(ns,name,items){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(ns,".map__GT_",name,"(",items,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([")"], 0));
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"quote","quote",-262615245),(function (p__30497){
var map__30498 = p__30497;
var map__30498__$1 = (((((!((map__30498 == null))))?(((((map__30498.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__30498.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__30498):map__30498);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30498__$1,new cljs.core.Keyword(null,"expr","expr",745722291));
return cljs.compiler.emit(expr);
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"const","const",1709929842),(function (p__30500){
var map__30501 = p__30500;
var map__30501__$1 = (((((!((map__30501 == null))))?(((((map__30501.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__30501.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__30501):map__30501);
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30501__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30501__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"statement","statement",-32780863),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
return null;
} else {
var env__30223__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__30223__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

cljs.compiler.emit_constant(form);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__30223__auto__))){
return null;
} else {
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
}
}
}));
cljs.compiler.truthy_constant_QMARK_ = (function cljs$compiler$truthy_constant_QMARK_(expr){
var map__30503 = cljs.analyzer.unwrap_quote(expr);
var map__30503__$1 = (((((!((map__30503 == null))))?(((((map__30503.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__30503.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__30503):map__30503);
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30503__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30503__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var const_expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30503__$1,new cljs.core.Keyword(null,"const-expr","const-expr",-1379382292));
var or__4131__auto__ = (function (){var and__4120__auto__ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(op,new cljs.core.Keyword(null,"const","const",1709929842));
if(and__4120__auto__){
var and__4120__auto____$1 = form;
if(cljs.core.truth_(and__4120__auto____$1)){
return (!(((((typeof form === 'string') && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(form,"")))) || (((typeof form === 'number') && ((form === (0))))))));
} else {
return and__4120__auto____$1;
}
} else {
return and__4120__auto__;
}
})();
if(cljs.core.truth_(or__4131__auto__)){
return or__4131__auto__;
} else {
var and__4120__auto__ = (!((const_expr == null)));
if(and__4120__auto__){
return (cljs.compiler.truthy_constant_QMARK_.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.truthy_constant_QMARK_.cljs$core$IFn$_invoke$arity$1(const_expr) : cljs.compiler.truthy_constant_QMARK_.call(null,const_expr));
} else {
return and__4120__auto__;
}
}
});
cljs.compiler.falsey_constant_QMARK_ = (function cljs$compiler$falsey_constant_QMARK_(expr){
var map__30505 = cljs.analyzer.unwrap_quote(expr);
var map__30505__$1 = (((((!((map__30505 == null))))?(((((map__30505.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__30505.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__30505):map__30505);
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30505__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30505__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var const_expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30505__$1,new cljs.core.Keyword(null,"const-expr","const-expr",-1379382292));
var or__4131__auto__ = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(op,new cljs.core.Keyword(null,"const","const",1709929842))) && (((form === false) || ((form == null)))));
if(or__4131__auto__){
return or__4131__auto__;
} else {
var and__4120__auto__ = (!((const_expr == null)));
if(and__4120__auto__){
return (cljs.compiler.falsey_constant_QMARK_.cljs$core$IFn$_invoke$arity$1 ? cljs.compiler.falsey_constant_QMARK_.cljs$core$IFn$_invoke$arity$1(const_expr) : cljs.compiler.falsey_constant_QMARK_.call(null,const_expr));
} else {
return and__4120__auto__;
}
}
});
cljs.compiler.safe_test_QMARK_ = (function cljs$compiler$safe_test_QMARK_(env,e){
var tag = cljs.analyzer.infer_tag(env,e);
var or__4131__auto__ = (function (){var fexpr__30508 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Symbol(null,"seq","seq",-177272256,null),null,new cljs.core.Symbol(null,"boolean","boolean",-278886877,null),null], null), null);
return (fexpr__30508.cljs$core$IFn$_invoke$arity$1 ? fexpr__30508.cljs$core$IFn$_invoke$arity$1(tag) : fexpr__30508.call(null,tag));
})();
if(cljs.core.truth_(or__4131__auto__)){
return or__4131__auto__;
} else {
return cljs.compiler.truthy_constant_QMARK_(e);
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"if","if",-458814265),(function (p__30509){
var map__30510 = p__30509;
var map__30510__$1 = (((((!((map__30510 == null))))?(((((map__30510.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__30510.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__30510):map__30510);
var test = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30510__$1,new cljs.core.Keyword(null,"test","test",577538877));
var then = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30510__$1,new cljs.core.Keyword(null,"then","then",460598070));
var else$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30510__$1,new cljs.core.Keyword(null,"else","else",-1508377146));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30510__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var unchecked = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30510__$1,new cljs.core.Keyword(null,"unchecked","unchecked",924418378));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
var checked = cljs.core.not((function (){var or__4131__auto__ = unchecked;
if(cljs.core.truth_(or__4131__auto__)){
return or__4131__auto__;
} else {
return cljs.compiler.safe_test_QMARK_(env,test);
}
})());
if(cljs.core.truth_(cljs.compiler.truthy_constant_QMARK_(test))){
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(then);
} else {
if(cljs.core.truth_(cljs.compiler.falsey_constant_QMARK_(test))){
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(else$);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic("(",((checked)?"cljs.core.truth_":null),"(",test,")?",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([then,":",else$,")"], 0));
} else {
if(checked){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if(cljs.core.truth_(",test,")){");
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if(",test,"){");
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(then,"} else {");

return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(else$,"}");
}

}
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"case","case",1143702196),(function (p__30512){
var map__30513 = p__30512;
var map__30513__$1 = (((((!((map__30513 == null))))?(((((map__30513.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__30513.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__30513):map__30513);
var v = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30513__$1,new cljs.core.Keyword(null,"test","test",577538877));
var nodes = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30513__$1,new cljs.core.Keyword(null,"nodes","nodes",-2099585805));
var default$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30513__$1,new cljs.core.Keyword(null,"default","default",-1987822328));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30513__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env),new cljs.core.Keyword(null,"expr","expr",745722291))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("(function(){");
} else {
}

var gs = cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("caseval__");
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",gs,";");
} else {
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("switch (",v,") {");

var seq__30515_30551 = cljs.core.seq(nodes);
var chunk__30516_30552 = null;
var count__30517_30553 = (0);
var i__30518_30554 = (0);
while(true){
if((i__30518_30554 < count__30517_30553)){
var map__30535_30555 = chunk__30516_30552.cljs$core$IIndexed$_nth$arity$2(null,i__30518_30554);
var map__30535_30556__$1 = (((((!((map__30535_30555 == null))))?(((((map__30535_30555.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__30535_30555.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__30535_30555):map__30535_30555);
var ts_30557 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30535_30556__$1,new cljs.core.Keyword(null,"tests","tests",-1041085625));
var map__30536_30558 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30535_30556__$1,new cljs.core.Keyword(null,"then","then",460598070));
var map__30536_30559__$1 = (((((!((map__30536_30558 == null))))?(((((map__30536_30558.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__30536_30558.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__30536_30558):map__30536_30558);
var then_30560 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30536_30559__$1,new cljs.core.Keyword(null,"then","then",460598070));
var seq__30539_30561 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"test","test",577538877),ts_30557));
var chunk__30540_30562 = null;
var count__30541_30563 = (0);
var i__30542_30564 = (0);
while(true){
if((i__30542_30564 < count__30541_30563)){
var test_30565 = chunk__30540_30562.cljs$core$IIndexed$_nth$arity$2(null,i__30542_30564);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_30565,":");


var G__30566 = seq__30539_30561;
var G__30567 = chunk__30540_30562;
var G__30568 = count__30541_30563;
var G__30569 = (i__30542_30564 + (1));
seq__30539_30561 = G__30566;
chunk__30540_30562 = G__30567;
count__30541_30563 = G__30568;
i__30542_30564 = G__30569;
continue;
} else {
var temp__5720__auto___30570 = cljs.core.seq(seq__30539_30561);
if(temp__5720__auto___30570){
var seq__30539_30571__$1 = temp__5720__auto___30570;
if(cljs.core.chunked_seq_QMARK_(seq__30539_30571__$1)){
var c__4550__auto___30572 = cljs.core.chunk_first(seq__30539_30571__$1);
var G__30573 = cljs.core.chunk_rest(seq__30539_30571__$1);
var G__30574 = c__4550__auto___30572;
var G__30575 = cljs.core.count(c__4550__auto___30572);
var G__30576 = (0);
seq__30539_30561 = G__30573;
chunk__30540_30562 = G__30574;
count__30541_30563 = G__30575;
i__30542_30564 = G__30576;
continue;
} else {
var test_30577 = cljs.core.first(seq__30539_30571__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_30577,":");


var G__30578 = cljs.core.next(seq__30539_30571__$1);
var G__30579 = null;
var G__30580 = (0);
var G__30581 = (0);
seq__30539_30561 = G__30578;
chunk__30540_30562 = G__30579;
count__30541_30563 = G__30580;
i__30542_30564 = G__30581;
continue;
}
} else {
}
}
break;
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(gs,"=",then_30560);
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(then_30560);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("break;");


var G__30582 = seq__30515_30551;
var G__30583 = chunk__30516_30552;
var G__30584 = count__30517_30553;
var G__30585 = (i__30518_30554 + (1));
seq__30515_30551 = G__30582;
chunk__30516_30552 = G__30583;
count__30517_30553 = G__30584;
i__30518_30554 = G__30585;
continue;
} else {
var temp__5720__auto___30586 = cljs.core.seq(seq__30515_30551);
if(temp__5720__auto___30586){
var seq__30515_30587__$1 = temp__5720__auto___30586;
if(cljs.core.chunked_seq_QMARK_(seq__30515_30587__$1)){
var c__4550__auto___30588 = cljs.core.chunk_first(seq__30515_30587__$1);
var G__30589 = cljs.core.chunk_rest(seq__30515_30587__$1);
var G__30590 = c__4550__auto___30588;
var G__30591 = cljs.core.count(c__4550__auto___30588);
var G__30592 = (0);
seq__30515_30551 = G__30589;
chunk__30516_30552 = G__30590;
count__30517_30553 = G__30591;
i__30518_30554 = G__30592;
continue;
} else {
var map__30543_30593 = cljs.core.first(seq__30515_30587__$1);
var map__30543_30594__$1 = (((((!((map__30543_30593 == null))))?(((((map__30543_30593.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__30543_30593.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__30543_30593):map__30543_30593);
var ts_30595 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30543_30594__$1,new cljs.core.Keyword(null,"tests","tests",-1041085625));
var map__30544_30596 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30543_30594__$1,new cljs.core.Keyword(null,"then","then",460598070));
var map__30544_30597__$1 = (((((!((map__30544_30596 == null))))?(((((map__30544_30596.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__30544_30596.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__30544_30596):map__30544_30596);
var then_30598 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30544_30597__$1,new cljs.core.Keyword(null,"then","then",460598070));
var seq__30547_30599 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"test","test",577538877),ts_30595));
var chunk__30548_30600 = null;
var count__30549_30601 = (0);
var i__30550_30602 = (0);
while(true){
if((i__30550_30602 < count__30549_30601)){
var test_30603 = chunk__30548_30600.cljs$core$IIndexed$_nth$arity$2(null,i__30550_30602);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_30603,":");


var G__30604 = seq__30547_30599;
var G__30605 = chunk__30548_30600;
var G__30606 = count__30549_30601;
var G__30607 = (i__30550_30602 + (1));
seq__30547_30599 = G__30604;
chunk__30548_30600 = G__30605;
count__30549_30601 = G__30606;
i__30550_30602 = G__30607;
continue;
} else {
var temp__5720__auto___30608__$1 = cljs.core.seq(seq__30547_30599);
if(temp__5720__auto___30608__$1){
var seq__30547_30609__$1 = temp__5720__auto___30608__$1;
if(cljs.core.chunked_seq_QMARK_(seq__30547_30609__$1)){
var c__4550__auto___30610 = cljs.core.chunk_first(seq__30547_30609__$1);
var G__30611 = cljs.core.chunk_rest(seq__30547_30609__$1);
var G__30612 = c__4550__auto___30610;
var G__30613 = cljs.core.count(c__4550__auto___30610);
var G__30614 = (0);
seq__30547_30599 = G__30611;
chunk__30548_30600 = G__30612;
count__30549_30601 = G__30613;
i__30550_30602 = G__30614;
continue;
} else {
var test_30615 = cljs.core.first(seq__30547_30609__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",test_30615,":");


var G__30616 = cljs.core.next(seq__30547_30609__$1);
var G__30617 = null;
var G__30618 = (0);
var G__30619 = (0);
seq__30547_30599 = G__30616;
chunk__30548_30600 = G__30617;
count__30549_30601 = G__30618;
i__30550_30602 = G__30619;
continue;
}
} else {
}
}
break;
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(gs,"=",then_30598);
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(then_30598);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("break;");


var G__30620 = cljs.core.next(seq__30515_30587__$1);
var G__30621 = null;
var G__30622 = (0);
var G__30623 = (0);
seq__30515_30551 = G__30620;
chunk__30516_30552 = G__30621;
count__30517_30553 = G__30622;
i__30518_30554 = G__30623;
continue;
}
} else {
}
}
break;
}

if(cljs.core.truth_(default$)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("default:");

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(gs,"=",default$);
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(default$);
}
} else {
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("return ",gs,";})()");
} else {
return null;
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"throw","throw",-1044625833),(function (p__30624){
var map__30625 = p__30624;
var map__30625__$1 = (((((!((map__30625 == null))))?(((((map__30625.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__30625.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__30625):map__30625);
var throw$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30625__$1,new cljs.core.Keyword(null,"exception","exception",-335277064));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30625__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("(function(){throw ",throw$,"})()");
} else {
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("throw ",throw$,";");
}
}));
cljs.compiler.base_types = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 15, ["boolean",null,"object",null,"*",null,"string",null,"Object",null,"Number",null,"null",null,"Date",null,"number",null,"String",null,"RegExp",null,"...*",null,"Array",null,"array",null,"Boolean",null], null), null);
cljs.compiler.mapped_types = new cljs.core.PersistentArrayMap(null, 1, ["nil","null"], null);
cljs.compiler.resolve_type = (function cljs$compiler$resolve_type(env,t){
if(cljs.core.truth_(cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.compiler.base_types,t))){
return t;
} else {
if(cljs.core.truth_(cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.compiler.mapped_types,t))){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.compiler.mapped_types,t);
} else {
if(cljs.core.truth_(goog.string.startsWith(t,"!"))){
return ["!",cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__30630 = env;
var G__30631 = cljs.core.subs.cljs$core$IFn$_invoke$arity$2(t,(1));
return (cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(G__30630,G__30631) : cljs.compiler.resolve_type.call(null,G__30630,G__30631));
})())].join('');
} else {
if(cljs.core.truth_(goog.string.startsWith(t,"{"))){
return t;
} else {
if(cljs.core.truth_(goog.string.startsWith(t,"function"))){
var idx = t.lastIndexOf(":");
var vec__30632 = (((!(((-1) === idx))))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.subs.cljs$core$IFn$_invoke$arity$3(t,(0),idx),cljs.core.subs.cljs$core$IFn$_invoke$arity$3(t,(idx + (1)),cljs.core.count(t))], null):new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [t,null], null));
var fstr = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__30632,(0),null);
var rstr = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__30632,(1),null);
var ret_t = (cljs.core.truth_(rstr)?(cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(env,rstr) : cljs.compiler.resolve_type.call(null,env,rstr)):null);
var axstr = cljs.core.subs.cljs$core$IFn$_invoke$arity$3(fstr,(9),(cljs.core.count(fstr) - (1)));
var args_ts = ((clojure.string.blank_QMARK_(axstr))?null:cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.comp.cljs$core$IFn$_invoke$arity$2(((function (idx,vec__30632,fstr,rstr,ret_t,axstr){
return (function (p1__30627_SHARP_){
return (cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(env,p1__30627_SHARP_) : cljs.compiler.resolve_type.call(null,env,p1__30627_SHARP_));
});})(idx,vec__30632,fstr,rstr,ret_t,axstr))
,clojure.string.trim),clojure.string.split.cljs$core$IFn$_invoke$arity$2(axstr,/,/)));
var G__30635 = ["function(",cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.join.cljs$core$IFn$_invoke$arity$2(",",args_ts)),")"].join('');
if(cljs.core.truth_(ret_t)){
return [G__30635,":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ret_t)].join('');
} else {
return G__30635;
}
} else {
if(cljs.core.truth_(goog.string.endsWith(t,"="))){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__30638 = env;
var G__30639 = cljs.core.subs.cljs$core$IFn$_invoke$arity$3(t,(0),(cljs.core.count(t) - (1)));
return (cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2 ? cljs.compiler.resolve_type.cljs$core$IFn$_invoke$arity$2(G__30638,G__30639) : cljs.compiler.resolve_type.call(null,G__30638,G__30639));
})()),"="].join('');
} else {
return cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(cljs.analyzer.resolve_var.cljs$core$IFn$_invoke$arity$2(env,cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(t)))));

}
}
}
}
}
}
});
cljs.compiler.resolve_types = (function cljs$compiler$resolve_types(env,ts){
var ts__$1 = cljs.core.subs.cljs$core$IFn$_invoke$arity$3(clojure.string.trim(ts),(1),(cljs.core.count(ts) - (1)));
var xs = clojure.string.split.cljs$core$IFn$_invoke$arity$2(ts__$1,/\|/);
return ["{",cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.join.cljs$core$IFn$_invoke$arity$2("|",cljs.core.map.cljs$core$IFn$_invoke$arity$2(((function (ts__$1,xs){
return (function (p1__30640_SHARP_){
return cljs.compiler.resolve_type(env,p1__30640_SHARP_);
});})(ts__$1,xs))
,xs))),"}"].join('');
});
cljs.compiler.munge_param_return = (function cljs$compiler$munge_param_return(env,line){
if(cljs.core.truth_(cljs.core.re_find(/@param/,line))){
var vec__30641 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.string.trim,clojure.string.split.cljs$core$IFn$_invoke$arity$2(clojure.string.trim(line),/ /));
var seq__30642 = cljs.core.seq(vec__30641);
var first__30643 = cljs.core.first(seq__30642);
var seq__30642__$1 = cljs.core.next(seq__30642);
var p = first__30643;
var first__30643__$1 = cljs.core.first(seq__30642__$1);
var seq__30642__$2 = cljs.core.next(seq__30642__$1);
var ts = first__30643__$1;
var first__30643__$2 = cljs.core.first(seq__30642__$2);
var seq__30642__$3 = cljs.core.next(seq__30642__$2);
var n = first__30643__$2;
var xs = seq__30642__$3;
if(cljs.core.truth_((function (){var and__4120__auto__ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("@param",p);
if(and__4120__auto__){
var and__4120__auto____$1 = ts;
if(cljs.core.truth_(and__4120__auto____$1)){
return goog.string.startsWith(ts,"{");
} else {
return and__4120__auto____$1;
}
} else {
return and__4120__auto__;
}
})())){
return clojure.string.join.cljs$core$IFn$_invoke$arity$2(" ",cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [p,cljs.compiler.resolve_types(env,ts),cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(n)], null),xs));
} else {
return line;
}
} else {
if(cljs.core.truth_(cljs.core.re_find(/@return/,line))){
var vec__30644 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(clojure.string.trim,clojure.string.split.cljs$core$IFn$_invoke$arity$2(clojure.string.trim(line),/ /));
var seq__30645 = cljs.core.seq(vec__30644);
var first__30646 = cljs.core.first(seq__30645);
var seq__30645__$1 = cljs.core.next(seq__30645);
var p = first__30646;
var first__30646__$1 = cljs.core.first(seq__30645__$1);
var seq__30645__$2 = cljs.core.next(seq__30645__$1);
var ts = first__30646__$1;
var xs = seq__30645__$2;
if(cljs.core.truth_((function (){var and__4120__auto__ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("@return",p);
if(and__4120__auto__){
var and__4120__auto____$1 = ts;
if(cljs.core.truth_(and__4120__auto____$1)){
return goog.string.startsWith(ts,"{");
} else {
return and__4120__auto____$1;
}
} else {
return and__4120__auto__;
}
})())){
return clojure.string.join.cljs$core$IFn$_invoke$arity$2(" ",cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p,cljs.compiler.resolve_types(env,ts)], null),xs));
} else {
return line;
}
} else {
return line;

}
}
});
cljs.compiler.checking_types_QMARK_ = (function cljs$compiler$checking_types_QMARK_(){
var G__30648 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(cljs.env._STAR_compiler_STAR_),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"options","options",99638489),new cljs.core.Keyword(null,"closure-warnings","closure-warnings",1362834211),new cljs.core.Keyword(null,"check-types","check-types",-833794607)], null));
var fexpr__30647 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"warning","warning",-1685650671),null,new cljs.core.Keyword(null,"error","error",-978969032),null], null), null);
return (fexpr__30647.cljs$core$IFn$_invoke$arity$1 ? fexpr__30647.cljs$core$IFn$_invoke$arity$1(G__30648) : fexpr__30647.call(null,G__30648));
});
/**
 * Emit a nicely formatted comment string.
 */
cljs.compiler.emit_comment = (function cljs$compiler$emit_comment(var_args){
var G__30651 = arguments.length;
switch (G__30651) {
case 2:
return cljs.compiler.emit_comment.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.compiler.emit_comment.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

cljs.compiler.emit_comment.cljs$core$IFn$_invoke$arity$2 = (function (doc,jsdoc){
return cljs.compiler.emit_comment.cljs$core$IFn$_invoke$arity$3(null,doc,jsdoc);
});

cljs.compiler.emit_comment.cljs$core$IFn$_invoke$arity$3 = (function (env,doc,jsdoc){
var docs = (cljs.core.truth_(doc)?new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [doc], null):null);
var docs__$1 = (cljs.core.truth_(jsdoc)?cljs.core.concat.cljs$core$IFn$_invoke$arity$2(docs,jsdoc):docs);
var docs__$2 = cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.nil_QMARK_,docs__$1);
var print_comment_lines = ((function (docs,docs__$1,docs__$2){
return (function cljs$compiler$print_comment_lines(e){
var vec__30659 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(((function (docs,docs__$1,docs__$2){
return (function (p1__30649_SHARP_){
if(cljs.core.truth_(cljs.compiler.checking_types_QMARK_())){
return cljs.compiler.munge_param_return(env,p1__30649_SHARP_);
} else {
return p1__30649_SHARP_;
}
});})(docs,docs__$1,docs__$2))
,clojure.string.split_lines(e));
var seq__30660 = cljs.core.seq(vec__30659);
var first__30661 = cljs.core.first(seq__30660);
var seq__30660__$1 = cljs.core.next(seq__30660);
var x = first__30661;
var ys = seq__30660__$1;
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(" * ",clojure.string.replace(x,"*/","* /"));

var seq__30662 = cljs.core.seq(ys);
var chunk__30663 = null;
var count__30664 = (0);
var i__30665 = (0);
while(true){
if((i__30665 < count__30664)){
var next_line = chunk__30663.cljs$core$IIndexed$_nth$arity$2(null,i__30665);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(" * ",clojure.string.replace(clojure.string.replace(next_line,/^   /,""),"*/","* /"));


var G__30671 = seq__30662;
var G__30672 = chunk__30663;
var G__30673 = count__30664;
var G__30674 = (i__30665 + (1));
seq__30662 = G__30671;
chunk__30663 = G__30672;
count__30664 = G__30673;
i__30665 = G__30674;
continue;
} else {
var temp__5720__auto__ = cljs.core.seq(seq__30662);
if(temp__5720__auto__){
var seq__30662__$1 = temp__5720__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__30662__$1)){
var c__4550__auto__ = cljs.core.chunk_first(seq__30662__$1);
var G__30675 = cljs.core.chunk_rest(seq__30662__$1);
var G__30676 = c__4550__auto__;
var G__30677 = cljs.core.count(c__4550__auto__);
var G__30678 = (0);
seq__30662 = G__30675;
chunk__30663 = G__30676;
count__30664 = G__30677;
i__30665 = G__30678;
continue;
} else {
var next_line = cljs.core.first(seq__30662__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(" * ",clojure.string.replace(clojure.string.replace(next_line,/^   /,""),"*/","* /"));


var G__30679 = cljs.core.next(seq__30662__$1);
var G__30680 = null;
var G__30681 = (0);
var G__30682 = (0);
seq__30662 = G__30679;
chunk__30663 = G__30680;
count__30664 = G__30681;
i__30665 = G__30682;
continue;
}
} else {
return null;
}
}
break;
}
});})(docs,docs__$1,docs__$2))
;
if(cljs.core.seq(docs__$2)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("/**");

var seq__30666_30683 = cljs.core.seq(docs__$2);
var chunk__30667_30684 = null;
var count__30668_30685 = (0);
var i__30669_30686 = (0);
while(true){
if((i__30669_30686 < count__30668_30685)){
var e_30687 = chunk__30667_30684.cljs$core$IIndexed$_nth$arity$2(null,i__30669_30686);
if(cljs.core.truth_(e_30687)){
print_comment_lines(e_30687);
} else {
}


var G__30688 = seq__30666_30683;
var G__30689 = chunk__30667_30684;
var G__30690 = count__30668_30685;
var G__30691 = (i__30669_30686 + (1));
seq__30666_30683 = G__30688;
chunk__30667_30684 = G__30689;
count__30668_30685 = G__30690;
i__30669_30686 = G__30691;
continue;
} else {
var temp__5720__auto___30692 = cljs.core.seq(seq__30666_30683);
if(temp__5720__auto___30692){
var seq__30666_30693__$1 = temp__5720__auto___30692;
if(cljs.core.chunked_seq_QMARK_(seq__30666_30693__$1)){
var c__4550__auto___30694 = cljs.core.chunk_first(seq__30666_30693__$1);
var G__30695 = cljs.core.chunk_rest(seq__30666_30693__$1);
var G__30696 = c__4550__auto___30694;
var G__30697 = cljs.core.count(c__4550__auto___30694);
var G__30698 = (0);
seq__30666_30683 = G__30695;
chunk__30667_30684 = G__30696;
count__30668_30685 = G__30697;
i__30669_30686 = G__30698;
continue;
} else {
var e_30699 = cljs.core.first(seq__30666_30693__$1);
if(cljs.core.truth_(e_30699)){
print_comment_lines(e_30699);
} else {
}


var G__30700 = cljs.core.next(seq__30666_30693__$1);
var G__30701 = null;
var G__30702 = (0);
var G__30703 = (0);
seq__30666_30683 = G__30700;
chunk__30667_30684 = G__30701;
count__30668_30685 = G__30702;
i__30669_30686 = G__30703;
continue;
}
} else {
}
}
break;
}

return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(" */");
} else {
return null;
}
});

cljs.compiler.emit_comment.cljs$lang$maxFixedArity = 3;

cljs.compiler.valid_define_value_QMARK_ = (function cljs$compiler$valid_define_value_QMARK_(x){
return ((typeof x === 'string') || (x === true) || (x === false) || (typeof x === 'number'));
});
cljs.compiler.get_define = (function cljs$compiler$get_define(mname,jsdoc){
var opts = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(cljs.env._STAR_compiler_STAR_),new cljs.core.Keyword(null,"options","options",99638489));
var and__4120__auto__ = cljs.core.some(((function (opts){
return (function (p1__30705_SHARP_){
return goog.string.startsWith(p1__30705_SHARP_,"@define");
});})(opts))
,jsdoc);
if(cljs.core.truth_(and__4120__auto__)){
var and__4120__auto____$1 = opts;
if(cljs.core.truth_(and__4120__auto____$1)){
var and__4120__auto____$2 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"optimizations","optimizations",-2047476854).cljs$core$IFn$_invoke$arity$1(opts),new cljs.core.Keyword(null,"none","none",1333468478));
if(and__4120__auto____$2){
var define = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(opts,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"closure-defines","closure-defines",-1213856476),cljs.core.str.cljs$core$IFn$_invoke$arity$1(mname)], null));
if(cljs.compiler.valid_define_value_QMARK_(define)){
return cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([define], 0));
} else {
return null;
}
} else {
return and__4120__auto____$2;
}
} else {
return and__4120__auto____$1;
}
} else {
return and__4120__auto__;
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"def","def",-1043430536),(function (p__30706){
var map__30707 = p__30706;
var map__30707__$1 = (((((!((map__30707 == null))))?(((((map__30707.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__30707.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__30707):map__30707);
var doc = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30707__$1,new cljs.core.Keyword(null,"doc","doc",1913296891));
var jsdoc = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30707__$1,new cljs.core.Keyword(null,"jsdoc","jsdoc",1745183516));
var test = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30707__$1,new cljs.core.Keyword(null,"test","test",577538877));
var init = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30707__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30707__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30707__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var export$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30707__$1,new cljs.core.Keyword(null,"export","export",214356590));
var var$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30707__$1,new cljs.core.Keyword(null,"var","var",-769682797));
var var_ast = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30707__$1,new cljs.core.Keyword(null,"var-ast","var-ast",1200379319));
if(cljs.core.truth_((function (){var or__4131__auto__ = init;
if(cljs.core.truth_(or__4131__auto__)){
return or__4131__auto__;
} else {
return new cljs.core.Keyword(null,"def-emits-var","def-emits-var",-1551927320).cljs$core$IFn$_invoke$arity$1(env);
}
})())){
var mname = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name);
cljs.compiler.emit_comment.cljs$core$IFn$_invoke$arity$3(env,doc,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(jsdoc,new cljs.core.Keyword(null,"jsdoc","jsdoc",1745183516).cljs$core$IFn$_invoke$arity$1(init)));

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("return (");
} else {
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"def-emits-var","def-emits-var",-1551927320).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("(function (){");
} else {
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(var$);

if(cljs.core.truth_(init)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$2(" = ",(function (){var temp__5718__auto__ = cljs.compiler.get_define(mname,jsdoc);
if(cljs.core.truth_(temp__5718__auto__)){
var define = temp__5718__auto__;
return define;
} else {
return init;
}
})());
} else {
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"def-emits-var","def-emits-var",-1551927320).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("; return (");

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"the-var","the-var",1428415613),new cljs.core.Keyword(null,"env","env",-1815813235),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(env,new cljs.core.Keyword(null,"context","context",-830191113),new cljs.core.Keyword(null,"expr","expr",745722291))], null),var_ast], 0)));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(");})()");
} else {
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(")");
} else {
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
}

if(cljs.core.truth_(export$)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("goog.exportSymbol('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(export$),"', ",mname,");");
} else {
}

if(cljs.core.truth_((function (){var and__4120__auto__ = cljs.analyzer._STAR_load_tests_STAR_;
if(and__4120__auto__){
return test;
} else {
return and__4120__auto__;
}
})())){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
} else {
}

return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(var$,".cljs$lang$test = ",test,";");
} else {
return null;
}
} else {
return null;
}
}));
cljs.compiler.emit_apply_to = (function cljs$compiler$emit_apply_to(p__30709){
var map__30710 = p__30709;
var map__30710__$1 = (((((!((map__30710 == null))))?(((((map__30710.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__30710.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__30710):map__30710);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30710__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30710__$1,new cljs.core.Keyword(null,"params","params",710516235));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30710__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var arglist = cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("arglist__");
var delegate_name = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name)),"__delegate"].join('');
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("(function (",arglist,"){");

var seq__30712_30736 = cljs.core.seq(cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(cljs.core.vector,cljs.core.drop_last.cljs$core$IFn$_invoke$arity$2((2),params)));
var chunk__30713_30737 = null;
var count__30714_30738 = (0);
var i__30715_30739 = (0);
while(true){
if((i__30715_30739 < count__30714_30738)){
var vec__30722_30740 = chunk__30713_30737.cljs$core$IIndexed$_nth$arity$2(null,i__30715_30739);
var i_30741 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__30722_30740,(0),null);
var param_30742 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__30722_30740,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(param_30742);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(" = cljs.core.first(");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(arglist,");");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(arglist," = cljs.core.next(",arglist,");");


var G__30743 = seq__30712_30736;
var G__30744 = chunk__30713_30737;
var G__30745 = count__30714_30738;
var G__30746 = (i__30715_30739 + (1));
seq__30712_30736 = G__30743;
chunk__30713_30737 = G__30744;
count__30714_30738 = G__30745;
i__30715_30739 = G__30746;
continue;
} else {
var temp__5720__auto___30747 = cljs.core.seq(seq__30712_30736);
if(temp__5720__auto___30747){
var seq__30712_30748__$1 = temp__5720__auto___30747;
if(cljs.core.chunked_seq_QMARK_(seq__30712_30748__$1)){
var c__4550__auto___30749 = cljs.core.chunk_first(seq__30712_30748__$1);
var G__30750 = cljs.core.chunk_rest(seq__30712_30748__$1);
var G__30751 = c__4550__auto___30749;
var G__30752 = cljs.core.count(c__4550__auto___30749);
var G__30753 = (0);
seq__30712_30736 = G__30750;
chunk__30713_30737 = G__30751;
count__30714_30738 = G__30752;
i__30715_30739 = G__30753;
continue;
} else {
var vec__30725_30754 = cljs.core.first(seq__30712_30748__$1);
var i_30755 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__30725_30754,(0),null);
var param_30756 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__30725_30754,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(param_30756);

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(" = cljs.core.first(");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(arglist,");");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(arglist," = cljs.core.next(",arglist,");");


var G__30757 = cljs.core.next(seq__30712_30748__$1);
var G__30758 = null;
var G__30759 = (0);
var G__30760 = (0);
seq__30712_30736 = G__30757;
chunk__30713_30737 = G__30758;
count__30714_30738 = G__30759;
i__30715_30739 = G__30760;
continue;
}
} else {
}
}
break;
}

if(((1) < cljs.core.count(params))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(cljs.core.last(cljs.core.butlast(params)));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" = cljs.core.first(",arglist,");");

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(cljs.core.last(params));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" = cljs.core.rest(",arglist,");");

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("return ",delegate_name,"(");

var seq__30728_30761 = cljs.core.seq(params);
var chunk__30729_30762 = null;
var count__30730_30763 = (0);
var i__30731_30764 = (0);
while(true){
if((i__30731_30764 < count__30730_30763)){
var param_30765 = chunk__30729_30762.cljs$core$IIndexed$_nth$arity$2(null,i__30731_30764);
cljs.compiler.emit(param_30765);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_30765,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__30766 = seq__30728_30761;
var G__30767 = chunk__30729_30762;
var G__30768 = count__30730_30763;
var G__30769 = (i__30731_30764 + (1));
seq__30728_30761 = G__30766;
chunk__30729_30762 = G__30767;
count__30730_30763 = G__30768;
i__30731_30764 = G__30769;
continue;
} else {
var temp__5720__auto___30770 = cljs.core.seq(seq__30728_30761);
if(temp__5720__auto___30770){
var seq__30728_30771__$1 = temp__5720__auto___30770;
if(cljs.core.chunked_seq_QMARK_(seq__30728_30771__$1)){
var c__4550__auto___30772 = cljs.core.chunk_first(seq__30728_30771__$1);
var G__30773 = cljs.core.chunk_rest(seq__30728_30771__$1);
var G__30774 = c__4550__auto___30772;
var G__30775 = cljs.core.count(c__4550__auto___30772);
var G__30776 = (0);
seq__30728_30761 = G__30773;
chunk__30729_30762 = G__30774;
count__30730_30763 = G__30775;
i__30731_30764 = G__30776;
continue;
} else {
var param_30777 = cljs.core.first(seq__30728_30771__$1);
cljs.compiler.emit(param_30777);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_30777,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__30778 = cljs.core.next(seq__30728_30771__$1);
var G__30779 = null;
var G__30780 = (0);
var G__30781 = (0);
seq__30728_30761 = G__30778;
chunk__30729_30762 = G__30779;
count__30730_30763 = G__30780;
i__30731_30764 = G__30781;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(");");
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(cljs.core.last(params));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" = cljs.core.seq(",arglist,");");

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("return ",delegate_name,"(");

var seq__30732_30782 = cljs.core.seq(params);
var chunk__30733_30783 = null;
var count__30734_30784 = (0);
var i__30735_30785 = (0);
while(true){
if((i__30735_30785 < count__30734_30784)){
var param_30786 = chunk__30733_30783.cljs$core$IIndexed$_nth$arity$2(null,i__30735_30785);
cljs.compiler.emit(param_30786);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_30786,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__30787 = seq__30732_30782;
var G__30788 = chunk__30733_30783;
var G__30789 = count__30734_30784;
var G__30790 = (i__30735_30785 + (1));
seq__30732_30782 = G__30787;
chunk__30733_30783 = G__30788;
count__30734_30784 = G__30789;
i__30735_30785 = G__30790;
continue;
} else {
var temp__5720__auto___30791 = cljs.core.seq(seq__30732_30782);
if(temp__5720__auto___30791){
var seq__30732_30792__$1 = temp__5720__auto___30791;
if(cljs.core.chunked_seq_QMARK_(seq__30732_30792__$1)){
var c__4550__auto___30793 = cljs.core.chunk_first(seq__30732_30792__$1);
var G__30794 = cljs.core.chunk_rest(seq__30732_30792__$1);
var G__30795 = c__4550__auto___30793;
var G__30796 = cljs.core.count(c__4550__auto___30793);
var G__30797 = (0);
seq__30732_30782 = G__30794;
chunk__30733_30783 = G__30795;
count__30734_30784 = G__30796;
i__30735_30785 = G__30797;
continue;
} else {
var param_30798 = cljs.core.first(seq__30732_30792__$1);
cljs.compiler.emit(param_30798);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_30798,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__30799 = cljs.core.next(seq__30732_30792__$1);
var G__30800 = null;
var G__30801 = (0);
var G__30802 = (0);
seq__30732_30782 = G__30799;
chunk__30733_30783 = G__30800;
count__30734_30784 = G__30801;
i__30735_30785 = G__30802;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(");");
}

return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("})");
});
cljs.compiler.emit_fn_params = (function cljs$compiler$emit_fn_params(params){
var seq__30803 = cljs.core.seq(params);
var chunk__30804 = null;
var count__30805 = (0);
var i__30806 = (0);
while(true){
if((i__30806 < count__30805)){
var param = chunk__30804.cljs$core$IIndexed$_nth$arity$2(null,i__30806);
cljs.compiler.emit(param);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__30807 = seq__30803;
var G__30808 = chunk__30804;
var G__30809 = count__30805;
var G__30810 = (i__30806 + (1));
seq__30803 = G__30807;
chunk__30804 = G__30808;
count__30805 = G__30809;
i__30806 = G__30810;
continue;
} else {
var temp__5720__auto__ = cljs.core.seq(seq__30803);
if(temp__5720__auto__){
var seq__30803__$1 = temp__5720__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__30803__$1)){
var c__4550__auto__ = cljs.core.chunk_first(seq__30803__$1);
var G__30811 = cljs.core.chunk_rest(seq__30803__$1);
var G__30812 = c__4550__auto__;
var G__30813 = cljs.core.count(c__4550__auto__);
var G__30814 = (0);
seq__30803 = G__30811;
chunk__30804 = G__30812;
count__30805 = G__30813;
i__30806 = G__30814;
continue;
} else {
var param = cljs.core.first(seq__30803__$1);
cljs.compiler.emit(param);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__30815 = cljs.core.next(seq__30803__$1);
var G__30816 = null;
var G__30817 = (0);
var G__30818 = (0);
seq__30803 = G__30815;
chunk__30804 = G__30816;
count__30805 = G__30817;
i__30806 = G__30818;
continue;
}
} else {
return null;
}
}
break;
}
});
cljs.compiler.emit_fn_method = (function cljs$compiler$emit_fn_method(p__30819){
var map__30820 = p__30819;
var map__30820__$1 = (((((!((map__30820 == null))))?(((((map__30820.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__30820.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__30820):map__30820);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30820__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30820__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30820__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30820__$1,new cljs.core.Keyword(null,"params","params",710516235));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30820__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var recurs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30820__$1,new cljs.core.Keyword(null,"recurs","recurs",-1959309309));
var env__30223__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__30223__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("(function ",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name),"(");

cljs.compiler.emit_fn_params(params);

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("){");

if(cljs.core.truth_(type)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("var self__ = this;");
} else {
}

if(cljs.core.truth_(recurs)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("while(true){");
} else {
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(expr);

if(cljs.core.truth_(recurs)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("break;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");
} else {
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("})");

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__30223__auto__))){
return null;
} else {
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
}
});
/**
 * Emit code that copies function arguments into an array starting at an index.
 *   Returns name of var holding the array.
 */
cljs.compiler.emit_arguments_to_array = (function cljs$compiler$emit_arguments_to_array(startslice){
if((((startslice >= (0))) && (cljs.core.integer_QMARK_(startslice)))){
} else {
throw (new Error("Assert failed: (and (>= startslice 0) (integer? startslice))"));
}

var mname = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym.cljs$core$IFn$_invoke$arity$0());
var i = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(mname),"__i"].join('');
var a = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(mname),"__a"].join('');
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("var ",i," = 0, ",a," = new Array(arguments.length -  ",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([startslice,");"], 0));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("while (",i," < ",a,".length) {",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([a,"[",i,"] = arguments[",i," + ",startslice,"]; ++",i,";}"], 0));

return a;
});
cljs.compiler.emit_variadic_fn_method = (function cljs$compiler$emit_variadic_fn_method(p__30822){
var map__30823 = p__30822;
var map__30823__$1 = (((((!((map__30823 == null))))?(((((map__30823.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__30823.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__30823):map__30823);
var f = map__30823__$1;
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30823__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var max_fixed_arity = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30823__$1,new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869));
var variadic = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30823__$1,new cljs.core.Keyword(null,"variadic?","variadic?",584179762));
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30823__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30823__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30823__$1,new cljs.core.Keyword(null,"params","params",710516235));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30823__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var recurs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30823__$1,new cljs.core.Keyword(null,"recurs","recurs",-1959309309));
var env__30223__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__30223__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

var name_30833__$1 = (function (){var or__4131__auto__ = name;
if(cljs.core.truth_(or__4131__auto__)){
return or__4131__auto__;
} else {
return cljs.core.gensym.cljs$core$IFn$_invoke$arity$0();
}
})();
var mname_30834 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name_30833__$1);
var delegate_name_30835 = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(mname_30834),"__delegate"].join('');
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("(function() { ");

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("var ",delegate_name_30835," = function (");

var seq__30825_30836 = cljs.core.seq(params);
var chunk__30826_30837 = null;
var count__30827_30838 = (0);
var i__30828_30839 = (0);
while(true){
if((i__30828_30839 < count__30827_30838)){
var param_30840 = chunk__30826_30837.cljs$core$IIndexed$_nth$arity$2(null,i__30828_30839);
cljs.compiler.emit(param_30840);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_30840,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__30841 = seq__30825_30836;
var G__30842 = chunk__30826_30837;
var G__30843 = count__30827_30838;
var G__30844 = (i__30828_30839 + (1));
seq__30825_30836 = G__30841;
chunk__30826_30837 = G__30842;
count__30827_30838 = G__30843;
i__30828_30839 = G__30844;
continue;
} else {
var temp__5720__auto___30845 = cljs.core.seq(seq__30825_30836);
if(temp__5720__auto___30845){
var seq__30825_30846__$1 = temp__5720__auto___30845;
if(cljs.core.chunked_seq_QMARK_(seq__30825_30846__$1)){
var c__4550__auto___30847 = cljs.core.chunk_first(seq__30825_30846__$1);
var G__30848 = cljs.core.chunk_rest(seq__30825_30846__$1);
var G__30849 = c__4550__auto___30847;
var G__30850 = cljs.core.count(c__4550__auto___30847);
var G__30851 = (0);
seq__30825_30836 = G__30848;
chunk__30826_30837 = G__30849;
count__30827_30838 = G__30850;
i__30828_30839 = G__30851;
continue;
} else {
var param_30852 = cljs.core.first(seq__30825_30846__$1);
cljs.compiler.emit(param_30852);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_30852,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__30853 = cljs.core.next(seq__30825_30846__$1);
var G__30854 = null;
var G__30855 = (0);
var G__30856 = (0);
seq__30825_30836 = G__30853;
chunk__30826_30837 = G__30854;
count__30827_30838 = G__30855;
i__30828_30839 = G__30856;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("){");

if(cljs.core.truth_(type)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("var self__ = this;");
} else {
}

if(cljs.core.truth_(recurs)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("while(true){");
} else {
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(expr);

if(cljs.core.truth_(recurs)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("break;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");
} else {
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("};");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("var ",mname_30834," = function (",cljs.compiler.comma_sep((cljs.core.truth_(variadic)?cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.butlast(params),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"var_args","var_args",1214280389,null)], null)):params)),"){");

if(cljs.core.truth_(type)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("var self__ = this;");
} else {
}

if(cljs.core.truth_(variadic)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(cljs.core.last(params));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(" = null;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if (arguments.length > ",(cljs.core.count(params) - (1)),") {");

var a_30857 = cljs.compiler.emit_arguments_to_array((cljs.core.count(params) - (1)));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("  ",cljs.core.last(params)," = new cljs.core.IndexedSeq(",a_30857,",0,null);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("} ");
} else {
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("return ",delegate_name_30835,".call(this,");

var seq__30829_30858 = cljs.core.seq(params);
var chunk__30830_30859 = null;
var count__30831_30860 = (0);
var i__30832_30861 = (0);
while(true){
if((i__30832_30861 < count__30831_30860)){
var param_30862 = chunk__30830_30859.cljs$core$IIndexed$_nth$arity$2(null,i__30832_30861);
cljs.compiler.emit(param_30862);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_30862,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__30863 = seq__30829_30858;
var G__30864 = chunk__30830_30859;
var G__30865 = count__30831_30860;
var G__30866 = (i__30832_30861 + (1));
seq__30829_30858 = G__30863;
chunk__30830_30859 = G__30864;
count__30831_30860 = G__30865;
i__30832_30861 = G__30866;
continue;
} else {
var temp__5720__auto___30867 = cljs.core.seq(seq__30829_30858);
if(temp__5720__auto___30867){
var seq__30829_30868__$1 = temp__5720__auto___30867;
if(cljs.core.chunked_seq_QMARK_(seq__30829_30868__$1)){
var c__4550__auto___30869 = cljs.core.chunk_first(seq__30829_30868__$1);
var G__30870 = cljs.core.chunk_rest(seq__30829_30868__$1);
var G__30871 = c__4550__auto___30869;
var G__30872 = cljs.core.count(c__4550__auto___30869);
var G__30873 = (0);
seq__30829_30858 = G__30870;
chunk__30830_30859 = G__30871;
count__30831_30860 = G__30872;
i__30832_30861 = G__30873;
continue;
} else {
var param_30874 = cljs.core.first(seq__30829_30868__$1);
cljs.compiler.emit(param_30874);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(param_30874,cljs.core.last(params))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(",");
}


var G__30875 = cljs.core.next(seq__30829_30868__$1);
var G__30876 = null;
var G__30877 = (0);
var G__30878 = (0);
seq__30829_30858 = G__30875;
chunk__30830_30859 = G__30876;
count__30831_30860 = G__30877;
i__30832_30861 = G__30878;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(");");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("};");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_30834,".cljs$lang$maxFixedArity = ",max_fixed_arity,";");

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$2(mname_30834,".cljs$lang$applyTo = ");

cljs.compiler.emit_apply_to(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(f,new cljs.core.Keyword(null,"name","name",1843675177),name_30833__$1));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_30834,".cljs$core$IFn$_invoke$arity$variadic = ",delegate_name_30835,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("return ",mname_30834,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("})()");

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__30223__auto__))){
return null;
} else {
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"fn","fn",-1175266204),(function (p__30882){
var map__30883 = p__30882;
var map__30883__$1 = (((((!((map__30883 == null))))?(((((map__30883.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__30883.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__30883):map__30883);
var variadic = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30883__$1,new cljs.core.Keyword(null,"variadic?","variadic?",584179762));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30883__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30883__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var methods$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30883__$1,new cljs.core.Keyword(null,"methods","methods",453930866));
var max_fixed_arity = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30883__$1,new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543));
var recur_frames = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30883__$1,new cljs.core.Keyword(null,"recur-frames","recur-frames",-307205196));
var loop_lets = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__30883__$1,new cljs.core.Keyword(null,"loop-lets","loop-lets",2036794185));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"statement","statement",-32780863),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
return null;
} else {
var loop_locals = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"params","params",710516235),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.filter.cljs$core$IFn$_invoke$arity$2(((function (map__30883,map__30883__$1,variadic,name,env,methods$,max_fixed_arity,recur_frames,loop_lets){
return (function (p1__30879_SHARP_){
var and__4120__auto__ = p1__30879_SHARP_;
if(cljs.core.truth_(and__4120__auto__)){
return cljs.core.deref(new cljs.core.Keyword(null,"flag","flag",1088647881).cljs$core$IFn$_invoke$arity$1(p1__30879_SHARP_));
} else {
return and__4120__auto__;
}
});})(map__30883,map__30883__$1,variadic,name,env,methods$,max_fixed_arity,recur_frames,loop_lets))
,recur_frames)], 0)),cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"params","params",710516235),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([loop_lets], 0)))));
if(loop_locals){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("((function (",cljs.compiler.comma_sep(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,loop_locals)),"){");

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
}
} else {
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((1),cljs.core.count(methods$))){
if(cljs.core.truth_(variadic)){
cljs.compiler.emit_variadic_fn_method(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.first(methods$),new cljs.core.Keyword(null,"name","name",1843675177),name));
} else {
cljs.compiler.emit_fn_method(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.first(methods$),new cljs.core.Keyword(null,"name","name",1843675177),name));
}
} else {
var name_30936__$1 = (function (){var or__4131__auto__ = name;
if(cljs.core.truth_(or__4131__auto__)){
return or__4131__auto__;
} else {
return cljs.core.gensym.cljs$core$IFn$_invoke$arity$0();
}
})();
var mname_30937 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name_30936__$1);
var maxparams_30938 = cljs.core.apply.cljs$core$IFn$_invoke$arity$3(cljs.core.max_key,cljs.core.count,cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"params","params",710516235),methods$));
var mmap_30939 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$2(((function (name_30936__$1,mname_30937,maxparams_30938,loop_locals,map__30883,map__30883__$1,variadic,name,env,methods$,max_fixed_arity,recur_frames,loop_lets){
return (function (method){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.symbol.cljs$core$IFn$_invoke$arity$1([cljs.core.str.cljs$core$IFn$_invoke$arity$1(mname_30937),"__",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(method)))].join(''))),method], null);
});})(name_30936__$1,mname_30937,maxparams_30938,loop_locals,map__30883,map__30883__$1,variadic,name,env,methods$,max_fixed_arity,recur_frames,loop_lets))
,methods$));
var ms_30940 = cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(((function (name_30936__$1,mname_30937,maxparams_30938,mmap_30939,loop_locals,map__30883,map__30883__$1,variadic,name,env,methods$,max_fixed_arity,recur_frames,loop_lets){
return (function (p1__30880_SHARP_){
return cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(cljs.core.second(p1__30880_SHARP_)));
});})(name_30936__$1,mname_30937,maxparams_30938,mmap_30939,loop_locals,map__30883,map__30883__$1,variadic,name,env,methods$,max_fixed_arity,recur_frames,loop_lets))
,cljs.core.seq(mmap_30939));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("(function() {");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",mname_30937," = null;");

var seq__30885_30941 = cljs.core.seq(ms_30940);
var chunk__30886_30942 = null;
var count__30887_30943 = (0);
var i__30888_30944 = (0);
while(true){
if((i__30888_30944 < count__30887_30943)){
var vec__30895_30945 = chunk__30886_30942.cljs$core$IIndexed$_nth$arity$2(null,i__30888_30944);
var n_30946 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__30895_30945,(0),null);
var meth_30947 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__30895_30945,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("var ",n_30946," = ");

if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_30947))){
cljs.compiler.emit_variadic_fn_method(meth_30947);
} else {
cljs.compiler.emit_fn_method(meth_30947);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");


var G__30948 = seq__30885_30941;
var G__30949 = chunk__30886_30942;
var G__30950 = count__30887_30943;
var G__30951 = (i__30888_30944 + (1));
seq__30885_30941 = G__30948;
chunk__30886_30942 = G__30949;
count__30887_30943 = G__30950;
i__30888_30944 = G__30951;
continue;
} else {
var temp__5720__auto___30952 = cljs.core.seq(seq__30885_30941);
if(temp__5720__auto___30952){
var seq__30885_30953__$1 = temp__5720__auto___30952;
if(cljs.core.chunked_seq_QMARK_(seq__30885_30953__$1)){
var c__4550__auto___30954 = cljs.core.chunk_first(seq__30885_30953__$1);
var G__30955 = cljs.core.chunk_rest(seq__30885_30953__$1);
var G__30956 = c__4550__auto___30954;
var G__30957 = cljs.core.count(c__4550__auto___30954);
var G__30958 = (0);
seq__30885_30941 = G__30955;
chunk__30886_30942 = G__30956;
count__30887_30943 = G__30957;
i__30888_30944 = G__30958;
continue;
} else {
var vec__30898_30959 = cljs.core.first(seq__30885_30953__$1);
var n_30960 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__30898_30959,(0),null);
var meth_30961 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__30898_30959,(1),null);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("var ",n_30960," = ");

if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_30961))){
cljs.compiler.emit_variadic_fn_method(meth_30961);
} else {
cljs.compiler.emit_fn_method(meth_30961);
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");


var G__30962 = cljs.core.next(seq__30885_30953__$1);
var G__30963 = null;
var G__30964 = (0);
var G__30965 = (0);
seq__30885_30941 = G__30962;
chunk__30886_30942 = G__30963;
count__30887_30943 = G__30964;
i__30888_30944 = G__30965;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_30937," = function(",cljs.compiler.comma_sep((cljs.core.truth_(variadic)?cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.butlast(maxparams_30938),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"var_args","var_args",1214280389,null)], null)):maxparams_30938)),"){");

if(cljs.core.truth_(variadic)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(cljs.core.last(maxparams_30938));

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(" = var_args;");
} else {
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("switch(arguments.length){");

var seq__30901_30966 = cljs.core.seq(ms_30940);
var chunk__30902_30967 = null;
var count__30903_30968 = (0);
var i__30904_30969 = (0);
while(true){
if((i__30904_30969 < count__30903_30968)){
var vec__30911_30970 = chunk__30902_30967.cljs$core$IIndexed$_nth$arity$2(null,i__30904_30969);
var n_30971 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__30911_30970,(0),null);
var meth_30972 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__30911_30970,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_30972))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("default:");

var restarg_30973 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym.cljs$core$IFn$_invoke$arity$0());
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",restarg_30973," = null;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if (arguments.length > ",max_fixed_arity,") {");

var a_30974 = cljs.compiler.emit_arguments_to_array(max_fixed_arity);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(restarg_30973," = new cljs.core.IndexedSeq(",a_30974,",0,null);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("return ",n_30971,".cljs$core$IFn$_invoke$arity$variadic(",cljs.compiler.comma_sep(cljs.core.butlast(maxparams_30938)),(((cljs.core.count(maxparams_30938) > (1)))?", ":null),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([restarg_30973,");"], 0));
} else {
var pcnt_30975 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_30972));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",pcnt_30975,":");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("return ",n_30971,".call(this",(((pcnt_30975 === (0)))?null:(new cljs.core.List(null,",",(new cljs.core.List(null,cljs.compiler.comma_sep(cljs.core.take.cljs$core$IFn$_invoke$arity$2(pcnt_30975,maxparams_30938)),null,(1),null)),(2),null))),");");
}


var G__30976 = seq__30901_30966;
var G__30977 = chunk__30902_30967;
var G__30978 = count__30903_30968;
var G__30979 = (i__30904_30969 + (1));
seq__30901_30966 = G__30976;
chunk__30902_30967 = G__30977;
count__30903_30968 = G__30978;
i__30904_30969 = G__30979;
continue;
} else {
var temp__5720__auto___30980 = cljs.core.seq(seq__30901_30966);
if(temp__5720__auto___30980){
var seq__30901_30981__$1 = temp__5720__auto___30980;
if(cljs.core.chunked_seq_QMARK_(seq__30901_30981__$1)){
var c__4550__auto___30982 = cljs.core.chunk_first(seq__30901_30981__$1);
var G__30983 = cljs.core.chunk_rest(seq__30901_30981__$1);
var G__30984 = c__4550__auto___30982;
var G__30985 = cljs.core.count(c__4550__auto___30982);
var G__30986 = (0);
seq__30901_30966 = G__30983;
chunk__30902_30967 = G__30984;
count__30903_30968 = G__30985;
i__30904_30969 = G__30986;
continue;
} else {
var vec__30914_30987 = cljs.core.first(seq__30901_30981__$1);
var n_30988 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__30914_30987,(0),null);
var meth_30989 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__30914_30987,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_30989))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("default:");

var restarg_30990 = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym.cljs$core$IFn$_invoke$arity$0());
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",restarg_30990," = null;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if (arguments.length > ",max_fixed_arity,") {");

var a_30991 = cljs.compiler.emit_arguments_to_array(max_fixed_arity);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(restarg_30990," = new cljs.core.IndexedSeq(",a_30991,",0,null);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("return ",n_30988,".cljs$core$IFn$_invoke$arity$variadic(",cljs.compiler.comma_sep(cljs.core.butlast(maxparams_30938)),(((cljs.core.count(maxparams_30938) > (1)))?", ":null),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([restarg_30990,");"], 0));
} else {
var pcnt_30992 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_30989));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("case ",pcnt_30992,":");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("return ",n_30988,".call(this",(((pcnt_30992 === (0)))?null:(new cljs.core.List(null,",",(new cljs.core.List(null,cljs.compiler.comma_sep(cljs.core.take.cljs$core$IFn$_invoke$arity$2(pcnt_30992,maxparams_30938)),null,(1),null)),(2),null))),");");
}


var G__30993 = cljs.core.next(seq__30901_30981__$1);
var G__30994 = null;
var G__30995 = (0);
var G__30996 = (0);
seq__30901_30966 = G__30993;
chunk__30902_30967 = G__30994;
count__30903_30968 = G__30995;
i__30904_30969 = G__30996;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");

var arg_count_js_30997 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"self__","self__",-153190816,null),new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(cljs.core.first(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(cljs.core.val(cljs.core.first(ms_30940)))))))?"(arguments.length - 1)":"arguments.length");
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("throw(new Error('Invalid arity: ' + ",arg_count_js_30997,"));");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("};");

if(cljs.core.truth_(variadic)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_30937,".cljs$lang$maxFixedArity = ",max_fixed_arity,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_30937,".cljs$lang$applyTo = ",cljs.core.some(((function (name_30936__$1,mname_30937,maxparams_30938,mmap_30939,ms_30940,loop_locals,map__30883,map__30883__$1,variadic,name,env,methods$,max_fixed_arity,recur_frames,loop_lets){
return (function (p1__30881_SHARP_){
var vec__30917 = p1__30881_SHARP_;
var n = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__30917,(0),null);
var m = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__30917,(1),null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(m))){
return n;
} else {
return null;
}
});})(name_30936__$1,mname_30937,maxparams_30938,mmap_30939,ms_30940,loop_locals,map__30883,map__30883__$1,variadic,name,env,methods$,max_fixed_arity,recur_frames,loop_lets))
,ms_30940),".cljs$lang$applyTo;");
} else {
}

var seq__30920_30998 = cljs.core.seq(ms_30940);
var chunk__30921_30999 = null;
var count__30922_31000 = (0);
var i__30923_31001 = (0);
while(true){
if((i__30923_31001 < count__30922_31000)){
var vec__30930_31002 = chunk__30921_30999.cljs$core$IIndexed$_nth$arity$2(null,i__30923_31001);
var n_31003 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__30930_31002,(0),null);
var meth_31004 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__30930_31002,(1),null);
var c_31005 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_31004));
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_31004))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_30937,".cljs$core$IFn$_invoke$arity$variadic = ",n_31003,".cljs$core$IFn$_invoke$arity$variadic;");
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(mname_30937,".cljs$core$IFn$_invoke$arity$",c_31005," = ",n_31003,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([";"], 0));
}


var G__31006 = seq__30920_30998;
var G__31007 = chunk__30921_30999;
var G__31008 = count__30922_31000;
var G__31009 = (i__30923_31001 + (1));
seq__30920_30998 = G__31006;
chunk__30921_30999 = G__31007;
count__30922_31000 = G__31008;
i__30923_31001 = G__31009;
continue;
} else {
var temp__5720__auto___31010 = cljs.core.seq(seq__30920_30998);
if(temp__5720__auto___31010){
var seq__30920_31011__$1 = temp__5720__auto___31010;
if(cljs.core.chunked_seq_QMARK_(seq__30920_31011__$1)){
var c__4550__auto___31012 = cljs.core.chunk_first(seq__30920_31011__$1);
var G__31013 = cljs.core.chunk_rest(seq__30920_31011__$1);
var G__31014 = c__4550__auto___31012;
var G__31015 = cljs.core.count(c__4550__auto___31012);
var G__31016 = (0);
seq__30920_30998 = G__31013;
chunk__30921_30999 = G__31014;
count__30922_31000 = G__31015;
i__30923_31001 = G__31016;
continue;
} else {
var vec__30933_31017 = cljs.core.first(seq__30920_31011__$1);
var n_31018 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__30933_31017,(0),null);
var meth_31019 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__30933_31017,(1),null);
var c_31020 = cljs.core.count(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(meth_31019));
if(cljs.core.truth_(new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(meth_31019))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(mname_30937,".cljs$core$IFn$_invoke$arity$variadic = ",n_31018,".cljs$core$IFn$_invoke$arity$variadic;");
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(mname_30937,".cljs$core$IFn$_invoke$arity$",c_31020," = ",n_31018,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([";"], 0));
}


var G__31021 = cljs.core.next(seq__30920_31011__$1);
var G__31022 = null;
var G__31023 = (0);
var G__31024 = (0);
seq__30920_30998 = G__31021;
chunk__30921_30999 = G__31022;
count__30922_31000 = G__31023;
i__30923_31001 = G__31024;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("return ",mname_30937,";");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("})()");
}

if(loop_locals){
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(";})(",cljs.compiler.comma_sep(loop_locals),"))");
} else {
return null;
}
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"do","do",46310725),(function (p__31025){
var map__31026 = p__31025;
var map__31026__$1 = (((((!((map__31026 == null))))?(((((map__31026.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__31026.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__31026):map__31026);
var statements = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31026__$1,new cljs.core.Keyword(null,"statements","statements",600349855));
var ret = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31026__$1,new cljs.core.Keyword(null,"ret","ret",-468222814));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31026__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
if(((cljs.core.seq(statements)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("(function (){");
} else {
}

var seq__31028_31032 = cljs.core.seq(statements);
var chunk__31029_31033 = null;
var count__31030_31034 = (0);
var i__31031_31035 = (0);
while(true){
if((i__31031_31035 < count__31030_31034)){
var s_31036 = chunk__31029_31033.cljs$core$IIndexed$_nth$arity$2(null,i__31031_31035);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(s_31036);


var G__31037 = seq__31028_31032;
var G__31038 = chunk__31029_31033;
var G__31039 = count__31030_31034;
var G__31040 = (i__31031_31035 + (1));
seq__31028_31032 = G__31037;
chunk__31029_31033 = G__31038;
count__31030_31034 = G__31039;
i__31031_31035 = G__31040;
continue;
} else {
var temp__5720__auto___31041 = cljs.core.seq(seq__31028_31032);
if(temp__5720__auto___31041){
var seq__31028_31042__$1 = temp__5720__auto___31041;
if(cljs.core.chunked_seq_QMARK_(seq__31028_31042__$1)){
var c__4550__auto___31043 = cljs.core.chunk_first(seq__31028_31042__$1);
var G__31044 = cljs.core.chunk_rest(seq__31028_31042__$1);
var G__31045 = c__4550__auto___31043;
var G__31046 = cljs.core.count(c__4550__auto___31043);
var G__31047 = (0);
seq__31028_31032 = G__31044;
chunk__31029_31033 = G__31045;
count__31030_31034 = G__31046;
i__31031_31035 = G__31047;
continue;
} else {
var s_31048 = cljs.core.first(seq__31028_31042__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(s_31048);


var G__31049 = cljs.core.next(seq__31028_31042__$1);
var G__31050 = null;
var G__31051 = (0);
var G__31052 = (0);
seq__31028_31032 = G__31049;
chunk__31029_31033 = G__31050;
count__31030_31034 = G__31051;
i__31031_31035 = G__31052;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emit(ret);

if(((cljs.core.seq(statements)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)))){
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("})()");
} else {
return null;
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"try","try",1380742522),(function (p__31053){
var map__31054 = p__31053;
var map__31054__$1 = (((((!((map__31054 == null))))?(((((map__31054.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__31054.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__31054):map__31054);
var try$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31054__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31054__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var catch$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31054__$1,new cljs.core.Keyword(null,"catch","catch",1038065524));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31054__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var finally$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31054__$1,new cljs.core.Keyword(null,"finally","finally",1589088705));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
if(cljs.core.truth_((function (){var or__4131__auto__ = name;
if(cljs.core.truth_(or__4131__auto__)){
return or__4131__auto__;
} else {
return finally$;
}
})())){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("(function (){");
} else {
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("try{",try$,"}");

if(cljs.core.truth_(name)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("catch (",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name),"){",catch$,"}");
} else {
}

if(cljs.core.truth_(finally$)){
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"const","const",1709929842),new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(cljs.analyzer.unwrap_quote(finally$)))){
} else {
throw (new Error(["Assert failed: ","finally block cannot contain constant","\n","(not= :const (:op (ana/unwrap-quote finally)))"].join('')));
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("finally {",finally$,"}");
} else {
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("})()");
} else {
return null;
}
} else {
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(try$);
}
}));
cljs.compiler.emit_let = (function cljs$compiler$emit_let(p__31056,is_loop){
var map__31057 = p__31056;
var map__31057__$1 = (((((!((map__31057 == null))))?(((((map__31057.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__31057.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__31057):map__31057);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31057__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var bindings = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31057__$1,new cljs.core.Keyword(null,"bindings","bindings",1271397192));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31057__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("(function (){");
} else {
}

var _STAR_lexical_renames_STAR__orig_val__31059_31073 = cljs.compiler._STAR_lexical_renames_STAR_;
var _STAR_lexical_renames_STAR__temp_val__31060_31074 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.compiler._STAR_lexical_renames_STAR_,((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"statement","statement",-32780863),context))?cljs.core.map.cljs$core$IFn$_invoke$arity$2(((function (_STAR_lexical_renames_STAR__orig_val__31059_31073,context,map__31057,map__31057__$1,expr,bindings,env){
return (function (binding){
var name = new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(binding);
return (new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[cljs.compiler.hash_scope(binding),cljs.core.gensym.cljs$core$IFn$_invoke$arity$1([cljs.core.str.cljs$core$IFn$_invoke$arity$1(name),"-"].join(''))],null));
});})(_STAR_lexical_renames_STAR__orig_val__31059_31073,context,map__31057,map__31057__$1,expr,bindings,env))
,bindings):null));
cljs.compiler._STAR_lexical_renames_STAR_ = _STAR_lexical_renames_STAR__temp_val__31060_31074;

try{var seq__31061_31075 = cljs.core.seq(bindings);
var chunk__31062_31076 = null;
var count__31063_31077 = (0);
var i__31064_31078 = (0);
while(true){
if((i__31064_31078 < count__31063_31077)){
var map__31069_31079 = chunk__31062_31076.cljs$core$IIndexed$_nth$arity$2(null,i__31064_31078);
var map__31069_31080__$1 = (((((!((map__31069_31079 == null))))?(((((map__31069_31079.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__31069_31079.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__31069_31079):map__31069_31079);
var binding_31081 = map__31069_31080__$1;
var init_31082 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31069_31080__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(binding_31081);

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" = ",init_31082,";");


var G__31083 = seq__31061_31075;
var G__31084 = chunk__31062_31076;
var G__31085 = count__31063_31077;
var G__31086 = (i__31064_31078 + (1));
seq__31061_31075 = G__31083;
chunk__31062_31076 = G__31084;
count__31063_31077 = G__31085;
i__31064_31078 = G__31086;
continue;
} else {
var temp__5720__auto___31087 = cljs.core.seq(seq__31061_31075);
if(temp__5720__auto___31087){
var seq__31061_31088__$1 = temp__5720__auto___31087;
if(cljs.core.chunked_seq_QMARK_(seq__31061_31088__$1)){
var c__4550__auto___31089 = cljs.core.chunk_first(seq__31061_31088__$1);
var G__31090 = cljs.core.chunk_rest(seq__31061_31088__$1);
var G__31091 = c__4550__auto___31089;
var G__31092 = cljs.core.count(c__4550__auto___31089);
var G__31093 = (0);
seq__31061_31075 = G__31090;
chunk__31062_31076 = G__31091;
count__31063_31077 = G__31092;
i__31064_31078 = G__31093;
continue;
} else {
var map__31071_31094 = cljs.core.first(seq__31061_31088__$1);
var map__31071_31095__$1 = (((((!((map__31071_31094 == null))))?(((((map__31071_31094.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__31071_31094.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__31071_31094):map__31071_31094);
var binding_31096 = map__31071_31095__$1;
var init_31097 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31071_31095__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("var ");

cljs.compiler.emit(binding_31096);

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" = ",init_31097,";");


var G__31098 = cljs.core.next(seq__31061_31088__$1);
var G__31099 = null;
var G__31100 = (0);
var G__31101 = (0);
seq__31061_31075 = G__31098;
chunk__31062_31076 = G__31099;
count__31063_31077 = G__31100;
i__31064_31078 = G__31101;
continue;
}
} else {
}
}
break;
}

if(cljs.core.truth_(is_loop)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("while(true){");
} else {
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(expr);

if(cljs.core.truth_(is_loop)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("break;");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("}");
} else {
}
}finally {cljs.compiler._STAR_lexical_renames_STAR_ = _STAR_lexical_renames_STAR__orig_val__31059_31073;
}
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("})()");
} else {
return null;
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"let","let",-1282412701),(function (ast){
return cljs.compiler.emit_let(ast,false);
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"loop","loop",-395552849),(function (ast){
return cljs.compiler.emit_let(ast,true);
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"recur","recur",-437573268),(function (p__31102){
var map__31103 = p__31102;
var map__31103__$1 = (((((!((map__31103 == null))))?(((((map__31103.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__31103.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__31103):map__31103);
var frame = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31103__$1,new cljs.core.Keyword(null,"frame","frame",-1711082588));
var exprs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31103__$1,new cljs.core.Keyword(null,"exprs","exprs",1795829094));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31103__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var temps = cljs.core.vec(cljs.core.take.cljs$core$IFn$_invoke$arity$2(cljs.core.count(exprs),cljs.core.repeatedly.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym)));
var params = new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(frame);
var n__4607__auto___31105 = cljs.core.count(exprs);
var i_31106 = (0);
while(true){
if((i_31106 < n__4607__auto___31105)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("var ",(temps.cljs$core$IFn$_invoke$arity$1 ? temps.cljs$core$IFn$_invoke$arity$1(i_31106) : temps.call(null,i_31106))," = ",(exprs.cljs$core$IFn$_invoke$arity$1 ? exprs.cljs$core$IFn$_invoke$arity$1(i_31106) : exprs.call(null,i_31106)),";");

var G__31107 = (i_31106 + (1));
i_31106 = G__31107;
continue;
} else {
}
break;
}

var n__4607__auto___31108 = cljs.core.count(exprs);
var i_31109 = (0);
while(true){
if((i_31109 < n__4607__auto___31108)){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1((params.cljs$core$IFn$_invoke$arity$1 ? params.cljs$core$IFn$_invoke$arity$1(i_31109) : params.call(null,i_31109)))," = ",(temps.cljs$core$IFn$_invoke$arity$1 ? temps.cljs$core$IFn$_invoke$arity$1(i_31109) : temps.call(null,i_31109)),";");

var G__31110 = (i_31109 + (1));
i_31109 = G__31110;
continue;
} else {
}
break;
}

return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("continue;");
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"letfn","letfn",-2121022354),(function (p__31111){
var map__31112 = p__31111;
var map__31112__$1 = (((((!((map__31112 == null))))?(((((map__31112.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__31112.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__31112):map__31112);
var expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31112__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var bindings = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31112__$1,new cljs.core.Keyword(null,"bindings","bindings",1271397192));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31112__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var context = new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("(function (){");
} else {
}

var seq__31114_31126 = cljs.core.seq(bindings);
var chunk__31115_31127 = null;
var count__31116_31128 = (0);
var i__31117_31129 = (0);
while(true){
if((i__31117_31129 < count__31116_31128)){
var map__31122_31130 = chunk__31115_31127.cljs$core$IIndexed$_nth$arity$2(null,i__31117_31129);
var map__31122_31131__$1 = (((((!((map__31122_31130 == null))))?(((((map__31122_31130.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__31122_31130.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__31122_31130):map__31122_31130);
var binding_31132 = map__31122_31131__$1;
var init_31133 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31122_31131__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("var ",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(binding_31132)," = ",init_31133,";");


var G__31134 = seq__31114_31126;
var G__31135 = chunk__31115_31127;
var G__31136 = count__31116_31128;
var G__31137 = (i__31117_31129 + (1));
seq__31114_31126 = G__31134;
chunk__31115_31127 = G__31135;
count__31116_31128 = G__31136;
i__31117_31129 = G__31137;
continue;
} else {
var temp__5720__auto___31138 = cljs.core.seq(seq__31114_31126);
if(temp__5720__auto___31138){
var seq__31114_31139__$1 = temp__5720__auto___31138;
if(cljs.core.chunked_seq_QMARK_(seq__31114_31139__$1)){
var c__4550__auto___31140 = cljs.core.chunk_first(seq__31114_31139__$1);
var G__31141 = cljs.core.chunk_rest(seq__31114_31139__$1);
var G__31142 = c__4550__auto___31140;
var G__31143 = cljs.core.count(c__4550__auto___31140);
var G__31144 = (0);
seq__31114_31126 = G__31141;
chunk__31115_31127 = G__31142;
count__31116_31128 = G__31143;
i__31117_31129 = G__31144;
continue;
} else {
var map__31124_31145 = cljs.core.first(seq__31114_31139__$1);
var map__31124_31146__$1 = (((((!((map__31124_31145 == null))))?(((((map__31124_31145.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__31124_31145.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__31124_31145):map__31124_31145);
var binding_31147 = map__31124_31146__$1;
var init_31148 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31124_31146__$1,new cljs.core.Keyword(null,"init","init",-1875481434));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("var ",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(binding_31147)," = ",init_31148,";");


var G__31149 = cljs.core.next(seq__31114_31139__$1);
var G__31150 = null;
var G__31151 = (0);
var G__31152 = (0);
seq__31114_31126 = G__31149;
chunk__31115_31127 = G__31150;
count__31116_31128 = G__31151;
i__31117_31129 = G__31152;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(expr);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),context)){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("})()");
} else {
return null;
}
}));
cljs.compiler.protocol_prefix = (function cljs$compiler$protocol_prefix(psym){
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1([cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.str.cljs$core$IFn$_invoke$arity$1(psym).replace((new RegExp("\\.","g")),"$").replace("/","$")),"$"].join(''));
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"invoke","invoke",1145927159),(function (p__31155){
var map__31156 = p__31155;
var map__31156__$1 = (((((!((map__31156 == null))))?(((((map__31156.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__31156.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__31156):map__31156);
var expr = map__31156__$1;
var f = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31156__$1,new cljs.core.Keyword(null,"fn","fn",-1175266204));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31156__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31156__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var info = new cljs.core.Keyword(null,"info","info",-317069002).cljs$core$IFn$_invoke$arity$1(f);
var fn_QMARK_ = (function (){var and__4120__auto__ = cljs.analyzer._STAR_cljs_static_fns_STAR_;
if(and__4120__auto__){
var and__4120__auto____$1 = cljs.core.not(new cljs.core.Keyword(null,"dynamic","dynamic",704819571).cljs$core$IFn$_invoke$arity$1(info));
if(and__4120__auto____$1){
return new cljs.core.Keyword(null,"fn-var","fn-var",1086204730).cljs$core$IFn$_invoke$arity$1(info);
} else {
return and__4120__auto____$1;
}
} else {
return and__4120__auto__;
}
})();
var protocol = new cljs.core.Keyword(null,"protocol","protocol",652470118).cljs$core$IFn$_invoke$arity$1(info);
var tag = cljs.analyzer.infer_tag(env,cljs.core.first(new cljs.core.Keyword(null,"args","args",1315556576).cljs$core$IFn$_invoke$arity$1(expr)));
var proto_QMARK_ = (function (){var and__4120__auto__ = protocol;
if(cljs.core.truth_(and__4120__auto__)){
var and__4120__auto____$1 = tag;
if(cljs.core.truth_(and__4120__auto____$1)){
var or__4131__auto__ = (function (){var and__4120__auto____$2 = cljs.analyzer._STAR_cljs_static_fns_STAR_;
if(and__4120__auto____$2){
var and__4120__auto____$3 = protocol;
if(cljs.core.truth_(and__4120__auto____$3)){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(tag,new cljs.core.Symbol(null,"not-native","not-native",-236392494,null));
} else {
return and__4120__auto____$3;
}
} else {
return and__4120__auto____$2;
}
})();
if(cljs.core.truth_(or__4131__auto__)){
return or__4131__auto__;
} else {
var and__4120__auto____$2 = (function (){var or__4131__auto____$1 = cljs.analyzer._STAR_cljs_static_fns_STAR_;
if(or__4131__auto____$1){
return or__4131__auto____$1;
} else {
return new cljs.core.Keyword(null,"protocol-inline","protocol-inline",1550487556).cljs$core$IFn$_invoke$arity$1(env);
}
})();
if(cljs.core.truth_(and__4120__auto____$2)){
var or__4131__auto____$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(protocol,tag);
if(or__4131__auto____$1){
return or__4131__auto____$1;
} else {
var and__4120__auto____$3 = (!(cljs.core.set_QMARK_(tag)));
if(and__4120__auto____$3){
var and__4120__auto____$4 = cljs.core.not((function (){var fexpr__31166 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 11, [new cljs.core.Symbol(null,"clj","clj",980036099,null),"null",new cljs.core.Symbol(null,"boolean","boolean",-278886877,null),"null",new cljs.core.Symbol(null,"object","object",-1179821820,null),"null",new cljs.core.Symbol(null,"any","any",-948528346,null),"null",new cljs.core.Symbol(null,"js","js",-886355190,null),"null",new cljs.core.Symbol(null,"number","number",-1084057331,null),"null",new cljs.core.Symbol(null,"clj-or-nil","clj-or-nil",-2008798668,null),"null",new cljs.core.Symbol(null,"array","array",-440182315,null),"null",new cljs.core.Symbol(null,"string","string",-349010059,null),"null",new cljs.core.Symbol(null,"function","function",-486723946,null),"null",new cljs.core.Symbol(null,"clj-nil","clj-nil",1321798654,null),"null"], null), null);
return (fexpr__31166.cljs$core$IFn$_invoke$arity$1 ? fexpr__31166.cljs$core$IFn$_invoke$arity$1(tag) : fexpr__31166.call(null,tag));
})());
if(and__4120__auto____$4){
var temp__5720__auto__ = new cljs.core.Keyword(null,"protocols","protocols",-5615896).cljs$core$IFn$_invoke$arity$1(cljs.analyzer.resolve_existing_var(env,tag));
if(cljs.core.truth_(temp__5720__auto__)){
var ps = temp__5720__auto__;
return (ps.cljs$core$IFn$_invoke$arity$1 ? ps.cljs$core$IFn$_invoke$arity$1(protocol) : ps.call(null,protocol));
} else {
return null;
}
} else {
return and__4120__auto____$4;
}
} else {
return and__4120__auto____$3;
}
}
} else {
return and__4120__auto____$2;
}
}
} else {
return and__4120__auto____$1;
}
} else {
return and__4120__auto__;
}
})();
var opt_not_QMARK_ = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(info),new cljs.core.Symbol("cljs.core","not","cljs.core/not",100665144,null))) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.analyzer.infer_tag(env,cljs.core.first(new cljs.core.Keyword(null,"args","args",1315556576).cljs$core$IFn$_invoke$arity$1(expr))),new cljs.core.Symbol(null,"boolean","boolean",-278886877,null))));
var ns = new cljs.core.Keyword(null,"ns","ns",441598760).cljs$core$IFn$_invoke$arity$1(info);
var js_QMARK_ = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(ns,new cljs.core.Symbol(null,"js","js",-886355190,null))) || (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(ns,new cljs.core.Symbol(null,"Math","Math",2033287572,null))));
var goog_QMARK_ = (cljs.core.truth_(ns)?(function (){var or__4131__auto__ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(ns,new cljs.core.Symbol(null,"goog","goog",-70603925,null));
if(or__4131__auto__){
return or__4131__auto__;
} else {
var or__4131__auto____$1 = (function (){var temp__5720__auto__ = cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns);
if(cljs.core.truth_(temp__5720__auto__)){
var ns_str = temp__5720__auto__;
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$3(clojure.string.split.cljs$core$IFn$_invoke$arity$2(ns_str,/\./),(0),null),"goog");
} else {
return null;
}
})();
if(cljs.core.truth_(or__4131__auto____$1)){
return or__4131__auto____$1;
} else {
return (!(cljs.core.contains_QMARK_(new cljs.core.Keyword("cljs.analyzer","namespaces","cljs.analyzer/namespaces",-260788927).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(cljs.env._STAR_compiler_STAR_)),ns)));
}
}
})():null);
var keyword_QMARK_ = (function (){var or__4131__auto__ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol("cljs.core","Keyword","cljs.core/Keyword",-451434488,null),cljs.analyzer.infer_tag(env,f));
if(or__4131__auto__){
return or__4131__auto__;
} else {
var f__$1 = cljs.analyzer.unwrap_quote(f);
return ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(f__$1),new cljs.core.Keyword(null,"const","const",1709929842))) && ((new cljs.core.Keyword(null,"form","form",-1624062471).cljs$core$IFn$_invoke$arity$1(f__$1) instanceof cljs.core.Keyword)));
}
})();
var vec__31158 = (cljs.core.truth_(fn_QMARK_)?(function (){var arity = cljs.core.count(args);
var variadic_QMARK_ = new cljs.core.Keyword(null,"variadic?","variadic?",584179762).cljs$core$IFn$_invoke$arity$1(info);
var mps = new cljs.core.Keyword(null,"method-params","method-params",-980792179).cljs$core$IFn$_invoke$arity$1(info);
var mfa = new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543).cljs$core$IFn$_invoke$arity$1(info);
if(((cljs.core.not(variadic_QMARK_)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.count(mps),(1))))){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [f,null], null);
} else {
if(cljs.core.truth_((function (){var and__4120__auto__ = variadic_QMARK_;
if(cljs.core.truth_(and__4120__auto__)){
return (arity > mfa);
} else {
return and__4120__auto__;
}
})())){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(f,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"info","info",-317069002)], null),((function (arity,variadic_QMARK_,mps,mfa,info,fn_QMARK_,protocol,tag,proto_QMARK_,opt_not_QMARK_,ns,js_QMARK_,goog_QMARK_,keyword_QMARK_,map__31156,map__31156__$1,expr,f,args,env){
return (function (info__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(info__$1,new cljs.core.Keyword(null,"name","name",1843675177),cljs.core.symbol.cljs$core$IFn$_invoke$arity$1([cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(info__$1)),".cljs$core$IFn$_invoke$arity$variadic"].join(''))),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"info","info",-317069002)], null),((function (arity,variadic_QMARK_,mps,mfa,info,fn_QMARK_,protocol,tag,proto_QMARK_,opt_not_QMARK_,ns,js_QMARK_,goog_QMARK_,keyword_QMARK_,map__31156,map__31156__$1,expr,f,args,env){
return (function (p1__31153_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__31153_SHARP_,new cljs.core.Keyword(null,"shadow","shadow",873231803)),new cljs.core.Keyword(null,"fn-self-name","fn-self-name",1461143531));
});})(arity,variadic_QMARK_,mps,mfa,info,fn_QMARK_,protocol,tag,proto_QMARK_,opt_not_QMARK_,ns,js_QMARK_,goog_QMARK_,keyword_QMARK_,map__31156,map__31156__$1,expr,f,args,env))
);
});})(arity,variadic_QMARK_,mps,mfa,info,fn_QMARK_,protocol,tag,proto_QMARK_,opt_not_QMARK_,ns,js_QMARK_,goog_QMARK_,keyword_QMARK_,map__31156,map__31156__$1,expr,f,args,env))
),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543),mfa], null)], null);
} else {
var arities = cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.count,mps);
if(cljs.core.truth_(cljs.core.some(cljs.core.PersistentHashSet.createAsIfByAssoc([arity]),arities))){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(f,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"info","info",-317069002)], null),((function (arities,arity,variadic_QMARK_,mps,mfa,info,fn_QMARK_,protocol,tag,proto_QMARK_,opt_not_QMARK_,ns,js_QMARK_,goog_QMARK_,keyword_QMARK_,map__31156,map__31156__$1,expr,f,args,env){
return (function (info__$1){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(info__$1,new cljs.core.Keyword(null,"name","name",1843675177),cljs.core.symbol.cljs$core$IFn$_invoke$arity$1([cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(info__$1)),".cljs$core$IFn$_invoke$arity$",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arity)].join(''))),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"info","info",-317069002)], null),((function (arities,arity,variadic_QMARK_,mps,mfa,info,fn_QMARK_,protocol,tag,proto_QMARK_,opt_not_QMARK_,ns,js_QMARK_,goog_QMARK_,keyword_QMARK_,map__31156,map__31156__$1,expr,f,args,env){
return (function (p1__31154_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__31154_SHARP_,new cljs.core.Keyword(null,"shadow","shadow",873231803)),new cljs.core.Keyword(null,"fn-self-name","fn-self-name",1461143531));
});})(arities,arity,variadic_QMARK_,mps,mfa,info,fn_QMARK_,protocol,tag,proto_QMARK_,opt_not_QMARK_,ns,js_QMARK_,goog_QMARK_,keyword_QMARK_,map__31156,map__31156__$1,expr,f,args,env))
);
});})(arities,arity,variadic_QMARK_,mps,mfa,info,fn_QMARK_,protocol,tag,proto_QMARK_,opt_not_QMARK_,ns,js_QMARK_,goog_QMARK_,keyword_QMARK_,map__31156,map__31156__$1,expr,f,args,env))
),null], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [f,null], null);
}

}
}
})():new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [f,null], null));
var f__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__31158,(0),null);
var variadic_invoke = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__31158,(1),null);
var env__30223__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__30223__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

if(opt_not_QMARK_){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("(!(",cljs.core.first(args),"))");
} else {
if(cljs.core.truth_(proto_QMARK_)){
var pimpl_31171 = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.compiler.protocol_prefix(protocol))),cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.name(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(info)))),"$arity$",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(args))].join('');
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(cljs.core.first(args),".",pimpl_31171,"(",cljs.compiler.comma_sep(cljs.core.cons("null",cljs.core.rest(args))),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([")"], 0));
} else {
if(keyword_QMARK_){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(f__$1,".cljs$core$IFn$_invoke$arity$",cljs.core.count(args),"(",cljs.compiler.comma_sep(args),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([")"], 0));
} else {
if(cljs.core.truth_(variadic_invoke)){
var mfa_31172 = new cljs.core.Keyword(null,"max-fixed-arity","max-fixed-arity",-690205543).cljs$core$IFn$_invoke$arity$1(variadic_invoke);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(f__$1,"(",cljs.compiler.comma_sep(cljs.core.take.cljs$core$IFn$_invoke$arity$2(mfa_31172,args)),(((mfa_31172 === (0)))?null:","),"cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.compiler.comma_sep(cljs.core.drop.cljs$core$IFn$_invoke$arity$2(mfa_31172,args)),"], 0))"], 0));
} else {
if(cljs.core.truth_((function (){var or__4131__auto__ = fn_QMARK_;
if(cljs.core.truth_(or__4131__auto__)){
return or__4131__auto__;
} else {
var or__4131__auto____$1 = js_QMARK_;
if(or__4131__auto____$1){
return or__4131__auto____$1;
} else {
return goog_QMARK_;
}
}
})())){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4(f__$1,"(",cljs.compiler.comma_sep(args),")");
} else {
if(cljs.core.truth_((function (){var and__4120__auto__ = cljs.analyzer._STAR_cljs_static_fns_STAR_;
if(and__4120__auto__){
var G__31170 = new cljs.core.Keyword(null,"op","op",-1882987955).cljs$core$IFn$_invoke$arity$1(f__$1);
var fexpr__31169 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"var","var",-769682797),null,new cljs.core.Keyword(null,"js-var","js-var",-1177899142),null,new cljs.core.Keyword(null,"local","local",-1497766724),null], null), null);
return (fexpr__31169.cljs$core$IFn$_invoke$arity$1 ? fexpr__31169.cljs$core$IFn$_invoke$arity$1(G__31170) : fexpr__31169.call(null,G__31170));
} else {
return and__4120__auto__;
}
})())){
var fprop_31173 = [".cljs$core$IFn$_invoke$arity$",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(args))].join('');
if(cljs.analyzer._STAR_fn_invoke_direct_STAR_){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic("(",f__$1,fprop_31173," ? ",f__$1,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([fprop_31173,"(",cljs.compiler.comma_sep(args),") : ",f__$1,"(",cljs.compiler.comma_sep(args),"))"], 0));
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic("(",f__$1,fprop_31173," ? ",f__$1,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([fprop_31173,"(",cljs.compiler.comma_sep(args),") : ",f__$1,".call(",cljs.compiler.comma_sep(cljs.core.cons("null",args)),"))"], 0));
}
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$4(f__$1,".call(",cljs.compiler.comma_sep(cljs.core.cons("null",args)),")");
}

}
}
}
}
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__30223__auto__))){
return null;
} else {
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"new","new",-2085437848),(function (p__31174){
var map__31175 = p__31174;
var map__31175__$1 = (((((!((map__31175 == null))))?(((((map__31175.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__31175.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__31175):map__31175);
var ctor = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31175__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31175__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31175__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var env__30223__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__30223__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$5("(new ",ctor,"(",cljs.compiler.comma_sep(args),"))");

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__30223__auto__))){
return null;
} else {
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"set!","set!",-1389817006),(function (p__31177){
var map__31178 = p__31177;
var map__31178__$1 = (((((!((map__31178 == null))))?(((((map__31178.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__31178.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__31178):map__31178);
var target = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31178__$1,new cljs.core.Keyword(null,"target","target",253001721));
var val = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31178__$1,new cljs.core.Keyword(null,"val","val",128701612));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31178__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var env__30223__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__30223__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3(target," = ",val);

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__30223__auto__))){
return null;
} else {
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
}
}));
cljs.compiler.emit_global_export = (function cljs$compiler$emit_global_export(ns_name,global_exports,lib){
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_global_export(lib)," = goog.global",cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.str,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (prop){
return ["[\"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(prop),"\"]"].join('');
}),clojure.string.split.cljs$core$IFn$_invoke$arity$2(cljs.core.name((function (){var or__4131__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(global_exports,cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(lib));
if(cljs.core.truth_(or__4131__auto__)){
return or__4131__auto__;
} else {
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(global_exports,cljs.core.name(lib));
}
})()),/\./))),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([";"], 0));
});
cljs.compiler.load_libs = (function cljs$compiler$load_libs(libs,seen,reloads,deps,ns_name){
var map__31180 = cljs.core.deref(cljs.env._STAR_compiler_STAR_);
var map__31180__$1 = (((((!((map__31180 == null))))?(((((map__31180.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__31180.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__31180):map__31180);
var options = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31180__$1,new cljs.core.Keyword(null,"options","options",99638489));
var js_dependency_index = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31180__$1,new cljs.core.Keyword(null,"js-dependency-index","js-dependency-index",-1887042131));
var map__31181 = options;
var map__31181__$1 = (((((!((map__31181 == null))))?(((((map__31181.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__31181.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__31181):map__31181);
var target = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31181__$1,new cljs.core.Keyword(null,"target","target",253001721));
var optimizations = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31181__$1,new cljs.core.Keyword(null,"optimizations","optimizations",-2047476854));
var loaded_libs = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"cljs.core.*loaded-libs*","cljs.core.*loaded-libs*",-1847086525,null));
var loaded_libs_temp = cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.gensym.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"cljs.core.*loaded-libs*","cljs.core.*loaded-libs*",-1847086525,null)));
var vec__31182 = (function (){var libs__$1 = cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.set(cljs.core.vals(seen)),cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.core.set(cljs.core.vals(libs)),deps));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"nodejs","nodejs",321212524),target)){
var map__31187 = cljs.core.group_by(cljs.analyzer.node_module_dep_QMARK_,libs__$1);
var map__31187__$1 = (((((!((map__31187 == null))))?(((((map__31187.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__31187.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__31187):map__31187);
var node_libs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31187__$1,true);
var libs_to_load = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31187__$1,false);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [node_libs,libs_to_load], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [null,libs__$1], null);
}
})();
var node_libs = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__31182,(0),null);
var libs_to_load = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__31182,(1),null);
var global_exports_libs = cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.analyzer.dep_has_global_exports_QMARK_,libs_to_load);
if(cljs.core.truth_(new cljs.core.Keyword(null,"reload-all","reload-all",761570200).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs)))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("if(!COMPILED) ",loaded_libs_temp," = ",loaded_libs," || cljs.core.set([\"cljs.core\"]);");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("if(!COMPILED) ",loaded_libs," = cljs.core.set([\"cljs.core\"]);");
} else {
}

var seq__31189_31209 = cljs.core.seq(libs_to_load);
var chunk__31190_31210 = null;
var count__31191_31211 = (0);
var i__31192_31212 = (0);
while(true){
if((i__31192_31212 < count__31191_31211)){
var lib_31213 = chunk__31190_31210.cljs$core$IIndexed$_nth$arity$2(null,i__31192_31212);
if(((cljs.analyzer.foreign_dep_QMARK_(lib_31213)) && ((!(cljs.core.keyword_identical_QMARK_(optimizations,new cljs.core.Keyword(null,"none","none",1333468478))))))){
} else {
if(cljs.core.truth_((function (){var or__4131__auto__ = new cljs.core.Keyword(null,"reload","reload",863702807).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__4131__auto__)){
return or__4131__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_31213),new cljs.core.Keyword(null,"reload","reload",863702807));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_31213),"', 'reload');");
} else {
if(cljs.core.truth_((function (){var or__4131__auto__ = new cljs.core.Keyword(null,"reload-all","reload-all",761570200).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__4131__auto__)){
return or__4131__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_31213),new cljs.core.Keyword(null,"reload-all","reload-all",761570200));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_31213),"', 'reload-all');");
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(lib_31213,new cljs.core.Symbol(null,"goog","goog",-70603925,null))){
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_31213),"');");
}

}
}
}


var G__31214 = seq__31189_31209;
var G__31215 = chunk__31190_31210;
var G__31216 = count__31191_31211;
var G__31217 = (i__31192_31212 + (1));
seq__31189_31209 = G__31214;
chunk__31190_31210 = G__31215;
count__31191_31211 = G__31216;
i__31192_31212 = G__31217;
continue;
} else {
var temp__5720__auto___31218 = cljs.core.seq(seq__31189_31209);
if(temp__5720__auto___31218){
var seq__31189_31219__$1 = temp__5720__auto___31218;
if(cljs.core.chunked_seq_QMARK_(seq__31189_31219__$1)){
var c__4550__auto___31220 = cljs.core.chunk_first(seq__31189_31219__$1);
var G__31221 = cljs.core.chunk_rest(seq__31189_31219__$1);
var G__31222 = c__4550__auto___31220;
var G__31223 = cljs.core.count(c__4550__auto___31220);
var G__31224 = (0);
seq__31189_31209 = G__31221;
chunk__31190_31210 = G__31222;
count__31191_31211 = G__31223;
i__31192_31212 = G__31224;
continue;
} else {
var lib_31225 = cljs.core.first(seq__31189_31219__$1);
if(((cljs.analyzer.foreign_dep_QMARK_(lib_31225)) && ((!(cljs.core.keyword_identical_QMARK_(optimizations,new cljs.core.Keyword(null,"none","none",1333468478))))))){
} else {
if(cljs.core.truth_((function (){var or__4131__auto__ = new cljs.core.Keyword(null,"reload","reload",863702807).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__4131__auto__)){
return or__4131__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_31225),new cljs.core.Keyword(null,"reload","reload",863702807));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_31225),"', 'reload');");
} else {
if(cljs.core.truth_((function (){var or__4131__auto__ = new cljs.core.Keyword(null,"reload-all","reload-all",761570200).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs));
if(cljs.core.truth_(or__4131__auto__)){
return or__4131__auto__;
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(reloads,lib_31225),new cljs.core.Keyword(null,"reload-all","reload-all",761570200));
}
})())){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_31225),"', 'reload-all');");
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(lib_31225,new cljs.core.Symbol(null,"goog","goog",-70603925,null))){
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(lib_31225),"');");
}

}
}
}


var G__31226 = cljs.core.next(seq__31189_31219__$1);
var G__31227 = null;
var G__31228 = (0);
var G__31229 = (0);
seq__31189_31209 = G__31226;
chunk__31190_31210 = G__31227;
count__31191_31211 = G__31228;
i__31192_31212 = G__31229;
continue;
}
} else {
}
}
break;
}

var seq__31193_31230 = cljs.core.seq(node_libs);
var chunk__31194_31231 = null;
var count__31195_31232 = (0);
var i__31196_31233 = (0);
while(true){
if((i__31196_31233 < count__31195_31232)){
var lib_31234 = chunk__31194_31231.cljs$core$IIndexed$_nth$arity$2(null,i__31196_31233);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_node_lib(lib_31234)," = require('",lib_31234,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["');"], 0));


var G__31235 = seq__31193_31230;
var G__31236 = chunk__31194_31231;
var G__31237 = count__31195_31232;
var G__31238 = (i__31196_31233 + (1));
seq__31193_31230 = G__31235;
chunk__31194_31231 = G__31236;
count__31195_31232 = G__31237;
i__31196_31233 = G__31238;
continue;
} else {
var temp__5720__auto___31239 = cljs.core.seq(seq__31193_31230);
if(temp__5720__auto___31239){
var seq__31193_31240__$1 = temp__5720__auto___31239;
if(cljs.core.chunked_seq_QMARK_(seq__31193_31240__$1)){
var c__4550__auto___31241 = cljs.core.chunk_first(seq__31193_31240__$1);
var G__31242 = cljs.core.chunk_rest(seq__31193_31240__$1);
var G__31243 = c__4550__auto___31241;
var G__31244 = cljs.core.count(c__4550__auto___31241);
var G__31245 = (0);
seq__31193_31230 = G__31242;
chunk__31194_31231 = G__31243;
count__31195_31232 = G__31244;
i__31196_31233 = G__31245;
continue;
} else {
var lib_31246 = cljs.core.first(seq__31193_31240__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(ns_name),".",cljs.analyzer.munge_node_lib(lib_31246)," = require('",lib_31246,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["');"], 0));


var G__31247 = cljs.core.next(seq__31193_31240__$1);
var G__31248 = null;
var G__31249 = (0);
var G__31250 = (0);
seq__31193_31230 = G__31247;
chunk__31194_31231 = G__31248;
count__31195_31232 = G__31249;
i__31196_31233 = G__31250;
continue;
}
} else {
}
}
break;
}

var seq__31197_31251 = cljs.core.seq(global_exports_libs);
var chunk__31198_31252 = null;
var count__31199_31253 = (0);
var i__31200_31254 = (0);
while(true){
if((i__31200_31254 < count__31199_31253)){
var lib_31255 = chunk__31198_31252.cljs$core$IIndexed$_nth$arity$2(null,i__31200_31254);
var map__31205_31256 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(js_dependency_index,cljs.core.name(lib_31255));
var map__31205_31257__$1 = (((((!((map__31205_31256 == null))))?(((((map__31205_31256.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__31205_31256.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__31205_31256):map__31205_31256);
var global_exports_31258 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31205_31257__$1,new cljs.core.Keyword(null,"global-exports","global-exports",-1644865592));
cljs.compiler.emit_global_export(ns_name,global_exports_31258,lib_31255);


var G__31259 = seq__31197_31251;
var G__31260 = chunk__31198_31252;
var G__31261 = count__31199_31253;
var G__31262 = (i__31200_31254 + (1));
seq__31197_31251 = G__31259;
chunk__31198_31252 = G__31260;
count__31199_31253 = G__31261;
i__31200_31254 = G__31262;
continue;
} else {
var temp__5720__auto___31263 = cljs.core.seq(seq__31197_31251);
if(temp__5720__auto___31263){
var seq__31197_31264__$1 = temp__5720__auto___31263;
if(cljs.core.chunked_seq_QMARK_(seq__31197_31264__$1)){
var c__4550__auto___31265 = cljs.core.chunk_first(seq__31197_31264__$1);
var G__31266 = cljs.core.chunk_rest(seq__31197_31264__$1);
var G__31267 = c__4550__auto___31265;
var G__31268 = cljs.core.count(c__4550__auto___31265);
var G__31269 = (0);
seq__31197_31251 = G__31266;
chunk__31198_31252 = G__31267;
count__31199_31253 = G__31268;
i__31200_31254 = G__31269;
continue;
} else {
var lib_31270 = cljs.core.first(seq__31197_31264__$1);
var map__31207_31271 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(js_dependency_index,cljs.core.name(lib_31270));
var map__31207_31272__$1 = (((((!((map__31207_31271 == null))))?(((((map__31207_31271.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__31207_31271.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__31207_31271):map__31207_31271);
var global_exports_31273 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31207_31272__$1,new cljs.core.Keyword(null,"global-exports","global-exports",-1644865592));
cljs.compiler.emit_global_export(ns_name,global_exports_31273,lib_31270);


var G__31274 = cljs.core.next(seq__31197_31264__$1);
var G__31275 = null;
var G__31276 = (0);
var G__31277 = (0);
seq__31197_31251 = G__31274;
chunk__31198_31252 = G__31275;
count__31199_31253 = G__31276;
i__31200_31254 = G__31277;
continue;
}
} else {
}
}
break;
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"reload-all","reload-all",761570200).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(libs)))){
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$variadic("if(!COMPILED) ",loaded_libs," = cljs.core.into(",loaded_libs_temp,", ",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([loaded_libs,");"], 0));
} else {
return null;
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"ns*","ns*",200417856),(function (p__31278){
var map__31279 = p__31278;
var map__31279__$1 = (((((!((map__31279 == null))))?(((((map__31279.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__31279.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__31279):map__31279);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31279__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var requires = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31279__$1,new cljs.core.Keyword(null,"requires","requires",-1201390927));
var uses = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31279__$1,new cljs.core.Keyword(null,"uses","uses",232664692));
var require_macros = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31279__$1,new cljs.core.Keyword(null,"require-macros","require-macros",707947416));
var reloads = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31279__$1,new cljs.core.Keyword(null,"reloads","reloads",610698522));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31279__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var deps = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31279__$1,new cljs.core.Keyword(null,"deps","deps",1883360319));
cljs.compiler.load_libs(requires,null,new cljs.core.Keyword(null,"require","require",-468001333).cljs$core$IFn$_invoke$arity$1(reloads),deps,name);

cljs.compiler.load_libs(uses,requires,new cljs.core.Keyword(null,"use","use",-1846382424).cljs$core$IFn$_invoke$arity$1(reloads),deps,name);

if(cljs.core.truth_(new cljs.core.Keyword(null,"repl-env","repl-env",-1976503928).cljs$core$IFn$_invoke$arity$1(env))){
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("'nil';");
} else {
return null;
}
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"ns","ns",441598760),(function (p__31281){
var map__31282 = p__31281;
var map__31282__$1 = (((((!((map__31282 == null))))?(((((map__31282.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__31282.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__31282):map__31282);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31282__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var requires = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31282__$1,new cljs.core.Keyword(null,"requires","requires",-1201390927));
var uses = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31282__$1,new cljs.core.Keyword(null,"uses","uses",232664692));
var require_macros = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31282__$1,new cljs.core.Keyword(null,"require-macros","require-macros",707947416));
var reloads = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31282__$1,new cljs.core.Keyword(null,"reloads","reloads",610698522));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31282__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var deps = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31282__$1,new cljs.core.Keyword(null,"deps","deps",1883360319));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.provide('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(name),"');");

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(name,new cljs.core.Symbol(null,"cljs.core","cljs.core",770546058,null))){
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("goog.require('cljs.core');");

if(cljs.core.truth_(new cljs.core.Keyword(null,"emit-constants","emit-constants",-476585410).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"options","options",99638489).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(cljs.env._STAR_compiler_STAR_))))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.require('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.analyzer.constants_ns_sym),"');");
} else {
}
}

cljs.compiler.load_libs(requires,null,new cljs.core.Keyword(null,"require","require",-468001333).cljs$core$IFn$_invoke$arity$1(reloads),deps,name);

return cljs.compiler.load_libs(uses,requires,new cljs.core.Keyword(null,"use","use",-1846382424).cljs$core$IFn$_invoke$arity$1(reloads),deps,name);
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"deftype","deftype",340294561),(function (p__31284){
var map__31285 = p__31284;
var map__31285__$1 = (((((!((map__31285 == null))))?(((((map__31285.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__31285.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__31285):map__31285);
var t = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31285__$1,new cljs.core.Keyword(null,"t","t",-1397832519));
var fields = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31285__$1,new cljs.core.Keyword(null,"fields","fields",-1932066230));
var pmasks = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31285__$1,new cljs.core.Keyword(null,"pmasks","pmasks",-871416698));
var body = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31285__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var protocols = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31285__$1,new cljs.core.Keyword(null,"protocols","protocols",-5615896));
var fields__$1 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,fields);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("/**");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("* @constructor");

var seq__31287_31311 = cljs.core.seq(protocols);
var chunk__31288_31312 = null;
var count__31289_31313 = (0);
var i__31290_31314 = (0);
while(true){
if((i__31290_31314 < count__31289_31313)){
var protocol_31315 = chunk__31288_31312.cljs$core$IIndexed$_nth$arity$2(null,i__31290_31314);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_31315)),"}");


var G__31316 = seq__31287_31311;
var G__31317 = chunk__31288_31312;
var G__31318 = count__31289_31313;
var G__31319 = (i__31290_31314 + (1));
seq__31287_31311 = G__31316;
chunk__31288_31312 = G__31317;
count__31289_31313 = G__31318;
i__31290_31314 = G__31319;
continue;
} else {
var temp__5720__auto___31320 = cljs.core.seq(seq__31287_31311);
if(temp__5720__auto___31320){
var seq__31287_31321__$1 = temp__5720__auto___31320;
if(cljs.core.chunked_seq_QMARK_(seq__31287_31321__$1)){
var c__4550__auto___31322 = cljs.core.chunk_first(seq__31287_31321__$1);
var G__31323 = cljs.core.chunk_rest(seq__31287_31321__$1);
var G__31324 = c__4550__auto___31322;
var G__31325 = cljs.core.count(c__4550__auto___31322);
var G__31326 = (0);
seq__31287_31311 = G__31323;
chunk__31288_31312 = G__31324;
count__31289_31313 = G__31325;
i__31290_31314 = G__31326;
continue;
} else {
var protocol_31327 = cljs.core.first(seq__31287_31321__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_31327)),"}");


var G__31328 = cljs.core.next(seq__31287_31321__$1);
var G__31329 = null;
var G__31330 = (0);
var G__31331 = (0);
seq__31287_31311 = G__31328;
chunk__31288_31312 = G__31329;
count__31289_31313 = G__31330;
i__31290_31314 = G__31331;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("*/");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(t)," = (function (",cljs.compiler.comma_sep(fields__$1),"){");

var seq__31291_31332 = cljs.core.seq(fields__$1);
var chunk__31292_31333 = null;
var count__31293_31334 = (0);
var i__31294_31335 = (0);
while(true){
if((i__31294_31335 < count__31293_31334)){
var fld_31336 = chunk__31292_31333.cljs$core$IIndexed$_nth$arity$2(null,i__31294_31335);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_31336," = ",fld_31336,";");


var G__31337 = seq__31291_31332;
var G__31338 = chunk__31292_31333;
var G__31339 = count__31293_31334;
var G__31340 = (i__31294_31335 + (1));
seq__31291_31332 = G__31337;
chunk__31292_31333 = G__31338;
count__31293_31334 = G__31339;
i__31294_31335 = G__31340;
continue;
} else {
var temp__5720__auto___31341 = cljs.core.seq(seq__31291_31332);
if(temp__5720__auto___31341){
var seq__31291_31342__$1 = temp__5720__auto___31341;
if(cljs.core.chunked_seq_QMARK_(seq__31291_31342__$1)){
var c__4550__auto___31343 = cljs.core.chunk_first(seq__31291_31342__$1);
var G__31344 = cljs.core.chunk_rest(seq__31291_31342__$1);
var G__31345 = c__4550__auto___31343;
var G__31346 = cljs.core.count(c__4550__auto___31343);
var G__31347 = (0);
seq__31291_31332 = G__31344;
chunk__31292_31333 = G__31345;
count__31293_31334 = G__31346;
i__31294_31335 = G__31347;
continue;
} else {
var fld_31348 = cljs.core.first(seq__31291_31342__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_31348," = ",fld_31348,";");


var G__31349 = cljs.core.next(seq__31291_31342__$1);
var G__31350 = null;
var G__31351 = (0);
var G__31352 = (0);
seq__31291_31332 = G__31349;
chunk__31292_31333 = G__31350;
count__31293_31334 = G__31351;
i__31294_31335 = G__31352;
continue;
}
} else {
}
}
break;
}

var seq__31295_31353 = cljs.core.seq(pmasks);
var chunk__31296_31354 = null;
var count__31297_31355 = (0);
var i__31298_31356 = (0);
while(true){
if((i__31298_31356 < count__31297_31355)){
var vec__31305_31357 = chunk__31296_31354.cljs$core$IIndexed$_nth$arity$2(null,i__31298_31356);
var pno_31358 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__31305_31357,(0),null);
var pmask_31359 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__31305_31357,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_31358,"$ = ",pmask_31359,";");


var G__31360 = seq__31295_31353;
var G__31361 = chunk__31296_31354;
var G__31362 = count__31297_31355;
var G__31363 = (i__31298_31356 + (1));
seq__31295_31353 = G__31360;
chunk__31296_31354 = G__31361;
count__31297_31355 = G__31362;
i__31298_31356 = G__31363;
continue;
} else {
var temp__5720__auto___31364 = cljs.core.seq(seq__31295_31353);
if(temp__5720__auto___31364){
var seq__31295_31365__$1 = temp__5720__auto___31364;
if(cljs.core.chunked_seq_QMARK_(seq__31295_31365__$1)){
var c__4550__auto___31366 = cljs.core.chunk_first(seq__31295_31365__$1);
var G__31367 = cljs.core.chunk_rest(seq__31295_31365__$1);
var G__31368 = c__4550__auto___31366;
var G__31369 = cljs.core.count(c__4550__auto___31366);
var G__31370 = (0);
seq__31295_31353 = G__31367;
chunk__31296_31354 = G__31368;
count__31297_31355 = G__31369;
i__31298_31356 = G__31370;
continue;
} else {
var vec__31308_31371 = cljs.core.first(seq__31295_31365__$1);
var pno_31372 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__31308_31371,(0),null);
var pmask_31373 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__31308_31371,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_31372,"$ = ",pmask_31373,";");


var G__31374 = cljs.core.next(seq__31295_31365__$1);
var G__31375 = null;
var G__31376 = (0);
var G__31377 = (0);
seq__31295_31353 = G__31374;
chunk__31296_31354 = G__31375;
count__31297_31355 = G__31376;
i__31298_31356 = G__31377;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("});");

return cljs.compiler.emit(body);
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"defrecord","defrecord",-1367493418),(function (p__31378){
var map__31379 = p__31378;
var map__31379__$1 = (((((!((map__31379 == null))))?(((((map__31379.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__31379.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__31379):map__31379);
var t = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31379__$1,new cljs.core.Keyword(null,"t","t",-1397832519));
var fields = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31379__$1,new cljs.core.Keyword(null,"fields","fields",-1932066230));
var pmasks = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31379__$1,new cljs.core.Keyword(null,"pmasks","pmasks",-871416698));
var body = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31379__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var protocols = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31379__$1,new cljs.core.Keyword(null,"protocols","protocols",-5615896));
var fields__$1 = cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,fields),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"__meta","__meta",-946752628,null),new cljs.core.Symbol(null,"__extmap","__extmap",-1435580931,null),new cljs.core.Symbol(null,"__hash","__hash",-1328796629,null)], null));
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("/**");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("* @constructor");

var seq__31381_31405 = cljs.core.seq(protocols);
var chunk__31382_31406 = null;
var count__31383_31407 = (0);
var i__31384_31408 = (0);
while(true){
if((i__31384_31408 < count__31383_31407)){
var protocol_31409 = chunk__31382_31406.cljs$core$IIndexed$_nth$arity$2(null,i__31384_31408);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_31409)),"}");


var G__31410 = seq__31381_31405;
var G__31411 = chunk__31382_31406;
var G__31412 = count__31383_31407;
var G__31413 = (i__31384_31408 + (1));
seq__31381_31405 = G__31410;
chunk__31382_31406 = G__31411;
count__31383_31407 = G__31412;
i__31384_31408 = G__31413;
continue;
} else {
var temp__5720__auto___31414 = cljs.core.seq(seq__31381_31405);
if(temp__5720__auto___31414){
var seq__31381_31415__$1 = temp__5720__auto___31414;
if(cljs.core.chunked_seq_QMARK_(seq__31381_31415__$1)){
var c__4550__auto___31416 = cljs.core.chunk_first(seq__31381_31415__$1);
var G__31417 = cljs.core.chunk_rest(seq__31381_31415__$1);
var G__31418 = c__4550__auto___31416;
var G__31419 = cljs.core.count(c__4550__auto___31416);
var G__31420 = (0);
seq__31381_31405 = G__31417;
chunk__31382_31406 = G__31418;
count__31383_31407 = G__31419;
i__31384_31408 = G__31420;
continue;
} else {
var protocol_31421 = cljs.core.first(seq__31381_31415__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3(" * @implements {",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_31421)),"}");


var G__31422 = cljs.core.next(seq__31381_31415__$1);
var G__31423 = null;
var G__31424 = (0);
var G__31425 = (0);
seq__31381_31405 = G__31422;
chunk__31382_31406 = G__31423;
count__31383_31407 = G__31424;
i__31384_31408 = G__31425;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("*/");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$4(cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(t)," = (function (",cljs.compiler.comma_sep(fields__$1),"){");

var seq__31385_31426 = cljs.core.seq(fields__$1);
var chunk__31386_31427 = null;
var count__31387_31428 = (0);
var i__31388_31429 = (0);
while(true){
if((i__31388_31429 < count__31387_31428)){
var fld_31430 = chunk__31386_31427.cljs$core$IIndexed$_nth$arity$2(null,i__31388_31429);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_31430," = ",fld_31430,";");


var G__31431 = seq__31385_31426;
var G__31432 = chunk__31386_31427;
var G__31433 = count__31387_31428;
var G__31434 = (i__31388_31429 + (1));
seq__31385_31426 = G__31431;
chunk__31386_31427 = G__31432;
count__31387_31428 = G__31433;
i__31388_31429 = G__31434;
continue;
} else {
var temp__5720__auto___31435 = cljs.core.seq(seq__31385_31426);
if(temp__5720__auto___31435){
var seq__31385_31436__$1 = temp__5720__auto___31435;
if(cljs.core.chunked_seq_QMARK_(seq__31385_31436__$1)){
var c__4550__auto___31437 = cljs.core.chunk_first(seq__31385_31436__$1);
var G__31438 = cljs.core.chunk_rest(seq__31385_31436__$1);
var G__31439 = c__4550__auto___31437;
var G__31440 = cljs.core.count(c__4550__auto___31437);
var G__31441 = (0);
seq__31385_31426 = G__31438;
chunk__31386_31427 = G__31439;
count__31387_31428 = G__31440;
i__31388_31429 = G__31441;
continue;
} else {
var fld_31442 = cljs.core.first(seq__31385_31436__$1);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.",fld_31442," = ",fld_31442,";");


var G__31443 = cljs.core.next(seq__31385_31436__$1);
var G__31444 = null;
var G__31445 = (0);
var G__31446 = (0);
seq__31385_31426 = G__31443;
chunk__31386_31427 = G__31444;
count__31387_31428 = G__31445;
i__31388_31429 = G__31446;
continue;
}
} else {
}
}
break;
}

var seq__31389_31447 = cljs.core.seq(pmasks);
var chunk__31390_31448 = null;
var count__31391_31449 = (0);
var i__31392_31450 = (0);
while(true){
if((i__31392_31450 < count__31391_31449)){
var vec__31399_31451 = chunk__31390_31448.cljs$core$IIndexed$_nth$arity$2(null,i__31392_31450);
var pno_31452 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__31399_31451,(0),null);
var pmask_31453 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__31399_31451,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_31452,"$ = ",pmask_31453,";");


var G__31454 = seq__31389_31447;
var G__31455 = chunk__31390_31448;
var G__31456 = count__31391_31449;
var G__31457 = (i__31392_31450 + (1));
seq__31389_31447 = G__31454;
chunk__31390_31448 = G__31455;
count__31391_31449 = G__31456;
i__31392_31450 = G__31457;
continue;
} else {
var temp__5720__auto___31458 = cljs.core.seq(seq__31389_31447);
if(temp__5720__auto___31458){
var seq__31389_31459__$1 = temp__5720__auto___31458;
if(cljs.core.chunked_seq_QMARK_(seq__31389_31459__$1)){
var c__4550__auto___31460 = cljs.core.chunk_first(seq__31389_31459__$1);
var G__31461 = cljs.core.chunk_rest(seq__31389_31459__$1);
var G__31462 = c__4550__auto___31460;
var G__31463 = cljs.core.count(c__4550__auto___31460);
var G__31464 = (0);
seq__31389_31447 = G__31461;
chunk__31390_31448 = G__31462;
count__31391_31449 = G__31463;
i__31392_31450 = G__31464;
continue;
} else {
var vec__31402_31465 = cljs.core.first(seq__31389_31459__$1);
var pno_31466 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__31402_31465,(0),null);
var pmask_31467 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__31402_31465,(1),null);
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$5("this.cljs$lang$protocol_mask$partition",pno_31466,"$ = ",pmask_31467,";");


var G__31468 = cljs.core.next(seq__31389_31459__$1);
var G__31469 = null;
var G__31470 = (0);
var G__31471 = (0);
seq__31389_31447 = G__31468;
chunk__31390_31448 = G__31469;
count__31391_31449 = G__31470;
i__31392_31450 = G__31471;
continue;
}
} else {
}
}
break;
}

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("});");

return cljs.compiler.emit(body);
}));
cljs.compiler.emit_dot = (function cljs$compiler$emit_dot(p__31472){
var map__31473 = p__31472;
var map__31473__$1 = (((((!((map__31473 == null))))?(((((map__31473.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__31473.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__31473):map__31473);
var target = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31473__$1,new cljs.core.Keyword(null,"target","target",253001721));
var field = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31473__$1,new cljs.core.Keyword(null,"field","field",-1302436500));
var method = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31473__$1,new cljs.core.Keyword(null,"method","method",55703592));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31473__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31473__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var env__30223__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__30223__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

if(cljs.core.truth_(field)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3(target,".",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$2(field,cljs.core.PersistentHashSet.EMPTY));
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$variadic(target,".",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$2(method,cljs.core.PersistentHashSet.EMPTY),"(",cljs.compiler.comma_sep(args),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([")"], 0));
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__30223__auto__))){
return null;
} else {
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
}
});
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"host-field","host-field",-72662140),(function (ast){
return cljs.compiler.emit_dot(ast);
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"host-call","host-call",1059629755),(function (ast){
return cljs.compiler.emit_dot(ast);
}));
cljs.compiler.emit_STAR_.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"js","js",1768080579),(function (p__31475){
var map__31476 = p__31475;
var map__31476__$1 = (((((!((map__31476 == null))))?(((((map__31476.cljs$lang$protocol_mask$partition0$ & (64))) || ((cljs.core.PROTOCOL_SENTINEL === map__31476.cljs$core$ISeq$))))?true:false):false))?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.hash_map,map__31476):map__31476);
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31476__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var env = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31476__$1,new cljs.core.Keyword(null,"env","env",-1815813235));
var code = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31476__$1,new cljs.core.Keyword(null,"code","code",1586293142));
var segs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31476__$1,new cljs.core.Keyword(null,"segs","segs",-1940299576));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__31476__$1,new cljs.core.Keyword(null,"args","args",1315556576));
if(cljs.core.truth_((function (){var and__4120__auto__ = code;
if(cljs.core.truth_(and__4120__auto__)){
var G__31478 = clojure.string.trim(code);
var G__31479 = "/*";
return goog.string.startsWith(G__31478,G__31479);
} else {
return and__4120__auto__;
}
})())){
return cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(code);
} else {
var env__30223__auto__ = env;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"return","return",-1891502105),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__30223__auto__))){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1("return ");
} else {
}

if(cljs.core.truth_(code)){
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(code);
} else {
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(segs,cljs.core.repeat.cljs$core$IFn$_invoke$arity$1(null)),cljs.core.concat.cljs$core$IFn$_invoke$arity$2(args,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [null], null))));
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"expr","expr",745722291),new cljs.core.Keyword(null,"context","context",-830191113).cljs$core$IFn$_invoke$arity$1(env__30223__auto__))){
return null;
} else {
return cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1(";");
}
}
}));
cljs.compiler.emit_constants_table = (function cljs$compiler$emit_constants_table(table){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("goog.provide('",cljs.compiler.munge.cljs$core$IFn$_invoke$arity$1(cljs.analyzer.constants_ns_sym),"');");

cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$1("goog.require('cljs.core');");

var seq__31484 = cljs.core.seq(table);
var chunk__31485 = null;
var count__31486 = (0);
var i__31487 = (0);
while(true){
if((i__31487 < count__31486)){
var vec__31494 = chunk__31485.cljs$core$IIndexed$_nth$arity$2(null,i__31487);
var sym = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__31494,(0),null);
var value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__31494,(1),null);
var ns_31500 = cljs.core.namespace(sym);
var name_31501 = cljs.core.name(sym);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("cljs.core.",value," = ");

if((sym instanceof cljs.core.Keyword)){
cljs.compiler.emits_keyword(sym);
} else {
if((sym instanceof cljs.core.Symbol)){
cljs.compiler.emits_symbol(sym);
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2(["Cannot emit constant for type ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.type(sym))].join(''),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"invalid-constant-type","invalid-constant-type",1294847471),new cljs.core.Keyword("clojure.error","phase","clojure.error/phase",275140358),new cljs.core.Keyword(null,"compilation","compilation",-1328774561)], null));

}
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(";\n");


var G__31502 = seq__31484;
var G__31503 = chunk__31485;
var G__31504 = count__31486;
var G__31505 = (i__31487 + (1));
seq__31484 = G__31502;
chunk__31485 = G__31503;
count__31486 = G__31504;
i__31487 = G__31505;
continue;
} else {
var temp__5720__auto__ = cljs.core.seq(seq__31484);
if(temp__5720__auto__){
var seq__31484__$1 = temp__5720__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__31484__$1)){
var c__4550__auto__ = cljs.core.chunk_first(seq__31484__$1);
var G__31506 = cljs.core.chunk_rest(seq__31484__$1);
var G__31507 = c__4550__auto__;
var G__31508 = cljs.core.count(c__4550__auto__);
var G__31509 = (0);
seq__31484 = G__31506;
chunk__31485 = G__31507;
count__31486 = G__31508;
i__31487 = G__31509;
continue;
} else {
var vec__31497 = cljs.core.first(seq__31484__$1);
var sym = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__31497,(0),null);
var value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__31497,(1),null);
var ns_31510 = cljs.core.namespace(sym);
var name_31511 = cljs.core.name(sym);
cljs.compiler.emits.cljs$core$IFn$_invoke$arity$3("cljs.core.",value," = ");

if((sym instanceof cljs.core.Keyword)){
cljs.compiler.emits_keyword(sym);
} else {
if((sym instanceof cljs.core.Symbol)){
cljs.compiler.emits_symbol(sym);
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2(["Cannot emit constant for type ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.type(sym))].join(''),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"invalid-constant-type","invalid-constant-type",1294847471),new cljs.core.Keyword("clojure.error","phase","clojure.error/phase",275140358),new cljs.core.Keyword(null,"compilation","compilation",-1328774561)], null));

}
}

cljs.compiler.emits.cljs$core$IFn$_invoke$arity$1(";\n");


var G__31512 = cljs.core.next(seq__31484__$1);
var G__31513 = null;
var G__31514 = (0);
var G__31515 = (0);
seq__31484 = G__31512;
chunk__31485 = G__31513;
count__31486 = G__31514;
i__31487 = G__31515;
continue;
}
} else {
return null;
}
}
break;
}
});
cljs.compiler.emit_externs = (function cljs$compiler$emit_externs(var_args){
var G__31517 = arguments.length;
switch (G__31517) {
case 1:
return cljs.compiler.emit_externs.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 4:
return cljs.compiler.emit_externs.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

cljs.compiler.emit_externs.cljs$core$IFn$_invoke$arity$1 = (function (externs){
return cljs.compiler.emit_externs.cljs$core$IFn$_invoke$arity$4(cljs.core.PersistentVector.EMPTY,externs,cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentHashSet.EMPTY),(cljs.core.truth_(cljs.env._STAR_compiler_STAR_)?new cljs.core.Keyword("cljs.analyzer","externs","cljs.analyzer/externs",893359239).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(cljs.env._STAR_compiler_STAR_)):null));
});

cljs.compiler.emit_externs.cljs$core$IFn$_invoke$arity$4 = (function (prefix,externs,top_level,known_externs){
var ks = cljs.core.seq(cljs.core.keys(externs));
while(true){
if(ks){
var k_31522 = cljs.core.first(ks);
var vec__31518_31523 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(prefix,k_31522);
var top_31524 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__31518_31523,(0),null);
var prefix_SINGLEQUOTE__31525 = vec__31518_31523;
if(((cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"prototype","prototype",519166522,null),k_31522)) && ((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(known_externs,prefix_SINGLEQUOTE__31525) == null)))){
if((!(((cljs.core.contains_QMARK_(cljs.core.deref(top_level),top_31524)) || (cljs.core.contains_QMARK_(known_externs,top_31524)))))){
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$3("var ",clojure.string.join.cljs$core$IFn$_invoke$arity$2(".",cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,prefix_SINGLEQUOTE__31525)),";");

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(top_level,cljs.core.conj,top_31524);
} else {
cljs.compiler.emitln.cljs$core$IFn$_invoke$arity$2(clojure.string.join.cljs$core$IFn$_invoke$arity$2(".",cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.compiler.munge,prefix_SINGLEQUOTE__31525)),";");
}
} else {
}

var m_31526 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(externs,k_31522);
if(cljs.core.empty_QMARK_(m_31526)){
} else {
cljs.compiler.emit_externs.cljs$core$IFn$_invoke$arity$4(prefix_SINGLEQUOTE__31525,m_31526,top_level,known_externs);
}

var G__31527 = cljs.core.next(ks);
ks = G__31527;
continue;
} else {
return null;
}
break;
}
});

cljs.compiler.emit_externs.cljs$lang$maxFixedArity = 4;

