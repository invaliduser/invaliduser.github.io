import * as squint_core from '/assets/squint/core.js';
var root = null;
{ const root = document.getElementById("block-4");;
var button_BANG_ = function (element, label) {
const button_1 = document.createElement("button");
const clicks_2 = squint_core.atom(0);
button_1.textContent = label;
button_1.addEventListener("click", (function () {
return button_1.textContent = `${"Clicks: "}${squint_core.swap_BANG_(clicks_2, squint_core.inc)??''}`;

}));
return element.append(button_1);

};
button_BANG_(root, "Click me");
};
{ const root = document.getElementById("block-5");;
button_BANG_(root, "An independent button");
};

export { root, button_BANG_ }
