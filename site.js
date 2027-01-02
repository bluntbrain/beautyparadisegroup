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
    var mHead = document.querySelector('header');
    // the panel is fixed, so it is pinned to the bottom edge of the sticky header
    function placeMenu() {
      var r = mHead ? mHead.getBoundingClientRect() : { bottom: 0 };
      var top = Math.max(0, Math.round(r.bottom));
      mPanel.style.top = top + 'px';
      mPanel.style.maxHeight = Math.max(180, window.innerHeight - top - 8) + 'px';
    }
    function setMenu(open, viaHistory) {
      if (open) placeMenu();
      mPanel.classList.toggle('open', open);
      mBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) {
        window.addEventListener('scroll', placeMenu, { passive: true });
        window.addEventListener('resize', placeMenu);
        mPanel.dataset.pushed = '1';
        try { history.pushState({ menu: 1 }, ''); } catch (e) {}
      } else {
        window.removeEventListener('scroll', placeMenu);
        window.removeEventListener('resize', placeMenu);
        if (!viaHistory && mPanel.dataset.pushed === '1') { mPanel.dataset.pushed = ''; history.back(); }
      }
    }
    mBtn.addEventListener('click', function () { setMenu(!mPanel.classList.contains('open')); });
    mPanel.addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false, true); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mPanel.classList.contains('open')) { setMenu(false, true); mBtn.focus(); }
    });
    window.addEventListener('popstate', function () { if (mPanel.classList.contains('open')) setMenu(false, true); });
  }

  var hi = (document.documentElement.lang || '').indexOf('hi') === 0;
  var WA_NUM = '918003832653';

  // if a browser still holds an older cached stylesheet, leave the plain links alone
  function hasSheetStyles() {
    var probe = document.createElement('div');
    probe.className = 'wa-sheet';
    document.body.appendChild(probe);
    var ok = window.getComputedStyle(probe).position === 'fixed';
    document.body.removeChild(probe);
    return ok;
  }
  var styled = hasSheetStyles();

  // the sticky WhatsApp button asks which service first, then opens a clean message
  var waBtn = document.querySelector('.dock a.wa');
  if (waBtn && styled) {
    var services = hi ? [
      ['ब्राइडल मेकअप', 'नमस्ते, मुझे ब्राइडल मेकअप के बारे में जानकारी चाहिए।'],
      ['एंगेजमेंट मेकअप', 'नमस्ते, मुझे एंगेजमेंट मेकअप के बारे में जानकारी चाहिए।'],
      ['पार्टी मेकअप', 'नमस्ते, मुझे पार्टी मेकअप के बारे में जानकारी चाहिए।'],
      ['मेकअप कोर्स', 'नमस्ते, मुझे मेकअप कोर्स के बारे में जानकारी चाहिए।']
    ] : [
      ['Bridal makeup', 'Hi, I would like to know more about bridal makeup.'],
      ['Engagement makeup', 'Hi, I would like to know more about engagement makeup.'],
      ['Party makeup', 'Hi, I would like to know more about party makeup.'],
      ['Makeup course', 'Hi, I would like to know more about the makeup course.']
    ];
    function waUrl(text) { return 'https://wa.me/' + WA_NUM + '?text=' + encodeURIComponent(text); }

    // a plain message for anyone without JavaScript, in place of the old blank template
    waBtn.href = waUrl(hi ? 'नमस्ते, मुझे मेकअप के बारे में जानकारी चाहिए।' : 'Hi, I would like to know more about your makeup services.');
    waBtn.setAttribute('aria-haspopup', 'dialog');

    var sheet = document.createElement('div');
    sheet.className = 'wa-sheet';
    sheet.id = 'waSheet';
    sheet.setAttribute('role', 'dialog');
    sheet.setAttribute('aria-modal', 'true');
    sheet.setAttribute('aria-label', hi ? 'किस सेवा के लिए मैसेज भेजें' : 'Which service do you need');

    var card = document.createElement('div');
    card.className = 'sheet';

    var hd = document.createElement('h2');
    hd.textContent = hi ? 'किस सेवा के लिए मैसेज भेजें?' : 'Which service do you need?';
    var sub = document.createElement('p');
    sub.textContent = hi ? 'एक चुनें, व्हाट्सऐप पर मैसेज तैयार मिलेगा।' : 'Pick one and the message is ready in WhatsApp.';
    var list = document.createElement('ul');
    services.forEach(function (svc) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = waUrl(svc[1]);
      a.target = '_blank';
      a.rel = 'noopener';
      var nm = document.createElement('span');
      nm.textContent = svc[0];
      var ar = document.createElement('span');
      ar.className = 'arw';
      ar.setAttribute('aria-hidden', 'true');
      ar.textContent = '\u2192';
      a.appendChild(nm);
      a.appendChild(ar);
      li.appendChild(a);
      list.appendChild(li);
    });
    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'close';
    closeBtn.textContent = hi ? 'बंद करें' : 'Close';

    card.setAttribute('tabindex', '-1');
    card.appendChild(hd);
    card.appendChild(sub);
    card.appendChild(list);
    card.appendChild(closeBtn);
    sheet.appendChild(card);
    document.body.appendChild(sheet);

    var waLast = null;
    function openSheet() {
      waLast = document.activeElement;
      sheet.classList.add('open');
      waBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      try { card.focus({ preventScroll: true }); } catch (e) { card.focus(); }
    }
    function closeSheet() {
      sheet.classList.remove('open');
      waBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      if (waLast && waLast.focus) waLast.focus();
    }
    waBtn.addEventListener('click', function (e) { e.preventDefault(); openSheet(); });
    closeBtn.addEventListener('click', closeSheet);
    sheet.addEventListener('click', function (e) {
      if (e.target === sheet) { closeSheet(); return; }
      var pick = e.target.closest ? e.target.closest('a') : null;
      if (!pick || !sheet.contains(pick)) return;
      e.preventDefault();
      if (pick.dataset.busy === '1') return;
      pick.dataset.busy = '1';
      pick.classList.add('pressed');
      var url = pick.href;
      // the press shows first, then WhatsApp opens, still inside the tap
      setTimeout(function () {
        var win = null;
        try { win = window.open(url, '_blank', 'noopener'); } catch (err) {}
        if (!win) window.location.href = url;
        closeSheet();
        setTimeout(function () { pick.classList.remove('pressed'); pick.dataset.busy = ''; }, 260);
      }, 200);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && sheet.classList.contains('open')) { closeSheet(); }
    });
  }

  // the map frames show a loading state until Google paints them
  if (styled) [].slice.call(document.querySelectorAll('.map')).forEach(function (box) {
    var fr = box.querySelector('iframe');
    if (!fr) return;
    var ph = document.createElement('div');
    ph.className = 'map-loading';
    ph.setAttribute('aria-hidden', 'true');
    var sp = document.createElement('span');
    sp.className = 'map-spin';
    var tx = document.createElement('span');
    tx.textContent = hi ? 'नक्शा लोड हो रहा है…' : 'Loading the map…';
    ph.appendChild(sp);
    ph.appendChild(tx);
    box.appendChild(ph);
    function painted() { box.classList.add('loaded'); }
    fr.addEventListener('load', painted);
    try { if (fr.contentDocument && fr.contentDocument.readyState === 'complete') painted(); } catch (e) {}
  });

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