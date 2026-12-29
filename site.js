document.addEventListener('DOMContentLoaded', function () {
  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();

  var lb = document.getElementById('lb');
  var grids = [].slice.call(document.querySelectorAll('.gal, .cats, .hair'));
  if (grids.length && lb) {
    var img = document.getElementById('lbImg');
    var btns = [].slice.call(grids[0].querySelectorAll('button'));
    var idx = 0, savedY = 0, pushed = false, lastFocus = null;

    function paint(n) {
      idx = (n + btns.length) % btns.length;
      var s = btns[idx].querySelector('img');
      var thumb = s.currentSrc || s.src;
      var full = s.getAttribute('data-full') || s.src;
      img.style.backgroundImage = 'url("' + thumb + '")';
      img.style.maxWidth = ''; img.style.maxHeight = '';
      img.onload = function () {
        img.style.maxWidth = Math.min(window.innerWidth, img.naturalWidth) + 'px';
        img.style.maxHeight = Math.min(window.innerHeight, img.naturalHeight) + 'px';
      };
      img.src = full;
      img.alt = s.alt;
      var pre = btns[(idx + 1) % btns.length].querySelector('img');
      var nx = new Image(); nx.src = pre.getAttribute('data-full') || pre.src;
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

    grids.forEach(function (g) {
      var gb = [].slice.call(g.querySelectorAll('button'));
      if (!gb.length) {
        gb = [].slice.call(g.querySelectorAll('figure'));
        gb.forEach(function (f) { f.setAttribute('tabindex','0'); f.setAttribute('role','button'); });
      }
      gb.forEach(function (b, n) {
        b.addEventListener('click', function () { btns = gb; open(n); });
        b.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); btns = gb; open(n); }
        });
      });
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

  var mBtn = document.getElementById('menuBtn'), mPanel = document.getElementById('menuPanel');
  if (mBtn && mPanel) {
    function setMenu(open, viaHistory) {
      mPanel.classList.toggle('open', open);
      mBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) { mPanel.dataset.pushed = '1'; try { history.pushState({ menu: 1 }, ''); } catch (e) {} }
      else if (!viaHistory && mPanel.dataset.pushed === '1') { mPanel.dataset.pushed = ''; history.back(); }
    }
    mBtn.addEventListener('click', function () { setMenu(!mPanel.classList.contains('open')); });
    mPanel.addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false, true); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mPanel.classList.contains('open')) { setMenu(false, true); mBtn.focus(); }
    });
    window.addEventListener('popstate', function () { if (mPanel.classList.contains('open')) setMenu(false, true); });
  }

  var form = document.getElementById('enquiry');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = function (id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; };
      var hi = (document.documentElement.lang || '').indexOf('hi') === 0;
      if (!v('name') || !v('phone')) {
        alert(hi ? 'कृपया अपना नाम और फोन नंबर भरें।' : 'Please add your name and phone number.');
        return;
      }
      var lines = [], nl = String.fromCharCode(10);
      if (hi) {
        lines.push('नमस्ते, मुझे ' + v('what') + ' के बारे में पूछना है।');
        lines.push('');
        lines.push('नाम: ' + v('name'));
        lines.push('फोन: ' + v('phone'));
        if (v('date')) lines.push('तारीख: ' + v('date'));
      } else {
        lines.push('Hi, I would like to enquire about ' + v('what').toLowerCase() + '.');
        lines.push('');
        lines.push('Name: ' + v('name'));
        lines.push('Phone: ' + v('phone'));
        if (v('date')) lines.push('Date: ' + v('date'));
      }
      if (v('message')) { lines.push(''); lines.push(v('message')); }
      window.open('https://wa.me/918003832653?text=' + encodeURIComponent(lines.join(nl)), '_blank');
    });
  }
});