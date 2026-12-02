(() => {
  const key = `author-scroll:${location.pathname}`;
  const scroll = sessionStorage.getItem(key);
  if (scroll !== null) { window.scrollTo(0, Number(scroll)); sessionStorage.removeItem(key); }
  let version;
  const notice = document.createElement('pre');
  notice.style.cssText = 'position:fixed;bottom:0;left:0;right:0;max-height:35vh;overflow:auto;margin:0;padding:1rem;background:#421b1b;color:white;z-index:9999;white-space:pre-wrap;display:none';
  document.body.append(notice);
  async function poll() {
    try {
      const state = await (await fetch('/__author/status', {cache: 'no-store'})).json();
      notice.textContent = state.error || '';
      notice.style.display = state.error ? 'block' : 'none';
      if (version !== undefined && version !== state.version) {
        sessionStorage.setItem(key, String(window.scrollY));
        location.reload(); return;
      }
      version = state.version;
    } catch (_) { /* Keep the page usable while the server restarts. */ }
    setTimeout(poll, 400);
  }
  poll();
})();
