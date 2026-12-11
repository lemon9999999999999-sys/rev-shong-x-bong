/* خلفية: جسيمات "عاصفة" خضراء وبنفسجية تنفر من المؤشر وتتأثر بالتمرير */
(function () {
  var cv = document.getElementById('bg');
  if (!cv) return;
  var ctx = cv.getContext('2d');
  var W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
  var pts = [], mouse = { x: -999, y: -999 }, scrollV = 0, lastY = window.scrollY;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var COLORS = ['198,255,61', '138,92,255', '255,79,163'];

  function resize() {
    W = window.innerWidth; H = window.innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = Math.round(Math.min(90, Math.max(36, W * H / 14000)));
    pts = [];
    for (var i = 0; i < n; i++) {
      pts.push({
        x: Math.random() * W, y: Math.random() * H,
        r: 1 + Math.random() * 2.6, vx: (Math.random() - .5) * .25, vy: -.1 - Math.random() * .35,
        c: COLORS[i % 3], a: .25 + Math.random() * .5, z: .4 + Math.random() * 1.2
      });
    }
  }

  function tick() {
    var y = window.scrollY;
    scrollV += ((y - lastY) - scrollV) * .12; lastY = y;
    ctx.clearRect(0, 0, W, H);
    var g = ctx.createRadialGradient(W * .8, H * .1, 0, W * .8, H * .1, Math.max(W, H) * .7);
    g.addColorStop(0, 'rgba(138,92,255,.16)'); g.addColorStop(1, 'rgba(7,7,10,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    for (var i = 0; i < pts.length; i++) {
      var p = pts[i];
      var dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
      if (d2 < 22000) { var f = (1 - d2 / 22000) * 2.2; var d = Math.sqrt(d2) || 1; p.x += dx / d * f; p.y += dy / d * f; }
      p.x += p.vx; p.y += p.vy - scrollV * .08 * p.z;
      if (p.y < -10) p.y = H + 10; if (p.y > H + 10) p.y = -10;
      if (p.x < -10) p.x = W + 10; if (p.x > W + 10) p.x = -10;
      ctx.beginPath();
      ctx.fillStyle = 'rgba(' + p.c + ',' + p.a + ')';
      ctx.shadowColor = 'rgba(' + p.c + ',.8)'; ctx.shadowBlur = 12;
      ctx.arc(p.x, p.y, p.r, 0, 6.2832); ctx.fill();
      for (var j = i + 1; j < pts.length; j++) {
        var q = pts[j], ex = p.x - q.x, ey = p.y - q.y, dd = ex * ex + ey * ey;
        if (dd < 9000) {
          ctx.shadowBlur = 0;
          ctx.strokeStyle = 'rgba(' + p.c + ',' + (1 - dd / 9000) * .12 + ')';
          ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
        }
      }
    }
    ctx.shadowBlur = 0;
    if (!reduce) requestAnimationFrame(tick);
  }

  window.addEventListener('resize', resize);
  window.addEventListener('pointermove', function (e) { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
  window.addEventListener('pointerleave', function () { mouse.x = mouse.y = -999; });
  window.addEventListener('touchend', function () { mouse.x = mouse.y = -999; }, { passive: true });
  resize(); tick();
})();
