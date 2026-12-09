// Modo claro u oscuro: lo que eligió el usuario (claro por defecto). Va aquí
// arriba para que la página no parpadee al cargar.
(function () {
  var t = 'light';
  try { t = localStorage.getItem('tarima-tema') || 'light'; } catch (e) {}
  if (t === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
})();
