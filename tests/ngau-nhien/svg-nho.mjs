/* Đọc chuỗi SVG thành danh sách phần tử có toạ độ đã nhân hết các phép biến đổi (transform) của cha.
   Chỉ đủ dùng cho hình của web: path (M L H V A C Q Z, hoa và thường), line, circle, rect, ellipse, polygon, polyline, text. */
const nhan = (a, b) => [a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1], a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3], a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]];
const DV = [1, 0, 0, 1, 0, 0];
export const diem = (m, x, y) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
function bienDoi(s) {
  let m = DV;
  for (const [, ten, trong] of (s || "").matchAll(/(\w+)\(([^)]*)\)/g)) {
    const n = trong.trim().split(/[\s,]+/).map(Number);
    if (ten === "translate") m = nhan(m, [1, 0, 0, 1, n[0], n[1] || 0]);
    else if (ten === "scale") m = nhan(m, [n[0], 0, 0, n[1] ?? n[0], 0, 0]);
    else if (ten === "rotate") { const a = n[0] * Math.PI / 180, c = Math.cos(a), k = Math.sin(a), x = n[1] || 0, y = n[2] || 0; m = nhan(m, [c, k, -k, c, x - c * x + k * y, y - k * x - c * y]); }
    else if (ten === "matrix") m = nhan(m, n);
  }
  return m;
}
const thuoc = s => Object.fromEntries([...s.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)].map(m => [m[1], m[2] ?? m[3]]));

/* Đường d → các đoạn: {k:"M"|"L"|"A"|"C"|"Q"|"Z", …, p:[điểm cuối đã biến đổi]} */
export function doan(d, m = DV) {
  const t = d.match(/[a-zA-Z]|[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi) || [], R = []; let i = 0, c = "", x = 0, y = 0, sx = 0, sy = 0;
  const so = () => +t[i++], P = (a, b) => diem(m, a, b);
  while (i < t.length) {
    if (/[a-z]/i.test(t[i]) && !/^[-+\d.]/.test(t[i])) c = t[i++]; else if (c === "M") c = "L"; else if (c === "m") c = "l";
    const rel = c === c.toLowerCase(), C = c.toUpperCase(), ox = rel ? x : 0, oy = rel ? y : 0;
    if (C === "Z") { x = sx; y = sy; R.push({ k: "Z", p: P(x, y) }); continue; }
    if (C === "M") { x = ox + so(); y = oy + so(); sx = x; sy = y; R.push({ k: "M", p: P(x, y) }); }
    else if (C === "L") { x = ox + so(); y = oy + so(); R.push({ k: "L", p: P(x, y) }); }
    else if (C === "H") { x = ox + so(); R.push({ k: "L", p: P(x, y) }); }
    else if (C === "V") { y = oy + so(); R.push({ k: "L", p: P(x, y) }); }
    else if (C === "A") { const rx = so(), ry = so(), rot = so(), lon = so(), quet = so(); x = ox + so(); y = oy + so(); const s = Math.sqrt(Math.abs(m[0] * m[3] - m[1] * m[2])), lat = m[0] * m[3] - m[1] * m[2] < 0; R.push({ k: "A", rx: rx * s, ry: ry * s, rot, lon, quet: lat ? 1 - quet : quet, p: P(x, y) }); }
    else if (C === "C") { const q = [so(), so(), so(), so(), so(), so()]; R.push({ k: "C", a: P(ox + q[0], oy + q[1]), b: P(ox + q[2], oy + q[3]), p: P(ox + q[4], oy + q[5]) }); x = ox + q[4]; y = oy + q[5]; }
    else if (C === "Q") { const q = [so(), so(), so(), so()]; R.push({ k: "Q", a: P(ox + q[0], oy + q[1]), p: P(ox + q[2], oy + q[3]) }); x = ox + q[2]; y = oy + q[3]; }
    else throw new Error("lệnh path chưa đọc được: " + c);
  }
  return R;
}
/* Tâm của cung tròn từ p0 đến đoạn A */
export function tamCung(p0, s) {
  const r = s.rx, dx = (p0[0] - s.p[0]) / 2, dy = (p0[1] - s.p[1]) / 2, h2 = dx * dx + dy * dy, k = Math.sqrt(Math.max(0, r * r - h2) / h2) * (s.lon === s.quet ? -1 : 1);
  return [(p0[0] + s.p[0]) / 2 + k * dy, (p0[1] + s.p[1]) / 2 - k * dx];
}

export function docSvg(chuoi) {
  const R = [], ngan = [{ m: DV, lop: "", a: {} }];
  const re = /<(\/?)([\w:-]+)((?:"[^"]*"|'[^']*'|[^>"'])*?)(\/?)>|([^<]+)/g; let bo = 0, chu = null;
  for (const [, dong, ten, tt, tu, text] of chuoi.matchAll(re)) {
    if (text !== undefined) { if (chu) chu.chu += text; continue; }
    if (/^(defs|marker|pattern|clipPath|symbol)$/i.test(ten)) { if (dong) bo--; else if (!tu) bo++; continue; }
    if (bo) continue;
    if (dong) { if (ten === "text") chu = null; if (!/^(tspan)$/.test(ten)) ngan.pop(); continue; }
    if (ten === "tspan") continue;
    const a = thuoc(tt), cha = ngan.at(-1), m = nhan(cha.m, bienDoi(a.transform)), ke = { ...cha.ke, ...Object.fromEntries(["stroke", "fill", "stroke-width", "stroke-dasharray", "opacity"].filter(k => a[k] !== undefined).map(k => [k, a[k]])) };
    const e = { ten, a, m, ke, n: (k, d = 0) => a[k] === undefined ? d : parseFloat(a[k]) };
    if (ten === "text") { e.chu = ""; e.p = diem(m, e.n("x"), e.n("y")); if (!tu) chu = e; }
    else if (ten === "circle" || ten === "ellipse") { e.p = diem(m, e.n("cx"), e.n("cy")); e.r = (e.n("r") || e.n("rx")) * Math.sqrt(Math.abs(m[0] * m[3] - m[1] * m[2])); }
    else if (ten === "line") e.d = [{ k: "M", p: diem(m, e.n("x1"), e.n("y1")) }, { k: "L", p: diem(m, e.n("x2"), e.n("y2")) }];
    else if (ten === "path") e.d = doan(a.d || "", m);
    else if (ten === "polygon" || ten === "polyline") { const q = (a.points || "").trim().split(/[\s,]+/).map(Number); e.d = []; for (let i = 0; i + 1 < q.length; i += 2) e.d.push({ k: i ? "L" : "M", p: diem(m, q[i], q[i + 1]) }); }
    else if (ten === "rect") { const [x, y, w, h] = ["x", "y", "width", "height"].map(k => e.n(k)); e.goc = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]].map(q => diem(m, ...q)); e.x = Math.min(...e.goc.map(q => q[0])); e.y = Math.min(...e.goc.map(q => q[1])); e.w = Math.max(...e.goc.map(q => q[0])) - e.x; e.h = Math.max(...e.goc.map(q => q[1])) - e.y; }
    if (ten !== "g" && ten !== "svg") R.push(e);
    if (!tu) ngan.push({ m, ke });
  }
  for (const e of R) if (e.chu !== undefined) e.chu = e.chu.replace(/\u200b/g, "").replace(/\u00a0/g, " ").trim();
  return R;
}
