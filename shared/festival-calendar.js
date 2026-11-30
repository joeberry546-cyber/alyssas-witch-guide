// Festival Calendar page logic. Uses AstroCore, WheelData and FestivalsData.
initNav({ page: 'festival-calendar', title: "Festival Calendar", eyebrow: "Alyssa's Guide to Witchcraft" });

const FD = FestivalsData;
const FESTS = FD.FESTIVALS;
const BYID = {};
FESTS.forEach(f => { BYID[f.id] = f; });
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const MON_SHORT = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const DOW = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const CAL_LABEL = { athenian:'Athenian calendar', roman:'Roman calendar', olympic:'Olympia', delphic:'Delphi', rhodian:'Rhodes', spartan:'Sparta' };
const STAT_LABEL = { attested:'Attested', modern:'Modern', mixed:'Attested, with modern elements' };
const NUM_WORD = { 2:'two', 3:'three', 4:'four', 5:'five' };
const PREF_KEY = 'festivalCalendarPrefs';

// ---------- preferences (remembered per device) ----------
const todayDate = new Date();
const prefs = { pantheons: ['greco-roman','norse','celtic'], stat: 'all', view: 'month',
  layers: { monthly: true, strip: true, est: true, sabbat: true } };
try {
  const saved = JSON.parse(localStorage.getItem(PREF_KEY) || 'null');
  if (saved) {
    if (Array.isArray(saved.pantheons)) prefs.pantheons = saved.pantheons.filter(p => FD.PANTHEONS[p]);
    if (['all','attested','modern'].includes(saved.stat)) prefs.stat = saved.stat;
    if (['month','year'].includes(saved.view)) prefs.view = saved.view;
    if (saved.layers) Object.keys(prefs.layers).forEach(k => { if (typeof saved.layers[k] === 'boolean') prefs.layers[k] = saved.layers[k]; });
  }
} catch (e) {}
function savePrefs() { try { localStorage.setItem(PREF_KEY, JSON.stringify(prefs)); } catch (e) {} }

// ---------- view state (always opens on the current month) ----------
const st = { y: todayDate.getFullYear(), m: todayDate.getMonth(), sel: null, festId: null };

// ---------- helpers ----------
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const key = (y, m, d) => y + '-' + m + '-' + d;
function dayOf(dt) { return new Date(dt.getFullYear(), dt.getMonth(), dt.getDate()); }
function plusDays(dt, n) { return new Date(dt.getFullYear(), dt.getMonth(), dt.getDate() + n); }
function fmt(dt) { return MON_SHORT[dt.getMonth()] + ' ' + dt.getDate(); }
function fmtRange(a, b) { return a.getMonth() === b.getMonth() ? fmt(a) + '–' + b.getDate() : fmt(a) + '–' + fmt(b); }
function fmtLong(dt) { return MONTHS[dt.getMonth()] + ' ' + dt.getDate(); }
function festVisible(f) {
  if (!prefs.pantheons.includes(f.pantheon)) return false;
  if (prefs.stat === 'attested') return f.status !== 'modern';
  if (prefs.stat === 'modern') return f.status !== 'attested';
  return true;
}

// ---------- the calendar math (per year, cached) ----------
const solCache = {};
function solstice(y) {
  if (!solCache[y]) solCache[y] = AstroCore.findNextSunCrossing(new Date(Date.UTC(y, 5, 1)), 90);
  return solCache[y];
}
function newMoonsFor(Y) {
  const out = [];
  let t = new Date(Date.UTC(Y - 1, 4, 20));
  const end = new Date(Date.UTC(Y + 1, 1, 5));
  for (let i = 0; i < 40; i++) {
    const nm = AstroCore.findNextPhase(t, 0);
    if (!nm || nm > end) break;
    out.push(nm);
    t = new Date(nm.getTime() + 20 * 86400000);
  }
  return out;
}
// Hekatombaion 1 = first new moon after the summer solstice. A second Poseideon
// is added when 13 new moons fit before the next solstice.
function greekMonths(G, moons) {
  const sol = solstice(G), nextSol = solstice(G + 1);
  const idx = moons.findIndex(m => m > sol);
  if (idx < 0) return [];
  const known = moons.length && moons[moons.length - 1] > nextSol;
  let count = 0;
  if (known) for (let i = idx; i < moons.length && moons[i] < nextSol; i++) count++;
  const names = FD.ATHENIAN_MONTHS.slice();
  if (count >= 13) names.splice(6, 0, 'Poseideon II');
  const out = [];
  names.forEach((n, i) => {
    const s = moons[idx + i], e = moons[idx + i + 1];
    if (s && e) out.push({ name: n, start: dayOf(s), end: plusDays(dayOf(e), -1) });
  });
  return out;
}

