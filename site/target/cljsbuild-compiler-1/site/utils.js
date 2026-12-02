// Compiled by ClojureScript 1.10.520 {:static-fns true}
goog.provide('site.utils');
goog.require('cljs.core');
goog.require('markdown_to_hiccup.core');
goog.require('rum.core');
site.utils.mth = (function site$utils$mth(s){
return markdown_to_hiccup.core.component(markdown_to_hiccup.core.md__GT_hiccup.cljs$core$IFn$_invoke$arity$1(s));
});
site.utils.mth("hi");
site.utils.test_page = rum.core.build_defc((function (){
return React.createElement("div",null,"this is a test page!");
}),null,"test-page");
