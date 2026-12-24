/* Bút vẽ dùng chung cho hình SVG của mọi chương. Mỗi hàm trả về một chuỗi SVG. */
"use strict";
window.Ve = (() => {
  /* Màu kỹ thuật dùng thống nhất trong mọi hình (mỗi hình chỉ dùng những màu cần thiết):
     gia giá cố định, đường bao · dan khâu dẫn · bd khâu bị dẫn · tg khâu trung gian · luc lực tác dụng · phan phản lực
     vt vận tốc · gtoc gia tốc · phu đường phụ, kích thước. Các tên cũ (blue, red, green…) giữ lại cho hình chưa chuyển. */
  const M = { ink: "#2b3442", blue: "#005ac8", red: "#cd1e1e", green: "#008246", steel: "#dfe5ee", mid: "#9aa7ba", dark: "#3b4454", org: "#e88b3a", gold: "#d9a441", soft: "#eaf1fd",
    gia: "#334155", dan: "#D97706", bd: "#2563EB", tg: "#6366F1", luc: "#C62828", phan: "#0369A1", vt: "#047857", gtoc: "#7C3AED", phu: "#64748B" };
  const MAU = ["ink", "blue", "red", "green", "org", "gia", "dan", "bd", "tg", "luc", "phan", "vt", "gtoc", "phu"];
  let dem = 0;
  const f = x => (+x).toFixed(1).replace(/\.0$/, "");
  // Chỉ số dưới viết liền trong chữ của hình ("Pn", "σu", "Mz"…) được hạ xuống cho giống công thức
  const ha = s => typeof s !== "string" || s.includes("<") ? s : s.replace(/(^|[\s(=·≤>[])(P[nra]|M[zt]|Lh|Nt|pt|vt|nC|σ[uc])(?=$|[\s\/)\]=·≈])( ?)/g, (_, d, k, c) => d + sub(k[0], k[1]) + (c && "\u00a0")).replace(/\]u(?=$|\s)( ?)/g, (_, c) => sub("]", "u") + (c && "\u00a0"));
  const T = (x, y, s, o = {}) => `<text x="${f(x)}" y="${f(y)}" text-anchor="${o.a || "middle"}" fill="${o.c || M.ink}"${o.i ? ' font-style="italic"' : ""}${o.b ? ' font-weight="700"' : ""}${o.z ? ` style="font-size:${o.z}px"` : ""}${o.r ? ` transform="rotate(${o.r} ${f(x)} ${f(y)})"` : ""}${o.nen ? ' paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round"' : ""}>${ha(s)}</text>`;
  const sub = (a, b) => `${a}<tspan dy="4" font-size="75%">${b}</tspan><tspan dy="-4">\u200B</tspan>`;   // ký tự rộng 0 đưa chữ về dòng gốc mà không nuốt dấu cách ngay sau
  const L = (d, o = {}) => `<path d="${d}" fill="${o.f || "none"}" stroke="${o.s || M.ink}" stroke-width="${o.w || 1.5}"${o.d ? ` stroke-dasharray="${o.d}"` : ""}${o.o ? ` opacity="${o.o}"` : ""}${o.m || ""} stroke-linejoin="round" stroke-linecap="${o.d ? "butt" : "round"}"/>`;
  const R = (x, y, w, h, o = {}) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${o.r || 0}" fill="${o.f || "none"}" stroke="${o.s || M.ink}" stroke-width="${o.w ?? 1.5}"${o.d ? ` stroke-dasharray="${o.d}"` : ""}/>`;
  const C = (x, y, r, o = {}) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${o.f || "none"}" stroke="${o.s || M.ink}" stroke-width="${o.w ?? 1.5}"${o.d ? ` stroke-dasharray="${o.d}"` : ""}/>`;
  const P = (cx, cy, r, a) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  const S = p => f(p[0]) + " " + f(p[1]);
  const cung = (x, y, r, a, b, o) => L(`M${S(P(x, y, r, a))}A${f(r)} ${f(r)} 0 ${Math.abs(b - a) > Math.PI ? 1 : 0} ${b > a ? 1 : 0} ${S(P(x, y, r, b))}`, o);
  const truc = d => L(d, { s: "#7a869a", w: 1, d: "12 3 2 3" });
  const dan = d => L(d, { w: 1 });
  // Không truyền s thì chỉ mở thẻ <g>, nơi gọi tự đóng
  const G = (x, y, a, s) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${(+a || 0).toFixed(2)})">${s === undefined ? "" : s + "</g>"}`;

  // Khung hình: sẵn đầu mũi tên, nét gạch mặt cắt và các màu kim loại; mỗi hình một mã riêng để không đụng nhau
  function khung(w, h, ten, ve, o = {}) {
    const id = "v" + ++dem, m = { id };
    for (const c of MAU) m[c] = ` marker-end="url(#${id}${c})"`;
    m.hai = ` marker-start="url(#${id}ink)" marker-end="url(#${id}ink)"`;
    for (const k of ["gach", "gachx", "gacho", "thep", "thepd", "vang", "xanh", "cam", "gang"]) m[k] = `url(#${id}${k})`;
    const gr = (k, d, ...c) => `<linearGradient id="${id}${k}" ${d ? 'x2="1" y2="0"' : 'x2="0" y2="1"'}>${c.map((q, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${q}"/>`).join("")}</linearGradient>`;
    const ga = (k, n, v, g = 45) => `<pattern id="${id}${k}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(${g})"><rect width="6" height="6" fill="${n}"/><path d="M0 0V6" stroke="${v}" stroke-width="1.3"/></pattern>`;
    const than = ve(m), rong = w > 440;
    // Điện thoại hẹp: hình đứng yên không thu nhỏ quá mức làm chữ nhỏ nhất trong hình dưới 9,5 px; rộng hơn khung thì kéo ngang (có dòng nhắc, chung.js)
    const chuNho = Math.min(14, ...[...than.matchAll(/font-size:([\d.]+)px/g)].map(q => +q[1])), hepNhat = Math.min(w, Math.ceil(Math.max(rong ? w * .86 : 0, w * 9.6 / chuNho)));
    return `<svg viewBox="${o.x || 0} ${o.y || 0} ${w} ${h}"${o.tuDo ? "" : ` style="width:min(100%,${Math.round(w * 1.12)}px);min-width:${hepNhat}px"`}${rong && !o.tuDo ? ' class="rong"' : ""} role="img" aria-label="${ten}"><defs>${MAU.map(c => `<marker id="${id}${c}" viewBox="0 0 10 8" refX="9" refY="4" markerWidth="10" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path d="M10 4L0 0L2.500 4L0 8Z" fill="${M[c]}"/></marker>`).join("")}${ga("gach", "#e9f0fb", "#6f8fc4")}${ga("gachx", "#e5e9f0", "#8b97a9", -45)}${ga("gacho", "#fdf0e2", "#d99a5b", -45)}${gr("thep", 0, "#aab4c3", "#f7f9fc", "#c9d1dd", "#8e99aa")}${gr("thepd", 1, "#aab4c3", "#f7f9fc", "#c9d1dd", "#8e99aa")}${gr("vang", 0, "#c98f2f", "#ffe3a3", "#dba745", "#9c6a1c")}${gr("xanh", 0, "#1f4fae", "#7fa8f5", "#2f66cf", "#173c88")}${gr("cam", 0, "#c96a17", "#ffc08a", "#e88b3a", "#a85510")}${gr("gang", 0, "#6b7686", "#aab4c2", "#7c8798", "#525c6b")}</defs>${than}</svg>`;
  }
  const anh = (ten, x, y, w, h) => `<image href="${ten}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
  // Dây dẫn từ một điểm trên hình ra chữ chú thích
  const nhan = (x0, y0, x1, y1, s, a = "start", o = {}) => L(`M${f(x0)} ${f(y0)}L${f(x1)} ${f(y1)}`, { w: 1.2 }) + C(x0, y0, 2.2, { f: M.ink, w: 1 }) + T(x1 + (a === "start" ? 5 : a === "end" ? -5 : 0), y1 + (a === "middle" ? (y1 < y0 ? -6 : 16) : 5), s, { a, ...o });
  const do_ = (x0, y0, x1, y1, s, m, o = {}) => L(`M${f(x0)} ${f(y0)}L${f(x1)} ${f(y1)}`, { w: 1.2, m: m.hai }) + T((x0 + x1) / 2 + (o.dx || 0), (y0 + y1) / 2 + (o.dy ?? -6), s, { nen: 1, ...o });   // chữ kích thước có viền trắng: đường kích thước, đường tâm đi ngang không gạch qua chữ
  // Biên dạng răng thân khai, tâm một răng ở góc 0
  function rang(z, m, o = {}) {
    const al = (o.al || 20) * Math.PI / 180, r = m * z / 2, rb = r * Math.cos(al), ra = r + m * (o.ha ?? 1), rf = r - m * (o.hf ?? 1.25), inv = t => Math.tan(t) - t, nua = (Math.PI / 2 - .04) / z + inv(al), r0 = Math.max(rf, rb), n = 10, p = [];
    for (let i = 0; i <= n; i++) { const q = r0 + (ra - r0) * i / n; p.push([q, nua - inv(Math.acos(Math.min(1, rb / q)))]); }
    if (rf < rb) p.unshift([rf, p[0][1]]);
    let s = "";
    for (let k = 0; k < z; k++) { const c = 2 * Math.PI * k / z; for (const [q, a] of p) s += (s ? "L" : "M") + S(P(0, 0, q, c - a)); for (const [q, a] of [...p].reverse()) s += "L" + S(P(0, 0, q, c + a)); }
    return s + "Z";
  }
  // Mũi tên lực: gốc, hướng (rad), độ dài
  const luc = (x, y, a, d, c, m, o = {}) => L(`M${f(x)} ${f(y)}L${S(P(x, y, d, a))}`, { s: M[c], w: o.w || 2.8, m: m[c] });
  /* Ký hiệu lược đồ cơ cấu */
  const kq = (x, y, r = 5, o = {}) => C(x, y, r, { f: "#fff", w: 2, ...o });
  const gachgia = (w, n = Math.round(w / 7)) => L(`M${-w / 2} 0H${w / 2}` + Array.from({ length: n }, (_, i) => `M${f(-w / 2 + (i + 1) * w / n)} 0l-6 7`).join(""), { w: 1.3 });
  // Gối cố định: khớp quay tại (x, y), chân hướng xuống, xoay góc a (độ)
  const gd = (x, y, a = 0, r = 5) => G(x, y, a, L("M-4 4L-10 20H10L4 4", { f: "#e9edf4", w: 1.6 }) + G(0, 20, 0, gachgia(30)) + C(0, 0, r, { f: "#fff", w: 2 }));
  // Con trượt nghiêng góc a (độ); o.g = 1: rãnh cố định hai bên, 2: một bên, o.k: có khớp quay ở giữa
  const ct = (x, y, a = 0, o = {}) => { const w = o.w || 36, h = o.h || 20, d = o.d || w + 34; return G(x, y, a, R(-w / 2, -h / 2, w, h, { f: o.f || "#fff", s: o.s, w: 2 }) + (o.g ? G(0, h / 2 + 1.5, 0, gachgia(d)) : "") + (o.g === 1 ? G(0, -h / 2 - 1.5, 180, gachgia(d)) : "") + (o.k ? C(0, 0, 5, { f: "#fff", w: 2 }) : "")); };
  const th = (ds, o = {}) => L("M" + ds.map(S).join("L") + (o.kin ? "Z" : ""), { w: 3.4, ...o });
  // Mũi tên quay
  const quay = (x, y, r, a, b, m, o = {}) => cung(x, y, r, a, b, { s: M.vt, w: 2.4, m: m.vt, ...o });
  // Giao hai đường tròn, s = 1 hoặc -1 chọn nghiệm; null khi không cắt
  function giao(p, r1, q, r2, s = 1) { const dx = q[0] - p[0], dy = q[1] - p[1], d = Math.hypot(dx, dy), a = (r1 * r1 - r2 * r2 + d * d) / (2 * d), h2 = r1 * r1 - a * a; if (h2 < 0 || !d) return null; const h = Math.sqrt(h2) * s; return [p[0] + (a * dx - h * dy) / d, p[1] + (a * dy + h * dx) / d]; }
  const goc = (p, q) => Math.atan2(q[1] - p[1], q[0] - p[0]);
  return { kq, gachgia, gd, ct, th, quay, giao, goc, M, f, T, sub, L, R, C, P, S, G, cung, truc, dan, khung, anh, nhan, do: do_, rang, luc };
})();