const yearCache = {};
function getYear(Y) {
  if (yearCache[Y]) return yearCache[Y];
  const ev = {}, windows = {}, est = {};
  const push = (dt, e) => { if (dt.getFullYear() === Y) (ev[key(dt.getFullYear(), dt.getMonth(), dt.getDate())] ||= []).push(e); };
  let moons = [];
  try { moons = newMoonsFor(Y); } catch (e) { moons = []; }
  const sabbatDay = {};
  WheelData.sabbatsForYear(Y, AstroCore).forEach(s => {
    const dt = dayOf(s.date);
    sabbatDay[s.id] = dt;
    push(dt, { kind: 'sabbat', f: { id: 'sabbat-' + s.id, sabbatId: s.id, name: WheelData.SABBATS[s.id].name, pantheon: 'sabbat' } });
  });
  const gMonths = [];
  [Y - 1, Y].forEach(G => { try { greekMonths(G, moons).forEach(m => gMonths.push(m)); } catch (e) {} });

  FESTS.forEach(f => {
    if (f.dateType === 'fixed') {
      const spans = [{ month: f.month, day: f.day, endMonth: f.endMonth, endDay: f.endDay }].concat(f.also || []);
      spans.forEach(sp => {
        const a = new Date(Y, sp.month - 1, sp.day);
        const b = sp.endMonth ? new Date(Y, sp.endMonth - 1, sp.endDay) : a;
        for (let d = a; d <= b; d = plusDays(d, 1)) push(d, { kind: 'fixed', f });
      });
    } else if (f.dateType === 'sabbat') {
      if (sabbatDay[f.sabbat]) push(sabbatDay[f.sabbat], { kind: 'fixed', f });
    } else if (f.dateType === 'lunar' && f.calendar === 'athenian') {
      gMonths.filter(m => m.name === f.month).forEach(m => {
        if (f.day) {
          const a = plusDays(m.start, f.day - 1), b = plusDays(m.start, (f.endDay || f.day) - 1);
          for (let d = a; d <= b; d = plusDays(d, 1)) push(d, { kind: 'est', f });
          if (a.getFullYear() === Y || b.getFullYear() === Y) (est[f.id] ||= []).push({ start: a, end: b });
        } else {
          (windows[f.id] ||= []).push({ start: m.start, end: m.end });
        }
      });
    } else if (f.dateType === 'monthly') {
      moons.forEach((nm, i) => {
        const s = dayOf(nm), next = moons[i + 1] ? dayOf(moons[i + 1]) : null;
        if (f.rule === 'new-moon') push(s, { kind: 'monthly', f });
        else if (f.rule === 'dark-moon') push(plusDays(s, -1), { kind: 'monthly', f });
        else if (f.rule === 'lunar-day') {
          (f.days || []).forEach(n => {
            const d = plusDays(s, n - 1);
            if (!next || d < next) push(d, { kind: 'monthly', f });
          });
        }
      });
    }
  });
  yearCache[Y] = { ev, windows, est };
  return yearCache[Y];
}

function visibleEvents(list) {
  return (list || []).filter(e => {
    if (e.kind === 'sabbat') return prefs.layers.sabbat;
    if (!festVisible(e.f)) return false;
    if (e.kind === 'monthly') return prefs.layers.monthly;
    if (e.kind === 'est') return prefs.layers.est;
    return true;
  });
}
function eventsOn(y, m, d) { return visibleEvents(getYear(y).ev[key(y, m, d)]); }

function stripItems(Y, M) {
  const yr = getYear(Y);
  const first = new Date(Y, M, 1), last = new Date(Y, M + 1, 0);
  const out = [];
  FESTS.forEach(f => {
    if (!festVisible(f)) return;
    if (f.dateType === 'season') {
      if (f.months.includes(M + 1)) out.push({ f, text: f.approx });
    } else if (f.dateType === 'lunar') {
      if (prefs.layers.est) {
        if (!f.day) (yr.windows[f.id] || []).forEach(w => {
          if (w.start <= last && w.end >= first) out.push({ f, text: f.month + ' · est. ' + fmtRange(w.start, w.end) });
        });
      } else if (f.months.includes(M + 1)) {
        out.push({ f, text: f.month + (f.approx ? ', ' + f.approx : '') + ' · approximate' });
      }
    }
  });
  return out;
}

