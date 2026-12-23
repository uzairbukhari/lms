// Small SVG building blocks for the maths diagrams we draw ourselves. Canvas is 1200 x 750, white.
export const INK = "#1f2a44", BLUE = "#3b82f6", ORANGE = "#f59e0b", GREEN = "#10b981", PINK = "#ec4899", PALE = "#eef2ff", GREY = "#94a3b8";
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
export const text = (x, y, s, size = 40, o = {}) => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="${o.anchor ?? "middle"}" fill="${o.fill ?? INK}" font-weight="${o.weight ?? 700}">${esc(s)}</text>`;
export const line = (x1, y1, x2, y2, o = {}) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.stroke ?? INK}" stroke-width="${o.w ?? 5}" stroke-linecap="round"${o.dash ? ` stroke-dasharray="${o.dash}"` : ""}/>`;
export const rect = (x, y, w, h, o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx ?? 0}" fill="${o.fill ?? "none"}" stroke="${o.stroke ?? INK}" stroke-width="${o.w ?? 4}"/>`;
export const dot = (x, y, r = 14, fill = BLUE) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
export const circle = (x, y, r, o = {}) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${o.fill ?? "none"}" stroke="${o.stroke ?? INK}" stroke-width="${o.w ?? 5}"/>`;
export const path = (d, o = {}) => `<path d="${d}" fill="${o.fill ?? "none"}" stroke="${o.stroke ?? INK}" stroke-width="${o.w ?? 5}" stroke-linecap="round" stroke-linejoin="round"/>`;
export const arrow = (x1, y1, x2, y2, o = {}) => {
  const a = Math.atan2(y2 - y1, x2 - x1), c = o.stroke ?? INK, p = (d) => `${x2 - 24 * Math.cos(a + d)},${y2 - 24 * Math.sin(a + d)}`;
  return line(x1, y1, x2, y2, o) + `<polygon points="${x2},${y2} ${p(0.45)} ${p(-0.45)}" fill="${c}"/>`;
};
export const page = (title, ...body) => `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="750" viewBox="0 0 1200 750" font-family="DejaVu Sans, Arial, sans-serif"><rect width="1200" height="750" fill="#fff"/>${text(600, 70, title, 46)}${body.flat(Infinity).join("")}</svg>`;

