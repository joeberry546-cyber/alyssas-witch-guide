// Builds the "Festivals" lines on deity pages from the festivals file, so the two
// never disagree. FestivalLines.forDeity(name, fallback) returns a list of
// { text, href } items. If no festival names the deity, the entry's own
// hand-written list (fallback) is used, as plain text.
(function (global) {
  const FD = global.FestivalsData;
  const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

  function ordinal(n) {
    const v = n % 100;
    if (v >= 11 && v <= 13) return n + 'th';
    return n + (['th','st','nd','rd'][n % 10] || 'th');
  }
  function joinList(a) { return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]; }
  function monthDay(m, d) { return MONTHS[m - 1] + ' ' + d; }

  function fixedDate(f) {
    let t = monthDay(f.month, f.day);
    if (f.endMonth) t += (f.endMonth === f.month ? '–' + f.endDay : '–' + monthDay(f.endMonth, f.endDay));
    const also = (f.also || []).map(a => monthDay(a.month, a.day));
    if (also.length) t += ' and ' + also.join(' and ');
    return t;
  }
  function modernRange(months) {
    if (!months || !months.length) return '';
    const a = MONTHS[months[0] - 1], b = MONTHS[months[months.length - 1] - 1];
    return months.length > 1 && a !== b ? a + '–' + b : a;
  }
  function lunarDate(f) {
    const range = modernRange(f.months);
    let t;
    if (f.day) {
      t = ordinal(f.day) + (f.endDay ? '–' + ordinal(f.endDay) : '') + ' of ' + f.month;
    } else if (f.approx === 'mid-month') t = 'mid-' + f.month;
    else if (f.approx === 'end of the month') t = 'end of ' + f.month;
    else t = f.month;
    return t + (range ? ' (' + range + ')' : '');
  }
  function monthlyText(f) {
    if (f.rule === 'new-moon') return 'the new moon of every month';
    if (f.rule === 'dark-moon') return 'the last day of each lunar month, at the dark of the moon';
    const ds = (f.days || []).map(ordinal);
    return 'the ' + ds.join(' or ') + ' day of the lunar month';
  }

  // Index of the deity within the festival's own list (Roman name for Roman festivals).
  function indexFor(f, name) {
    for (let i = 0; i < f.deities.length; i++) {
      const entryName = f.entries && f.entries[i] ? f.entries[i] : f.deities[i];
      if (entryName === name || f.deities[i] === name) return i;
    }
    return -1;
  }

  function lineFor(f, name) {
    const i = indexFor(f, name);
    const isRoman = f.pantheon === 'greco-roman' && f.calendar === 'roman';
    let head, body;
    if (f.dateType === 'fixed') body = fixedDate(f);
    else if (f.dateType === 'lunar') body = lunarDate(f);
    else if (f.dateType === 'season') body = f.approx;
    else if (f.dateType === 'monthly') body = monthlyText(f);
    else if (f.dateType === 'sabbat') body = global.WheelData ? WheelData.SABBATS[f.sabbat].dateText : '';
    else body = '';

    if (f.dateType === 'monthly' && f.rule === 'lunar-day') { head = 'Monthly: ' + f.name; }
    else if (isRoman) head = 'Roman: ' + f.name;
    else head = f.name;

    let text = body ? head + (f.dateType === 'monthly' && f.rule === 'lunar-day' ? ', ' : (isRoman ? ', ' : ': ')) + body : head;

    const parens = [];
    if (i >= 0) {
      if (isRoman && f.deities[i] !== name) parens.push(f.deities[i].replace(/ \((.*)\)$/, ', $1'));
      const others = f.deities.filter((d, j) => j !== i);
      if (others.length > 3) parens.push('shared with several others');
      else if (others.length) parens.push('shared with ' + joinList(others));
    }
    if (parens.length) text += ' (' + parens.join(', ') + ')';
    if (f.cycle && !f.cycle.label) {
      const w = { 2: 'two', 3: 'three', 4: 'four', 5: 'five' }[f.cycle.every] || f.cycle.every;
      text += '; every ' + w + ' years';
    }
    if (f.dateType === 'none' && !f.note) text += ': no fixed date';
    if (f.note) text += (text.slice(-1) === '.' ? ' ' : '. ') + f.note.replace(/\.$/, '');
    if (i < 0 && f.modernDeities && f.modernDeities.includes(name) && !(f.note || '').includes(name)) {
      text += '. Modern practice honors ' + name + ' at this time (a modern association)';
    }
    return text;
  }

  function order(f) {
    if (f.dateType === 'monthly') return 1;
    if (f.pantheon === 'greco-roman' && f.calendar === 'roman') return 2;
    return 0;
  }

  function forDeity(name, fallback) {
    const hits = FD.FESTIVALS.filter(f => indexFor(f, name) >= 0 || (f.modernDeities || []).includes(name));
    if (!hits.length) return (fallback || []).map(t => ({ text: t }));
    hits.sort((a, b) => order(a) - order(b));
    const items = hits.map(f => ({ text: lineFor(f, name), href: 'festival-calendar.html#' + f.id }));
    (FD.EXTRA_LINES[name] || []).forEach(t => items.push({ text: t }));
    return items;
  }

  global.FestivalLines = { forDeity };
})(typeof window !== "undefined" ? window : globalThis);
