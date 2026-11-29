// Renders a Traditions page from a data object (see shared/*-data.js).
// Everything goes in with textContent, so no markup in the data is interpreted.
(function () {
  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined && text !== null) e.textContent = text;
    return e;
  }

  function renderBlocks(box, blocks) {
    blocks.forEach(b => {
      switch (b.type) {
        case 'p':
          box.appendChild(el('p', b.cls || '', b.text));
          break;
        case 'aside':
          box.appendChild(el('p', 'aside', b.text));
          break;
        case 'sub':
          box.appendChild(el('h3', 'sub', b.text));
          break;
        case 'axiom':
          box.appendChild(el('div', 'axiom', b.text));
          break;
        case 'term': {
          const t = el('div', 'term');
          t.appendChild(el('div', 'term-name', b.term));
          t.appendChild(el('p', '', b.text));
          box.appendChild(t);
          break;
        }
        case 'timeline':
          b.items.forEach(i => {
            const row = el('div', 'tl');
            row.appendChild(el('div', 'tl-when', i.when));
            row.appendChild(el('div', 'tl-text', i.text));
            box.appendChild(row);
          });
          break;
        case 'sefirot':
          if (window.buildTreeOfLife) window.buildTreeOfLife(box);
          break;
        case 'tetractys': {
          const t = el('div', 'tetractys');
          t.setAttribute('role', 'img');
          t.setAttribute('aria-label', 'The Tetractys: ten dots in four rows of one, two, three, and four');
          [1, 2, 3, 4].forEach(n => {
            const row = el('div', 'tet-row');
            for (let i = 0; i < n; i++) row.appendChild(el('span', 'tet-dot'));
            t.appendChild(row);
          });
          box.appendChild(t);
          break;
        }
        case 'note': {
          const n = el('div', 'note');
          n.appendChild(el('div', 'note-label', b.label || 'In my own words'));
          b.paras.forEach(t => n.appendChild(el('p', '', t)));
          box.appendChild(n);
          break;
        }
      }
    });
  }

  function makeAccordion(s, idPrefix) {
    const sec = el('section', 'acc' + (s.open ? ' open' : ''));
    const btn = el('button');
    btn.type = 'button';
    btn.setAttribute('aria-expanded', s.open ? 'true' : 'false');
    btn.setAttribute('aria-controls', idPrefix);
    const top = el('span', 'acc-top');
    top.appendChild(el('span', 'acc-title', s.title));
    top.appendChild(el('span', 'chev'));
    btn.appendChild(top);
    const body = el('div', 'acc-body');
    body.id = idPrefix;
    renderBlocks(body, s.blocks);
    btn.addEventListener('click', () => {
      const open = sec.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    sec.appendChild(btn);
    sec.appendChild(body);
    return sec;
  }

  window.renderTradition = function (D) {
    const root = document.getElementById('root');

    if (D.lede) root.appendChild(el('p', 'lede', D.lede));

    // Plain-text intro
    const intro = el('div', 'card intro-card');
    D.intro.forEach(t => intro.appendChild(el('p', '', t)));
    root.appendChild(intro);

    // Links to sibling pages
    if (D.related && D.related.length) {
      const rel = el('div', 'related');
      D.related.forEach(r => {
        const a = el('a', 'related-link');
        a.href = r.href;
        a.appendChild(el('span', 'related-name', r.label));
        a.appendChild(el('span', 'related-desc', r.desc));
        rel.appendChild(a);
      });
      root.appendChild(rel);
    }

    // Optional primary text (Emerald Tablet)
    if (D.text) {
      const card = el('div', 'card rose-accent verses');
      card.appendChild(el('h2', '', D.text.title));
      D.text.verses.forEach((v, i) => {
        const row = el('div', 'verse');
        row.appendChild(el('span', 'verse-n', String(i + 1)));
        row.appendChild(el('span', 'verse-t', v));
        card.appendChild(row);
      });
      card.appendChild(el('p', 'credit', D.text.credit));
      root.appendChild(card);
    }

    // Collapsible sections
    D.sections.forEach((s, i) => {
      if (s.heading) root.appendChild(el('h2', 'section-title', s.heading));
      else root.appendChild(makeAccordion(s, 'sec-' + i));
    });

    // Further reading
    root.appendChild(el('hr', 'divider'));
    root.appendChild(el('h2', '', 'Further reading'));
    const links = el('div', 'links');
    D.reading.forEach(r => {
      const a = el('a', 'pill-link', r.label);
      a.href = r.href;
      if (/^https?:/.test(r.href)) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
      links.appendChild(a);
    });
    root.appendChild(links);
    if (D.books && D.books.length) {
      root.appendChild(el('h3', 'sub', 'Books'));
      const ul = el('ul', 'books');
      D.books.forEach(b => ul.appendChild(el('li', '', b)));
      root.appendChild(ul);
    }
    if (D.sourceNote) root.appendChild(el('p', 'source-note', D.sourceNote));
  };
})();