// ---------- rendering pieces ----------
function chipHtml(pantheon, kind, count) {
  if (kind === 'sabbat') return '<span class="mk mk-sabbat" aria-hidden="true">✦</span>';
  const letter = FD.PANTHEONS[pantheon].letter;
  return '<span class="mk mk-' + kind + ' p-' + pantheon + '" aria-hidden="true">' + letter + (count > 1 ? '<sup>' + count + '</sup>' : '') + '</span>';
}
function groupChips(list) {
  const groups = {};
  list.forEach(e => {
    const k = e.kind === 'sabbat' ? 'sabbat' : e.f.pantheon + '|' + e.kind;
    groups[k] = (groups[k] || 0) + 1;
  });
  return Object.keys(groups).map(k => {
    if (k === 'sabbat') return chipHtml('', 'sabbat', 1);
    const parts = k.split('|');
    return chipHtml(parts[0], parts[1], groups[k]);
  }).join('');
}

function renderChips() {
  document.getElementById('chipsPantheon').innerHTML = Object.keys(FD.PANTHEONS).map(p =>
    `<button class="fc-btn" data-act="pantheon" data-v="${p}" aria-pressed="${prefs.pantheons.includes(p)}">${FD.PANTHEONS[p].label}</button>`).join('');
  document.getElementById('chipsStat').innerHTML = [['all','All'],['attested','Attested'],['modern','Modern']].map(x =>
    `<button class="fc-btn" data-act="stat" data-v="${x[0]}" aria-pressed="${prefs.stat === x[0]}">${x[1]}</button>`).join('');
  document.getElementById('chipsLayers').innerHTML = [
    ['monthly','Monthly observances'], ['strip','This season strip'], ['est','Estimated Greek dates'], ['sabbat','Wheel of the Year']
  ].map(x => `<button class="fc-btn" data-act="layer" data-v="${x[0]}" aria-pressed="${prefs.layers[x[0]]}">${x[1]}</button>`).join('');
}

function renderControls() {
  const yearOpts = [];
  for (let y = 1900; y <= 2100; y++) yearOpts.push(`<option value="${y}" ${y === st.y ? 'selected' : ''}>${y}</option>`);
  const monthSel = prefs.view === 'month'
    ? `<select class="fc-select" id="selMonth" aria-label="Month">${MONTHS.map((n, i) => `<option value="${i}" ${i === st.m ? 'selected' : ''}>${n}</option>`).join('')}</select>` : '';
  document.getElementById('controls').innerHTML =
    `<span class="fc-arrows"><button class="fc-btn" data-act="prev" aria-label="Previous">‹</button>` +
    `<button class="fc-btn" data-act="next" aria-label="Next">›</button></span>` +
    monthSel +
    `<select class="fc-select" id="selYear" aria-label="Year">${yearOpts.join('')}</select>` +
    `<button class="fc-btn" data-act="today">Today</button>` +
    `<button class="fc-btn" data-act="view" data-v="month" aria-pressed="${prefs.view === 'month'}">Month</button>` +
    `<button class="fc-btn" data-act="view" data-v="year" aria-pressed="${prefs.view === 'year'}">Full year</button>`;
}

function renderStrip() {
  const el = document.getElementById('strip');
  if (prefs.view !== 'month' || !prefs.layers.strip) { el.innerHTML = ''; return; }
  const items = stripItems(st.y, st.m);
  if (!items.length) { el.innerHTML = ''; return; }
  el.innerHTML = `<p class="fc-strip-title">This season</p><div class="fc-strip-items">` +
    items.map(it => `<button class="fc-spill p-${it.f.pantheon}" data-act="fest" data-v="${it.f.id}">${esc(it.f.name)} · ${esc(it.text)}</button>`).join('') + `</div>`;
}

