/* بناء الأقسام من config.js والتفاعلات: ميل البطاقات، العدّادات، النسخ */
(function () {
  var D = window.SXB;
  var $ = function (s) { return document.querySelector(s); };

  function el(html) { var t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; }

  // شريط الكلمات (يُكرَّر ليلتف بسلاسة)
  var mq = $('#marquee');
  var row = D.marquee.map(function (m) { return '<span>' + m + '</span>'; }).join('');
  mq.innerHTML = row + row + row + row;

  // الأرقام
  var sg = $('#statsGrid');
  D.stats.forEach(function (s) {
    sg.appendChild(el('<div class="stat rv"><b data-n="' + s.n + '" data-dec="' + s.dec + '" data-suf="' + s.suf + '">0</b><span>' + s.label + '</span></div>'));
  });

  // البطاقات
  var cg = $('#cards');
  D.cards.forEach(function (c) {
    cg.appendChild(el(
      '<a class="card rv" href="' + c.url + '" target="_blank" rel="noopener" style="--tint:' + c.tint + '55">' +
      '<img src="' + c.img + '" alt="' + c.title + '" width="800" height="600" loading="lazy">' +
      '<div class="card-in"><span class="tag">' + c.tag + '</span><h3>' + c.title + '</h3><p>' + c.text + '</p><span class="go">شاهد ↗</span></div></a>'));
  });

  // المسيرة
  var tl = $('#timeline');
  D.timeline.forEach(function (t) {
    tl.appendChild(el('<li class="rv"><div class="yr">' + t.y + '</div><h4>' + t.t + '</h4><p>' + t.d + '</p></li>'));
  });

  // الجوائز
  var ag = $('#awGrid');
  D.awards.forEach(function (a) {
    ag.appendChild(el('<div class="aw rv"><span class="ic">' + a.ic + '</span><h4>' + a.t + '</h4><p>' + a.y + '</p></div>'));
  });

  // الحسابات
  var lg = $('#lkGrid');
  D.links.forEach(function (l) {
    lg.appendChild(el('<a class="lk rv" href="' + l.u + '" target="_blank" rel="noopener"><span class="lg">' + l.lg + '</span><span><b>' + l.n + '</b><small>' + l.h + '</small></span><span class="ar">↖</span></a>'));
  });

  // ظهور تدريجي + عدّادات
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      var b = e.target.querySelector('b[data-n]');
      if (b) count(b);
      io.unobserve(e.target);
    });
  }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll('.rv').forEach(function (n, i) {
    n.style.transitionDelay = (i % 4) * 70 + 'ms';
    io.observe(n);
  });

  function count(b) {
    var end = parseFloat(b.dataset.n), dec = +b.dataset.dec, suf = b.dataset.suf, t0 = performance.now(), dur = 1600;
    (function f(t) {
      var k = Math.min(1, (t - t0) / dur), v = end * (1 - Math.pow(1 - k, 4));
      b.textContent = v.toFixed(dec) + suf;
      if (k < 1) requestAnimationFrame(f);
    })(t0);
  }

  // ميل ثلاثي الأبعاد للبطاقات
  var fine = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  if (fine) document.querySelectorAll('.card').forEach(function (c) {
    c.addEventListener('pointermove', function (e) {
      var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      c.style.transform = 'perspective(900px) rotateY(' + (x * 7) + 'deg) rotateX(' + (-y * 7) + 'deg) translateY(-4px)';
    });
    c.addEventListener('pointerleave', function () { c.style.transform = ''; });
  });

  // نسخ الكود
  var toast = $('#toast');
  function copy() {
    var done = function () { toast.classList.add('show'); setTimeout(function () { toast.classList.remove('show'); }, 1800); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(D.code).then(done, done);
    else { var ta = document.createElement('textarea'); ta.value = D.code; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} ta.remove(); done(); }
  }
  $('#codeBig').addEventListener('click', copy);
  $('#copyTop').addEventListener('click', function () { copy(); var c = $('#code'); if (c) c.scrollIntoView({ behavior: 'smooth' }); });
})();