/** Number line from min to max. marks: tick values; labels: [value, text]; jumps: [from, to, label]; points: [value, label]. */
export function numberLine({ y = 420, min, max, step, labels, jumps = [], points = [], x0 = 90, x1 = 1110 }) {
  const X = (v) => x0 + ((v - min) / (max - min)) * (x1 - x0), out = [line(x0, y, x1, y, { w: 7 })];
  const n = Math.round((max - min) / step);
  for (let i = 0; i <= n; i++) out.push(line(X(min + i * step), y - 16, X(min + i * step), y + 16));
  for (const [v, t] of labels) out.push(line(X(v), y - 22, X(v), y + 22, { w: 7 }), text(X(v), y + 74, t, 34));
  jumps.forEach(([a, b, t], i) => {
    const xa = X(a), xb = X(b), h = Math.min(170, 70 + Math.abs(xb - xa) * 0.35), c = [BLUE, ORANGE, GREEN, PINK][i % 4];
    out.push(path(`M ${xa} ${y - 24} Q ${(xa + xb) / 2} ${y - 24 - h * 1.5} ${xb} ${y - 24}`, { stroke: c, w: 7 }), dot(xb, y - 24, 11, c), text((xa + xb) / 2, y - 44 - h * 0.75, t, 36, { fill: c }));
  });
  points.forEach(([v, t], i) => { out.push(dot(X(v), y, 18, PINK), arrow(X(v), y + 180, X(v), y + 100, { stroke: PINK }), text(X(v), y + 225 + (i % 2) * 48, t, 36, { fill: PINK })); });
  return out;
}
/** A bar cut into equal parts with the first `shade` coloured. */
export function bar(x, y, w, h, parts, shade, o = {}) {
  const out = [], pw = w / parts;
  for (let i = 0; i < parts; i++) {
    const fill = i < shade ? o.fill ?? BLUE : i < shade + (o.shade2 ?? 0) ? ORANGE : "#fff";
    out.push(rect(x + i * pw, y, pw, h, { fill }));
    if (o.labels?.[i] != null) out.push(text(x + i * pw + pw / 2, y + h / 2 + 12, o.labels[i], o.size ?? 34, { fill: fill === "#fff" ? INK : "#fff" }));
  }
  return out;
}
export function dots(x, y, rows, cols, gap, color = BLUE, r = 18) {
  const out = [];
  for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) out.push(dot(x + j * gap, y + i * gap, r, typeof color === "function" ? color(i, j) : color));
  return out;
}
/** Base ten blocks: hundreds squares, ten rods and ones cubes, starting at x,y. Returns [svg, width]. */
export function blocks(x, y, h, t, o, unit = 20) {
  const out = [];
  let cx = x;
  const cell = (px, py, fill) => rect(px, py, unit, unit, { fill, w: 2 });
  for (let k = 0; k < h; k++) { for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) out.push(cell(cx + j * unit, y + i * unit, "#86efac")); cx += unit * 10 + 14; }
  for (let k = 0; k < t; k++) { for (let i = 0; i < 10; i++) out.push(cell(cx, y + i * unit, "#93c5fd")); cx += unit + 12; }
  cx += o ? 8 : 0;
  for (let k = 0; k < o; k++) out.push(cell(cx + Math.floor(k / 10) * (unit + 8), y + (9 - (k % 10)) * (unit + 0) , "#fcd34d"));
  return [out, cx + (o ? Math.ceil(o / 10) * (unit + 8) : 0) - x];
}
/** Table: rows of cells, first row is the header. */
export function table(x, y, widths, rows, o = {}) {
  const out = [], hh = o.h ?? 110;
  rows.forEach((row, i) => {
    let cx = x;
    row.forEach((v, j) => { out.push(rect(cx, y + i * hh, widths[j], hh, { fill: i === 0 ? PALE : "#fff" }), text(cx + widths[j] / 2, y + i * hh + hh / 2 + 15, v, i === 0 ? o.head ?? 30 : o.size ?? 52)); cx += widths[j]; });
  });
  return out;
}
export function clock(cx, cy, r, h, m, label) {
  const out = [circle(cx, cy, r, { w: 8, fill: "#fff" })];
  for (let i = 1; i <= 12; i++) { const a = (i / 6) * Math.PI; out.push(text(cx + Math.sin(a) * r * 0.78, cy - Math.cos(a) * r * 0.78 + r * 0.06, i, r * 0.16)); }
  for (let i = 0; i < 60; i++) { const a = (i / 30) * Math.PI; out.push(line(cx + Math.sin(a) * r * 0.93, cy - Math.cos(a) * r * 0.93, cx + Math.sin(a) * r * 0.98, cy - Math.cos(a) * r * 0.98, { w: 2 })); }
  const ah = (((h % 12) + m / 60) / 6) * Math.PI, am = (m / 30) * Math.PI;
  out.push(line(cx, cy, cx + Math.sin(ah) * r * 0.45, cy - Math.cos(ah) * r * 0.45, { w: 12 }), line(cx, cy, cx + Math.sin(am) * r * 0.68, cy - Math.cos(am) * r * 0.68, { w: 7, stroke: BLUE }), dot(cx, cy, 10, INK), text(cx, cy + r + 60, label, 36));
  return out;
}
/** A ray from (x,y) at `deg` anticlockwise from the right. */
export const polar = (x, y, r, deg) => [x + r * Math.cos((deg * Math.PI) / 180), y - r * Math.sin((deg * Math.PI) / 180)];
export const ray = (x, y, r, deg, o) => { const [a, b] = polar(x, y, r, deg); return line(x, y, a, b, o); };
export const arc = (x, y, r, from, to, o) => { const [a, b] = polar(x, y, r, from), [c, d] = polar(x, y, r, to); return path(`M ${a} ${b} A ${r} ${r} 0 ${to - from > 180 ? 1 : 0} 0 ${c} ${d}`, o); };
