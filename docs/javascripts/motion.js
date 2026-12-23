/* Lesson player. One player for every lesson. Lessons are described in motion-scenes.js. */
(function () {
  'use strict';
  var W = 800, H = 480, live = [];
  var KIND = { hand: 'By hand today', files: 'The files', click: 'Click', type: 'Type', work: 'Claude works', result: 'Result', check: 'Check', save: 'Save' };
  var still = window.matchMedia('(prefers-reduced-motion: reduce)');

  function el(tag, cls, kids) {
    var e = document.createElement(tag); if (cls) e.className = cls;
    [].concat(kids === undefined || kids === null ? [] : kids).forEach(function (k) { e.appendChild(typeof k === 'object' ? k : document.createTextNode(k)); });
    return e;
  }
  function id(e, n) { e.setAttribute('data-m', n); return e; }
  function icon(type) { return el('span', 'ic ic-' + (type || 'folder')); }

  /* ---------- Screens. Each one returns a picture and a function that adds its movement. ---------- */
  var screens = {};

  screens.app = function (o) {
    var L = window.LESSON_LABELS, side = el('div', 'app-side');
    [L.newChat, L.projects, L.plugins, L.scheduled].forEach(function (n) { side.appendChild(id(el('div', 'app-nav' + (o.side === n ? ' on' : ''), n), 'nav:' + n)); });
    side.appendChild(id(el('div', 'app-nav app-you', o.you || 'Your name'), 'you'));
    var main = el('div', 'app-main'), log = el('div', 'app-log'), box = el('div', 'app-box');
    main.appendChild(el('div', 'app-title', o.title || 'New chat')); main.appendChild(log);
    (o.old || []).forEach(function (t, i) { log.appendChild(el('div', i % 2 ? 'say' : 'you-say', t)); });
    var sent = o.type && el('div', 'you-say hid', o.type); if (sent) log.appendChild(sent);
    var says = [].concat(o.say || []).map(function (t) { var s = table(t) || el('div', 'say', t); s.classList.add('hid'); log.appendChild(s); return s; });
    var set = (o.settings || []).map(function (r, i) {
      var row = id(el('div', 'set-row' + (r[1] === 'nav' ? ' nav' : ''), [el('span', '', r[0])]), 'set:' + i);
      if (r[1] === 'on' || r[1] === 'off' || r[1] === 'turnoff' || r[1] === 'turnon') row.appendChild(el('i', 'sw' + (r[1] === 'on' || r[1] === 'turnoff' ? ' on' : '')));
      log.appendChild(row); return row;
    });
    var card; if (o.card) { card = el('div', 'card hid', [el('b', '', o.card[0]), el('p', '', o.card[1]), id(el('span', 'btn', o.card[2]), 'card')]); log.appendChild(card); }
    var chips = el('div', 'chips'), cs = (o.chips || []).map(function (c) { var x = el('span', 'chip hid', [icon(c[1]), c[0]]); chips.appendChild(x); return x; });
    var inp = id(el('div', 'inp', [el('span', 'ghost', 'Write your message'), el('span', 'typed')]), 'box'), send = id(el('span', 'send', '\u2191'), 'send'), plus = id(el('span', 'plus', '+'), 'plus');
    box.appendChild(chips); box.appendChild(inp); box.appendChild(el('div', 'row', [plus, send]));
    if (!o.settings) main.appendChild(box);
    var menu; if (o.menu) { menu = el('div', 'menu hid' + (o.menuAt ? ' at-' + o.menuAt : ''), o.menu.map(function (m, i) { return id(el('div', 'mi', m), 'menu:' + i); })); (o.menuAt === 'you' ? side : box).appendChild(menu); }
    return { el: el('div', 'win app', [bar(o.win || 'Claude'), el('div', 'app-body', [side, main])]), run: function (a) {
      if (o.click) a.click(o.click);
      if (menu) { a.show(menu); a.click('menu:' + (o.pick || 0)); a.hide(menu); }
      cs.forEach(function (c) { a.show(c); });
      set.forEach(function (r, i) { var m = o.settings[i][1]; if (m === 'turnoff' || m === 'turnon' || m === 'nav') { a.click('set:' + i); if (m !== 'nav') a.toggle(r.querySelector('.sw')); } });
      if (o.type) { a.type(inp, o.type); a.click('send'); a.clear(inp); cs.forEach(function (c) { a.hide(c); }); a.show(sent); if (says.length) a.think(log); }
      says.forEach(function (s) { a.show(s, 1); });
      if (card) { a.show(card, 1); if (o.press !== false) a.click('card'); }
    } };
  };

  function table(t) {
    if (!Array.isArray(t)) return null;
    return el('table', 'say tbl', t.map(function (r, i) { return el('tr', '', r.map(function (c) { return el(i ? 'td' : 'th', '', c); })); }));
  }
  function bar(t) { return el('div', 'bar', [el('span', 'bar-t', t), el('span', 'bar-b', [el('i'), el('i'), el('i')])]); }

  screens.files = function (o) {
    var grid = el('div', 'fx-grid'), it = (o.items || []).map(function (f, i) { var x = id(el('div', 'file' + (f[2] === 'new' ? ' hid' : ''), [icon(f[1]), el('span', '', f[0])]), 'file:' + i); grid.appendChild(x); return x; });
    var body = el('div', 'fx-body', [grid]), menu;
    if (o.menu) { menu = el('div', 'menu fx-menu hid', o.menu.map(function (m, i) { return id(el('div', 'mi', m), 'menu:' + i); })); body.appendChild(menu); }
    var tray = o.from && el('div', 'fx-tray', [el('small', '', o.from.name)].concat(o.from.items.map(function (f, i) { return id(el('div', 'file', [icon(f[1]), el('span', '', f[0])]), 'from:' + i); }))); if (tray) body.appendChild(tray);
    return { el: el('div', 'win fx', [bar('File Explorer'), el('div', 'fx-path', o.path), body]), run: function (a) {
      if (menu) { a.click(grid, 'right'); a.show(menu); a.click('menu:' + (o.pick || 0)); a.hide(menu); }
      if (o.click !== undefined) a.click('file:' + o.click, 'double');
      if (o.from) o.from.items.forEach(function (f, i) { a.drag('from:' + i, o.to === undefined ? grid : 'file:' + o.to, o.to === undefined); });
      it.forEach(function (x, i) { if (o.items[i][2] === 'new') a.show(x); });
      [].concat(o.hl === undefined ? [] : o.hl).forEach(function (i) { a.box('file:' + i); });
    } };
  };

  screens.term = function (o) {
    var body = el('div', 'tm-body'), rows = (o.lines || []).map(function (l) {
      var m = /^(\w+):\s?([\s\S]*)$/.exec(l), k = m ? m[1] : 'c', t = m ? m[2] : l, e;
      if (k === 'ps') e = el('div', 'l ps', [el('span', 'pre', 'PS ' + (o.dir || 'C:\\Work\\Firm\\Client-A') + '> '), el('span', 'typed')]);
      else if (k === 'u') e = el('div', 'l u', [el('span', 'pre', '> '), el('span', 'typed')]);
      else if (k === 'q') { var p = t.split('|'); e = el('div', 'l q hid', [el('b', '', p[0])].concat(p.slice(1).map(function (x, i) { return id(el('div', 'opt' + (i ? '' : ' on'), (i + 1) + '. ' + x), 'opt:' + i); }))); }
      else e = el('div', 'l ' + k + ' hid', t);
      body.appendChild(e); return [k, e, t];
    });
    var mode = o.mode === undefined ? 'manual mode on' : o.mode;
    return { el: el('div', 'win tm', [bar(o.tab || 'Windows PowerShell'), body, id(el('div', 'tm-mode', mode), 'mode')]), run: function (a) {
      rows.forEach(function (r) {
        if (r[0] === 'ps' || r[0] === 'u') { a.type(r[1], r[2]); a.key('Enter'); if (r[0] === 'u') a.wait(.3); }
        else if (r[0] === 'q') { a.show(r[1], 1); a.look(r[1]); a.wait(.6); a.key('Enter'); a.dim(r[1]); }
        else a.show(r[1], r[0] === 'c');
      });
      if (o.key) { a.key(o.key); if (o.toMode) a.set('mode', o.toMode); a.box('mode'); }
    } };
  };

  function colName(i) { return String.fromCharCode(65 + i); }
  screens.xl = function (o) {
    var head = el('tr', '', [el('th', 'rn', '')]), tb = el('table', 'grid', [head]), n = o.rows[0].length, i, chg = o.chg || {};
    for (i = 0; i < n; i++) head.appendChild(el('th', '', colName(i)));
    var trs = o.rows.map(function (r, ri) {
      var tr = el('tr', (ri === 0 && !o.nohead ? 'hd' : '') + (o.fill && ri > 0 ? ' hid' : ''), [el('th', 'rn', String(ri + 1))]);
      r.forEach(function (c, ci) {
        var ref = colName(ci) + (ri + 1), isText = /Bill no|Voucher/.test(o.rows[0][ci]), td = id(el('td', !isText && /^[(\-]?[\d,.]+[)%]?$/.test(c) ? 'num' : '', [el('span', '', chg[ref] ? chg[ref][0] : c)]), ref);
        if (chg[ref] && !o.fill) td.classList.add('will'); tr.appendChild(td);
      }); tb.appendChild(tr); return tr;
    });
    var sheets = el('div', 'tabs', (o.tabs || ['Sheet1']).map(function (t, k) { return id(el('span', k === (o.tab || 0) ? 'on' : '', t), 'tab:' + k); }));
    var fx = el('div', 'fxbar', [el('b', 'ref', ''), el('i', '', 'fx'), id(el('span', 'typed', ''), 'fx')]), pane;
    var kids = [el('div', o.preview ? 'sheet paper' : 'sheet', [tb].concat(o.foot ? [el('div', 'foot', o.foot)] : []))];
    var ps = []; if (o.panel) { pane = el('div', 'xl-pane', [el('b', '', 'Claude')]); o.panel.forEach(function (p) { var e = el('div', (p[0] === 'u' ? 'you-say' : 'say') + ' hid', p[1]); pane.appendChild(e); ps.push(e); }); kids.push(pane); }
    return { el: el('div', 'win xl', [bar((o.file || 'Book1.xlsx') + (o.preview ? '  Print preview' : '')), o.preview ? el('div', 'fxbar', o.preview) : fx, el('div', 'xl-body', kids), sheets]), run: function (a) {
      if (o.key) a.key(o.key);
      if (o.tabs && o.gotoTab !== undefined) a.click('tab:' + o.gotoTab);
      ps.forEach(function (p) { a.show(p, 1); });
      if (o.fill) trs.forEach(function (t, k) { if (k) a.show(t); });
      Object.keys(chg).forEach(function (r) { a.click(r); a.change(r, chg[r][1], chg[r][2]); });
      if (o.at) { a.click(o.at); a.text(fx.querySelector('.ref'), o.at); if (o.fx) a.type(fx, o.fx); }
      [].concat(o.yel || []).forEach(function (r) { a.mark(String(r).match(/^\d+$/) ? trs[r - 1] : r, 'yel'); });
      [].concat(o.red || []).forEach(function (r) { a.mark(r, 'red'); });
      [].concat(o.hl || []).forEach(function (r) { a.box(r); a.tick(r); });
    } };
  };

  screens.doc = function (o) {
    var ls = (o.lines || []).map(function (l, i) { return id(el('div', 'dl', l), 'line:' + i); });
    return { el: el('div', 'doc ' + (o.kind || 'pdf'), [el('b', 'dt', o.title)].concat(ls, o.page ? [id(el('small', 'pg', o.page), 'page')] : [])), run: function (a) {
      Object.keys(o.chg || {}).forEach(function (i) { a.box('line:' + i); a.change('line:' + i, o.chg[i]); });
      [].concat(o.hl === undefined ? [] : o.hl).forEach(function (i) { a.box(i === 'page' ? 'page' : 'line:' + i); a.tick(i === 'page' ? 'page' : 'line:' + i); });
      [].concat(o.red === undefined ? [] : o.red).forEach(function (i) { a.mark('line:' + i, 'red'); });
    } };
  };

  screens.agents = function (o) {
    var top = id(el('div', 'ag sup', [el('b', '', 'Main Claude'), el('span', '', o.sup || 'gives out the work')]), 'sup');
    var row = el('div', 'ag-row'), as = o.list.map(function (g, i) { var x = id(el('div', 'ag', [el('b', '', g[0]), el('span', 'job', g[1]), el('div', 'prog', [el('i')]), el('span', 'rep hid', g[2])]), 'ag:' + i); row.appendChild(x); return x; });
    var you = id(el('div', 'ag you', [el('b', '', 'You'), el('span', '', o.you || 'approve or stop')]), 'youbox');
    return { el: el('div', 'agents', [top, row, you]), run: function (a) {
      var go = o.only === undefined ? as.map(function (_, i) { return i; }) : [].concat(o.only);
      if (o.same) { go.forEach(function (i, k) { a.fly('sup', 'ag:' + i, 'Task', k ? '<' : null); }); go.forEach(function (i, k) { a.prog(as[i], k ? '<' : null); }); go.forEach(function (i) { a.show(as[i].querySelector('.rep')); }); a.fly('ag:' + go[0], 'sup', 'Reports'); }
      else go.forEach(function (i) { a.fly('sup', 'ag:' + i, 'Task'); a.prog(as[i]); a.show(as[i].querySelector('.rep')); a.fly('ag:' + i, 'sup', 'Report'); });
      if (o.ask !== false) { a.fly('sup', 'youbox', 'Summary'); a.box('youbox'); }
    } };
  };

  screens.note = function (o) {
    var ls = o.lines.map(function (l) { return el('div', 'nl hid', l); });
    return { el: el('div', 'note', [el('b', 'dt', o.title)].concat(ls)), run: function (a) { ls.forEach(function (l) { a.show(l); if (o.ticks) a.tick(l); }); } };
  };

  /* Chrome with a page, Claude's tab group and the side panel. */
  screens.web = function (o) {
    var L = window.LESSON_LABELS, tabs = el('div', 'wb-tabs'), group = id(el('div', 'wb-group', [el('b', '', 'Claude')]), 'group');
    if (o.group !== false) tabs.appendChild(group);
    (o.tabs || []).forEach(function (t, i) { (t[1] ? group : tabs).appendChild(id(el('span', 'wb-tab' + (t[2] ? ' on' : ''), t[0]), 'tab:' + i)); });
    var puzzle = id(el('span', 'wb-ic', 'Extensions'), 'puzzle'), pin = id(el('span', 'wb-ic pin' + (o.pin === 'new' ? ' hid' : ''), 'Claude'), 'pin'), url = el('div', 'wb-url', [el('span', '', o.url || 'practice website')].concat(o.pin === false ? [] : [puzzle, pin]));
    var g = o.page || {}, page = el('div', 'wb-page', [el('h4', '', g.title || '')]), fields = [];
    if (g.table) { var tb = table(g.table); [].forEach.call(tb.children, function (tr, i) { id(tr, 'row:' + i); }); page.appendChild(tb); }
    (g.lines || []).forEach(function (l, i) { page.appendChild(id(el('div', 'dl', l), 'line:' + i)); });
    (g.fields || []).forEach(function (f, i) { var v = el('i', '', [el('span', 'typed', o.fill || g.empty ? '' : f[1])]); page.appendChild(id(el('div', 'wb-f', [el('span', '', f[0]), v]), 'field:' + i)); fields.push([v, f[1]]); });
    if (g.button) page.appendChild(id(el('span', g.main ? 'btn' : 'wb-sub', g.button), 'button'));
    var body = el('div', 'wb-body', [page]), menu, says = [], log, sent, card, inp, mode;
    if (o.menu) { menu = el('div', 'menu wb-menu hid', o.menu.map(function (m, i) { return id(el('div', 'mi', m), 'menu:' + i); })); body.appendChild(menu); }
    if (o.panel) {
      log = el('div', 'app-log'); if (o.panel.type) { sent = el('div', 'you-say hid', o.panel.type); log.appendChild(sent); }
      says = [].concat(o.panel.say || []).map(function (s) { var e = table(s) || el('div', 'say', s); e.classList.add('hid'); log.appendChild(e); return e; });
      if (o.panel.card) { card = el('div', 'card hid', [el('b', '', o.panel.card[0]), el('p', '', o.panel.card[1]), id(el('span', 'btn', o.panel.card[2]), 'card')]); log.appendChild(card); }
      inp = id(el('div', 'inp', [el('span', 'ghost', 'Write your message'), el('span', 'typed')]), 'box'); mode = id(el('span', 'wb-mode', o.panel.mode || L.chromeManual), 'mode');
      body.appendChild(id(el('div', 'wb-panel', [log, el('div', 'app-box', [inp, el('div', 'row', [mode, id(el('span', 'send', o.panel.stop ? '\u25A0' : '\u2191'), 'send')])])]), 'panel'));
    }
    return { el: el('div', 'win web', [bar('Google Chrome'), tabs, url, body]), run: function (a) {
      if (o.click) a.click(o.click);
      if (menu) { a.show(menu); a.click('menu:' + (o.pick || 0)); a.hide(menu); }
      if (o.pin === 'new') { a.show(pin); a.box(pin); }
      if (o.join !== undefined) a.join('tab:' + o.join, group, o.tabs[o.join][0]);
      if (o.leave !== undefined) a.leave('tab:' + o.leave);
      if (o.setMode) { a.click('mode'); a.set('mode', o.setMode); a.box('mode'); }
      if (sent) { a.type(inp, o.panel.type); a.click('send'); a.clear(inp); a.show(sent); a.think(log); }
      if (o.red !== undefined) a.mark('line:' + o.red, 'red');
      [].concat(o.read || []).forEach(function (n) { a.box(n); });
      if (o.fill) fields.forEach(function (f) { a.type(f[0], f[1]); });
      says.forEach(function (s) { a.show(s, 1); });
      if (card) { a.show(card, 1); if (o.press !== false) a.click('card'); }
      if (o.last) { a.click(o.last); }
      [].concat(o.hl || []).forEach(function (n) { a.box(n); a.tick(n); });
    } };
  };

  screens.split = function (o) {
    var A = make(o[0]), B = make(o[1]); A.el.classList.add('half'); B.el.classList.add('half');
    return { el: el('div', 'split', [A.el, B.el]), run: function (a) { a.scope(A.el); A.run(a); if (o[2]) { a.scope(null); a.fly(A.el, B.el, o[2]); } a.scope(B.el); B.run(a); a.scope(null); } };
  };
  function make(s) { var k = Object.keys(s).filter(function (x) { return screens[x]; })[0]; return screens[k](s[k]); }

  /* ---------- Actions. Every movement is added to one GSAP timeline for the step. ---------- */
  function acts(P, tl) {
    var root = null, cur = P.cursor, last = { x: W / 2, y: H - 60 };
    function f(t) { if (typeof t !== 'string') return t; var q = '[data-m="' + t.replace(/"/g, '') + '"]'; return (root && root.querySelector(q)) || P.cam.querySelector(q) || P.cam.firstChild; }
    function pos(t) {
      var k = P.scale, s = P.cam.getBoundingClientRect(), r = f(t).getBoundingClientRect();
      return { x: (r.left - s.left) / k, y: (r.top - s.top) / k, w: r.width / k, h: r.height / k, cx: (r.left - s.left + r.width / 2) / k, cy: (r.top - s.top + r.height / 2) / k };
    }
    function hold(d) { tl.to({}, { duration: d }); }
    function cam(t) {
      if (P.zoom <= 1) return; var p = pos(t), z = P.zoom, cw = Math.min(p.w, W / z);
      var x = Math.min(0, Math.max(W - W * z, W / 2 - (p.x + cw / 2) * z)), y = Math.min(0, Math.max(H - H * z, H / 2 - Math.min(p.cy, p.y + H / z / 2) * z));
      tl.to(P.cam, { x: x, y: y, scale: z, duration: .5, ease: 'power2.inOut' });
    }
    function go(t) { var p = pos(t), x = p.x + Math.min(p.w * .6, p.w - 8), y = p.y + Math.min(p.h * .65, 60); tl.set(cur, { opacity: 1 }); tl.to(cur, { x: x, y: y, duration: .65, ease: 'power2.inOut' }); last = { x: x, y: y }; }
    function badge(text, x, y, cls, stay) {
      var b = el('div', cls, text); P.cam.appendChild(b); tl.set(b, { x: x, y: y }, 0); tl.fromTo(b, { opacity: 0, scale: .8 }, { opacity: 1, scale: 1, duration: .2, immediateRender: true });
      if (!stay) { hold(.4); tl.to(b, { opacity: 0, duration: .2 }); }
    }
    var a = {
      scope: function (r) { root = r; },
      wait: hold,
      look: cam,
      show: function (t, slow) { t = f(t); cam(t); tl.fromTo(t, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: slow ? .4 : .25, ease: 'power2.out', immediateRender: false }); if (slow) hold(.35); },
      hide: function (t) { tl.to(f(t), { opacity: 0, duration: .2 }); },
      dim: function (t) { tl.to(f(t), { opacity: .45, duration: .2 }); },
      click: function (t, how) {
        cam(t); go(t); var r = el('div', 'ripple'); P.cam.appendChild(r); tl.set(r, { x: last.x - 16, y: last.y - 16 }, 0);
        tl.to(cur, { scale: .82, duration: .1 }).fromTo(r, { opacity: .9, scale: .2 }, { opacity: 0, scale: 1.5, duration: .45, immediateRender: false }, '<').to(cur, { scale: 1, duration: .12 }, '<.1');
        if (how) badge(how === 'right' ? 'Right-click' : 'Double-click', last.x + 22, last.y + 4, 'key');
      },
      type: function (t, text) {
        t = f(t); cam(t); var s = t.classList.contains('typed') ? t : t.querySelector('.typed'), g = t.querySelector && t.querySelector('.ghost'), o = { n: 0 };
        if (g) tl.set(g, { display: 'none' }); s.classList.add('caret');
        tl.fromTo(o, { n: 0 }, { n: text.length, duration: Math.min(2.6, Math.max(.6, text.length / 48)), ease: 'none', onUpdate: function () { s.textContent = text.slice(0, Math.round(o.n)); s.scrollIntoView && (s.parentNode.scrollTop = 9999); } });
        hold(.25);
      },
      clear: function (t) { var s = f(t).querySelector('.typed'), o = { n: 0 }; tl.to(o, { n: 1, duration: .05, onUpdate: function () { s.textContent = ''; } }); },
      text: function (t, x) { var o = { n: 0 }; tl.to(o, { n: 1, duration: .05, onUpdate: function () { t.textContent = x; } }); },
      set: function (t, x) { a.text(f(t), x); },
      think: function (log) { cam(log); var d = el('div', 'think hid', [el('i'), el('i'), el('i')]); log.insertBefore(d, log.querySelector('.say.hid')); tl.to(d, { opacity: 1, duration: .15 }).fromTo(d.children, { y: 0 }, { y: -5, duration: .18, stagger: .1, yoyo: true, repeat: 3 }).set(d, { display: 'none' }); },
      toggle: function (s) { var o = { n: 0 }, was = s.classList.contains('on'); tl.to(o, { n: 1, duration: .1, onUpdate: function () { s.classList.toggle('on', !was); } }); hold(.3); },
      box: function (t) { cam(t); var p = pos(t), b = el('div', 'hbox'); P.cam.appendChild(b); b.style.width = p.w + 12 + 'px'; b.style.height = p.h + 10 + 'px'; tl.set(b, { x: p.x - 6, y: p.y - 5 }, 0); tl.fromTo(b, { opacity: 0, scale: 1.12 }, { opacity: 1, scale: 1, duration: .35, ease: 'power2.out' }); hold(.3); },
      tick: function (t) { var p = pos(t), e = f(t), cell = e.tagName === 'TD'; badge('\u2713', cell ? (e.classList.contains('num') ? p.x + 4 : p.x + p.w - 28) : p.x + p.w - 6, cell ? p.cy - 12 : p.y - 8, 'tick', true); },
      mark: function (t, c) { t = f(t); cam(t); var o = { n: 0 }; tl.to(o, { n: 1, duration: .1, onUpdate: function () { t.classList.add(c); } }); hold(.35); },
      change: function (t, x, plain) { var e = f(t), s = e.querySelector('span') || e, o = { n: 0 }; tl.to(s, { opacity: 0, duration: .15 }); tl.to(o, { n: 1, duration: .05, onUpdate: function () { s.textContent = x; if (!plain) e.classList.add('chg'); } }); tl.to(s, { opacity: 1, duration: .2 }); hold(.3); },
      key: function (k) { badge(k, W / 2 - 50, H - 92, 'key big'); },
      /* A tab moves into the group, or out of it. */
      join: function (t, g, name) { var e = f(t), p = pos(e), q = pos(g), c = e.cloneNode(true); c.removeAttribute('data-m'); c.classList.add('flying'); P.cam.appendChild(c); tl.set(c, { x: p.x, y: p.y, opacity: 0 }, 0); go(e); tl.set(c, { opacity: 1 }).to(e, { opacity: 0, duration: .1 }).to(c, { x: q.x + q.w - 4, y: q.y + 5, duration: .8, ease: 'power2.inOut' }).to(cur, { x: q.x + q.w + 30, y: q.y + 20, duration: .8, ease: 'power2.inOut' }, '<'); a.text(c, name); var b = el('div', 'hbox'); P.cam.appendChild(b); b.style.width = q.w + p.w + 10 + 'px'; b.style.height = q.h + 6 + 'px'; tl.set(b, { x: q.x - 4, y: q.y - 1 }, 0).fromTo(b, { opacity: 0 }, { opacity: 1, duration: .3 }); hold(.4); },
      leave: function (t) { go(t); tl.to(f(t), { x: 330, duration: .8, ease: 'power2.inOut' }).to(cur, { x: '+=330', duration: .8, ease: 'power2.inOut' }, '<'); hold(.3); },
      drag: function (from, to, keep) {
        var e = f(from), p = pos(from), q = pos(to), g = e.cloneNode(true); g.className += ' flying'; g.removeAttribute('data-m'); P.cam.appendChild(g); tl.set(g, { x: p.x, y: p.y, opacity: 0 }, 0); go(from);
        tl.set(g, { opacity: 1 }).to(e, { opacity: .25, duration: .1 }); var n = keep ? P.drops++ : 0, x = keep ? q.x + 14 + (n % 4) * 98 : q.cx - 40, y = keep ? q.y + 20 + Math.floor(n / 4) * 92 : q.cy - 30;
        tl.to(g, { x: x, y: y, duration: .7, ease: 'power2.inOut' }).to(cur, { x: x + 40, y: y + 30, duration: .7, ease: 'power2.inOut' }, '<'); if (!keep) tl.to(g, { opacity: 0, scale: .6, duration: .2 });
      },
      fly: function (from, to, text, at) { var p = pos(from), q = pos(to), b = el('div', 'packet', text); P.cam.appendChild(b); tl.set(b, { x: p.cx - 30, y: p.cy - 12, opacity: 0 }, 0); tl.to(b, { opacity: 1, duration: .1 }, at || undefined).to(b, { x: q.cx - 30, y: q.cy - 12, duration: .6, ease: 'power2.inOut' }).to(b, { opacity: 0, duration: .15 }); },
      prog: function (g, at) { tl.fromTo(g.querySelector('.prog i'), { scaleX: 0 }, { scaleX: 1, duration: .7, ease: 'none' }, at || undefined); }
    };
    return a;
  }

  /* ---------- The player ---------- */
  function Player(host) {
    var self = this, sc = (window.LESSON_SCENES || {})[host.dataset.scene];
    if (!sc) { host.textContent = 'This animation is missing. Follow the written steps below.'; return; }
    this.host = host; this.sc = sc; this.i = 0; this.speed = 1; this.mode = 'all'; this.tl = null; this.started = false;
    var btn = function (t, label, fn, c) { var b = el('button', 'lm-b ' + (c || ''), t); b.type = 'button'; if (label) b.setAttribute('aria-label', label); b.addEventListener('click', fn); return b; };
    this.cursor = el('div', 'cursor'); this.cam = el('div', 'cam'); this.over = el('div', 'over'); this.stage = el('div', 'stage', [this.cam, this.over]); this.stage.setAttribute('aria-hidden', 'true');
    this.big = el('div', 'lm-start', [
      btn('Play the whole lesson', '', function () { self.setMode('all'); }, 'lm-big'),
      btn('One step at a time', '', function () { self.setMode('step'); }, 'lm-one')]);
    this.view = el('div', 'lm-view', [this.stage, this.big]);
    this.fill = el('i'); this.cap = el('p', 'lm-cap'); this.cap.setAttribute('aria-live', 'polite'); this.kind = el('span', 'lm-kind'); this.count = el('span', 'lm-count');
    this.copy = btn('Copy this prompt', '', function () { copy(sc.steps[self.i][3].p, self.copy); }, 'lm-copy');
    this.playB = btn('Play', '', function () { self.toggle(); }, 'lm-main');
    this.modes = ['all', 'step'].map(function (m) { return btn(m === 'step' ? 'Step by step' : 'Watch all', '', function () { self.setMode(m); }); });
    this.speeds = [.5, 1, 1.5].map(function (s) { return btn(s + 'x', 'Speed ' + s, function () { self.setSpeed(s); }); });
    this.large = btn('Large view', '', function () { self.toggleLarge(); });
    this.list = el('ol', 'lm-list', sc.steps.map(function (s, k) { return el('li', '', [btn(s[1], '', function () { self.go(k, true); })]); }));
    var words = el('details', 'lm-words', [el('summary', '', 'Read these steps as text'), el('ol', '', sc.steps.map(function (s) {
      var li = el('li', '', [el('b', '', s[1] + '. '), s[2]]); if (s[3].p) { var b = btn('Copy', 'Copy the prompt for: ' + s[1], function () { copy(s[3].p, b); }, 'lm-mini'); li.appendChild(el('div', 'lm-p', [el('span', '', s[3].p), b])); } return li;
    }))]);
    var fig = this.fig = el('div', 'lm', [
      el('div', 'lm-body', [el('div', 'lm-left', [this.view, el('div', 'lm-line', [this.fill]), el('div', 'lm-capbar', [el('div', 'lm-meta', [this.kind, this.count]), this.cap, this.copy]),
        el('div', 'lm-ctl', [btn('Back', 'Previous step', function () { self.go(self.i - 1, true); }), this.playB, btn('Next', 'Next step', function () { self.go(self.i + 1, true); }), btn('Restart', 'Restart the lesson', function () { self.go(0, true); }), el('span', 'lm-g', this.modes), el('span', 'lm-g', this.speeds), this.large])]), this.list]),
      el('p', 'lm-note', 'Simplified illustration. Your screen may look different. All names and amounts are made up.'), words]);
    fig.tabIndex = 0; fig.setAttribute('role', 'region'); fig.setAttribute('aria-label', 'Animation: ' + sc.title);
    fig.addEventListener('keydown', function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return; var k = e.key, b = e.target.tagName === 'BUTTON' || e.target.tagName === 'SUMMARY', hit = true;
      if (k === ' ' && !b) self.toggle(); else if (k === 'ArrowRight') self.go(self.i + 1, true); else if (k === 'ArrowLeft') self.go(self.i - 1, true); else if (k === 'Home') self.go(0, true); else if (k === 'Escape' && fig.classList.contains('large')) self.toggleLarge(); else hit = false;
      if (hit) { e.preventDefault(); e.stopPropagation(); }
    });
    host.textContent = ''; host.appendChild(fig);
    this.ro = new ResizeObserver(function () { self.fit(); }); this.ro.observe(this.view);
    this.fit(); this.setMode('all'); this.setSpeed(1); this.go(0, false); this.ready = true;
  }
  Player.prototype = {
    fit: function () { var w = this.view.clientWidth, h = w * H / W, z = w < 520 ? 1.75 : 1, k = w / W; this.view.style.height = h + 'px'; if (k === this.scale && z === this.zoom) return; this.scale = k; this.stage.style.transform = 'scale(' + k + ')'; var ch = z !== this.zoom; this.zoom = z; if (ch && this.tl) this.go(this.i, false); },
    setMode: function (m) { this.mode = m; var s = this; this.modes.forEach(function (b, i) { b.setAttribute('aria-pressed', String((i ? 'step' : 'all') === s.mode)); }); if (!this.ready || still.matches) return; clearTimeout(this.wait); if (!this.on && (m === 'all' || !this.started)) this.toggle(); else if (this.on && this.done) { if (m === 'all') this.go(this.i + 1, true); else { this.state(false); this.playB.textContent = 'Play next step'; } } },
    setSpeed: function (v) { this.speed = v; var s = this; this.speeds.forEach(function (b, i) { b.setAttribute('aria-pressed', String([.5, 1, 1.5][i] === s.speed)); }); if (this.tl) this.tl.timeScale(v * this.fitRate); },
    build: function () {
      var s = this.sc.steps[this.i], o = s[3], self = this; if (this.tl) this.tl.kill(); this.drops = 0;
      gsap.set(this.cam, { x: 0, y: 0, scale: 1 }); this.cam.textContent = ''; this.over.textContent = ''; this.cam.classList.toggle('has-v', !!(o.ok || o.warn)); this.over.classList.toggle('has-v', !!(o.ok || o.warn));
      var pic = make(o); this.cam.appendChild(pic.el); this.cam.appendChild(this.cursor); gsap.set(this.cursor, { x: W * .55, y: H * .8, scale: 1, opacity: 0 });
      var tl = this.tl = gsap.timeline({ paused: true, onUpdate: function () { self.fill.style.transform = 'scaleX(' + tl.progress() + ')'; }, onComplete: function () { self.ended(); } });
      tl.to({}, { duration: .35 }); var a = acts(this, tl); pic.run(a);
      if (o.clock) { var c = el('div', 'clock', [el('span', '', 'Time by hand'), el('b', '', '0 min')]), t = { n: 0 }; this.over.appendChild(c); tl.fromTo(t, { n: 0 }, { n: o.clock, duration: 1.6, ease: 'power1.in', onUpdate: function () { c.lastChild.textContent = Math.round(t.n) + ' min'; } }); }
      ['ok', 'warn'].forEach(function (k) { if (o[k]) { var b = el('div', 'verdict ' + k, o[k]); self.over.appendChild(b); tl.fromTo(b, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .35, ease: 'power2.out' }); } });
      /* Each step takes 4 to 8 seconds, and never less than the time to read its caption. */
      var read = 1.8 + s[2].split(' ').length / 3, want = Math.min(8, Math.max(s[0] === 'hand' ? 5 : 6, read)), d = tl.duration(); if (d < want) { tl.to({}, { duration: want - d }); d = want; }
      this.fitRate = d > 8 ? d / 8 : 1; tl.timeScale(this.speed * this.fitRate); this.seconds = d / this.fitRate;
    },
    go: function (n, play) {
      if (n < 0 || n >= this.sc.steps.length) return; clearTimeout(this.wait); this.done = false; this.i = n; var s = this.sc.steps[n]; this.build();
      this.kind.textContent = KIND[s[0]]; this.kind.className = 'lm-kind k-' + s[0]; this.count.textContent = 'Step ' + (n + 1) + ' of ' + this.sc.steps.length; this.cap.textContent = s[2]; this.copy.style.visibility = s[3].p ? 'visible' : 'hidden'; this.copy.textContent = 'Copy this prompt';
      [].forEach.call(this.list.children, function (li, k) { li.firstChild.setAttribute('aria-current', k === n ? 'step' : 'false'); });
      if (still.matches) { this.end(); this.big.hidden = true; this.playB.hidden = true; this.modes.concat(this.speeds).forEach(function (b) { b.hidden = true; }); }
      else if (play) this.play(); else { if (this.started || n) this.end(); this.state(false); }
    },
    /* Show the finished picture of a step, with every change made. */
    end: function () { this.quiet = true; this.tl.progress(1); this.quiet = false; },
    play: function () { this.started = true; this.done = false; this.big.hidden = true; this.tl.play(); this.state(true); },
    state: function (on) { this.playB.textContent = on ? 'Pause' : 'Play'; this.on = on; },
    toggle: function () { if (this.on) { clearTimeout(this.wait); this.tl.pause(); this.state(false); } else if (this.done) this.go(this.i + 1 < this.sc.steps.length ? this.i + 1 : 0, true); else this.play(); },
    ended: function () { if (this.quiet || still.matches) return; var more = this.i + 1 < this.sc.steps.length, next = this.mode === 'all' && more && this.started; this.state(next); this.done = true; if (next) { var s = this; this.wait = setTimeout(function () { if (s.done && !s.dead) s.go(s.i + 1, true); }, 500 / this.speed); } else this.playB.textContent = more ? 'Play next step' : 'Watch again'; },
    toggleLarge: function () { var on = this.fig.classList.toggle('large'); this.large.textContent = on ? 'Close large view' : 'Large view'; document.documentElement.classList.toggle('lm-lock', on); this.fig.focus(); },
    kill: function () { this.dead = true; clearTimeout(this.wait); if (this.tl) this.tl.kill(); if (this.ro) this.ro.disconnect(); document.documentElement.classList.remove('lm-lock'); }
  };
  function copy(t, b) {
    var old = b.textContent, ok = function () { b.textContent = 'Copied'; setTimeout(function () { b.textContent = old; }, 1500); };
    var alt = function () { var x = el('textarea', '', t); document.body.appendChild(x); x.select(); try { document.execCommand('copy'); ok(); } catch (e) { b.textContent = 'Select the text and copy it'; } x.remove(); };
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(ok, alt); else alt();
  }

  var seen;
  function start() {
    live.forEach(function (p) { p.kill && p.kill(); }); live = []; if (seen) seen.disconnect();
    seen = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting && !e.target.dataset.ready) { e.target.dataset.ready = '1'; seen.unobserve(e.target); live.push(new Player(e.target)); } }); }, { rootMargin: '400px' });
    [].forEach.call(document.querySelectorAll('.lesson-motion'), function (h) { delete h.dataset.ready; seen.observe(h); });
  }
  window.LESSON_PLAYERS = function () { return live; };
  if (window.document$) window.document$.subscribe(start); else document.addEventListener('DOMContentLoaded', start);
})();
