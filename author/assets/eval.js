// Scittle owns a separate namespace for each article. Clicking is the only trigger.
(() => {
  const ns = document.currentScript.dataset.ns;
  scittle.core.eval_string(`(ns ${ns})`);
  for (const box of document.querySelectorAll('.evalable')) {
    const input = box.querySelector('textarea');
    const result = box.querySelector('pre');
    box.querySelector('button').onclick = () => {
      try {
        result.textContent = scittle.core.eval_string(
          `(binding [*ns* (the-ns '${ns})] (pr-str (do ${input.value}\n)))`);
      } catch (e) { result.textContent = e.message; }
    };
  }
})();
