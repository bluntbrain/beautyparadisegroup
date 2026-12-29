document.addEventListener('DOMContentLoaded', function () {
  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();
  var gal = document.getElementById('gal'), lb = document.getElementById('lb');
  if (gal && lb) {
    var img = document.getElementById('lbImg');
    var btns = [].slice.call(gal.querySelectorAll('button')), i = 0;
    function show(n) {
      i = (n + btns.length) % btns.length;
      var s = btns[i].querySelector('img');
      img.src = s.src; img.alt = s.alt;
      lb.classList.add('open');
    }
    btns.forEach(function (b, n) { b.addEventListener('click', function () { show(n); }); });
    document.getElementById('lbClose').addEventListener('click', function () { lb.classList.remove('open'); });
    document.getElementById('lbNext').addEventListener('click', function () { show(i + 1); });
    document.getElementById('lbPrev').addEventListener('click', function () { show(i - 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) lb.classList.remove('open'); });
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') lb.classList.remove('open');
      if (e.key === 'ArrowRight') show(i + 1);
      if (e.key === 'ArrowLeft') show(i - 1);
    });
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
      window.open('https://wa.me/918003832653?text=' + encodeURIComponent(lines.join('\n')), '_blank');
    });
  }
});