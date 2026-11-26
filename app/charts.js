// Angka Indonesia — tiny SVG chart builders (no library, no network).
// barChart(labels, values, opts) and lineChart(labels, values, opts) return
// an SVG string sized to their container. All text is drawn as SVG text so
// the charts stay readable when the page is screenshotted.

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function niceMax(v) {
  if (v <= 0) return 1;
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  const n = v / p;
  const m = n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10;
  return m * p;
}

function fmt(v, decimals) {
  const d = decimals === undefined ? (Math.abs(v) < 10 ? 2 : 0) : decimals;
  return v.toLocaleString('id-ID', { minimumFractionDigits: d, maximumFractionDigits: d });
}

// Vertical bars with a value label on top of each bar.
export function barChart(labels, values, opts) {
  const o = Object.assign({ width: 760, height: 300, color: '#0b5fa5', decimals: 0, unit: '', highlightLast: true }, opts || {});  const w = o.width, h = o.height, padL = 52, padR = 12, padT = 26, padB = 30;
  const min = Math.min(0, ...values);
  const max = niceMax(Math.max(...values));
  const iw = w - padL - padR, ih = h - padT - padB;
  const n = values.length, bw = Math.min(46, (iw / n) * 0.62);
  const step = iw / n;
  const y = (v) => padT + ih - ((v - min) / (max - min)) * ih;
  let s = `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="diagram batang">`;
  // Gridlines at 0, 25, 50, 75, 100 percent of the scale.
  for (let g = 0; g <= 4; g++) {
    const gv = min + ((max - min) * g) / 4;
    const gy = y(gv);
    s += `<line x1="${padL}" y1="${gy}" x2="${w - padR}" y2="${gy}" stroke="#e3e8ee" stroke-width="1"/>`;
    s += `<text x="${padL - 8}" y="${gy + 4}" text-anchor="end" font-size="11" fill="#5b6b7c">${fmt(gv, o.decimals)}</text>`;
  }
  s += `<line x1="${padL}" y1="${y(0)}" x2="${w - padR}" y2="${y(0)}" stroke="#94a3b8" stroke-width="1.5"/>`;
  values.forEach((v, i) => {
    const x = padL + step * i + (step - bw) / 2;
    const last = o.highlightLast && i === n - 1;
    const col = last ? '#d97706' : o.color;
    const top = y(Math.max(v, 0)), bottom = y(Math.min(v, 0));
    s += `<rect x="${x.toFixed(1)}" y="${top.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(1, bottom - top).toFixed(1)}" rx="3" fill="${col}"/>`;
    // Negative bars grow below the zero line, so their label sits underneath.
    const ly = v < 0 ? bottom + 14 : top - 6;
    s += `<text x="${(x + bw / 2).toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="#1e293b">${fmt(v, o.decimals)}${o.unit ? ' ' + o.unit : ''}</text>`;
    s += `<text x="${(x + bw / 2).toFixed(1)}" y="${h - 10}" text-anchor="middle" font-size="11" fill="#5b6b7c">${esc(labels[i])}</text>`;
  });
  s += '</svg>';
  return s;
}

// Horizontal bars (best for ranked lists such as provinces).
export function hbarChart(rows, opts) {
  const o = Object.assign({ width: 760, rowH: 30, color: '#0b5fa5', decimals: 1, unit: '' }, opts || {});
  const padL = 190, padR = 70, padT = 8;
  const max = niceMax(Math.max(...rows.map((r) => r.value)));
  const h = padT + rows.length * o.rowH + 8;
  const iw = o.width - padL - padR;
  let s = `<svg viewBox="0 0 ${o.width} ${h}" width="100%" role="img" aria-label="diagram batang horizontal">`;
  rows.forEach((r, i) => {
    const y = padT + i * o.rowH;
    const bw = (r.value / max) * iw;
    s += `<text x="${padL - 10}" y="${y + 19}" text-anchor="end" font-size="12" fill="#1e293b">${esc(r.label)}</text>`;
    s += `<rect x="${padL}" y="${y + 6}" width="${Math.max(2, bw).toFixed(1)}" height="18" rx="3" fill="${r.color || o.color}"/>`;
    s += `<text x="${(padL + bw + 8).toFixed(1)}" y="${y + 20}" font-size="12" font-weight="600" fill="#1e293b">${fmt(r.value, o.decimals)}${o.unit ? ' ' + o.unit : ''}</text>`;
  });
  s += '</svg>';
  return s;
}

// Line chart with dots, value labels on first/last/min/max points, zero line.
export function lineChart(labels, values, opts) {
  const o = Object.assign({ width: 760, height: 300, color: '#0b5fa5', decimals: 2, unit: '', zeroLine: true }, opts || {});
  const w = o.width, h = o.height, padL = 52, padR = 16, padT = 26, padB = 30;
  const lo = Math.min(...values), hi = Math.max(...values);
  const span = hi - lo || 1;
  const min = lo - span * 0.15, max = hi + span * 0.15;
  const iw = w - padL - padR, ih = h - padT - padB;
  const x = (i) => padL + (iw * i) / (values.length - 1);
  const y = (v) => padT + ih - ((v - min) / (max - min)) * ih;
  let s = `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="diagram garis">`;
  for (let g = 0; g <= 4; g++) {
    const gv = min + ((max - min) * g) / 4;
    const gy = y(gv);
    s += `<line x1="${padL}" y1="${gy}" x2="${w - padR}" y2="${gy}" stroke="#e3e8ee" stroke-width="1"/>`;
    s += `<text x="${padL - 8}" y="${gy + 4}" text-anchor="end" font-size="11" fill="#5b6b7c">${fmt(gv, o.decimals)}</text>`;
  }
  if (o.zeroLine && min < 0 && max > 0) {
    s += `<line x1="${padL}" y1="${y(0)}" x2="${w - padR}" y2="${y(0)}" stroke="#94a3b8" stroke-width="1.5"/>`;
  }
  const pts = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  s += `<polyline points="${pts}" fill="none" stroke="${o.color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  const mark = new Set([0, values.length - 1, values.indexOf(lo), values.indexOf(hi)]);
  values.forEach((v, i) => {
    s += `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="3.5" fill="#fff" stroke="${o.color}" stroke-width="2"/>`;
    if (mark.has(i)) {
      s += `<text x="${x(i).toFixed(1)}" y="${(y(v) - 10).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">${fmt(v, o.decimals)}${o.unit ? ' ' + o.unit : ''}</text>`;
    }
    s += `<text x="${x(i).toFixed(1)}" y="${h - 10}" text-anchor="middle" font-size="11" fill="#5b6b7c">${esc(labels[i])}</text>`;
  });
  s += '</svg>';
  return s;
}
