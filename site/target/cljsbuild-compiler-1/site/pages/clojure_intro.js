// Compiled by ClojureScript 1.10.520 {:static-fns true}
goog.provide('site.pages.clojure_intro');
goog.require('cljs.core');
goog.require('rum.core');
goog.require('site.logic.eval');
goog.require('clojure.string');
goog.require('site.utils');
site.pages.clojure_intro.cl_begin = "%clb%";
site.pages.clojure_intro.cl_end = "%cle%";
site.pages.clojure_intro.clojurify = (function site$pages$clojure_intro$clojurify(bs){
var vec__44797 = clojure.string.split.cljs$core$IFn$_invoke$arity$2(bs,/%clb%/);
var seq__44798 = cljs.core.seq(vec__44797);
var first__44799 = cljs.core.first(seq__44798);
var seq__44798__$1 = cljs.core.next(seq__44798);
var f = first__44799;
var beginnings = seq__44798__$1;
var endings = cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic(((function (vec__44797,seq__44798,first__44799,seq__44798__$1,f,beginnings){
return (function (frag){
var vec__44800 = clojure.string.split.cljs$core$IFn$_invoke$arity$2(frag,/%cle%/);
var code = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44800,(0),null);
var prose = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44800,(1),null);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"code","code",1586293142),code], null),prose], null);
});})(vec__44797,seq__44798,first__44799,seq__44798__$1,f,beginnings))
,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([beginnings], 0));
return cljs.core.cons(f,endings);
});
site.pages.clojure_intro.bs = "\nClojure for Non-Programmers\n\nClojure *can* be really hard and complicated if you *want* it to be.\n\nBut at its core, it's really not hard.\n\nToday you're going to learn it!  Or at least make a good start.\n\n\n\nSo let's dive in.\n\n  ###FUNCTIONS\n\nThe last time you dealt with functions was probably in high school or college math; something like this:\n\n`f(x) = 5x + 2`\n\nA function can be thought of as a machine---it takes something in, and puts something out.  This one takes a number, multiples it by five, and adds 2.\n\nThere's nothing magical about the letter `f`; it's just a letter.  Mathematicians tend to use f, g, or h.  But you can even use letters from other languages--- or words\n\n`mult-by-five-and-add-2(x) = 5x + 2`\n\nThe thing to remember about math is that it's just notation, it would be just as \"correct\" to write\n\n`mult-by-five-and-add-2(x) = \"Take the number, multiply it by five, then add 2.\"`\n\nA function is like a little machine, that takes inputs and puts out an output, but it doesn't have to be just *one* input:\n\n`f(a,b) = a - b`\n\nInputs don't have to be numbers!\n\n`capital-letter(letter) = \"Whatever the letter is, output the capital version of that.\"`\n\n`First-of-grocery-list (grocery-list) = \"Output the first item on the grocery list\"`\n\n\n  ###CLOJURE\n\n\n\nSo far the notation we've used for functions has been: the name of the function before some parentheses, then the names of the inputs inside the parentheses, and then an equals sign, and then a rule for creating the output.\n\nClojure has different notation.\n\nFirst, we have the notation for *calling* the function, equivalent to feeding inputs into the machine.\n\nThe notation is: a pair of parentheses, with some stuff inside.  The first thing is the name of the function, everything after that is an input\n\n  So instead of writing f(a,b), we'd write `(f a b)`\n\nIt turns out the \"operators\" you learned about in math---+, - / * --- are all functions\n\n  %clb%(+ 2 3)%cle%\n  \n  %clb%(* 5 2)%cle%\n  \n  %clb%(- 2 3)%cle%\n\n  There's also a simple function we'll use for examples called `inc`.  `inc` stands for increment; it takes a number and returns the same number plus one.\n\n  %clb%(inc 3)%cle%\n\n  %clb%(inc 4)%cle%\n\nYou can nest function calls.  Clojure evaluates the interior parens first: \n\n  \n`(+ 2 (* 5 3))    =>   (+ 2 15) => 17`\n\n\nIf you *don't* want Clojure to evaluate something in parens, you just add a single quote in front of it.  This just returns the parens and everything inside:\n\n  %clb%'(+ 2 3)%cle%\n\n  The first item is the `+` function, the next item is `2`, the third item is `3`.\n\nIt is a little confusing that nearly the same notation is used for lists and for evaluation; there are reasons for this that don't matter right now.\n\nWhat's more important is the idea of \"lists\" and \"functions\".  Remember how before we were feeding numbers, letters, and grocery store lists as inputs into functions?\n\nWell, Clojure functions can take lists as inputs---Clojure functions can even take other functions as inputs!\n\nGoing back to our earlier notation, you might have a function like:\n\n  \n  ```\n  increment-each-number-by-one(a-list-of-numbers) = \"Return the same list, except that every number is increased by one\"\n  ```\nIf we had that function in clojure (it doesn't exist, but let's pretend it did), we could call\n\n`(increase-each-number-by-one '(1 2 3 34))        =>           (2 3 4 35)`\n\nOkay, that's an example of feeding a list as an input to a function.  What about feeding a function to a function?\n\nWell, there's a function in clojure called map.  It takes a function and a list as inputs.  What it does, is apply the function fed to it to every member of the list.  Then it returns the list.\n\n  %clb%(map inc '(1 2 3 4))%cle%\n\nIt's important to think of functions as *things*, rather than \"commands\".  The default state of functions is to sit there and do nothing.   Only when you call them by putting them as the first item in parentheses, or by feeding them to another function that calls them, do they \"activate.\"\n\n\n  %clb%4%cle%         `=>   4                      doesn't do anything, just returns itself`\n  %clb%inc%cle%       `=>   inc                    doesn't do anything, just returns itself`\n  %clb%(inc 3)%cle%   `=>   4                      ;wowza!  it's alive!`\n  %clb%'(inc 3)%cle%  `=>   (inc 3)                ;the single quote stops anything from happening`\n  %clb%(map inc '(1 2 3))%cle%  `=> (2 3 4)        ;we call map by putting it first in the parens, and we feed it inc and '(1 2 3), it applies inc to every member of the list`\n\n\n\n\nClojure has a lot of functions that take lists and/or functions as inputs---\n\n  `reverse` just takes a list and reverses it\n\n  %clb%(reverse '(1 2 3))%cle%  => `(3 2 1)`\n\n  `filter` takes a function and a list, applies the function to every member of the list, and filters for the items that \"pass\" the input function\n\n  %clb%(even? 3)%cle%      `=> false`\n  %clb%(even? 4)%cle%      `=>  true`\n\n  %clb%(filter even? '(1 2 3 4 5 6 7 8))%cle%       `=>     (2 4 6 8)`\n\n  %clb%(filter odd?  '(1 2 3 4 5 6 7 8))%cle%       `=>     (1 3 5 7)`\n\n\n  `take-while` takes a function and a list, and returns \"everything in the list, up until the first one that \"fails\" the input function\"\n\n  %clb%(take-while even?  '(2 4 6 8 10 11 12 14 16 18))%cle%   => (2 4 6 8 10)\n\nThere's a bunch of these, as you can imagine ----\n\n\t`drop-while` (opposite of `take-while`),\n\n\t`rest` (takes a list and returns everything but the first item),\n\n\t`remove` (opposite of `filter`---takes a function and a list, and removes everything that *does* pass, rather than everything that doesn't),\n\n\t`repeat` (takes literally anything and returns an infinite list of just that thing, repeated),\n\n\t`range` (takes a number and returns a list of all the numbers up until that number, starting from 0), `interleave` (takes TWO lists, and returns one list that alternates)\n\n\n\n\n  %clb%(range 10)%cle% => `(0 1 2 3 4 5 6 7 8 9)`\n\n  %clb%(reverse (rest (map inc (range 10))))%cle%  =>  can you guess what this does?    Remember---Clojure works inside-out!\n\n\n\n\n\nOne last bit---we've seen how to *call* functions, by putting them as the first item in parentheses or by feeding them to another function that calls them.  But how do we make our own functions?\n\nThe thing to remember is that a function is just a thing, an inanimate object.  We can describe it like this\n  ```\n(fn [a b]\n    (+ a b))\n  ```\nThe fn at the beginning changes the rules a bit, and tells the computer that we're defining a function.  The things in square brackets are the names of the arguments---after that, is what we do to the arguments.\n\n  Remember `inc`?  We could write it like this:\n\n  ```\n(fn [n]\n    (+ n 1))\n  ```\n\nIf we substitute this in, it works just the same:\n\n  %clb%(range 10)%cle%                         =>    (0 1 2 3 4 5 6 7 8 9)\n\n  %clb%(map       inc        (range 10))%cle%  =>    (1 2 3 4 5 6 7 8 9 10)\n\n  %clb%(map (fn [n] (+ n 1)) (range 10))%cle%  =>    (1 2 3 4 5 6 7 8 9 10)\n\n\n  What if we want to give our function a name so we can use it later?  That's when we use `defn`\n  ```\n(defn plus [a b]\n  (+ a b))\n  ```\n  `defn` stands for \"define function.\"  `defn` is just like `fn`, except that it takes a name first, and records our function under that name.  Then we can use it later:\n\n  `(plus 3 5)   =>    8`\n\nThese are all really simple pieces, but you can do a lot by combining simple pieces!\n\n  `(remove odd? relatives)  => alright, I'll be going now!`\n\n\n";
site.pages.clojure_intro.parsed = site.pages.clojure_intro.clojurify(site.pages.clojure_intro.bs);
site.pages.clojure_intro.tutorial = rum.core.build_defc((function (v){
return React.createElement("div",null,cljs.core.into_array.cljs$core$IFn$_invoke$arity$1((function (){var iter__4523__auto__ = (function site$pages$clojure_intro$iter__44804(s__44805){
return (new cljs.core.LazySeq(null,(function (){
var s__44805__$1 = s__44805;
while(true){
var temp__5720__auto__ = cljs.core.seq(s__44805__$1);
if(temp__5720__auto__){
var s__44805__$2 = temp__5720__auto__;
if(cljs.core.chunked_seq_QMARK_(s__44805__$2)){
var c__4521__auto__ = cljs.core.chunk_first(s__44805__$2);
var size__4522__auto__ = cljs.core.count(c__4521__auto__);
var b__44807 = cljs.core.chunk_buffer(size__4522__auto__);
if((function (){var i__44806 = (0);
while(true){
if((i__44806 < size__4522__auto__)){
var frag = cljs.core._nth.cljs$core$IFn$_invoke$arity$2(c__4521__auto__,i__44806);
cljs.core.chunk_append(b__44807,(function (){var attrs44803 = ((cljs.core.map_QMARK_(frag))?(function (){var G__44808 = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"code","code",1586293142).cljs$core$IFn$_invoke$arity$1(frag));
return (site.logic.eval.visible_parit.cljs$core$IFn$_invoke$arity$1 ? site.logic.eval.visible_parit.cljs$core$IFn$_invoke$arity$1(G__44808) : site.logic.eval.visible_parit.call(null,G__44808));
})():site.utils.mth(frag));
return cljs.core.apply.cljs$core$IFn$_invoke$arity$4(React.createElement,"div",((cljs.core.map_QMARK_(attrs44803))?sablono.interpreter.attributes(attrs44803):null),((cljs.core.map_QMARK_(attrs44803))?null:new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [sablono.interpreter.interpret(attrs44803)], null)));
})());

var G__44810 = (i__44806 + (1));
i__44806 = G__44810;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__44807),site$pages$clojure_intro$iter__44804(cljs.core.chunk_rest(s__44805__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__44807),null);
}
} else {
var frag = cljs.core.first(s__44805__$2);
return cljs.core.cons((function (){var attrs44803 = ((cljs.core.map_QMARK_(frag))?(function (){var G__44809 = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"code","code",1586293142).cljs$core$IFn$_invoke$arity$1(frag));
return (site.logic.eval.visible_parit.cljs$core$IFn$_invoke$arity$1 ? site.logic.eval.visible_parit.cljs$core$IFn$_invoke$arity$1(G__44809) : site.logic.eval.visible_parit.call(null,G__44809));
})():site.utils.mth(frag));
return cljs.core.apply.cljs$core$IFn$_invoke$arity$4(React.createElement,"div",((cljs.core.map_QMARK_(attrs44803))?sablono.interpreter.attributes(attrs44803):null),((cljs.core.map_QMARK_(attrs44803))?null:new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [sablono.interpreter.interpret(attrs44803)], null)));
})(),site$pages$clojure_intro$iter__44804(cljs.core.rest(s__44805__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__4523__auto__(v);
})()));
}),null,"tutorial");
site.pages.clojure_intro.finished_tutorial = (function site$pages$clojure_intro$finished_tutorial(){
return (site.pages.clojure_intro.tutorial.cljs$core$IFn$_invoke$arity$1 ? site.pages.clojure_intro.tutorial.cljs$core$IFn$_invoke$arity$1(site.pages.clojure_intro.parsed) : site.pages.clojure_intro.tutorial.call(null,site.pages.clojure_intro.parsed));
});
