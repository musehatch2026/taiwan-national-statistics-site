// Hand-written SVG charts — no libraries, no network. Each function takes plain
// arrays and returns an SVG string. Colours come from the site palette in style.css.

const PALETTE = ['#0f766e', '#d97706', '#1d4ed8', '#be123c', '#15803d', '#7c3aed', '#0891b2', '#b45309'];

function esc(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function niceMax(values) {
  const max = Math.max(...values);
  const min = Math.min(...values);
  if (max === min) return { lo: min - 1, hi: max + 1 };
  const span = max - min;
  const pad = span * 0.15;
  return { lo: min - pad, hi: max + pad };
}

// Line chart with labelled points. labels: x labels, values: numbers.
export function lineChart(labels, values, opts = {}) {
  const w = opts.width || 640;
  const h = opts.height || 260;
  const padL = 52, padR = 16, padT = 18, padB = 30;
  const { lo, hi } = niceMax(values);
  const x = (i) => padL + (i * (w - padL - padR)) / (labels.length - 1);
  const y = (v) => padT + ((hi - v) * (h - padT - padB)) / (hi - lo);
  const colour = opts.colour || PALETTE[0];
  let grid = '';
  for (let g = 0; g <= 4; g += 1) {
    const v = lo + ((hi - lo) * g) / 4;
    const gy = y(v);
    grid += `<line x1="${padL}" y1="${gy}" x2="${w - padR}" y2="${gy}" stroke="#e2e8f0" stroke-width="1"/>`
      + `<text x="${padL - 8}" y="${gy + 4}" text-anchor="end" font-size="11" fill="#64748b">${fmtTick(v)}</text>`;
  }
  const points = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const dots = values.map((v, i) =>
    `<circle cx="${x(i)}" cy="${y(v)}" r="4" fill="${colour}" stroke="#fff" stroke-width="1.5"/>`
    + `<text x="${x(i)}" y="${y(v) - 10}" text-anchor="middle" font-size="11" font-weight="600" fill="#0f172a" paint-order="stroke" stroke="#fff" stroke-width="3">${fmtValue(v)}</text>`).join('');
  const xlabels = labels.map((lab, i) =>
    `<text x="${x(i)}" y="${h - 8}" text-anchor="middle" font-size="11" fill="#64748b">${esc(lab)}</text>`).join('');
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${esc(opts.title || '折線圖')}">`
    + grid
    + `<polyline points="${points}" fill="none" stroke="${colour}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`
    + dots + xlabels + '</svg>';
}

// Vertical bar chart. items: [{label, value}]
export function barChart(items, opts = {}) {
  const w = opts.width || 640;
  const h = opts.height || 280;
  const padL = 52, padR = 16, padT = 18, padB = 30;
  const values = items.map((d) => d.value);
  const max = Math.max(...values, 0);
  const top = max * 1.15;
  const bw = (w - padL - padR) / items.length;
  let grid = '';
  for (let g = 0; g <= 4; g += 1) {
    const v = (top * g) / 4;
    const gy = padT + ((top - v) * (h - padT - padB)) / top;
    grid += `<line x1="${padL}" y1="${gy}" x2="${w - padR}" y2="${gy}" stroke="#e2e8f0" stroke-width="1"/>`
      + `<text x="${padL - 8}" y="${gy + 4}" text-anchor="end" font-size="11" fill="#64748b">${fmtTick(v)}</text>`;
  }
  const bars = items.map((d, i) => {
    const bh = (d.value / top) * (h - padT - padB);
    const bx = padL + i * bw + bw * 0.18;
    const by = h - padB - bh;
    const colour = PALETTE[i % PALETTE.length];
    return `<rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${(bw * 0.64).toFixed(1)}" height="${bh.toFixed(1)}" rx="3" fill="${colour}"/>`
      + `<text x="${(bx + bw * 0.32).toFixed(1)}" y="${(by - 6).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="#0f172a">${fmtValue(d.value)}</text>`
      + `<text x="${(bx + bw * 0.32).toFixed(1)}" y="${h - 8}" text-anchor="middle" font-size="11" fill="#64748b">${esc(d.label)}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${esc(opts.title || '長條圖')}">`
    + grid + bars + '</svg>';
}

// Donut chart with a centre label. items: [{label, value}]
export function donutChart(items, opts = {}) {
  const size = opts.size || 300;
  const cx = size / 2, cy = size / 2, r = size / 2 - 28, inner = r * 0.62;
  const total = items.reduce((s, d) => s + d.value, 0);
  let angle = -Math.PI / 2;
  let slices = '';
  items.forEach((d, i) => {
    const frac = d.value / total;
    const a0 = angle;
    const a1 = angle + frac * Math.PI * 2;
    angle = a1;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const xi1 = cx + inner * Math.cos(a1), yi1 = cy + inner * Math.sin(a1);
    const xi0 = cx + inner * Math.cos(a0), yi0 = cy + inner * Math.sin(a0);
    slices += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${PALETTE[i % PALETTE.length]}"/>`;
  });
  const legend = items.map((d, i) =>
    `<span class="legend-item"><span class="swatch" style="background:${PALETTE[i % PALETTE.length]}"></span>${esc(d.label)} ${d.value}%</span>`).join('');
  const centre = opts.centre || '';
  return `<div class="donut-wrap"><svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="${esc(opts.title || '圓餅圖')}">`
    + slices
    + `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="15" font-weight="700" fill="#0f172a">${esc(centre)}</text>`
    + `<text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11" fill="#64748b">${esc(opts.centreSub || '')}</text>`
    + `</svg><div class="legend">${legend}</div></div>`;
}

// Horizontal bars, good for ranked shares. items: [{label, value, suffix}]
export function hbarChart(items, opts = {}) {
  const rows = items.map((d) => {
    const pct = opts.max ? (d.value / opts.max) * 100 : d.value;
    const width = Math.max(1.5, Math.min(100, pct));
    return `<div class="hbar-row"><span class="hbar-label">${esc(d.label)}</span>`
      + `<span class="hbar-track"><span class="hbar-fill" style="width:${width.toFixed(1)}%"></span></span>`
      + `<span class="hbar-value">${esc(d.display || String(d.value))}</span></div>`;
  }).join('');
  return `<div class="hbar-chart">${rows}</div>`;
}

function fmtValue(v) {
  if (Math.abs(v) >= 1000) return v.toLocaleString('en-US');
  if (Number.isInteger(v)) return String(v);
  return String(Math.round(v * 100) / 100);
}

function fmtTick(v) {
  if (Math.abs(v) >= 1000) return Math.round(v).toLocaleString('en-US');
  if (Math.abs(v) >= 100) return String(Math.round(v));
  return String(Math.round(v * 100) / 100);
}
