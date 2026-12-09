// Botón de modo claro / oscuro (se recuerda en este navegador).
(function () {
  var root = document.documentElement, btn = document.getElementById('themeBtn');
  var meta = document.querySelector('meta[name="theme-color"]');
  function apply(dark) {
    if (dark) root.setAttribute('data-theme', 'dark'); else root.removeAttribute('data-theme');
    if (meta) meta.setAttribute('content', dark ? '#050608' : '#FFFFFF');
    if (btn) btn.setAttribute('aria-label', dark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
  }
  apply(root.getAttribute('data-theme') === 'dark');
  if (btn) btn.addEventListener('click', function () {
    var dark = root.getAttribute('data-theme') !== 'dark';
    apply(dark);
    try { localStorage.setItem('tarima-tema', dark ? 'dark' : 'light'); } catch (e) {}
  });
})();
