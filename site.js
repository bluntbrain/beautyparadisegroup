document.addEventListener('DOMContentLoaded', function () {
  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();

  var gal = document.getElementById('gal'), lb = document.getElementById('lb');
  if (gal && lb) {
    var img = document.getElementById('lbImg');
    var btns = [].slice.call(gal.querySelectorAll('button'));
    var idx = 0, savedY = 0, pushed = false, lastFocus = null;

    function paint(n) {
      idx = (n + btns.length) % btns.length;
      var s = btns[idx].querySelector('img');
      img.src = s.currentSrc || s.src;
      img.alt = s.alt;
      var pre = btns[(idx + 1) % btns.length].querySelector('img');
      var nx = new Image(); nx.src = pre.currentSrc || pre.src;
    }
    function open(n) {
      lastFocus = document.activeElement;
      savedY = window.pageYOffset || document.documentElement.scrollTop;
      document.body.style.position = 'fixed';
      document.body.style.top = (-savedY) + 'px';
      document.body.style.left = '0';
      document.body.style.right = '0';
      document.body.style.width = '100%';
      paint(n);
      lb.classList.add('open');
      lb.setAttribute('aria-hidden', 'false');
      try { history.pushState({ lb: 1 }, ''); pushed = true; } catch (e) { pushed = false; }
      var c = document.getElementById('lbClose'); if (c) c.focus();
    }
    function close(viaHistory) {
      if (!lb.classList.contains('open')) return;
      lb.classList.remove('open');
      lb.setAttribute('aria-hidden', 'true');
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.left = '';
      document.body.style.right = '';
      document.body.style.width = '';
      window.scrollTo(0, savedY);
      if (lastFocus && lastFocus.focus) lastFocus.focus();
      if (pushed && !viaHistory) { pushed = false; history.back(); } else { pushed = false; }
    }
    window.addEventListener('popstate', function () {
      if (lb.classList.contains('open')) close(true);
    });

    btns.forEach(function (b, n) {
      b.addEventListener('click', function () { open(n); });
    });
    document.getElementById('lbClose').addEventListener('click', function () { close(); });
    document.getElementById('lbNext').addEventListener('click', function (e) { e.stopPropagation(); paint(idx + 1); });
    document.getElementById('lbPrev').addEventListener('click', function (e) { e.stopPropagation(); paint(idx - 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb || e.target === img) close(); });
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') paint(idx + 1);
      if (e.key === 'ArrowLeft') paint(idx - 1);
    });

    var tx = 0, ty = 0, tt = 0;
    lb.addEventListener('touchstart', function (e) {
      if (e.touches.length !== 1) return;
      tx = e.touches[0].clientX; ty = e.touches[0].clientY; tt = Date.now();
    }, { passive: true });
    lb.addEventListener('touchend', function (e) {
      if (!e.changedTouches || e.changedTouches.length !== 1) return;
      var dx = e.changedTouches[0].clientX - tx;
      var dy = e.changedTouches[0].clientY - ty;
      var dt = Date.now() - tt;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) { paint(idx + (dx < 0 ? 1 : -1)); return; }
      if (Math.abs(dx) < 12 && Math.abs(dy) < 12 && dt < 400) { close(); }
    }, { passive: true });
  }

  var form = document.getElementById('enquiry');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = function (id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; };
      if (!v('name') || !v('phone')) { alert('Please add your name and phone number.'); return; }
      var hi = (document.documentElement.lang || '').indexOf('hi') === 0;
      var lines = hi
        ? ['नमस्ते, मुझे ' + v('what') + ' के बारे में पूछना है।', '', 'नाम: ' + v('name'), 'फोन: ' + v('phone')]
        : ['Hi, I would like to enquire about ' + v('what') + '.', '', 'Name: ' + v('name'), 'Phone: ' + v('phone')];
      if (v('date')) lines.push((hi ? 'तारीख: ' : 'Date: ') + v('date'));
      if (v('message')) lines.push('', v('message'));
      var course = hi ? (v('what').indexOf('कोर्स') > -1) : (v('what') === 'The Basic to Advanced Makeup Course');
      var base = course
        ? (hi ? 'https://wa.me/918003832653?text=%E0%A4%A8%E0%A4%AE%E0%A4%B8%E0%A5%8D%E0%A4%A4%E0%A5%87%2C%20%E0%A4%AE%E0%A5%88%E0%A4%82%20%E0%A4%AC%E0%A5%8D%E0%A4%AF%E0%A5%82%E0%A4%9F%E0%A5%80%20%E0%A4%AA%E0%A5%88%E0%A4%B0%E0%A4%BE%E0%A4%A1%E0%A4%BE%E0%A4%87%E0%A4%9C%20%E0%A4%85%E0%A4%95%E0%A4%BE%E0%A4%A6%E0%A4%AE%E0%A5%80%20%E0%A4%AE%E0%A5%87%E0%A4%82%20%E0%A4%9C%E0%A4%A8%E0%A4%B5%E0%A4%B0%E0%A5%80%20%E0%A4%AE%E0%A5%87%E0%A4%95%E0%A4%85%E0%A4%AA%20%E0%A4%95%E0%A5%8B%E0%A4%B0%E0%A5%8D%E0%A4%B8%20%E0%A4%9C%E0%A5%89%E0%A4%87%E0%A4%A8%20%E0%A4%95%E0%A4%B0%E0%A4%A8%E0%A4%BE%20%E0%A4%9A%E0%A4%BE%E0%A4%B9%E0%A4%A4%E0%A5%80%20%E0%A4%B9%E0%A5%82%E0%A4%81%E0%A5%A4%20%E0%A4%95%E0%A5%83%E0%A4%AA%E0%A4%AF%E0%A4%BE%20%E0%A4%AB%E0%A5%80%E0%A4%B8%20%E0%A4%94%E0%A4%B0%20%E0%A4%AC%E0%A5%88%E0%A4%9A%20%E0%A4%95%E0%A5%80%20%E0%A4%9C%E0%A4%BE%E0%A4%A8%E0%A4%95%E0%A4%BE%E0%A4%B0%E0%A5%80%20%E0%A4%AD%E0%A5%87%E0%A4%9C%E0%A5%87%E0%A4%82%E0%A5%A4' : 'https://wa.me/918003832653?text=Hi%2C%20I%20want%20to%20join%20the%20January%20makeup%20course%20at%20Beauty%20Paradise%20Academy.%20Please%20share%20the%20fees%20and%20batch%20details.')
        : (hi ? 'https://wa.me/918003832653?text=%E0%A4%A8%E0%A4%AE%E0%A4%B8%E0%A5%8D%E0%A4%A4%E0%A5%87%20%E0%A4%95%E0%A5%8B%E0%A4%AE%E0%A4%B2%20%E0%A4%9C%E0%A5%80%2C%20%E0%A4%AE%E0%A5%81%E0%A4%9D%E0%A5%87%20%E0%A4%AC%E0%A5%8D%E0%A4%B0%E0%A4%BE%E0%A4%87%E0%A4%A1%E0%A4%B2%20%E0%A4%AE%E0%A5%87%E0%A4%95%E0%A4%85%E0%A4%AA%20%E0%A4%AC%E0%A5%81%E0%A4%95%20%E0%A4%95%E0%A4%B0%E0%A4%A8%E0%A4%BE%20%E0%A4%B9%E0%A5%88%E0%A5%A4%20%E0%A4%AE%E0%A5%87%E0%A4%B0%E0%A5%80%20%E0%A4%B6%E0%A4%BE%E0%A4%A6%E0%A5%80%20%E0%A4%95%E0%A5%80%20%E0%A4%A4%E0%A4%BE%E0%A4%B0%E0%A5%80%E0%A4%96%20___%20%E0%A4%B9%E0%A5%88%20%E0%A4%94%E0%A4%B0%20%E0%A4%B5%E0%A5%87%E0%A4%A8%E0%A5%8D%E0%A4%AF%E0%A5%82%20___%20%E0%A4%B9%E0%A5%88%E0%A5%A4' : 'https://wa.me/918003832653?text=Hi%20Komal%2C%20I%20would%20like%20to%20book%20bridal%20makeup.%20My%20wedding%20date%20is%20___%20and%20the%20venue%20is%20___');
      var nl = String.fromCharCode(10);
      window.open(base + encodeURIComponent(nl + nl + lines.join(nl)), '_blank');
    });
  }
});