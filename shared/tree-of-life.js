// Interactive Tree of Life diagram (used by the Kabbalah page).
// Path assignments follow the Golden Dawn system. Everything is added with textContent / setAttribute.
(function () {
  const NS = 'http://www.w3.org/2000/svg';

  // Sefirot: position in a 360 x 580 box, pillar, and the short meanings from my own notes.
  const S = {
    keter:    { name: 'Keter',    en: 'crown',                  x: 180, y: 40,  pillar: 'the middle pillar of balance' },
    chokhmah: { name: 'Chokhmah', en: 'wisdom',                 x: 290, y: 120, pillar: 'the right-hand pillar of mercy' },
    binah:    { name: 'Binah',    en: 'intelligence',           x: 70,  y: 120, pillar: 'the left-hand pillar of severity' },
    chesed:   { name: 'Chesed',   en: 'mercy',                  x: 290, y: 230, pillar: 'the right-hand pillar of mercy' },
    gevurah:  { name: 'Gevurah',  en: 'judgement',              x: 70,  y: 230, pillar: 'the left-hand pillar of severity' },
    tiferet:  { name: 'Tiferet',  en: 'beauty',                 x: 180, y: 290, pillar: 'the middle pillar of balance' },
    netzach:  { name: 'Netzach',  en: 'lasting endurance',      x: 290, y: 380, pillar: 'the right-hand pillar of mercy' },
    hod:      { name: 'Hod',      en: 'majesty',                x: 70,  y: 380, pillar: 'the left-hand pillar of severity' },
    yesod:    { name: 'Yesod',    en: 'foundation of the world', x: 180, y: 460, pillar: 'the middle pillar of balance' },
    malkuth:  { name: 'Malkuth',  en: 'kingdom',                x: 180, y: 565, pillar: 'the middle pillar of balance' }
  };

  // [path number, Hebrew letter, name, letter meaning, tarot card (Golden Dawn), from, to, label position along the line]
  const P = [
    [11, 'א', 'Aleph',  'ox',                'The Fool',            'keter',    'chokhmah', 0.5],
    [12, 'ב', 'Beth',   'house',             'The Magician',        'keter',    'binah',    0.5],
    [13, 'ג', 'Gimel',  'camel',             'The High Priestess',  'keter',    'tiferet',  0.5],
    [14, 'ד', 'Daleth', 'door',              'The Empress',         'chokhmah', 'binah',    0.5],
    [15, 'ה', 'Heh',    'window',            'The Emperor',         'chokhmah', 'tiferet',  0.5],
    [16, 'ו', 'Vav',    'nail',              'The Hierophant',      'chokhmah', 'chesed',   0.5],
    [17, 'ז', 'Zayin',  'sword',             'The Lovers',          'binah',    'tiferet',  0.5],
    [18, 'ח', 'Cheth',  'fence',             'The Chariot',         'binah',    'gevurah',  0.5],
    [19, 'ט', 'Teth',   'serpent',           'Strength',            'chesed',   'gevurah',  0.5],
    [20, 'י', 'Yod',    'hand',              'The Hermit',          'chesed',   'tiferet',  0.5],
    [21, 'כ', 'Kaph',   'palm of the hand',  'Wheel of Fortune',    'chesed',   'netzach',  0.5],
    [22, 'ל', 'Lamed',  'ox-goad',           'Justice',             'gevurah',  'tiferet',  0.5],
    [23, 'מ', 'Mem',    'water',             'The Hanged Man',      'gevurah',  'hod',      0.5],
    [24, 'נ', 'Nun',    'fish',              'Death',               'tiferet',  'netzach',  0.5],
    [25, 'ס', 'Samekh', 'prop',              'Temperance',          'tiferet',  'yesod',    0.25],
    [26, 'ע', 'Ayin',   'eye',               'The Devil',           'tiferet',  'hod',      0.5],
    [27, 'פ', 'Peh',    'mouth',             'The Tower',           'netzach',  'hod',      0.5],
    [28, 'צ', 'Tzaddi', 'fish-hook',         'The Star',            'netzach',  'yesod',    0.5],
    [29, 'ק', 'Qoph',   'back of the head',  'The Moon',            'netzach',  'malkuth',  0.5],
    [30, 'ר', 'Resh',   'head',              'The Sun',             'hod',      'yesod',    0.5],
    [31, 'ש', 'Shin',   'tooth',             'Judgement',           'hod',      'malkuth',  0.5],
    [32, 'ת', 'Tav',    'mark',              'The World',           'yesod',    'malkuth',  0.42]
  ];

  function s(tag, attrs, text) {
    const e = document.createElementNS(NS, tag);
    Object.keys(attrs || {}).forEach(k => e.setAttribute(k, attrs[k]));
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function h(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }

  window.buildTreeOfLife = function (box) {
    const wrap = h('div', 'tree');
    const svg = s('svg', { viewBox: '0 0 360 605', class: 'tree-svg', role: 'group', 'aria-label': 'The Tree of Life: ten sefirot joined by 22 lettered paths' });
    const gLines = s('g'), gNodes = s('g'), gPills = s('g');
    svg.appendChild(gLines); svg.appendChild(gNodes); svg.appendChild(gPills);

    const panel = h('div', 'tree-panel');
    panel.setAttribute('role', 'status');
    panel.setAttribute('aria-live', 'polite');
    const hint = 'Tap a sefirah or a lettered path to see what it is.';
    panel.appendChild(h('p', 'tree-hint', hint));

    const els = { lines: {}, pills: {}, nodes: {} };
    let current = null;

    function clear() {
      Object.values(els.lines).forEach(e => e.classList.remove('sel'));
      Object.values(els.pills).forEach(e => e.classList.remove('sel'));
      Object.values(els.nodes).forEach(e => e.classList.remove('sel'));
    }
    function say(title, lines) {
      panel.textContent = '';
      panel.appendChild(h('div', 'tree-title', title));
      lines.forEach(t => panel.appendChild(h('p', '', t)));
    }

    function pickPath(p) {
      const key = 'p' + p[0];
      if (current === key) { clear(); current = null; panel.textContent = ''; panel.appendChild(h('p', 'tree-hint', hint)); return; }
      clear(); current = key;
      els.lines[key].classList.add('sel'); els.pills[key].classList.add('sel');
      els.nodes[p[5]].classList.add('sel'); els.nodes[p[6]].classList.add('sel');
      say(p[1] + '  ' + p[2] + ' · Path ' + p[0], [
        'Joins ' + S[p[5]].name + ' and ' + S[p[6]].name + '.',
        'Letter meaning: ' + p[3] + '. Tarot card (Golden Dawn): ' + p[4] + '.'
      ]);
    }
    function pickSef(k) {
      if (current === k) { clear(); current = null; panel.textContent = ''; panel.appendChild(h('p', 'tree-hint', hint)); return; }
      clear(); current = k;
      els.nodes[k].classList.add('sel');
      const mine = P.filter(p => p[5] === k || p[6] === k);
      mine.forEach(p => { els.lines['p' + p[0]].classList.add('sel'); els.pills['p' + p[0]].classList.add('sel'); });
      say(S[k].name + ' · ' + S[k].en, [
        'On ' + S[k].pillar + '.',
        'Paths: ' + mine.map(p => p[0] + ' ' + p[2]).join(', ') + '.'
      ]);
    }
    function activate(el, fn) {
      el.setAttribute('tabindex', '0');
      el.setAttribute('role', 'button');
      el.addEventListener('click', fn);
      el.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); fn(); } });
    }

    // Paths: line, wide invisible hit line, and lettered pill
    P.forEach(p => {
      const a = S[p[5]], b = S[p[6]], t = p[7];
      const key = 'p' + p[0];
      const g = s('g', { class: 'tree-path' });
      const line = s('line', { x1: a.x, y1: a.y, x2: b.x, y2: b.y, class: 'tree-line' });
      els.lines[key] = line;
      gLines.appendChild(line);
      const hit = s('line', { x1: a.x, y1: a.y, x2: b.x, y2: b.y, class: 'tree-hit' });
      gLines.appendChild(hit);
      hit.addEventListener('click', () => pickPath(p));

      const px = a.x + (b.x - a.x) * t, py = a.y + (b.y - a.y) * t;
      const pill = s('g', { class: 'tree-pill', transform: 'translate(' + px + ' ' + py + ')' });
      pill.setAttribute('aria-label', 'Path ' + p[0] + ', ' + p[2] + ', between ' + a.name + ' and ' + b.name);
      pill.appendChild(s('circle', { r: 17, class: 'tree-pill-hit' }));
      pill.appendChild(s('circle', { r: 12, class: 'tree-pill-bg' }));
      pill.appendChild(s('text', { y: 5.5, class: 'tree-letter', 'text-anchor': 'middle' }, p[1]));
      pill.appendChild(s('text', { y: 24, class: 'tree-pname', 'text-anchor': 'middle' }, p[2]));
      els.pills[key] = pill;
      activate(pill, () => pickPath(p));
      gPills.appendChild(pill);
    });

    // Sefirot
    Object.keys(S).forEach(k => {
      const n = S[k];
      const g = s('g', { class: 'tree-node', transform: 'translate(' + n.x + ' ' + n.y + ')' });
      g.setAttribute('aria-label', n.name + ', ' + n.en);
      g.appendChild(s('rect', { x: -33, y: -14, width: 66, height: 28, rx: 14, class: 'tree-node-bg' }));
      g.appendChild(s('text', { y: 4, class: 'tree-node-text', 'text-anchor': 'middle' }, n.name));
      els.nodes[k] = g;
      activate(g, () => pickSef(k));
      gNodes.appendChild(g);
    });

    wrap.appendChild(svg);
    wrap.appendChild(panel);
    box.appendChild(wrap);
  };
})();
