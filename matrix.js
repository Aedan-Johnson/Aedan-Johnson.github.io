/* matrix.js
   Faint green code rain inside the hero box, plus the typed tagline.
   - Only draws inside the hero, stays dim, and fades out as you scroll.
   - Pauses when the hero is off screen or the tab is hidden.
   - Does nothing at all for prefers-reduced-motion (tagline shows in full). */
(function () {
  var motion = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  function reduced() { return !!(motion && motion.matches); }

  /* ---------- typed tagline ---------- */
  var typed = document.getElementById('typed');
  if (typed && !reduced()) {
    var text = typed.getAttribute('data-text') || typed.textContent;
    var i = 0;
    typed.textContent = '';
    setTimeout(function step() {
      i += 1;
      typed.textContent = text.slice(0, i);
      if (i < text.length) setTimeout(step, 55);
    }, 400);
  }

  /* ---------- code rain ---------- */
  var canvas = document.getElementById('rain');
  var hero = canvas && canvas.parentElement;
  if (!canvas || !hero || !canvas.getContext) return;
  var ctx = canvas.getContext('2d');
  if (!ctx) return;

  var GLYPHS = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワン0123456789ABCDEF<>/$#'.split('');
  var BASE_OPACITY = 0.22;
  var FRAME_MS = 80;
  var w = 0, h = 0, size = 14, cols = 0, drops = [];
  var raf = 0, last = 0, onScreen = true, fade = 1;

  function resize() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = hero.clientWidth;
    h = hero.clientHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    size = w < 600 ? 13 : 15;
    cols = Math.ceil(w / size);
    var rows = Math.ceil(h / size);
    drops = [];
    for (var c = 0; c < cols; c++) {
      // Spread the starting points so the rain is already falling on load.
      drops[c] = Math.floor(Math.random() * rows * 1.4) - Math.floor(rows * 0.4);
    }
    ctx.clearRect(0, 0, w, h);
  }

  function frame(t) {
    raf = requestAnimationFrame(frame);
    if (t - last < FRAME_MS) return;
    last = t;
    // Fade old glyphs toward transparent so the box background shows through.
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = 'rgba(0, 0, 0, 0.12)';
    ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'source-over';
    ctx.font = size + 'px VT323, "Courier New", monospace';
    for (var c = 0; c < cols; c++) {
      var y = drops[c] * size;
      if (y > 0) {
        ctx.fillStyle = Math.random() > 0.96 ? '#b6ffbf' : '#4dff6a';
        ctx.fillText(GLYPHS[(Math.random() * GLYPHS.length) | 0], c * size, y);
      }
      if (y > h && Math.random() > 0.975) drops[c] = 0;
      drops[c] += 1;
    }
  }

  function shouldRun() {
    return !reduced() && onScreen && fade > 0.02 && !document.hidden;
  }
  function sync() {
    if (shouldRun()) {
      if (!raf) { last = 0; raf = requestAnimationFrame(frame); }
    } else if (raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  }

  function onScroll() {
    var r = hero.getBoundingClientRect();
    fade = Math.max(0, Math.min(1, 1 + r.top / (r.height * 0.75)));
    canvas.style.opacity = (BASE_OPACITY * fade).toFixed(3);
    sync();
  }

  var scrollQueued = false;
  window.addEventListener('scroll', function () {
    if (scrollQueued) return;
    scrollQueued = true;
    requestAnimationFrame(function () { scrollQueued = false; onScroll(); });
  }, { passive: true });

  var resizeTimer = 0;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () { resize(); onScroll(); }, 150);
  });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      onScreen = entries[0].isIntersecting;
      sync();
    }).observe(hero);
  }

  document.addEventListener('visibilitychange', sync);
  if (motion) {
    var onMotionChange = function () { if (!reduced()) resize(); sync(); };
    if (motion.addEventListener) motion.addEventListener('change', onMotionChange);
    else if (motion.addListener) motion.addListener(onMotionChange);
  }

  if (!reduced()) resize();
  onScroll();
})();
