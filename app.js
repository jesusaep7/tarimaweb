// Tarima · página de descargas
(() => {
  // Dónde están los archivos para descargar (Supabase Storage, carpeta pública
  // "descargas"). GitHub los sube solos en cada compilación.
  const DESCARGAS = 'https://zmkxthfvyrgmsgxgejyu.supabase.co/storage/v1/object/public/descargas/';
  // Desde la 0.25 los archivos pasan de 50 MB (límite de Supabase gratis):
  // ahora se ofrecen desde el release "descargas" de GitHub.
  const RELEASE = 'https://api.github.com/repos/jesusaep7/tarimaweb/releases/tags/descargas';
  const reduce =window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- barra de arriba y menú del celular ----------
  const top = document.getElementById('top');
  const onScroll = () => top.classList.toggle('scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const nav = document.getElementById('nav');
  const menuBtn = document.getElementById('menuBtn');
  menuBtn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
    nav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }));

  // Sección activa en el menú
  const links = [...nav.querySelectorAll('a')];
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((l) => l.classList.toggle('on', l.getAttribute('href') === '#' + e.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  ['funciones', 'como', 'prueba', 'preguntas'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) spy.observe(el);
  });

  // ---------- aparecer al bajar + contadores ----------
  const counters = new WeakSet();
  const countUp = (el) => {
    if (counters.has(el)) return;
    counters.add(el);
    const end = Number(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    if (reduce) { el.textContent = end + suffix; return; }
    const t0 = performance.now();
    const step = (t) => {
      const p = Math.min(1, (t - t0) / 1100);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      e.target.querySelectorAll('[data-count]').forEach(countUp);
      io.unobserve(e.target);
    });
  }, { threshold: 0.14 });
  document.querySelectorAll('.reveal').forEach((el, i) => {
    el.style.transitionDelay = (i % 4) * 70 + 'ms';
    io.observe(el);
  });

  // ---------- mezclador de muestra ----------
  const tracks = [
    ['Click', '#9AA0AE', 0.62, 'L'], ['Guía', '#3DC7F5', 0.58, 'L'], ['Drums', '#FF5A5F', 0.70, 'ST'],
    ['Bass', '#FF8A3D', 0.66, 'ST'], ['AG', '#2BD47D', 0.55, 'ST'], ['EG 1', '#2BD47D', 0.5, 'ST', true],
    ['Keys', '#6C8CFF', 0.6, 'ST'], ['BGVS', '#FF6FB5', 0.57, 'ST'],
  ];
  const mixer = document.getElementById('mixer');
  const lvls = [];
  tracks.forEach(([name, c, h, route, muted]) => {
    const ch = document.createElement('div');
    ch.className = 'ch' + (muted ? ' muted' : '');
    ch.style.setProperty('--c', c);
    ch.innerHTML =
      `<small>${name}</small><span class="line"></span>` +
      `<div class="fader"><span class="fill" style="--h:${h * 100}%"></span><span class="lvl"></span></div>` +
      `<div class="btns"><i class="${muted ? 'on-m' : ''}">M</i><i>S</i><i class="${route === 'ST' ? 'st' : ''}" style="${route === 'L' ? 'background:#3DC7F5;color:#111' : ''}">${route}</i></div>`;
    mixer.appendChild(ch);
    lvls.push({ el: ch.querySelector('.lvl'), muted: !!muted, base: h, v: 0 });
  });

  // ---------- onda de la canción ----------
  const canvas = document.getElementById('waveCanvas');
  const ctx = canvas.getContext('2d');
  const head = document.getElementById('head');
  const waveBox = document.getElementById('wave');
  // Forma de onda inventada pero creíble (suave al inicio, fuerte en los coros)
  const N = 220;
  const shape = (x) => {
    const parts = [[0, .2], [.09, .38], [.25, .55], [.34, .9], [.49, .45], [.63, .92], [.78, .6], [.9, .3], [1, .15]];
    for (let i = 0; i < parts.length - 1; i++) {
      const [a, va] = parts[i], [b, vb] = parts[i + 1];
      if (x <= b) return va + (vb - va) * ((x - a) / (b - a));
    }
    return .15;
  };
  let seed = 7;
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  const wave = Array.from({ length: N }, (_, i) => Math.min(1, shape(i / N) * (0.72 + rnd() * 0.5)));
  const colorFor = (v) => {
    const stops = [[61, 199, 245], [177, 140, 255], [255, 176, 32], [255, 90, 95]];
    const x = Math.max(0, Math.min(1, v)) * (stops.length - 1);
    const i = Math.min(stops.length - 2, Math.floor(x)), f = x - i;
    const c = stops[i].map((s, k) => Math.round(s + (stops[i + 1][k] - s) * f));
    return c;
  };
  // Etiquetas de las partes (como en la app)
  const tags = document.createElement('div');
  tags.className = 'tags';
  let acc = 0;
  waveBox.querySelectorAll('.sections span').forEach((s) => {
    const t = document.createElement('span');
    t.className = 'tag';
    t.textContent = s.textContent;
    t.style.left = `calc(${acc}% + 3px)`;
    t.style.background = s.style.getPropertyValue('--c');
    tags.appendChild(t);
    acc += parseFloat(s.style.getPropertyValue('--w'));
  });
  waveBox.appendChild(tags);

  let progress = 0.18;
  const draw = () => {
    const dpr = window.devicePixelRatio || 1;
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (canvas.width !== Math.round(w * dpr)) { canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const bw = 2, gap = 1, bars = Math.floor(w / (bw + gap)), mid = h / 2;
    for (let b = 0; b < bars; b++) {
      const v = wave[Math.floor((b / bars) * N)];
      const x = b * (bw + gap);
      const [r, g, bl] = colorFor(v);
      ctx.fillStyle = `rgba(${r},${g},${bl},${x <= progress * w ? 1 : 0.32})`;
      const bh = Math.max(1.5, v * (mid - 3));
      ctx.fillRect(x, mid - bh, bw, bh * 2);
    }
    head.style.left = (progress * 100) + '%';
  };

  // Animación: avanza la canción y los medidores "suenan"
  let last = performance.now();
  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(waveBox);
  const loop = (t) => {
    const dt = Math.min(0.05, (t - last) / 1000);
    last = t;
    if (visible) {
      progress += dt / 48;
      if (progress > 1) progress = 0;
      const energy = wave[Math.floor(progress * N)] || 0.3;
      lvls.forEach((l, i) => {
        if (l.muted) { l.v *= 0.8; } else {
          const beat = Math.abs(Math.sin(t / (210 + i * 37) + i));
          const target = Math.min(1, l.base * (0.35 + energy * 0.9) * (0.75 + beat * 0.35));
          l.v = Math.max(target, l.v * 0.86);
        }
        l.el.style.height = (l.v * 100).toFixed(1) + '%';
      });
      draw();
    }
    requestAnimationFrame(loop);
  };
  draw();
  if (!reduce) requestAnimationFrame(loop);
  window.addEventListener('resize', draw);

  // ---------- funciones (pestañas) ----------
  const icons = {
    mixer: '<path d="M6 4v16M12 4v16M18 4v16"/><rect x="4" y="13" width="4" height="3" rx="1"/><rect x="10" y="7" width="4" height="3" rx="1"/><rect x="16" y="11" width="4" height="3" rx="1"/>',
    key: '<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>',
    pad: '<path d="M3 12c2-5 4-5 6 0s4 5 6 0 4-5 6 0"/>',
    list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
    sync: '<path d="M20 11a8 8 0 00-14.3-4.9L4 8M4 13a8 8 0 0014.3 4.9L20 16M4 4v4h4M20 20v-4h-4"/>',
    offline: '<path d="M2 8.5a15 15 0 0120 0M5.5 12a10 10 0 0113 0M9 15.5a5 5 0 016 0M12 19h.01"/>',
    parts: '<path d="M3 12h3l2-6 4 12 3-9 2 3h4"/>',
    bg: '<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M10 7h4M9 17h6"/>',
    repeat: '<path d="M17 2l3 3-3 3M4 11V9a4 4 0 014-4h12M7 22l-3-3 3-3M20 13v2a4 4 0 01-4 4H4"/>',
    cloud: '<path d="M7 18a5 5 0 01-.6-10A6 6 0 0118 9a4 4 0 01-1 9H7z"/><path d="M12 11v6m-3-3l3 3 3-3"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>',
    import: '<path d="M4 4h6l2 2h8v12a2 2 0 01-2 2H6a2 2 0 01-2-2V4z"/><path d="M12 10v6m-3-3l3 3 3-3"/>',
  };
  const features = {
    vivo: [
      ['mixer', '#FFB020', 'Mezclador por pista', 'Volumen, mute, solo y salida de cada pista (izquierda, derecha o estéreo) para mandar el click al in-ear y la banda a la consola.'],
      ['key', '#B18CFF', 'Tono y tempo al instante', 'Toca el tono y elige cualquiera de los 12. El tempo con un fader o escribiendo los BPM. El click y la guía no cambian de tono.'],
      ['pad', '#3DC7F5', 'Pad de ambiente', 'Un colchón de sonido en el tono de la canción para las transiciones y la oración. Sigue el tono aunque lo cambies.'],
      ['parts', '#FF8A3D', 'Partes de la canción', 'Intro, versos, coros y puente marcados en la onda. Toca una parte para ir directo; si no coincide, la corriges.'],
      ['repeat', '#2BD47D', 'Repetir y unir canciones', 'Repite la canción si el momento lo pide, o deja que la siguiente arranque sola encima del final.'],
      ['bg', '#FF6FB5', 'Sigue sonando en segundo plano', 'En Android cambia a la app de acordes y Tarima sigue sonando, con los controles en la notificación.'],
    ],
    ensayo: [
      ['import', '#FFB020', 'Carga en un paso', 'La carpeta de la canción o un .zip / .rar con todas las pistas. Tarima detecta el tono y el BPM.'],
      ['list', '#3DC7F5', 'Setlists por servicio', 'Guarda "Domingo 8" y "Domingo 15" cada uno con su orden, canciones apagadas y su propia mezcla.'],
      ['mixer', '#B18CFF', 'La mezcla de ese día', '¿Este domingo no hay guitarrista? Apaga las guitarras, guarda, y el domingo ya está así.'],
      ['parts', '#2BD47D', 'Marca la estructura', 'Ajusta dónde empieza cada parte con precisión de un segundo mientras escuchas.'],
      ['key', '#FF8A3D', 'Prueba tonos', 'Sube o baja el tono para el cantante del día y queda guardado con el setlist.'],
      ['repeat', '#FF6FB5', 'Atajos de teclado', 'En Windows: espacio para play, flechas para adelantar y AvPág para cambiar de canción.'],
    ],
    equipos: [
      ['sync', '#3DC7F5', 'Todo igual en tus equipos', 'Lo que cambias en el computador aparece en el celular y la tablet en segundos. Botón Sync para hacerlo ya.'],
      ['cloud', '#FFB020', 'Tu propia nube', 'Las canciones se guardan en tu OneDrive y se bajan solas con Wi-Fi; ves el avance en el escenario.'],
      ['offline', '#2BD47D', 'Sin internet en vivo', 'Todo queda en tu equipo. Si se cae el internet de la iglesia, Tarima sigue funcionando.'],
      ['lock', '#B18CFF', 'Tu cuenta protegida', 'Contraseña segura y, en Android, entras con tu huella o el PIN del celular.'],
      ['bg', '#FF6FB5', 'Modo oscuro y claro', 'Oscuro para la tarima; claro con fondo blanco para ensayar de día.'],
      ['list', '#FF8A3D', 'Android y Windows', 'La misma cuenta en el S24, la tablet y el computador de la iglesia.'],
    ],
  };
  const grid = document.getElementById('features');
  const render = (key) => {
    grid.innerHTML = features[key].map(([ic, c, t, d], i) =>
      `<article class="card" style="--c:${c};animation-delay:${i * 55}ms"><div class="ico"><svg viewBox="0 0 24 24">${icons[ic]}</svg></div><h3>${t}</h3><p>${d}</p></article>`
    ).join('');
  };
  document.querySelectorAll('.tab').forEach((b) => b.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach((x) => x.classList.toggle('active', x === b));
    render(b.dataset.tab);
  }));
  render('vivo');

  // ---------- descargas ----------
  const isAndroid = /android/i.test(navigator.userAgent);
  const isWindows = /windows/i.test(navigator.userAgent);
  const dlA = document.getElementById('dlAndroid');
  const dlW = document.getElementById('dlWindows');
  const dlOld = document.getElementById('dlAndroidOld');
  dlOld.href = DESCARGAS + dlOld.dataset.file;
  dlOld.setAttribute('download', '');
  dlA.href = DESCARGAS + dlA.dataset.file;
  dlW.href = DESCARGAS + dlW.dataset.file;
  dlA.setAttribute('download', '');
  dlW.setAttribute('download', '');
  (isAndroid ? dlA : (isWindows ? dlW : null))?.closest('.dl')?.classList.add('recommended');

  // Última versión: release "descargas" de este repo en GitHub (lo actualiza
  // solo el flujo .github/workflows/descargas.yml). Si no responde, quedan
  // los enlaces de Supabase.
  const ponerVersion = (version, fechaISO) => {
    const fecha = fechaISO ? new Date(fechaISO).toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
    document.getElementById('versionLine').textContent = `Versión ${version}${fecha ? ' · ' + fecha : ''}.`;
  };
  const versionSupabase = () => fetch(DESCARGAS + 'version.json', { cache: 'no-store' })
    .then((r) => (r.ok ? r.json() : null))
    .then((v) => { if (v && v.version) ponerVersion(v.version, v.fecha); })
    .catch(() => {});
  fetch(RELEASE, { cache: 'no-store', headers: { Accept: 'application/vnd.github+json' } })
    .then((r) => (r.ok ? r.json() : null))
    .then((rel) => {
      const assets = (rel && rel.assets) || [];
      const enlaces = [dlA, dlOld, dlW];
      const todos = enlaces.every((a) => assets.some((x) => x.name === a.dataset.file));
      if (!todos) return versionSupabase();
      enlaces.forEach((a) => { a.href = assets.find((x) => x.name === a.dataset.file).browser_download_url; });
      const version = (rel.name || '').replace(/^Tarima\s*/i, '').trim();
      const fecha = assets.map((x) => x.updated_at).sort().pop();
      if (version) ponerVersion(version, fecha);
    })
    .catch(versionSupabase);

  document.getElementById('year').textContent = new Date().getFullYear();
})();
