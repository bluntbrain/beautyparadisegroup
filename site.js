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
      var lines = ['Hi, I would like to enquire about ' + v('what') + '.', '', 'Name: ' + v('name'), 'Phone: ' + v('phone')];
      if (v('date')) lines.push('Date: ' + v('date'));
      if (v('message')) lines.push('', v('message'));
      var base = (v('what') === 'The Basic to Advanced Makeup Course') ? 'https://wa.me/918003832653?text=Hi%2C%20I%20want%20to%20join%20the%20January%20makeup%20course%20at%20Beauty%20Paradise%20Academy.%20Please%20share%20the%20fees%20and%20batch%20details.' : 'https://wa.me/918003832653?text=Hi%20Komal%2C%20I%20would%20like%20to%20book%20bridal%20makeup.%20My%20wedding%20date%20is%20___%20and%20the%20venue%20is%20___';
      var nl = String.fromCharCode(10);
      window.open(base + encodeURIComponent(nl + nl + lines.join(nl)), '_blank');
    });
  }
});