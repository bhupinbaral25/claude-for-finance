/* The blueprint form and the practice form. Both work inside the page. Nothing is sent or saved. */
(function () {
  'use strict';
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; }
  function blueprint(box) {
    var code = document.querySelector('.md-content pre code'), parts = [];
    [].forEach.call(document.querySelectorAll('.md-content table'), function (t) {
      if (!/^Part to change/.test(t.textContent.trim())) return;
      [].forEach.call(t.querySelectorAll('tbody tr'), function (r) { var c = r.children; parts.push({ key: c[0].textContent.trim(), help: c[1].textContent.trim(), eg: c[2].textContent.trim() }); });
    });
    if (!code || !parts.length) return;
    var copy = code.cloneNode(true); [].forEach.call(copy.querySelectorAll('nav, button'), function (n) { n.remove(); });
    var text = copy.textContent.replace(/\n+$/, ''), out = el('pre', 'cf-out'), left = el('p', 'cf-left'), grid = el('div', 'cf-grid');
    out.tabIndex = 0; out.setAttribute('aria-label', 'Finished prompt'); left.setAttribute('role', 'status');
    parts.forEach(function (p, i) {
      var l = el('label'), long = p.key.length > 60 || /step/.test(p.key), inp = el(long ? 'textarea' : 'input'); if (long) inp.rows = 2; else inp.type = 'text';
      inp.autocomplete = 'off'; inp.placeholder = 'Example: ' + p.eg; inp.id = 'cf-' + i; l.htmlFor = inp.id; l.appendChild(el('b', '', p.help)); l.appendChild(el('small', '', p.key)); l.appendChild(inp); grid.appendChild(l); p.input = inp; inp.addEventListener('input', show);
    });
    /* Cut the blueprint at each part once, so that typed text is never searched again. */
    var bits = [], rest = text; parts.forEach(function (p) { var k = rest.indexOf(p.key); if (k < 0) return; bits.push(rest.slice(0, k), p); rest = rest.slice(k + p.key.length); }); bits.push(rest);
    function value() { return bits.map(function (b) { return typeof b === 'string' ? b : (b.input.value.trim() || b.key); }).join(''); }
    function show() {
      out.textContent = ''; var n = 0;
      bits.forEach(function (b) { if (typeof b === 'string') { out.appendChild(document.createTextNode(b)); return; } var v = b.input.value.trim(); if (!v) n++; out.appendChild(el('mark', v ? 'on' : '', v || b.key)); });
      left.textContent = n ? n + ' of ' + parts.length + ' boxes are still empty.' : 'All boxes are filled. Read the prompt once before you copy it.';
    }
    var btn = el('button', 'md-button md-button--primary', 'Copy the finished prompt'), clear = el('button', 'md-button', 'Empty all boxes'); btn.type = clear.type = 'button';
    btn.addEventListener('click', function () {
      var ok = function () { btn.textContent = 'Copied'; setTimeout(function () { btn.textContent = 'Copy the finished prompt'; }, 1500); }, pick = function () { var r = document.createRange(); r.selectNodeContents(out); var s = getSelection(); s.removeAllRanges(); s.addRange(r); btn.textContent = 'Press Ctrl + C to copy'; };
      if (navigator.clipboard) navigator.clipboard.writeText(value()).then(ok, pick); else pick();
    });
    clear.addEventListener('click', function () { parts.forEach(function (p) { p.input.value = ''; }); show(); parts[0].input.focus(); });
    var row = el('div', 'cf-row'); row.appendChild(btn); row.appendChild(clear);
    box.textContent = ''; [grid, left, row, out].forEach(function (x) { box.appendChild(x); }); show();
  }
  function start() {
    var b = document.getElementById('chrome-form'); if (b) blueprint(b);
    [].forEach.call(document.querySelectorAll('[data-practice-form]'), function (f) { f.querySelector('button').addEventListener('click', function () { f.querySelector('.pf-out').textContent = 'Practice only. Nothing was sent.'; }); });
  }
  if (window.document$) window.document$.subscribe(start); else document.addEventListener('DOMContentLoaded', start);
})();