function renderMonth() {
  const Y = st.y, M = st.m;
  const first = new Date(Y, M, 1), dim = new Date(Y, M + 1, 0).getDate();
  let html = `<div class="fc-dow">${DOW.map(d => `<div>${d}</div>`).join('')}</div><div class="fc-grid">`;
  for (let i = 0; i < first.getDay(); i++) html += `<div class="fc-cell blank"></div>`;
  for (let d = 1; d <= dim; d++) {
    const list = eventsOn(Y, M, d);
    const isToday = Y === todayDate.getFullYear() && M === todayDate.getMonth() && d === todayDate.getDate();
    const isSel = st.sel && st.sel.y === Y && st.sel.m === M && st.sel.d === d;
    html += `<button class="fc-cell${isToday ? ' today' : ''}${isSel ? ' sel' : ''}" data-act="day" data-d="${d}" aria-label="${MONTHS[M]} ${d}, ${list.length} observance${list.length === 1 ? '' : 's'}">` +
      `<span class="dn">${d}</span><span class="fc-marks">${groupChips(list)}</span></button>`;
  }
  html += `</div>`;
  document.getElementById('calendar').innerHTML = `<h2 class="center" style="margin-bottom:8px;">${MONTHS[M]} ${Y}</h2>` + html;
}

function renderYear() {
  const Y = st.y;
  let html = `<h2 class="center" style="margin-bottom:8px;">${Y}</h2><div class="fc-year">`;
  for (let M = 0; M < 12; M++) {
    const first = new Date(Y, M, 1), dim = new Date(Y, M + 1, 0).getDate();
    html += `<div class="fc-mini"><button data-act="gomonth" data-m="${M}" style="all:unset;display:block;width:100%;text-align:center;cursor:pointer;font-family:var(--font-display);font-size:1.1rem;color:var(--pine);margin-bottom:4px;">${MONTHS[M]}</button><div class="fc-grid">`;
    for (let i = 0; i < first.getDay(); i++) html += `<div></div>`;
    for (let d = 1; d <= dim; d++) {
      const list = eventsOn(Y, M, d).filter(e => e.kind !== 'monthly');
      const has = p => list.some(e => e.kind !== 'sabbat' && e.f.pantheon === p);
      const star = list.some(e => e.kind === 'sabbat');
      const isToday = Y === todayDate.getFullYear() && M === todayDate.getMonth() && d === todayDate.getDate();
      html += `<button class="ymc${isToday ? ' today' : ''}" data-act="yday" data-m="${M}" data-d="${d}" aria-label="${MONTHS[M]} ${d}">${d}` +
        `<span class="slots"><i class="p-greco-roman${has('greco-roman') ? ' on' : ''}"></i><i class="p-norse${has('norse') ? ' on' : ''}"></i><i class="p-celtic${has('celtic') ? ' on' : ''}"></i></span>` +
        `${star ? '<span class="ys">✦</span>' : ''}</button>`;
    }
    html += `</div></div>`;
  }
  html += `</div><p class="muted small center" style="margin-top:10px;">Dots: left = Greco-Roman, middle = Norse, right = Celtic. ✦ = a sabbat. Monthly observances are hidden in this view. Tap a day to open it.</p>`;
  document.getElementById('calendar').innerHTML = html;
}

function renderLegend() {
  document.getElementById('legend').innerHTML =
    `<span class="it">${chipHtml('greco-roman','fixed',1)} Greco-Roman (G)</span>` +
    `<span class="it">${chipHtml('norse','fixed',1)} Norse (N)</span>` +
    `<span class="it">${chipHtml('celtic','fixed',1)} Celtic (C)</span>` +
    `<span class="it">${chipHtml('greco-roman','fixed',1)} solid: fixed date</span>` +
    `<span class="it">${chipHtml('greco-roman','est',1)} dotted: estimated</span>` +
    `<span class="it">${chipHtml('greco-roman','monthly',1)} dashed: every month</span>` +
    `<span class="it">${chipHtml('','sabbat',1)} sabbat</span>`;
}

