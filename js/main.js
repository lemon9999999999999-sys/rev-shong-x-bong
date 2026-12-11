/* شاشة التحميل، القائمة، إخفاء الشريط عند النزول، تمييز القسم الحالي */
(function () {
  var body = document.body, ldNum = document.getElementById('ldNum'), ldBar = document.getElementById('ldBar'), loader = document.getElementById('loader');
  var v = 0, finished = false;

  function finish() {
    if (finished) return; finished = true;
    ldNum.textContent = '100'; ldBar.style.width = '100%';
    setTimeout(function () {
      loader.classList.add('done');
      body.classList.remove('is-loading');
      body.classList.add('ready');
      setTimeout(function () { loader.style.display = 'none'; }, 1100);
    }, 280);
  }
  var timer = setInterval(function () {
    v += Math.random() * 9 + 3;
    if (v >= 100) { clearInterval(timer); finish(); return; }
    ldNum.textContent = Math.floor(v); ldBar.style.width = v + '%';
  }, 70);
  setTimeout(finish, 3500); // لا ننتظر أكثر من هذا مهما حدث

  // القائمة على الجوال
  var burger = document.getElementById('burger'), nav = document.getElementById('nav'), top = document.getElementById('top');
  function setMenu(open) {
    nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', open);
    if (open) top.classList.remove('hide');
    body.style.overflow = open ? 'hidden' : '';
  }
  burger.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
  nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false); });

  // إخفاء الشريط عند النزول وإظهاره عند الصعود
  var last = 0;
  window.addEventListener('scroll', function () {
    var y = window.scrollY;
    if (!nav.classList.contains('open')) top.classList.toggle('hide', y > last && y > 160);
    last = y;
  }, { passive: true });

  // تمييز الرابط الحالي
  var links = [].slice.call(nav.querySelectorAll('a'));
  var secs = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  var so = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var i = secs.indexOf(e.target);
      links.forEach(function (a, k) { a.classList.toggle('on', k === i); });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  secs.forEach(function (s) { if (s) so.observe(s); });
})();
