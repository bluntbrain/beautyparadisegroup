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
      var base = (v('what') === 'The Basic to Advanced Makeup Course') ? 'https://wa.me/918003832653?text=Hi%2C%20I%20want%20to%20join%20the%20January%20makeup%20course%20at%20Beauty%20Paradise%20Academy.%20Please%20share%20the%20fees%20and%20batch%20details.' : 'https://wa.me/918003832653?text=Hi%20Komal%2C%20I%20would%20like%20to%20book%20bridal%20makeup.%20My%20wedding%20date%20is%20___%20and%20the%20venue%20is%20___';
      var nl = String.fromCharCode(10);
      window.open(base + encodeURIComponent(nl + nl + lines.join(nl)), '_blank');
    });
  }
});