// ---------- festival cards ----------
function whenText(f) {
  const Y = st.y;
  if (f.dateType === 'fixed') {
    let t = fmtLong(new Date(Y, f.month - 1, f.day));
    if (f.endMonth) t += ' – ' + fmtLong(new Date(Y, f.endMonth - 1, f.endDay));
    (f.also || []).forEach(a => { t += ', ' + fmtLong(new Date(Y, a.month - 1, a.day)); });
    return t;
  }
  if (f.dateType === 'sabbat') {
    const evs = getYear(Y).ev; let found = null;
    Object.keys(evs).forEach(k => evs[k].forEach(e => { if (e.kind === 'sabbat' && e.f.sabbatId === f.sabbat) found = k; }));
    const sn = WheelData.SABBATS[f.sabbat].name;
    if (found) { const p = found.split('-'); return 'At ' + sn + ' (' + fmtLong(new Date(+p[0], +p[1], +p[2])) + ' in ' + Y + ')'; }
    return 'At ' + sn;
  }
  if (f.dateType === 'lunar') {
    const yr = getYear(Y);
    let t = f.month + (f.day ? ', day ' + f.day + (f.endDay ? '–' + f.endDay : '') : (f.approx ? ' (' + f.approx + ')' : ''));
    const e = yr.est[f.id] || [];
    const w = (yr.windows[f.id] || []).filter(x => x.start.getFullYear() === Y || x.end.getFullYear() === Y);
    if (e.length) t += ' · estimated for ' + Y + ': ' + e.map(x => x.start.getTime() === x.end.getTime() ? fmtLong(x.start) : fmtRange(x.start, x.end)).join(', ');
    else if (w.length) t += ' · the month runs about ' + w.map(x => fmtRange(x.start, x.end)).join(' and ') + ' in ' + Y;
    return t;
  }
  if (f.dateType === 'season') return f.approx.charAt(0).toUpperCase() + f.approx.slice(1) + ' (approximate)';
  if (f.dateType === 'monthly') {
    if (f.rule === 'new-moon') return 'Every new moon (the first day of the lunar month)';
    if (f.rule === 'dark-moon') return 'Every dark moon (the last night of the lunar month)';
    return 'Day ' + (f.days || []).join('–') + ' of each lunar month, counted from the new moon';
  }
  return 'No fixed date';
}

function cardHtml(f) {
  if (f.pantheon === 'sabbat') {
    const s = WheelData.SABBATS[f.sabbatId];
    return `<div class="card"><div class="fc-meta"><span class="pill gold">Sabbat</span><span class="pill">${esc(s.subtitle)}</span></div><h2>${esc(s.name)}</h2>` +
      `<p class="muted small">${esc(s.dateText)}</p><p>${esc(s.meaning)}</p></div>`;
  }
  const P = FD.PANTHEONS[f.pantheon];
  let deities = f.deities.length ? esc(f.deities.join(', ')) : 'none';
  if (f.modernDeities && f.modernDeities.length) deities += ' (modern practice: ' + esc(f.modernDeities.join(', ')) + ')';
  let cycle = '';
  if (f.cycle) {
    cycle = 'Every ' + (NUM_WORD[f.cycle.every] || f.cycle.every) + ' years';
    if (f.cycle.olympiadYear) cycle += ', in year ' + f.cycle.olympiadYear + ' of the Olympiad';
    if (f.cycle.label) cycle += ' (' + f.cycle.label + ')';
  }
  const calPill = CAL_LABEL[f.calendar] ? `<span class="pill">${CAL_LABEL[f.calendar]}</span>` : '';
  const approx = (f.dateType === 'lunar' || f.dateType === 'season') ? '<span class="pill">Approximate date</span>' : '';
  const accent = f.pantheon === 'celtic' ? 'rose-accent' : f.pantheon === 'norse' ? 'teal-accent' : '';
  return `<div class="card ${accent}">` +
    `<div class="fc-meta"><span class="pill ${P.pill}">${P.label}</span>${calPill}<span class="pill">${STAT_LABEL[f.status]}</span>${approx}</div>` +
    `<h2>${esc(f.name)}</h2>` +
    `<p class="fc-when"><strong>Deities:</strong> ${deities}</p>` +
    `<p class="fc-when"><strong>When:</strong> ${esc(whenText(f))}</p>` +
    (cycle ? `<p class="fc-when">${esc(cycle)}</p>` : '') +
    (f.note ? `<p class="fc-note">${esc(f.note)}</p>` : '') + `</div>`;
}

function renderDetail() {
  const el = document.getElementById('detail');
  let html = '';
  let uniq = [];
  if (st.sel) {
    const list = eventsOn(st.sel.y, st.sel.m, st.sel.d);
    const seen = {};
    list.forEach(e => { if (!seen[e.f.id]) { seen[e.f.id] = 1; uniq.push(e); } });
  }
  if (st.festId) {
    let f = BYID[st.festId];
    if (!f) { const m = uniq.filter(e => e.f.id === st.festId)[0]; f = m && m.f; }
    if (f) {
      const back = st.sel && uniq.length > 1 && uniq.some(e => e.f.id === st.festId);
      html = (back ? `<button class="fc-btn fc-back" data-act="back">← All on this day</button>` : '') + cardHtml(f);
    }
  } else if (st.sel) {
    const title = `<h3>${MONTHS[st.sel.m]} ${st.sel.d}, ${st.sel.y}</h3>`;
    if (!uniq.length) html = `<div class="card">${title}<p class="muted">Nothing is marked on this day with the current filters.</p></div>`;
    else if (uniq.length === 1) html = title + cardHtml(uniq[0].f);
    else {
      html = title + `<div class="fc-rows">` + uniq.map(e => {
        const f = e.f;
        const lab = f.pantheon === 'sabbat' ? '<span class="pill gold">Sabbat</span>' : `<span class="pill ${FD.PANTHEONS[f.pantheon].pill}">${FD.PANTHEONS[f.pantheon].label}</span>`;
        const kind = e.kind === 'est' ? 'estimated' : e.kind === 'monthly' ? 'monthly' : '';
        return `<button class="fc-row" data-act="fest" data-v="${f.id}"><span>${esc(f.name)}${kind ? ' <span class="muted small">(' + kind + ')</span>' : ''}</span>${lab}</button>`;
      }).join('') + `</div>`;
    }
  }
  el.innerHTML = html;
}

function renderNoDate() {
  const list = FESTS.filter(f => f.dateType === 'none' && festVisible(f));
  document.getElementById('nodateList').innerHTML = list.length
    ? list.map(f => `<button class="fc-spill p-${f.pantheon}" data-act="fest" data-v="${f.id}">${esc(f.name)}</button>`).join('')
    : '<p class="muted">None with the current filters.</p>';
}

function renderAll() {
  renderChips(); renderControls(); renderStrip();
  if (prefs.view === 'month') renderMonth(); else renderYear();
  renderLegend(); renderDetail(); renderNoDate();
}
function scrollDetail() { const el = document.getElementById('detail'); if (el.innerHTML) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }

// ---------- events ----------
document.addEventListener('click', ev => {
  const b = ev.target.closest('[data-act]');
  if (!b) return;
  const act = b.dataset.act, v = b.dataset.v;
  if (act === 'pantheon') {
    const i = prefs.pantheons.indexOf(v);
    if (i >= 0) prefs.pantheons.splice(i, 1); else prefs.pantheons.push(v);
    savePrefs(); renderAll(); return;
  }
  if (act === 'stat') { prefs.stat = v; savePrefs(); renderAll(); return; }
  if (act === 'layer') { prefs.layers[v] = !prefs.layers[v]; savePrefs(); renderAll(); return; }
  if (act === 'view') { prefs.view = v; savePrefs(); renderAll(); return; }
  if (act === 'today') { st.y = todayDate.getFullYear(); st.m = todayDate.getMonth(); st.sel = null; st.festId = null; renderAll(); return; }
  if (act === 'prev' || act === 'next') {
    const dir = act === 'next' ? 1 : -1;
    if (prefs.view === 'year') st.y += dir;
    else { st.m += dir; if (st.m < 0) { st.m = 11; st.y--; } if (st.m > 11) { st.m = 0; st.y++; } }
    st.sel = null; st.festId = null; renderAll(); return;
  }
  if (act === 'day') { st.sel = { y: st.y, m: st.m, d: +b.dataset.d }; st.festId = null; renderAll(); scrollDetail(); return; }
  if (act === 'gomonth') { st.m = +b.dataset.m; prefs.view = 'month'; savePrefs(); st.sel = null; st.festId = null; renderAll(); return; }
  if (act === 'yday') { st.m = +b.dataset.m; st.sel = { y: st.y, m: st.m, d: +b.dataset.d }; st.festId = null; prefs.view = 'month'; savePrefs(); renderAll(); scrollDetail(); return; }
  if (act === 'fest') { if (!b.closest('.fc-rows')) st.sel = null; st.festId = v; renderAll(); scrollDetail(); return; }
  if (act === 'back') { st.festId = null; renderDetail(); return; }
});
document.addEventListener('change', ev => {
  if (ev.target.id === 'selMonth') { st.m = +ev.target.value; st.sel = null; st.festId = null; renderAll(); }
  if (ev.target.id === 'selYear') { st.y = +ev.target.value; st.sel = null; st.festId = null; renderAll(); }
});

function openFromHash() {
  const id = decodeURIComponent((window.location.hash || '').replace('#', ''));
  if (id && BYID[id]) { st.sel = null; st.festId = id; renderAll(); scrollDetail(); }
}
window.addEventListener('hashchange', openFromHash);

renderAll();
openFromHash();
