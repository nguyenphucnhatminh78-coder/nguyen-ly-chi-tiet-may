/* Chương 12. Trục. Hình 3D: mo-hinh-3d/f12.py. Ký hiệu gối: A, B (bánh răng), C (gối), D (đầu trục). */
"use strict";
(() => {
  const PI = Math.PI, A = "hinh/c12/", can3 = x => Math.cbrt(x);
  const goc = x => String(x).replace(".", ","), d2 = (x, k = 2) => Web.so(x, k).replace(",", "{,}"),
    // Dấu "=" chỉ khi số hiển thị đúng bằng giá trị thật; đã làm tròn thì dùng "≈". kk: số nguyên có cách nghìn; k1: số có k chữ số lẻ, cách nghìn
    eq = (x, k = 0) => Math.abs(x - Math.round(x * 10 ** k) / 10 ** k) <= 1e-9 * Math.max(1, Math.abs(x)) ? "=" : "\\approx",
    k1 = (x, k = 1) => { const [a, b] = Web.so(x, k).split(","); return a.replace(/\B(?=(\d{3})+$)/g, "\\,") + (b ? "{,}" + b : ""); },
    kg = (x, n = 5) => Math.min(4, Math.max(0, n - 1 - Math.floor(Math.log10(Math.abs(x) || 1)))), g = (x, n = 5) => k1(x, kg(x, n)), /* g: giữ ít nhất 5 chữ số có nghĩa để phép thế số đọc lại được */ kk = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, "\\,"), kt = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, "\u202f");
  const TC = [10, 10.5, 11, 11.5, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 24, 25, 26, 28, 30, 32, 34, 36, 38, 40, 42, 45, 48, 50, 52, 55, 60, 63, 65, 70, 80, 85, 95, 100, 105, 110, 120, 125, 130, 140, 150, 160], chon = d => TC.find(x => x >= d) || 160, chonT = d => goc(chon(d)).replace(",", "{,}");   // dãy đường kính ở mục 12.2; chonT: viết trong công thức
  // ---- bút vẽ mặt cắt ----
  function truc(V, m, x, y, s, o = {}) { // s: [[bán kính, dài], ...]
    let q = "", X = x; const v = 4;
    s.forEach(([r, l], i) => { const a = i === 0 ? v : 0, b = i === s.length - 1 ? v : 0; q += V.L(`M${X} ${y - r + a}L${X + a} ${y - r}H${X + l - b}L${X + l} ${y - r + b}V${y + r - b}L${X + l - b} ${y + r}H${X + a}L${X} ${y + r - a}Z`, { f: o.f || m.thep, w: 1.6 }) + (a ? V.L(`M${X + a} ${y - r}V${y + r}`, { w: 1 }) : "") + (b ? V.L(`M${X + l - b} ${y - r}V${y + r}`, { w: 1 }) : ""); X += l; });
    return q + V.L(`M${x - 16} ${y}H${X + 16}`, { w: 1, d: "12 3 2 3" });
  }
  const rt = (V, x, y, L, b, ho) => V.L(ho ? `M${x + L} ${y - b / 2}H${x + b / 2}A${b / 2} ${b / 2} 0 0 0 ${x + b / 2} ${y + b / 2}H${x + L}` : `M${x + b / 2} ${y - b / 2}H${x + L - b / 2}A${b / 2} ${b / 2} 0 0 1 ${x + L - b / 2} ${y + b / 2}H${x + b / 2}A${b / 2} ${b / 2} 0 0 1 ${x + b / 2} ${y - b / 2}Z`, { f: "#c9d3e2", w: 1.4 });
  function o(V, m, x, y, ri, ro, b) { // ổ bi cắt dọc, x là mép trái
    const t = ro - ri, c = (ri + ro) / 2, rb = t * .27; return [-1, 1].map(s => V.R(x, s < 0 ? y - ro : y + ri, b, t, { f: "#fff", w: 0, s: "none" }) + [[ri, t * .3], [ro - t * .3, t * .3]].map(([r, h]) => V.R(x, s < 0 ? y - r - h : y + r, b, h, { f: m.gach, w: 1.4, r: 1.5 })).join("") + V.C(x + b / 2, y + s * c, rb, { f: "#fff", w: 1.4 }) + V.L(`M${x} ${y + s * ri}V${y + s * ro}M${x + b} ${y + s * ri}V${y + s * ro}`, { w: 1 })).join("");
  }
  const cap = (V, m, x, y, ri, ro, b, f) => [-1, 1].map(s => V.R(x, s < 0 ? y - ro : y + ri, b, ro - ri, { f: f || m.gachx, w: 1.5 })).join("");
  function rang(V, m, x, y, ri, ro, b) { return cap(V, m, x, y, ri, ro, b, m.gacho) + [-1, 1].map(s => V.L(`M${x} ${y + s * (ro - 9)}H${x + b}`, { w: 1.2 }) + V.L(`M${x - 6} ${y + s * (ro - 4.5)}H${x + b + 6}`, { s: V.M.blue, w: 1, d: "10 3 2 3" })).join(""); }
  const goi = (V, x, y) => V.R(x - 17, y - 13, 34, 8, { f: "#dfe5ee", w: 1.4 }) + V.R(x - 17, y + 5, 34, 8, { f: "#dfe5ee", w: 1.4 });
  // biểu đồ: P = [[x, giá trị]], h px cho giá trị lớn nhất; dấu + vẽ lên trên
  function bd(V, x0, y, P, k, c, o = {}) { const q = P.map(([x, v]) => [x0 + x, y - v * k]), n = P.length, X0 = q[0][0], X1 = q[n - 1][0]; let g = ""; for (let X = X0 + 8; X < X1; X += 11) { let i = 0; while (i < n - 2 && q[i + 1][0] < X) i++; const [a, b] = [q[i], q[i + 1]], t = b[0] === a[0] ? 0 : (X - a[0]) / (b[0] - a[0]), Y = a[1] + (b[1] - a[1]) * t; if (Math.abs(Y - y) > 2) g += `M${V.f(X)} ${V.f(y)}V${V.f(Y)}`; } return V.L(`M${X0} ${y}L${q.map(V.S).join("L")}L${X1} ${y}Z`, { f: o.f || "rgba(0,90,200,.10)", s: c, w: 2 }) + V.L(g, { s: c, w: .8 }) + V.L(`M${X0 - 12} ${y}H${V.f(X1 + (o.keo || 24))}`, { w: 1.6 }); }

  // ---- hình giáo trình ----
  const h3 = V => V.khung(720, 330, "Trục trơn, trục bậc và trục khuỷu", () => V.anh(A + "tron.webp", 0, 0, 350, 142) + V.T(175, 158, "a) trục trơn") + V.anh(A + "bac.webp", 370, 0, 350, 153) + V.T(545, 158, "b) trục bậc") + V.anh(A + "khuyu.webp", 210, 156, 290, 154) + V.T(355, 324, "c) trục khuỷu"));
  const h4 = V => V.khung(760, 400, "Các vị trí lắp chi tiết trên trục bậc", m => {
    const y = 210, S = [[26, 96], [33, 128], [42, 66], [58, 14], [46, 130], [36, 86]], x = 60;
    return cap(V, m, 60, y, 26, 44, 88) + cap(V, m, 60, y, 44, 96, 26) + truc(V, m, x, y, S) + rt(V, 70, y, 64, 15) + rt(V, x + 316, y, 92, 24) + o(V, m, x + 230, y, 42, 92, 44) + rang(V, m, x + 304 + 6, y, 46, 140, 118) + cap(V, m, x + 434, y, 36, 60, 30, m.gachx) + o(V, m, x + 466, y, 36, 86, 44)
      + V.nhan(72, y - 90, 88, 70, "khớp nối") + V.nhan(x + 224, y - 36, 218, 70, "vai trục", "middle") + V.nhan(x + 248, y - 88, 240, 28, "ổ lăn", "middle") + V.nhan(x + 297, y - 56, 340, 74, "", "middle") + V.T(338, 66, "gờ trục", { a: "end" }) + V.nhan(x + 370, y - 130, 460, 34, "bánh răng", "middle") + V.nhan(x + 449, y - 52, 580, 60, "bạc chắn", "middle") + V.nhan(x + 488, y - 74, 668, 100, "ổ lăn", "middle") + V.nhan(x + 362, y + 6, 400, 372, "then", "middle") + V.nhan(100, y + 18, 110, 340, "đầu trục", "middle") + V.nhan(x + 160, y + 26, 210, 340, "thân trục", "middle") + V.nhan(x + 500, y + 24, 640, 340, "ngõng trục (chỗ lắp ổ)", "middle");
  });
  const no = V => V.khung(1000, 540, "Các chi tiết lắp trên trục, tách rời", () => { const N = (x, y, X, Y, s) => V.nhan(x, y + 50, X, Y, s, "middle", { z: 19 }); return V.anh(A + "no.webp", 0, 50, 1000, 460) + N(65, 216, 62, 460, "ổ lăn") + N(176, 226, 176, 510, "bạc chắn") + N(308, 146, 300, 26, "bánh răng") + N(501, 77, 500, 40, "then") + N(578, 158, 640, 60, "gờ trục") + N(700, 172, 660, 440, "trục bậc") + N(793, 114, 800, 40, "ổ lăn") + N(935, 90, 930, 30, "khớp nối"); });
  const h5 = V => V.khung(760, 330, "Cố định chi tiết theo chiều dọc trục", m => {
    const y = 180, a = 40, b = 420;
    return truc(V, m, a, y, [[54, 16], [40, 86], [33, 90], [30, 90]]) + V.L(`M${a + 68} ${y - 40}V${y + 40}${Array.from({ length: 6 }, (_, i) => `M${a + 62 + i * 7} ${y - 40}l4 6v68l-4 6`).join("")}`, { w: .8 }) + rang(V, m, a + 16, y, 40, 118, 42) + cap(V, m, a + 60, y, 40, 60, 11, "#c9d3e2") + cap(V, m, a + 73, y, 40, 56, 12, "#c9d3e2") + o(V, m, a + 192, y, 30, 74, 40)
      + truc(V, m, b, y, [[52, 40], [42, 60], [33, 100], [30, 100]]) + rang(V, m, b + 48, y, 42, 118, 46) + [-1, 1].map(s => V.R(b + 41, s < 0 ? y - 54 : y + 36, 6, 18, { f: "#6d7c93", w: 1.2 })).join("") + cap(V, m, b + 96, y, 33, 52, 100, m.gachx) + o(V, m, b + 200, y, 30, 74, 40)
      + V.nhan(a + 8, y - 46, 26, 40, "gờ trục") + V.nhan(a + 72, y - 54, 216, 58, "đai ốc hãm (2 chiếc)", "middle") + V.nhan(b + 44, y - 50, b + 30, 40, "vòng chắn", "end") + V.nhan(b + 70, y - 112, b + 86, 24, "bánh răng") + V.nhan(b + 150, y - 48, b + 176, 74, "bạc chắn") + V.T(a + 140, 324, "a) gờ trục và đai ốc hãm") + V.T(b + 150, 324, "b) vòng chắn và bạc chắn");
  });
  const h6 = V => V.khung(760, 236, "Trục gãy", () => [["gay1", 175, "a) gãy do mỏi"], ["gay2", 151, "b) gãy do xoắn"], ["gay3", 167, "c) gãy tại chỗ chuyển bậc"]].map(([k, h, t], i) => V.anh(A + k + ".webp", i * 254, 186 - h, 252, h) + V.T(i * 254 + 126, 218, t)).join(""));
  const h7 = V => V.khung(720, 340, "Các biện pháp giảm ứng suất tập trung", m => {
    const y = 180; // a) góc lượn, chi tiết vát mép; b) then lắp trong rãnh phay đĩa
    return V.L(`M40 ${y - 78}H150V${y - 64}Q150 ${y - 50} 164 ${y - 50}H290V${y + 50}H164Q150 ${y + 50} 150 ${y + 64}V${y + 78}H40Z`, { f: m.thep, w: 1.7 }) + [-1, 1].map(s => V.L(`M152 ${y + s * 118}H226V${y + s * 51}H170L152 ${y + s * 69}Z`, { f: m.gacho, w: 1.5 })).join("") + V.L(`M24 ${y}H306`, { w: 1, d: "12 3 2 3" }) + V.nhan(154, y - 55, 92, 62, "góc lượn r", "middle", { b: 1, c: V.M.phu }) + V.nhan(161, y - 61, 270, 32, "mép vát 45°", "middle") + V.do(262, y - 50, 262, y + 50, "d", m, { dx: 14, dy: 5, i: 1, b: 1 }) + V.T(160, 334, "a) lượn tròn chỗ chuyển bậc")
      + V.L(`M390 ${y - 40}H690V${y + 60}H390Z`, { f: m.thep, w: 1.7 }) + V.L(`M452 ${y - 40}Q474 ${y - 22} 500 ${y - 22}H600Q626 ${y - 22} 648 ${y - 40}Z`, { f: "#fff", w: 1.5 }) + V.R(500, y - 54, 100, 32, { f: m.vang, w: 1.5 }) + V.L(`M490 ${y - 120}H610V${y - 54}H600V${y - 54}H500V${y - 54}H490Z`, { f: m.gacho, w: 1.5 }) + V.L(`M490 ${y - 54}V${y - 41}M610 ${y - 54}V${y - 41}`, { w: 1.5 }) + V.L(`M376 ${y + 10}H704`, { w: 1, d: "12 3 2 3" }) + V.nhan(632, y - 34, 662, 84, "rãnh cạn dần", "middle", { b: 1, c: V.M.phu }) + V.nhan(550, y - 38, 440, 84, "then", "middle") + V.C(648, y - 122 + 0, 0, {}) + V.T(540, 334, "b) phay rãnh then bằng dao phay đĩa");
  });
  const h8 = V => V.khung(560, 330, "Chu kỳ ứng suất", m => {
    const x0 = 70, y0 = 280, ym = 170, a = 72, w = 210, F = x => ym - a * Math.sin(2 * PI * x / w), X = t => x0 + t;
    return V.L(`M${x0} ${y0}H530`, { w: 1.8, m: m.ink }) + V.L(`M${x0} ${y0}V30`, { w: 1.8, m: m.ink }) + V.T(x0 - 14, 40, "σ, τ", { a: "end", b: 1, i: 1 }) + V.T(526, y0 + 24, "thời gian", { a: "end" }) + V.T(x0 - 10, y0 + 18, "0") + V.L(`M${x0} ${ym}H500`, { w: 1.3, d: "7 4", s: V.M.green }) + V.L("M" + Array.from({ length: 81 }, (_, i) => V.S([X(i * 5), F(i * 5)])).join("L"), { s: V.M.blue, w: 3 }) + V.L(`M${X(w * .25)} ${ym - a}H${X(w * 1.25 + 60)}M${X(w * .75)} ${ym + a}h70`, { w: .9 })
      + V.do(X(w * .25), y0, X(w * .25), ym - a, V.sub("σ", "max"), m, { dx: -26, dy: 34, b: 1, i: 1 }) + V.do(X(w * .75), y0, X(w * .75), ym + a, "", m) + V.T(X(w * .75) + 12, y0 - 12, V.sub("σ", "min"), { a: "start", b: 1, i: 1 }) + V.do(X(w * .52), y0, X(w * .52), ym, V.sub("σ", "tb"), m, { dx: 24, dy: 26, b: 1, i: 1 }) + V.do(X(w * 1.25 + 50), ym, X(w * 1.25 + 50), ym - a, V.sub("σ", "bđ"), m, { dx: 26, dy: 5, b: 1, i: 1 }) + V.do(X(w * .25), ym - a - 26, X(w * 1.25), ym - a - 26, "một chu kỳ", m, { dy: -10 }) + V.L(`M${X(w * .25)} ${ym - a - 34}v30M${X(w * 1.25)} ${ym - a - 34}v30`, { w: .9 });
  });
  const h9 = V => V.khung(700, 260, "Góc lượn và rãnh then", m => {
    const y = 125, tr = (x, n) => V.C(x, y, 62, { f: m.gach, w: 1.7 }) + V.R(x - 13, y - 64, 26, 28, { f: "#fff", s: "none" }) + V.L(`M${x - 13} ${V.f(y - Math.sqrt(62 * 62 - 169))}V${y - 38}H${x + 13}V${V.f(y - Math.sqrt(62 * 62 - 169))}`, { w: 1.7 }) + (n > 1 ? V.R(x - 13, y + 36, 26, 28, { f: "#fff", s: "none" }) + V.L(`M${x - 13} ${V.f(y + Math.sqrt(62 * 62 - 169))}V${y + 38}H${x + 13}V${V.f(y + Math.sqrt(62 * 62 - 169))}`, { w: 1.7 }) : "") + V.do(x - 13, y - 78, x + 13, y - 78, "b", m, { i: 1, b: 1 }) + V.L(`M${x - 13} ${y - 86}v24M${x + 13} ${y - 86}v24`, { w: .8 }) + V.do(...V.P(x, y, 62, PI * .82), ...V.P(x, y, 62, -PI * .18), "", m) + V.T(x + 22, y + 14, "d", { b: 1, i: 1, h: 1 });
    return V.L(`M30 ${y - 70}H110V${y - 60}Q110 ${y - 44} 126 ${y - 44}H210V${y + 44}H126Q110 ${y + 44} 110 ${y + 60}V${y + 70}H30Z`, { f: m.thep, w: 1.7 }) + V.L(`M16 ${y}H226`, { w: 1, d: "12 3 2 3" }) + V.nhan(115, y - 49, 150, 40, "r", "middle", { b: 1, i: 1, c: V.M.phu }) + V.do(56, y - 70, 56, y + 70, "D", m, { dx: 14, dy: -14, i: 1, b: 1 }) + V.do(180, y - 44, 180, y + 44, "d", m, { dx: 13, dy: -12, i: 1, b: 1 }) + V.T(120, 246, "a) góc lượn") + tr(340, 1) + V.T(340, 246, "b) một rãnh then") + tr(560, 2) + V.do(560 + 34, y - 62, 560 + 34, y - 38, "t", m, { dx: 14, dy: 5, i: 1, b: 1 }) + V.L(`M560 ${y - 62}h40M573 ${y - 38}h27`, { w: .8 }) + V.T(560, 246, "c) hai rãnh then");
  });
  function sdo(V, m, x, y, k, o = {}) { // sơ đồ A-B-C-D, k px/mm
    const X = [0, 100, 150, 190].map(a => x + a * k), [a, b, c, d] = X;
    return V.L(`M${a - 18} ${y}H${d + 22}`, { w: 2 }) + V.L(`M${b - 12} ${y - 52}a13 52 0 0 0 0 104h24a13 52 0 0 0 0 -104Z`, { f: "#fbe3c4", s: V.M.org, w: 1.7 }) + V.L(`M${b + 12} ${y - 52}a13 52 0 0 1 0 104`, { s: V.M.org, w: 1.2, d: "4 3" }) + V.L(`M${d - 7} ${y - 26}a7 26 0 0 0 0 52h14a7 26 0 0 0 0 -52Z`, { f: "#dfe9f8", s: V.M.blue, w: 1.7 }) + goi(V, a, y) + goi(V, c, y) + [["A", a], ["C", c]].map(([t, q]) => V.T(q, y + 36, t, { b: 1 })).join("") + V.T(b, y + 74, "B", { b: 1 }) + V.T(d, y + 48, "D", { b: 1 }) + V.luc(b, y - 48, PI / 2, 44, "luc", m) + V.T(b + 8, y - 18, V.sub("P", "r"), { a: "start", b: 1, i: 1, c: V.M.luc }) + V.luc(b, y - 48, PI * .78, 62, "luc", m) + V.T(b - 52, y + 12, "P", { a: "end", b: 1, i: 1, c: V.M.luc }) + V.do(a, y - 78, b, y - 78, "100", m) + V.do(b, y - 78, c, y - 78, "50", m) + V.L([a, b, c].map(q => `M${q} ${y - 86}v${q === b ? 34 : 66}`).join(""), { w: .8 });
  }
  const h10a = V => V.khung(560, 230, "Sơ đồ trục và lực", m => sdo(V, m, 70, 130, 2.1));
  const h10b = V => V.khung(640, 860, "Sơ đồ tính và biểu đồ nội lực", m => {
    const x = 110, k = 2.1, a = x, b = x + 210, c = x + 315, d = x + 399; const nen = (y, t) => V.L(`M${a} ${y}H${d}`, { w: 2.2 }) + ["A", "B", "C", "D"].map((s, i) => V.T([a, b, c, d][i] + 9, y + 20, s, { a: "start", b: 1, z: 14 })).join("") + V.T(a - 24, y - 66, t, { a: "start", b: 1, c: V.M.ink });
    const mu = (X, y, dai, xuong, t, c1) => V.luc(X, xuong ? y - dai : y - 0 - dai * 0 + 0, xuong ? PI / 2 : -PI / 2, dai, c1, m) + V.T(X + 8, y - dai + 12, t, { a: "start", b: 1, i: 1, c: V.M[c1] });
    return sdo(V, m, x, 120, k)
      + nen(300, "Uốn trong mặt phẳng đứng") + mu(a, 300, 40, 0, V.sub("Y", "A") + "\u00a0= 180 N", "phan") + mu(b, 300, 58, 1, V.sub("P", "r") + "\u00a0= 540 N", "luc") + mu(c, 300, 48, 0, V.sub("Y", "C") + "\u00a0= 360 N", "phan") + bd(V, x, 400, [[0, 0], [210, 18000], [315, 0]], 46 / 18000, V.M.bd, { f: "rgba(37,99,235,.10)", keo: 96 }) + V.T(b, 346, "18 000", { b: 1, c: V.M.bd }) + V.T(a - 18, 396, V.sub("M", "x"), { a: "end", b: 1, i: 1 }) + V.T(b, 386, "+", { b: 1, z: 20, h: 1, nen: 1 })
      + nen(500, "Uốn trong mặt phẳng ngang") + mu(a, 500, 40, 1, V.sub("X", "A") + "\u00a0= 500 N", "phan") + mu(b, 500, 58, 0, "P = 1 500 N", "luc") + mu(c, 500, 48, 1, V.sub("X", "C") + "\u00a0= 1 000 N", "phan") + bd(V, x, 550, [[0, 0], [210, -50000], [315, 0]], 62 / 50000, V.M.tg, { f: "rgba(99,102,241,.10)", keo: 96 }) + V.T(b, 632, "50 000", { b: 1, c: V.M.tg }) + V.T(a - 18, 556, V.sub("M", "y"), { a: "end", b: 1, i: 1 }) + V.T(b, 584, "−", { b: 1, z: 20, h: 1, nen: 1 })
      + nen(726, "Xoắn") + [b, d].map((X, i) => V.L(`M${X} ${726 - 26}V${726 + 26}`, { w: 2.2, s: V.M.org }) + V.L(i ? `M${X - 6} ${752}h30` : `M${X + 6} ${752}h-30`, { s: V.M.org, w: 2.2, m: m.org }) + V.L(i ? `M${X + 6} ${700}h-30` : `M${X - 6} ${700}h30`, { s: V.M.org, w: 2.2, m: m.org }) + V.T(X + (i ? 10 : 34), 704, V.sub("M", "z"), { a: "start", b: 1, i: 1, c: "#b85f0c" })).join("") + bd(V, x, 790, [[210, 0], [210, -3e5], [399, -3e5], [399, 0]], 40 / 3e5, V.M.org, { f: "rgba(230,130,30,.12)", keo: 12 }) + V.L(`M${a - 12} 790H${b}`, { w: 1.6 }) + V.T((b + d) / 2, 850, "300 000", { b: 1, c: "#b85f0c" }) + V.T(a - 18, 796, V.sub("M", "z"), { a: "end", b: 1, i: 1 }) + V.T(a - 50, 856, "đơn vị: N·mm", { a: "start" });
  });
  const h11 = V => V.khung(680, 250, "Kết cấu trục", m => { const y = 120, x = 50, S = [[45, 100], [68, 24], [55, 170], [45, 140], [36, 130]]; let X = x; const D = [["A", 0], ["B", 2], ["C", 3], ["D", 4]].map(([t, i]) => { const c = x + S.slice(0, i).reduce((a, b) => a + b[1], 0) + S[i][1] * (i === 2 ? .85 : i === 4 ? .9 : .5), r = S[i][0]; return V.do(c, y - r, c, y + r, V.sub("d", t), m, { dx: -16, dy: 22, b: 1, i: 1 }); }).join(""); return truc(V, m, x, y, S) + rt(V, x + 142, y, 104, 30) + rt(V, x + 452, y, 112, 22, 1) + D + V.T(x + 50, 220, "ổ lăn") + V.T(x + 210, 220, "bánh răng") + V.T(x + 364, 220, "ổ lăn") + V.T(x + 500, 220, "đầu ra"); });
  const h12 = V => V.khung(640, 440, "Hệ thống truyền động ba trục", m => {
    const Y = [90, 210, 330], g = (x, y, h, s, f) => V.R(x - 24, y - h, 48, 2 * h, { f, s, w: 1.8 }), x12 = (x, y) => V.T(x, y + 6, "×", { b: 1, z: 18, nen: 1 }), ng = (x, y, h, d, s) => V.L([-1, 0, 1].map(i => `M${x - 12} ${y - h / 2 + i * 9 + d * 6}l24 ${-d * 12}`).join(""), { s, w: 1.6 }), b = "#1f5fbf", c = "#c46a10";
    return Y.map((y, i) => V.L(`M110 ${y}H500`, { w: 2.2 }) + goi(V, 150, y) + goi(V, 460, y) + V.T(600, y + 6, "trục " + ["I", "II", "III"][i], { b: 1 })).join("") + g(240, 90, 28, b, "#dbe8fb") + g(240, 210, 92, b, "#dbe8fb") + g(370, 210, 28, c, "#fbe6cc") + g(370, 330, 92, c, "#fbe6cc") + ng(370, 210, 26, 1, c) + ng(370, 330, 110, -1, c) + x12(240, 90) + x12(240, 210) + x12(370, 210) + x12(370, 330) + V.T(206, 72, V.sub("Z", 1), { a: "end", b: 1, c: b }) + V.T(206, 262, V.sub("Z", 2), { a: "end", b: 1, c: b }) + V.T(404, 192, V.sub("Z", 3), { a: "start", b: 1, c }) + V.T(404, 386, V.sub("Z", 4), { a: "start", b: 1, c }) + V.quay(96, 90, 22, 2.2, 5.2, m, { s: V.M.vt, m: m.vt }) + V.T(62, 70, V.sub("n", "I"), { b: 1, i: 1, c: V.M.vt });
  });
  const h13 = V => V.khung(700, 420, "Trục lắp bánh răng nghiêng", m => {
    const y = 200, k = 1.55, x = 50, S = [[45 * k / 2 + 1, 84], [62 * k / 2, 12], [50 * k / 2 + 3, 118], [45 * k / 2 + 1, 156], [40 * k / 2, 140]], xb = x + 96 + 59, xo1 = xb - 57 * 2.35 - 0, xo2 = xb + 57 * 2.35;
    const s1 = [[36, Math.round(xb - 74 - x)], [48, 12], [40, 124], [36, Math.round(xo2 + 60 - (xb + 62))], [31, 130]], xe = x + s1.reduce((a, b) => a + b[1], 0);
    return truc(V, m, x, y, s1) + rt(V, xb - 48, y, 96, 25) + rt(V, xe - 100, y, 100, 19, 1) + o(V, m, xo1 - 22, y, 36, 84, 44) + o(V, m, xo2 - 22, y, 36, 84, 44) + rang(V, m, xb - 62, y, 40, 132, 124) + V.T(xo1, y - 96, "⌀45", { b: 1 }) + V.T(xo2, y - 96, "⌀45", { b: 1 }) + V.T(xb, y + 60, "⌀50", { b: 1, h: 1 }) + V.T(xe - 50, y - 44, "⌀40", { b: 1 }) + V.do(xo1, 372, xb, 372, "57", m) + V.do(xb, 372, xo2, 372, "57", m) + V.L(`M${xo1} ${y + 90}V382M${xb} ${y + 138}V382M${xo2} ${y + 90}V382`, { w: .8 }) + [[xb, y - 136, "1"], [xe - 46, y - 70, "2"]].map(([X, Y, t]) => V.L(`M${X} ${Y}v-26`, { w: 3 }) + V.T(X - 10, Y - 10, t, { a: "end", b: 1 }) + V.L(`M${X} ${2 * y - Y}v18`, { w: 3 }) + V.T(X - 10, 2 * y - Y + 18, t, { a: "end", b: 1 })).join("");
  });
  const h14 = V => V.khung(620, 330, "Trục vào hộp giảm tốc bánh răng nón", m => {
    const y = 150, a = 150, b = 330, w = 450, r = 80;
    return V.L(`M70 ${y}H${w - 28}`, { w: 2.6 }) + goi(V, a, y) + goi(V, b, y) + V.T(a, y - 26, "A", { b: 1 }) + V.T(b, y - 26, "B", { b: 1 }) + V.L(`M${w - 30} ${y - r - 18}L${w + 30} ${y - r + 18}V${y + r - 18}L${w - 30} ${y + r + 18}Z`, { f: "#fbe6cc", s: V.M.org, w: 1.8 }) + V.L(`M${w - 28} ${y}H${w}`, { w: 2.6 }) + V.T(w, y + 6, "×", { b: 1, z: 18, nen: 1 })
      + V.luc(w, y - r, PI, 76, "luc", m) + V.T(w - 82, y - r - 8, V.sub("P", "a"), { b: 1, i: 1, c: V.M.luc }) + V.luc(w, y - r, PI / 2, 56, "luc", m) + V.T(w - 8, y - 32, V.sub("P", "r"), { a: "end", b: 1, i: 1, c: V.M.luc }) + V.luc(w, y - r, -.45, 72, "luc", m) + V.T(w + 72, y - r - 34, "P", { a: "start", b: 1, i: 1, c: V.M.luc })
      + V.do(w + 74, y - r, w + 74, y + r, V.sub("d", "tb"), m, { dx: 24, dy: 5, i: 1, b: 1 }) + V.L(`M${w} ${y - r}h84M${w} ${y + r}h84`, { w: .8 }) + V.do(a, 286, b, 286, "90", m) + V.do(b, 286, w, 286, "60", m) + V.L(`M${a} ${y + 18}V296M${b} ${y + 18}V296M${w} ${y + r + 6}V296`, { w: .8 }) + V.quay(70, y, 26, 2.0, 4.8, m, { s: V.M.org, m: m.org }) + V.T(40, y - 34, V.sub("M", "z"), { b: 1, i: 1, c: "#b85f0c" });
  });

  // Hệ số kích thước εσ của thép cacbon theo bảng 12.4, nội suy tuyến tính giữa hai cột
  const EB = [[15, .95], [20, .92], [30, .88], [40, .86], [50, .81], [70, .76], [100, .70], [200, .61]];
  const EPS = d => { if (d <= EB[0][0]) return EB[0][1]; for (let i = 1; i < EB.length; i++) if (d <= EB[i][0]) { const [a, x] = EB[i - 1], [b, y] = EB[i]; return x + (y - x) * (d - a) / (b - a); } return EB[EB.length - 1][1]; };
  // Wx (mm³) của mặt cắt có một rãnh then, chép từ bảng 12.2 (gt bên dưới); d nằm giữa hai hàng thì nội suy tuyến tính
  const WB = [[28, 1855], [30, 2320], [32, 2730], [35, 3660], [36, 4010], [38, 4660], [40, 5510], [42, 6450], [45, 7800], [48, 9620], [50, 10650], [55, 14150], [60, 18760], [65, 24300], [70, 30200], [75, 37600], [80, 44700], [85, 54300], [90, 65100], [95, 75300], [100, 88700]];
  const WX = d => { if (d < WB[0][0]) return { W: WB[0][1] * (d / WB[0][0]) ** 3, tra: 0 }; /* ngoài bảng (thanh kéo không tới): quy theo d³ */ for (let i = 0; i < WB.length; i++) { if (d === WB[i][0]) return { W: WB[i][1], tra: 1 }; if (i && d < WB[i][0]) { const [a, x] = WB[i - 1], [b, y] = WB[i]; return { W: x + (y - x) * (d - a) / (b - a), tra: 0 }; } } return { W: WB[WB.length - 1][1] * (d / WB[WB.length - 1][0]) ** 3, tra: 0 }; };
  // kσ theo bảng 12.3, cột σb = 500 N/mm²: trục trơn 1; góc lượn D/d = 2,5 với r/D = 0,10 và 0,02; rãnh then 1,5
  const KS = [1, 1.58, 1.5, 2.42];
  const VL = [["C45 thường", 600, 55, 240], ["CT5", 500, 45, 200], ["40X", 800, 75, 400], ["Gang xám", 400, 25, 0]];
  Chuong({
    so: 12, ten: "Trục", hoi: "Vì sao trục thường bị gãy mỏi tại rãnh then hoặc vị trí thay đổi đường kính, dù đó có thể không phải là tiết diện nhỏ nhất?",
    hinh: {
      "12.1a": [A + "tam.webp", 560, 480, 400, "Ròng rọc quay trên trục tâm cố định, đã cắt một phần"], "12.1b": [A + "quaytam.webp", 720, 480, 520, "Trục bánh xe lửa trên đường ray"], "12.2": [A + "truyen.webp", 720, 480, 520, "Trục truyền mang bánh răng, hai ổ lăn và khớp nối"],
      "12.3": h3, "12.4": h4, "12.4*": no, "12.5": h5, "12.6": h6, "12.7": h7, "12.8": h8, "12.9": h9, "12.10a": h10a, "12.10b": h10b, "12.11": h11, "12.12": h12, "12.13": h13, "12.14": h14,
      gay: [A + "gay1.webp", 640, 440, 400, "Mặt gãy của trục có các vân hình cung"],
    },
    hoc: {
      ten: "Trục thu nhỏ", dong: true,
      so: { kieu: ["Loại trục", "", 0, 2, 1, 2, ["tâm, đứng yên", "tâm, quay", "truyền"]], N: ["Công suất $N$", "kW", 1, 20, .5, 7.5], n: ["Tốc độ $n$", "vòng/phút", 60, 1460, 20, 240], C: ["Hệ số $C$", "", 100, 170, 5, 120], d: ["Đường kính bánh răng", "mm", 100, 500, 10, 400], a: ["Đoạn $AB$", "mm", 40, 200, 5, 100], b: ["Đoạn $BC$", "mm", 30, 200, 5, 50], vl: ["Vật liệu", "", 0, 3, 1, 0, VL.map(v => v[0])], D: ["Đường kính chỗ kiểm tra $d$", "mm", 28, 70, 1, 40], ks: ["Chỗ tập trung ứng suất", "", 0, 3, 1, 2, ["trục trơn", "góc lượn to", "rãnh then", "góc lượn nhỏ"]] },
      tinh(v) { const M = 9550000 * v.N / v.n, P = 2 * M / v.d, Pr = P * Math.tan(20 * PI / 180), l = v.a + v.b, YA = Pr * v.b / l, YC = Pr * v.a / l, XA = P * v.b / l, XC = P * v.a / l, Mx = YA * v.a, My = XA * v.a, Mt = Math.sqrt(Mx * Mx + My * My + .75 * M * M), s = VL[v.vl][2], dB = can3(Mt / (.1 * s)), ks = KS[v.ks], Mu = Math.hypot(Mx, My), wx = v.ks === 2 ? WX(v.D) : { W: .1 * v.D ** 3, tra: 0 }, sb = Mu / wx.W, eps = EPS(v.D); return { Mu, eps, W: wx.W, Wtra: wx.tra, M, P, Pr, YA, YC, XA, XC, Mx, My, Mt, s, dB, dT: dB * 1.07, dC: chon(dB * 1.07), so: v.C * can3(v.N / v.n), ks, sb, ns: 240 / (ks / eps * sb) }; },
      ve(v, r, b, t, V) {
        const { T, M } = V, vs = (x, k = 0) => k ? Web.so(x, k) : kt(x), w = 2 * PI * Math.min(v.n, 600) / 600 * t * .5;
        const banh = (x, y, h, W, w, mau, vien) => { let s = V.R(x - W / 2, y - h, W, 2 * h, { f: mau, s: vien, w: 1.6, r: 2 }); for (let i = 0; i < 14; i++) { const a = w + i * 2 * PI / 14, c = Math.sin(a); if (Math.cos(a) > 0) s += V.L(`M${x - W / 2} ${V.f(y + h * c)}h${W}`, { s: vien, w: 1 }); } return s; };
        const vach = (x0, x1, y, h, w) => [0, 1, 2].map(i => { const a = w + i * 2 * PI / 3; return Math.cos(a) > 0 ? V.L(`M${x0} ${V.f(y + h * Math.sin(a))}H${x1}`, { s: "#6d7c93", w: 1.6 }) : ""; }).join("");
        return V.khung(360, 270, "Mô phỏng trục", m => {
          if (b === 0) {
            const k = v.kieu, y = 118, w2 = 1.6 * t, wt = k ? w2 : 0;
            return V.R(40, y - 13, k === 2 ? 290 : 250, 26, { f: m.thep, w: 1.5, r: 3 }) + vach(42, k === 2 ? 328 : 288, y, 12, wt) + [78, 250].map(x => V.L(`M${x - 18} ${y + 14}h36v52h-36Z`, { f: m.gach, w: 1.4 }) + (k ? V.R(x - 14, y - 24, 28, 11, { f: "#fff", w: 1.3 }) + V.R(x - 14, y + 13, 28, 11, { f: "#fff", w: 1.3 }) + V.C(x, y - 18.5, 4.5, { f: "#c9d3e2" }) + V.C(x, y + 18.5, 4.5, { f: "#c9d3e2" }) : V.R(x - 18, y - 20, 36, 40, { f: "none", w: 1.4 }))).join("") + banh(164, y, 62, 46, w2, "#fbe3c4", M.org) + (k === 0 ? V.R(141, y - 16, 46, 32, { f: m.vang, w: 1.2 }) + V.R(141, y - 12, 46, 24, { f: m.thep, w: 1 }) : "") + (k === 2 ? banh(312, y, 34, 26, w2, "#dfe9f8", M.blue) + V.quay(330, y, 20, -1.2, 1.3, m, { s: M.org, m: m.org }) : "") + V.luc(164, 10, PI / 2, 44, "luc", m) + T(180, 226, ["Trục đứng yên, bánh quay lỏng trên trục", "Trục quay cùng bánh, không có xoắn", "Mômen đi từ bánh răng ra đầu trục"][k], { b: 1, z: 15 }) + T(180, 252, ["chỉ chịu uốn (chân chống, ròng rọc)", "chỉ chịu uốn (trục bánh xe lửa)", "vừa chịu uốn vừa chịu xoắn"][k], { z: 15 });
          }
          if (b === 1) {
            const R = Math.min(78, r.so * .8), y = 116;
            return V.L(`M50 ${y - R}H270A${V.f(R * .3)} ${V.f(R)} 0 0 1 270 ${y + R}H50A${V.f(R * .3)} ${V.f(R)} 0 0 1 50 ${y - R}Z`, { f: m.thep, w: 1.7 }) + `<ellipse cx="50" cy="${y}" rx="${V.f(R * .3)}" ry="${V.f(R)}" fill="#e3e9f2" stroke="${M.ink}" stroke-width="1.6"/>` + [-1, 0, 1].map(i => V.L(`M60 ${V.f(y + i * R * .6)}Q160 ${V.f(y + i * R * .6 + 26)} 268 ${V.f(y + i * R * .6 - 4)}`, { s: M.org, w: 1.3, d: "6 4" })).join("") + V.quay(24, y, 20, 1.9, 4.4, m, { s: M.org, m: m.org }) + V.quay(318, y, 20, -1.2, 1.3, m, { s: M.org, m: m.org }) + V.do(200, y - R, 200, y + R, "d", m, { dx: 14, dy: 5, b: 1, i: 1 }) + T(180, 226, `${V.sub("M", "z")}\u00a0= ${vs(r.M)} N·mm`, { b: 1, c: "#b85f0c" }) + T(180, 256, `d ≥ ${vs(r.so, 1)} mm, chọn ${goc(chon(r.so))} mm`, { b: 1 });
          }
          const L = 230, k = L / (v.a + v.b), xA = 44, xB = xA + v.a * k, xC = xA + L, xD = xC + 56;
          if (b === 2) {
            const kv = 46 / Math.max(r.P, 1), mt = (y, F, a, c, t1, t2, t3, c1, dn) => V.L(`M${xA - 10} ${y}H${xD}`, { w: 4, s: "#8d9ab0" }) + goi(V, xA, y) + goi(V, xC, y) + V.luc(xB, dn ? y - 8 - Math.max(22, F * kv) : y - 8, dn ? PI / 2 : -PI / 2, Math.max(22, F * kv), c1, m) + [[xA, a], [xC, c]].map(([x, f]) => V.luc(x, dn ? y + 20 + Math.max(20, f * kv) : y + 20, dn ? -PI / 2 : PI / 2, Math.max(20, f * kv), "phan", m)).join("") + T(xB > 200 ? xB - 9 : xB + 9, y - 34, t1, { a: xB > 200 ? "end" : "start", b: 1, c: M[c1], z: 14 }) + T(xA + 9, y + 44, t2, { a: "start", b: 1, c: M.phan, z: 14 }) + T(xC - 9, y + 44, t3, { a: "end", b: 1, c: M.phan, z: 14 });
            return T(8, 16, "nhìn ngang (đứng)", { a: "start", z: 14 }) + mt(72, r.Pr, r.YA, r.YC, V.sub("P", "r") + `\u00a0≈ ${vs(r.Pr)} N`, V.sub("Y", "A") + `\u00a0≈ ${vs(r.YA)}`, V.sub("Y", "C") + `\u00a0≈ ${vs(r.YC)}`, "luc", 1) + T(8, 152, "nhìn từ trên", { a: "start", z: 14 }) + mt(204, r.P, r.XA, r.XC, `P ≈ ${vs(r.P)} N`, V.sub("X", "A") + `\u00a0≈ ${vs(r.XA)}`, V.sub("X", "C") + `\u00a0≈ ${vs(r.XC)}`, "luc", 0);
          }
          if (b === 3) {
            const mx = Math.max(r.Mx, r.My), H = q => Math.max(6, 40 * q / mx), h = q => H(q) / Math.max(q, 1), D = (y, P, q, c, f, l, tx, ty) => bd(V, 0, y, P, h(q), c, { f, keo: xD - P[P.length - 1][0] + 6 }) + T(6, y + 5, l, { a: "start", b: 1, i: 1 }) + T(tx, ty, vs(q), { b: 1, c, z: 14, nen: 1 });
            // sơ đồ trục ở trên cùng; ba biểu đồ dùng chung tọa độ dọc trục (xA, xB, xC, xD); dấu theo hình 12.10b: Mx phía trên, My và Mz phía dưới
            const y0 = 24, y1 = 104, y2 = 134, y3 = 206, x = Math.max(80, Math.min(xB, 270)), X = [xA, xB, xC, xD];
            return X.map(q => V.L(`M${q} ${y0 + 16}V${y3 + 40}`, { s: "#b8c2d2", w: .8, d: "3 3" })).join("") + V.L(`M${xA - 10} ${y0}H${xD}`, { w: 3, s: "#8d9ab0" }) + goi(V, xA, y0) + goi(V, xC, y0) + V.R(xB - 5, y0 - 13, 10, 26, { f: "#fbe3c4", s: M.org, w: 1.4 }) + V.R(xD - 4, y0 - 8, 8, 16, { f: "#dfe9f8", s: M.blue, w: 1.4 }) + ["A", "B", "C", "D"].map((s, i) => T(X[i] + 8, y0 + 26, s, { a: "start", b: 1, z: 14 })).join("")
              + D(y1, [[xA, 0], [xB, r.Mx], [xC, 0]], r.Mx, M.bd, "rgba(37,99,235,.10)", V.sub("M", "x"), x, y1 - H(r.Mx) - 6) + D(y2, [[xA, 0], [xB, -r.My], [xC, 0]], r.My, M.tg, "rgba(99,102,241,.10)", V.sub("M", "y"), x, y2 + H(r.My) + 17) + bd(V, 0, y3, [[xB, 0], [xB, -r.M], [xD, -r.M], [xD, 0]], 40 / r.M, "#c46a10", { f: "rgba(230,130,30,.12)", keo: 6 }) + V.L(`M${xA - 12} ${y3}H${xB}`, { w: 1.6 }) + T(6, y3 + 5, V.sub("M", "z"), { a: "start", b: 1, i: 1 }) + T((xB + xD) / 2, y3 + 26, vs(r.M), { b: 1, c: "#b85f0c", z: 14, nen: 1 }) + T(352, 261, "đơn vị N·mm; " + V.sub("M", "z") + "\u00a0vẽ theo tỉ lệ riêng", { a: "end", z: 14 });
          }
          if (b === 4) {
            const q = Math.min(1.1, 74 / r.dC), y = 104, R = r.dC / 2 * q * 1.6, e = Math.min(.92, 1);
            return truc(V, m, 36, y, [[R * .85, 60], [R * 1.25, 10], [R, 110], [R * .85, 56], [R * .72, 58]]) + rt(V, 118, y, 80, Math.max(10, R * .5)) + V.do(172, y - R, 172, y + R, "", m) + T(214, y - R - 10, "B", { b: 1 }) + T(180, 208, `cần tối thiểu ${vs(r.dB, 2)} mm`, {}) + T(180, 232, `rãnh then: thêm 7% thành ${vs(r.dT, 2)} mm`, {}) + T(180, 258, `chọn tiêu chuẩn ${goc(r.dC)} mm`, { b: 1, c: M.green });
          }
          // mỏi
          const x = 78, y = 82, R = Math.min(58, 18 + v.D * .6), a = 1.8 * t, rd = v.ks === 2 ? R - 13 : R, sx = rd * Math.cos(a - PI / 2), sy = rd * Math.sin(a - PI / 2), am = 40 * Math.min(1, r.sb / 60 + .25), gx = 170, gy = 82;
          return V.C(x, y, R, { f: m.gach, w: 1.6 }) + (v.ks === 2 ? V.G(x, y, a * 180 / PI, V.R(-8, -R - 1, 16, 14, { f: "#fff", w: 1.3 })) : "") + V.L(`M${x - R - 14} ${y}h${2 * R + 28}`, { w: 1, d: "8 3 2 3" }) + V.C(x + sx, y + sy, 7, { f: sy > 0 ? M.red : M.blue, w: 1.4 }) + V.L(`M${gx} ${gy}H350M${gx} 30V134`, { w: 1.2 }) + V.L("M" + Array.from({ length: 91 }, (_, i) => V.S([gx + i * 2, gy + am * Math.sin(a - PI / 2 - (90 - i) / 9) * -1])).join("L"), { s: M.blue, w: 2.4 }) + V.C(gx + 180, gy - am * Math.sin(a - PI / 2), 5, { f: sy > 0 ? M.red : M.blue }) + T(gx + 6, 26, "bị kéo", { a: "start", z: 14, c: M.red }) + T(gx + 6, 146, "bị nén", { a: "start", z: 14, c: M.blue }) + T(x, 168, `σ ≈ ±${vs(r.sb, 1)} N/mm²`, { b: 1, z: 14 })
            + V.R(30, 192, 300, 22, { f: "#eef2f8", w: 1.2, r: 4 }) + V.R(30, 192, V.f(Math.min(300, r.ns * 30)), 22, { f: r.ns < 1.5 ? "#f0b5b0" : r.ns < 2.5 ? "#f5d79a" : "#a9dcbc", w: 1.2, r: 4 }) + V.L("M75 186v34M105 186v34", { s: M.ink, w: 1.6, d: "4 3" }) + T(75, 234, "1,5", { z: 14 }) + T(107, 234, "2,5", { z: 14 }) + T(180, 260, `hệ số an toàn khi uốn: ${r.ns > 99 ? "rất lớn" : "≈ " + vs(r.ns, 1)}`, { b: 1, c: r.ns < 1.5 ? M.red : M.ink });
        }, { tuDo: 1 });
      },
      buoc: [
        { ten: "Ba loại trục", keo: ["kieu"], bai: String.raw`Trục đỡ các chi tiết quay. Hỏi một câu: **trục có truyền mômen xoắn không?**

- Không: **trục tâm**. Chỉ chịu **uốn**. Có thể đứng yên hoặc quay cùng bánh.
- Có: **trục truyền**. Chịu **uốn và xoắn** cùng lúc.

Kéo thanh để xem từng loại.`, hoi: ["Trục trong hộp số ô tô là loại nào?", ["Trục truyền", 1, "Đúng. Nó truyền mômen từ bánh răng này sang bánh răng khác."], ["Trục tâm", 0, "Trục tâm không truyền mômen xoắn."]], so: v => [`\\text{${v.kieu === 2 ? "uốn + xoắn" : "chỉ uốn}\\;(M_z=0)\\text{"}}`] },
        { ten: "Tính sơ bộ", keo: ["N", "n", "C"], bai: String.raw`Lúc đầu chưa biết bánh răng, ổ đặt ở đâu nên chưa tính được uốn. Ta chỉ dựa vào **xoắn** để ước lượng:

$$d\ge C\,\sqrt[3]{\frac Nn}$$

$C=100\div130$ với thép tốt ($[\tau]=30\div35$), $C=150\div170$ khi lấy ứng suất thấp cho an toàn. Tính đúng theo $C=\sqrt[3]{9{,}55\cdot10^6/(0{,}2[\tau])}$ thì được $C\approx111\div117$ và $C\approx134\div168$; các khoảng trên là số làm tròn của giáo trình.

Trục quay càng **chậm** càng phải **to**, vì cùng công suất thì mômen lớn hơn.`, hoi: ["Trong hộp giảm tốc, trục nào to nhất?", ["Trục vào, quay nhanh", 0, "Quay nhanh thì mômen nhỏ."], ["Trục ra, quay chậm", 1, "Đúng. $M_z=9\\,550\\,000\\,N/n$, $n$ nhỏ thì $M_z$ lớn."]], so: (v, r) => [`M_z=\\frac{9\\,550\\,000\\cdot ${d2(v.N, 1)}}{${v.n}}${eq(r.M)}${kk(r.M)}\\;\\text{N·mm}`, `d\\ge ${v.C}\\sqrt[3]{\\frac{${d2(v.N, 1)}}{${v.n}}}\\approx${d2(r.so, 2)}\\;\\text{mm}\\;\\Rightarrow\\;\\text{chọn}\\;${chonT(r.so)}\\;\\text{mm}`] },
        { ten: "Phản lực", keo: ["a", "b", "d"], bai: String.raw`Bánh răng trụ răng thẳng đường kính $d$ nhận mômen $M_z$, sinh ra hai lực vuông góc nhau:

$$P=\frac{2M_z}{d}\qquad P_r=P\operatorname{tg}20^\circ$$

Vì hai lực vuông góc nên tính **hai lần riêng**:

- Mặt phẳng đứng: lực hướng tâm $P_r$.
- Mặt phẳng ngang: lực vòng $P$.

Mỗi lần là một dầm kê trên hai gối A, C. Lấy mômen quanh C rồi cân bằng lực:

$$Y_A=\frac{P_r\cdot BC}{AC}\qquad Y_C=P_r-Y_A$$

Gối **gần** lực hơn thì chịu nhiều hơn. Luôn tự kiểm tra lại: $Y_A+Y_C=P_r$ và tổng mômen quanh A bằng 0.`, hoi: ["Bánh răng đặt chính giữa hai ổ thì sao?", ["Hai ổ chịu bằng nhau", 1, "Đúng. Mỗi ổ chịu một nửa."], ["Ổ bên đầu ra chịu nhiều hơn", 0, "Khoảng cách bằng nhau thì phản lực bằng nhau."]], so: (v, r) => { const T = r.YA + r.YC, l = v.a + v.b, k = Web.duSo({ M: [r.M, 0], P: [r.P, kg(r.P)], Pr: [r.Pr, kg(r.Pr)], YA: [r.YA, kg(r.YA)], YC: [r.YC, kg(r.YC)], XA: [r.XA, kg(r.XA)], XC: [r.XC, kg(r.XC)], T: [T, kg(T)] }, [["T", q => q.YA + q.YC], ["YC", q => q.Pr - q.YA], ["XC", q => q.P - q.XA], ["YA", q => q.Pr * v.b / l], ["XA", q => q.P * v.b / l], ["Pr", q => q.P * Math.tan(20 * PI / 180)], ["P", q => 2 * q.M / v.d]]); return [`P=\\frac{2\\cdot ${k1(r.M, k.M)}}{${v.d}}\\approx${k1(r.P, k.P)}\\;\\text{N},\\quad P_r=P\\operatorname{tg}20^\\circ\\approx${k1(r.Pr, k.Pr)}\\;\\text{N}`, `Y_A=\\frac{${k1(r.Pr, k.Pr)}\\cdot ${v.b}}{${v.a + v.b}}\\approx${k1(r.YA, k.YA)}\\;\\text{N},\\quad Y_C=P_r-Y_A\\approx${k1(r.YC, k.YC)}\\;\\text{N}`, `X_A=\\frac{${k1(r.P, k.P)}\\cdot ${v.b}}{${v.a + v.b}}\\approx${k1(r.XA, k.XA)}\\;\\text{N},\\quad X_C=P-X_A\\approx${k1(r.XC, k.XC)}\\;\\text{N}`, `\\text{Kiểm tra: }Y_A+Y_C\\approx${k1(r.YA, k.YA)}+${k1(r.YC, k.YC)}\\approx${k1(T, k.T)}\\;(=P_r),\\quad\\Sigma M_A=Y_C\\cdot AC-P_r\\cdot AB=0`]; } },
        { ten: "Biểu đồ mômen", keo: ["a", "b", "d"], bai: String.raw`Vẽ ba biểu đồ, xếp thẳng hàng với trục:

- $M_x$, $M_y$: hình **tam giác**, đỉnh ở bánh răng B. Tại B có lực tập trung nên biểu đồ **gãy khúc**; tại gối A, C mômen uốn bằng 0.
- $M_z$: hình **chữ nhật**, từ bánh răng B đến đầu ra D. Biểu đồ **nhảy bậc** tại B và D, nơi mômen xoắn vào và ra.

$$M_x=Y_A\cdot AB\qquad M_y=X_A\cdot AB$$

$$M_u=\sqrt{M_x^2+M_y^2}$$

$M_u$ là mômen uốn tổng của hai mặt phẳng. Hình vẽ theo dấu của hình 12.10b: $M_y$ nằm phía dưới vì lực $P$ (nhìn từ trên) ngược phía với $P_r$; $M_z$ vẽ phía dưới theo quy ước chiều xoắn. Khi gộp chỉ dùng trị số. Tại B mômen uốn lớn nhất và có cả mômen xoắn nên B là **mặt cắt nguy hiểm** cần tính. Đoạn C–D chỉ còn xoắn nhưng đường kính ở đó có thể nhỏ hơn hoặc có rãnh then, nên vẫn phải kiểm tra.`, hoi: ["Đoạn từ A đến B có mômen xoắn không?", ["Không", 1, "Đúng. Mômen vào ở B rồi đi ra D, không đi qua A."], ["Có", 0, "Gối A chỉ đỡ, không lấy mômen."]], so: (v, r) => { const k = Web.duSo({ YA: [r.YA, kg(r.YA)], XA: [r.XA, kg(r.XA)], Mx: [r.Mx, kg(r.Mx)], My: [r.My, kg(r.My)], Mu: [r.Mu, kg(r.Mu)] }, [["Mu", q => Math.hypot(q.Mx, q.My)], ["Mx", q => q.YA * v.a], ["My", q => q.XA * v.a]]); return [`M_x=${k1(r.YA, k.YA)}\\cdot ${v.a}\\approx${k1(r.Mx, k.Mx)}\\;\\text{N·mm}`, `M_y=${k1(r.XA, k.XA)}\\cdot ${v.a}\\approx${k1(r.My, k.My)}\\;\\text{N·mm}`, `M_u=\\sqrt{${k1(r.Mx, k.Mx)}^2+${k1(r.My, k.My)}^2}\\approx${k1(r.Mu, k.Mu)}\\;\\text{N·mm}`, `M_z${eq(r.M)}${kk(r.M)}\\;\\text{N·mm}`]; } },
        { ten: "Đường kính trục", keo: ["vl", "N", "n"], bai: String.raw`Gộp ba mômen thành một **mômen tương đương** (thuyết bền 4):

$$M_\text{tđ}=\sqrt{M_x^2+M_y^2+0{,}75M_z^2}$$

$$d\ge\sqrt[3]{\frac{M_\text{tđ}}{0{,}1\,[\sigma]_u}}$$

Kết quả là đường kính **nhỏ nhất** phải có. Chỗ có rãnh then: tăng thêm **7%**. Cuối cùng chọn số tiêu chuẩn **không nhỏ hơn** số vừa tính.

Mẹo nhớ hệ số: **uốn 0,1, xoắn 0,2**.`, hoi: ["Tính ra $d\\ge36{,}4$ mm, chỗ đó có rãnh then. Lấy bao nhiêu?", ["38 mm", 0, "$36{,}4\\cdot1{,}07\\approx38{,}95$ mm, lớn hơn 38 mm nên 38 mm không đủ."], ["40 mm", 1, "Đúng. Cần ít nhất $38{,}95$ mm, số tiêu chuẩn kế tiếp là 40 mm."]], so: (v, r) => { const k = Web.duSo({ M: [r.Mt, 0], dB: [r.dB, 3], dT: [r.dT, 3] }, [["dT", q => q.dB * 1.07], ["dB", q => can3(q.M / (.1 * r.s))]]); return [`M_\\text{tđ}=\\sqrt{M_x^2+M_y^2+0{,}75M_z^2}\\approx${k1(r.Mt, k.M)}\\;\\text{N·mm}`, `d_B\\ge\\sqrt[3]{\\frac{${k1(r.Mt, k.M)}}{0{,}1\\cdot ${r.s}}}\\approx${d2(r.dB, k.dB)}\\;\\text{mm}`, `\\text{rãnh then: }${d2(r.dB, k.dB)}\\cdot1{,}07\\approx${d2(r.dT, k.dT)}\\;\\Rightarrow\\;\\text{chọn}\\;d_B=${chonT(r.dT)}\\;\\text{mm}`]; } },
        { ten: "Vì sao trục gãy mỏi", keo: ["D", "ks"], bai: String.raw`Lực đứng yên nhưng trục **quay**. Một điểm trên mặt trục lúc ở dưới bị **kéo**, lúc ở trên bị **nén**. Mỗi vòng quay là một lần đổi chiều ứng suất, như bẻ qua bẻ lại cọng kẽm: đó là ứng suất **thay đổi đối xứng**.

Ở rãnh then, chỗ đổi bậc, dòng ứng suất bị dồn lại nên ứng suất **cục bộ** ở đáy rãnh, góc lượn lớn hơn nhiều so với ứng suất danh nghĩa $M_u/W_x$. Giáo trình kể đến điều này bằng **hệ số tập trung ứng suất** $k_\sigma$. Vì vậy vết nứt mỏi thường bắt đầu ở đó, dù tiết diện ở đó chưa chắc là nhỏ nhất.

$$n_\sigma=\frac{\sigma_{-1}}{\dfrac{k_\sigma}{\varepsilon_\sigma}\,\sigma_\text{bđ}}\qquad\sigma_\text{bđ}=\frac{M_u}{W_x}$$

$W_x$ là mômen chống uốn của mặt cắt: mặt cắt tròn đặc lấy $W_x\approx0{,}1d^3$; mặt cắt **có rãnh then** tra $W_x$ ở **bảng 12.2** (ví dụ 12.1: $d=40$ mm, $W_x=5\,510$ mm³).

Ở đây lấy thép C45: $\sigma_{-1}=240$ N/mm²; $\varepsilon_\sigma$ theo bảng 12.4; $k_\sigma$ theo bảng 12.3 (cột 500 N/mm² như ví dụ 12.1; hai mức góc lượn cùng $D/d=2{,}5$). $n_\sigma$ nhỏ hơn $[n]=1{,}5\div2{,}5$ là **không thỏa** điều kiện bền mỏi.

Muốn bền: lượn góc to, bề mặt nhẵn.`, hoi: ["Cách đơn giản để trục bậc bớt nguy cơ gãy mỏi ở chỗ chuyển bậc?", ["Lượn góc chuyển bậc to hơn", 1, "Đúng. Cùng $D/d=2{,}5$, tăng $r/D$ từ 0,02 lên 0,10 thì $k_\\sigma$ giảm từ 2,42 xuống 1,58 (bảng 12.3)."], ["Đổi sang thép hợp kim", 0, "Đắt hơn. Theo bảng 12.3, thép bền hơn thường có $k_\\sigma$ lớn hơn, tức nhạy với ứng suất tập trung hơn."]], so: (v, r) => { const k = Web.duSo({ Mu: [r.Mu, kg(r.Mu)], W: [r.W, kg(r.W)], sb: [r.sb, kg(r.sb)], eps: [r.eps, 3], ns: [r.ns, kg(r.ns)] }, [["ns", q => 240 / (r.ks / q.eps * q.sb)], ["sb", q => q.Mu / (v.ks === 2 ? q.W : .1 * v.D ** 3)]]); return { ct: [...(v.ks === 2 ? [`W_x${r.Wtra ? "=" : "\\approx"}${k1(r.W, k.W)}\\;\\text{mm}^3\\;(\\text{${r.Wtra ? "bảng" : "nội suy bảng"} 12.2, có rãnh then})`, `\\sigma_\\text{bđ}=\\frac{M_u}{W_x}=\\frac{${k1(r.Mu, k.Mu)}}{${k1(r.W, k.W)}}\\approx${k1(r.sb, k.sb)}\\;\\text{N/mm}^2`] : [`\\sigma_\\text{bđ}=\\frac{M_u}{0{,}1d^3}=\\frac{${k1(r.Mu, k.Mu)}}{0{,}1\\cdot ${v.D}^3}\\approx${k1(r.sb, k.sb)}\\;\\text{N/mm}^2`]), `\\varepsilon_\\sigma\\approx${d2(r.eps, k.eps)}\\;(d=${v.D}\\;\\text{mm},\\;\\text{bảng 12.4})`, v.ks ? `k_\\sigma=${d2(r.ks)}\\;(\\text{bảng 12.3${v.ks % 2 ? `: }D/d=2{,}5,\\;r/D=${v.ks === 1 ? "0{,}10" : "0{,}02"}` : ", rãnh then}"})` : `k_\\sigma=1\\;(\\text{trục trơn, không có chỗ tập trung ứng suất})`, `n_\\sigma=\\frac{240}{\\frac{${d2(r.ks)}}{${d2(r.eps, k.eps)}}\\cdot ${k1(r.sb, k.sb)}}\\approx${k1(r.ns, k.ns)}${r.ns < 1.5 ? "<1{,}5:\\;\\text{không thỏa}" : ""}`], xau: r.ns < 1.5 }; } },
      ],
    },
    gt: String.raw`## 12.1. Khái niệm chung

**Trục** là một chi tiết máy có nhiệm vụ truyền tải từ một vị trí này đến một vị trí khác. Tải được truyền đến trục là các lực tiếp tuyến, lực pháp tuyến và mômen xoắn được tạo ra khi trục đỡ các chi tiết máy quay trên nó.

### 12.1.1. Phân loại

Trục có thể phân loại theo nhiều cách.

#### a. Theo đặc điểm chịu tải trọng: trục tâm và trục truyền

**Trục tâm** là trục chỉ đỡ các chi tiết quay trên nó, không truyền mômen xoắn. Trục tâm có thể quay hay không quay theo chi tiết, ví dụ: trục xe goòng, trục mang các bánh của các toa xe của tàu hỏa… Điều kiện làm việc của các trục này là chịu **uốn**.

[12.1a] Trục tâm không quay (ròng rọc đã cắt một phần để thấy trục)
[12.1b] Trục tâm quay (bộ bánh xe lửa)

**Trục truyền**: ngoài tác dụng đỡ các chi tiết quay, còn truyền mômen xoắn. Ví dụ: trục truyền lực, trục truyền trong hộp giảm tốc, trục mang tay quay… Điều kiện làm việc của các loại trục này chủ yếu chịu **uốn và xoắn đồng thời**, ngoài ra trục còn chịu lực đẩy dọc trục.

[12.2] Trục truyền

#### b. Theo hình dáng đường tâm: trục thẳng và trục khuỷu

- **Trục thẳng** là trục có đường tâm nằm trên đường thẳng (hình 12.3a, b).
- **Trục khuỷu** là trục có đường tâm không nằm trên một đường thẳng (hình 12.3c).

[12.3] Các dạng trục

Trong phạm vi của giáo trình này chỉ nghiên cứu trục truyền, trục thẳng, gọi tắt là trục.

#### c. Theo cấu tạo: trục đặc, trục rỗng, trục trơn và trục bậc

**Trục trơn** là trục có mặt cắt không thay đổi suốt chiều dài, còn **trục bậc** là trục có mặt cắt thay đổi (hình 12.3a, b). Trục trơn dễ chế tạo nhưng không phù hợp với tình hình phân bố tải trọng trên suốt chiều dài trục, lắp ghép cũng không thuận tiện, khó đảm bảo yêu cầu kỹ thuật cho các chi tiết lắp trên trục nên ít được dùng.

Đa số các trường hợp là trục bậc vì nó khắc phục các nhược điểm của trục trơn. Kết cấu trục được quyết định trên cơ sở:

- Trị số và tình hình phân bố lực trên trục.
- Tình hình gia công và lắp ghép.
- Sự phân bố các chi tiết trên trục và cách cố định chúng.
- Phương pháp gia công và nhiệt luyện.

Trục bậc gồm: **đầu trục, ngõng trục, thân trục**. Đường kính các vị trí lắp được chọn theo tiêu chuẩn TCVN.

[12.4] Các vị trí lắp chi tiết quay trên trục bậc
[12.4*] Cùng loại trục đó, tháo rời từng chi tiết

Khi định đường kính các bậc trục phải đảm bảo việc lắp ghép các chi tiết dễ dàng. Tại các tiết diện lắp **ổ lăn** phải lấy bằng đường kính trong của ổ lăn tiêu chuẩn theo dãy số sau:

**15, 17, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100 (mm)**

Tại các tiết diện lắp bánh răng, bánh vít, bánh đai, đĩa xích và khớp nối cũng cần lấy theo các giá trị tiêu chuẩn sau:

**10; 10,5; 11; 11,5; 12; 13; 14; 15; 16; 17; 18; 19; 20; 21; 22; 24; 25; 26; 28; 30; 32; 34; 36; 38; 40; 42; 45; 48; 50; 52; 55; 60; 63; 65; 70; 80; 85; 95; 100; 105; 110; 120; 125; 130; 140; 150; 160 (mm)**

Để cố định các chi tiết máy trên trục thường dùng đai trục (gờ trục), đai ốc hãm, vòng chắn (hình 12.5).

[12.5] Chi tiết cố định các chi tiết máy trên trục

## 12.2. Vật liệu chế tạo trục

Vật liệu chế tạo trục cần đủ độ bền, độ cứng, ít nhạy với ứng suất tập trung, dễ gia công nhiệt luyện, chịu được mài mòn. Vì vậy vật liệu làm trục phải là thép cacbon, thép hợp kim, trong một số trường hợp còn dùng gang chất lượng tốt.

| Vật liệu | Dùng cho | Nhiệt luyện, độ cứng |
| Thép C45 | các trục quan trọng như trục trong hộp giảm tốc, hộp chạy dao; là vật liệu thường dùng nhất | tôi cải thiện, HB = 180 ÷ 240 |
| Thép CT5 | trục chịu ứng suất nhỏ | không nhiệt luyện |
| Thép 40X | trục quan trọng chịu tải trọng lớn, trong các máy quan trọng | tôi cải thiện, HB = 210 ÷ 280; chỗ cần chịu mòn thì tôi bề mặt |
| Thép 20X | trục tải trọng nhỏ, quay nhanh, thường lắp ổ trượt | hóa nhiệt luyện bề mặt ngõng trục để chịu mòn |

**Ghi chú của web:** bản in (trang 160) ghi thép 40X "thường được tôi bề mặt và có thể đạt độ cứng bề mặt HB = 210 ÷ 280". Web ghi "tôi cải thiện, HB = 210 ÷ 280; chỗ cần chịu mòn thì tôi bề mặt", vì độ cứng HB = 210 ÷ 280 ứng với thép 40X tôi cải thiện, còn tôi bề mặt cho độ cứng bề mặt cao hơn nhiều. Số tham khảo: tôi cải thiện HB = 235 ÷ 262 (tiết diện nhỏ hơn: 269 ÷ 302); tôi cao tần (ТВЧ) bề mặt đạt khoảng HRC 45 ÷ 55 (sổ tay thép 40Х; thép tương đương 41Cr4 của Ovako ghi tối thiểu HRC 52).

Trong chế tạo trục nên hạn chế dùng thép hợp kim vì giá thành cao và **rất nhạy với tập trung ứng suất**. Tuy vậy dùng thép hợp kim khi yêu cầu kích thước trục nhỏ gọn, giảm trọng lượng và cần chịu tải trọng lớn.

Phôi chế tạo bằng phương pháp gia công áp lực. Trường hợp không quan trọng dùng gang: ít nhạy với ứng suất tập trung, có khả năng giảm chấn động, giá thành hạ hơn so với thép.

## 12.3. Các dạng hỏng của trục

### 12.3.1. Trục gãy

Trục thường bị gãy do **mỏi** dưới tác dụng của mômen uốn và mômen xoắn, thường bắt đầu tại nơi có bề mặt chuyển tiếp gây **tập trung ứng suất** (hình 12.6). Ứng suất phát sinh trong trục là ứng suất biến đổi tuần hoàn, vì vậy sau một thời gian làm việc xuất hiện vết nứt vì mỏi từ chỗ tập trung ứng suất như rãnh then, lỗ khoan, chỗ lắp ghép có độ dôi, tiết diện chuyển tiếp… Vết nứt này phát triển dần dần, tới một lúc nào đó làm cho trục gãy.

[12.6] Các kiểu trục gãy

::note Ghi chú của web: Đọc mặt gãy
Mặt gãy do mỏi (hình 12.6a) có hai vùng. Vùng **nhẵn có vân hình cung** là nơi vết nứt lan từ từ, các vân quây quanh điểm bắt đầu nứt, ở đây là góc rãnh then. Vùng **sần sùi** là phần cuối cùng còn lại, gãy đột ngột.
::

### 12.3.2. Trục bị biến dạng do uốn và xoắn khi làm việc

Nếu trục không đủ độ cứng thì bị biến dạng nhiều, làm cho các chi tiết máy lắp trên trục không làm việc được bình thường. Ngoài ra khi làm việc ngõng trục còn bị **mòn**.

Khi tính toán thiết kế đường kính trục, ngoài việc đảm bảo điều kiện bền uốn và xoắn, người ta còn dùng các biện pháp sau để tăng sức bền cho trục:

- **Giảm ứng suất tập trung** ở vị trí có mặt cắt thay đổi đột ngột, vị trí lắp ghép có độ dôi: tăng góc lượn, dùng dao phay đĩa làm giảm chiều sâu đoạn cuối của rãnh then (hình 12.7a, b).
- **Bề mặt gia công nhẵn**, vì thực tế chứng tỏ rằng vết nứt vì mỏi phát triển ở bề mặt trục ít nhẵn nhất. Cần lắp ghép chính xác, tránh xuất hiện các vết nứt trên bề mặt.
- **Tăng độ cứng vững** cho trục.
- **Chọn vật liệu và chế độ nhiệt luyện** thích hợp, ví dụ để trục chịu mài mòn tốt khi lắp trên ổ trượt thì sau khi tôi phải ram, độ rắn bề mặt của thép cacbon đạt HRC 40 ÷ 50.

[12.7] Các biện pháp làm giảm ứng suất tập trung

## 12.4. Tính toán trục

Tính toán trục là xác định kích thước và kết cấu trục theo trình tự 3 bước:

- **Tính sơ bộ**: đưa ra một đường kính chung cho tất cả các đoạn trục để tham chiếu, lựa chọn các hệ số.
- **Tính gần đúng**: tính đường kính cụ thể tại các vị trí mặt cắt nguy hiểm theo điều kiện bền.
- **Tính hệ số an toàn**: kiểm tra đường kính tại các vị trí đảm bảo an toàn.

### 12.4.1. Tính sơ bộ

Trục chịu uốn và xoắn đồng thời, nhưng vì chưa biết vị trí các điểm đặt lực nên phải tính sơ bộ theo xoắn hay theo kinh nghiệm. Xuất phát từ điều kiện bền về xoắn, tính được đường kính đoạn trục bị xoắn theo $M_z$:

$$d\ge\sqrt[3]{\frac{16M_z}{\pi[\tau]}}\approx\sqrt[3]{\frac{M_z}{0{,}2[\tau]}}\tag{12.1}$$

**Ghi chú của web:** bản in ghi $d\ge10\sqrt[3]{\dfrac{M_z}{\pi[\tau]}}$; web sửa thành công thức trên vì điều kiện bền xoắn là $\tau=\dfrac{16M_z}{\pi d^3}\le[\tau]$. Công thức bản in cho $d$ lớn gấp khoảng 4 lần; câu trắc nghiệm 6 của bản in cũng dùng $\sqrt[3]{M_z/0{,}2[\tau]}$.

Đường kính đoạn trục bị xoắn theo công suất $N$ và tốc độ quay $n$:

$$d\ge C\sqrt[3]{\frac Nn}\tag{12.2}$$

- $d$: đường kính đoạn trục bị xoắn (mm); $M_z$: mômen xoắn trục (N·mm).
- $N$: công suất của trục (kW); $n$: tốc độ quay của trục (vòng/phút).
- $[\tau]$: ứng suất tiếp cho phép (N/mm²).
- $C$: hệ số tính toán phụ thuộc vào $[\tau]$. Nếu $[\tau]=30\div35$ N/mm², chọn $C=130\div100$. Nếu $[\tau]=10\div20$ N/mm², chọn $C=170\div150$.

**Ghi chú của web:** tính theo (12.1) và $M_z=9{,}55\cdot10^6N/n$ thì $C=\sqrt[3]{9{,}55\cdot10^6/(0{,}2[\tau])}$: $[\tau]=30\div35$ cho $C\approx117\div111$; $[\tau]=10\div20$ cho $C\approx168\div134$. Các khoảng 130 ÷ 100 và 170 ÷ 150 là số làm tròn của giáo trình.

Sau khi tính $d$ thì chọn theo dãy đường kính tiêu chuẩn ở trên.

### 12.4.2. Tính gần đúng

Khi đã biết sơ đồ tính toán trục thì dùng phương pháp tính gần đúng theo uốn và xoắn đồng thời. Cách tiến hành giống như một bài toán Sức bền vật liệu:

1. Vẽ sơ đồ tính trục, xác định các lực tác dụng lên trục. Phân tích các lực thành hai thành phần nằm trên mặt phẳng đứng và mặt phẳng nằm ngang. Xác định các phản lực ở các ổ trục.
2. Vẽ các biểu đồ nội lực: uốn trong mặt phẳng đứng, uốn trong mặt phẳng ngang và xoắn.
3. Tìm mômen tương đương ở các tiết diện cần tính đường kính trục theo thuyết bền 3 hay thuyết bền 4.

Theo thuyết bền 3:

$$M_\text{tđ}=\sqrt{M_x^2+M_y^2+M_z^2}\tag{12.3}$$

Theo thuyết bền 4:

$$M_\text{tđ}=\sqrt{M_x^2+M_y^2+0{,}75M_z^2}\tag{12.4}$$

Trong đó $M_\text{tđ}$ là mômen tương đương; $M_x$, $M_y$ là mômen uốn trong mặt phẳng đứng và mặt phẳng ngang; $M_z$ là mômen xoắn trục (N·mm). Tính đường kính trục theo công thức:

$$d\ge\sqrt[3]{\frac{M_\text{tđ}}{0{,}1[\sigma]_u}}\tag{12.5}$$

$[\sigma]_u$ là ứng suất uốn cho phép của vật liệu làm trục, chọn theo bảng 12.1. Sau khi xác định đường kính trục ở các vị trí, ta căn cứ vào đó để định kết cấu trục và tính công nghệ của trục.

**Bảng 12.1. Ứng suất cho phép của vật liệu làm trục (N/mm²)**

| Vật liệu | Giới hạn bền $\sigma_b$ | $[\sigma_{+1}]_u$ (tĩnh) | $[\sigma_0]_u$ (mạch động) | $[\sigma_{-1}]_u$ (đối xứng) |
| Thép cacbon | 400 | 130 | 70 | 40 |
| | 500 | 170 | 75 | 45 |
| | 600 | 200 | 96 | 55 |
| | 700 | 230 | 110 | 65 |
| Thép hợp kim | 800 | 270 | 130 | 75 |
| | 1 000 | 330 | 150 | 90 |
| Thép đúc | 400 | 100 | 50 | 30 |
| | 500 | 120 | 70 | 40 |
| Gang xám | 400 | 65 | 35 | 25 |

### 12.4.3. Tính chính xác

Phương pháp này dùng tính đối với các trục quan trọng như trục chính của máy, trục truyền trong hộp giảm tốc… Đường kính trục xác định bằng các công thức (12.1), (12.2) hay (12.5) chưa đảm bảo chắc cho trục làm việc an toàn, vì chưa xét đến nhân tố làm giảm sức bền của trục như ảnh hưởng của tiết diện thay đổi, của đặc tính tải trọng và tính chất vật liệu…

Nội dung tính chính xác trục là kiểm tra an toàn cho trục ở các tiết diện nguy hiểm theo **hệ số an toàn**:

$$n=\frac{n_\sigma n_\tau}{\sqrt{n_\sigma^2+n_\tau^2}}\ge[n]\tag{12.6}$$

Hệ số an toàn chỉ xét riêng về ứng suất uốn:

$$n_\sigma=\frac{\sigma_{-1}}{\dfrac{k_\sigma}{\varepsilon_\sigma}\sigma_\text{bđ}+\psi_\sigma\sigma_\text{tb}}\tag{12.7}$$

Hệ số an toàn chỉ xét riêng về xoắn:

$$n_\tau=\frac{\tau_{-1}}{\dfrac{k_\tau}{\varepsilon_\tau}\tau_\text{bđ}+\psi_\tau\tau_\text{tb}}\tag{12.8}$$

$\sigma_{-1}$, $\tau_{-1}$ là giới hạn mỏi khi uốn và khi xoắn ứng với chu kỳ ứng suất tuần hoàn đối xứng:

- Đối với thép cacbon: $\sigma_{-1}\approx(0{,}4\div0{,}5)\sigma_b$; $\tau_{-1}\approx(0{,}2\div0{,}3)\sigma_b$.
- Đối với thép hợp kim: $\sigma_{-1}\approx0{,}35\sigma_b+120$ N/mm²; $\tau_{-1}\approx0{,}58\sigma_{-1}$.

$\sigma_\text{bđ}$, $\tau_\text{bđ}$ là ứng suất biên độ; $\sigma_\text{tb}$, $\tau_\text{tb}$ là ứng suất trung bình phát sinh do uốn và xoắn (hình 12.8):

$$\sigma_\text{tb}=\frac{\sigma_\text{max}+\sigma_\text{min}}{2};\qquad\sigma_\text{bđ}=\frac{\sigma_\text{max}-\sigma_\text{min}}{2}$$

$$\tau_\text{tb}=\frac{\tau_\text{max}+\tau_\text{min}}{2};\qquad\tau_\text{bđ}=\frac{\tau_\text{max}-\tau_\text{min}}{2}$$

[12.8] Chu kỳ ứng suất thay đổi

$\sigma_\text{max}$, $\sigma_\text{min}$, $\tau_\text{max}$, $\tau_\text{min}$ là trị số ứng suất lớn nhất và nhỏ nhất ở mặt cắt được kiểm nghiệm.

| Trường hợp | Công thức |
| Trục chỉ chịu uốn | $\sigma_\text{max,min}=\pm\dfrac{M_u}{W_x}$; $\sigma_\text{tb}=0$; $\sigma_\text{bđ}=\dfrac{M_u}{W_x}$ |
| Trục chịu uốn và kéo | $\sigma_\text{max,min}=\pm\dfrac{M_u}{W_x}+\dfrac PF$; $\sigma_\text{tb}=\dfrac PF$; $\sigma_\text{bđ}=\dfrac{M_u}{W_x}$ |
| Quay một chiều không liên tục (xoắn mạch động) | $\tau_\text{max}=\dfrac{M_z}{W_0}$; $\tau_\text{bđ}=\tau_\text{tb}=\dfrac{M_z}{2W_0}$ |
| Quay hai chiều (xoắn đổi chiều) | $\tau_\text{max,min}=\pm\dfrac{M_z}{W_0}$; $\tau_\text{tb}=0$; $\tau_\text{bđ}=\dfrac{M_z}{W_0}$ |

**Ghi chú của web:** bản in viết hai dòng uốn với $M_x$; web dùng $M_u=\sqrt{M_x^2+M_y^2}$ là mômen uốn tổng hợp tại mặt cắt (như ví dụ 12.1). Dòng xoắn mạch động bản in ghi $\dfrac{M_x}{2W_0}$, dòng quay hai chiều bản in ghi $\sigma_\text{max,min}=\pm\dfrac{M_x}{W_x}$, hai lần $\tau_\text{bđ}$ và $\dfrac{M_x}{W_x}$; web sửa thành ký hiệu của xoắn $\tau$, $M_z$, $W_0$ và $\tau_\text{tb}=0$.

$W_x$, $W_0$ là mômen chống uốn và chống xoắn của tiết diện. Nếu tiết diện có khoét rãnh then thì $W_x$ và $W_0$ tra theo bảng 12.2.

**Bảng 12.2. Trị số $W_x$ và $W_0$ của mặt cắt có một rãnh then (mm³)**

| $d$ (mm) | $b\times h$ | $W_x$ | $W_0$ | $d$ (mm) | $b\times h$ | $W_x$ | $W_0$ |
| 28 | 8 × 7 | 1 855 | 4 010 | 55 | 18 × 11 | 14 150 | 30 500 |
| 30 | 8 × 7 | 2 320 | 4 970 | 60 | 18 × 11 | 18 760 | 40 000 |
| 32 | 10 × 8 | 2 730 | 5 940 | 65 | 18 × 11 | 24 300 | 51 200 |
| 35 | 10 × 8 | 3 660 | 7 870 | 70 | 20 × 12 | 30 200 | 63 800 |
| 36 | 10 × 8 | 4 010 | 8 590 | 75 | 20 × 12 | 37 600 | 79 000 |
| 38 | 12 × 8 | 4 660 | 10 040 | 80 | 24 × 14 | 44 700 | 95 000 |
| 40 | 12 × 8 | 5 510 | 11 790 | 85 | 24 × 14 | 54 300 | 114 600 |
| 42 | 12 × 8 | 6 450 | 13 720 | 90 | 24 × 14 | 65 100 | 136 700 |
| 45 | 14 × 9 | 7 800 | 16 740 | 95 | 28 × 16 | 75 300 | 159 400 |
| 48 | 14 × 9 | 9 620 | 20 500 | 100 | 28 × 16 | 88 700 | 186 900 |
| 50 | 16 × 10 | 10 650 | 22 900 | | | | |

**Ghi chú của web:** một số ô bản in ghi khác: $d=30$: $W_0=4\,070$; $d=36$: $W_0=5\,890$; $d=40$: $W_x=5\,150$; $d=55$: $W_0=30\,800$; $d=85$: $W_0=144\,600$. Web sửa thành số trong bảng vì với một rãnh then luôn có $W_0-W_x=\dfrac{\pi d^3}{32}$. Cột $b\times h$ bản in chỉ ghi ở các dòng $d$ bằng 28; 32; 36; 42; 48; 55; 65; 75; 90 mm, web điền ô để trống bằng cỡ của dòng gần nhất phía trên. Sáu dòng web ghi khác bản in: $d=36$ bản in $12\times8$, web $10\times8$; $d=42$: $14\times9$, web $12\times8$; $d=48$: $16\times10$, web $14\times9$; $d=65$: bản in "20x22" (in hỏng), web $18\times11$; $d=75$: $24\times14$, web $20\times12$; $d=90$: bản in "28x10" (in hỏng), web $24\times14$. Lý do: tính lại $W_x=\dfrac{\pi d^3}{32}-\dfrac{b\,t\,(d-t)^2}{2d}$ với $t=h/2$ thì $W_x$, $W_0$ trong bảng khớp cỡ web ghi (lệch dưới 0,2%), còn với cỡ bản in (hai ô in hỏng đọc là $20\times12$ và $28\times16$) thì $W_x$ lệch 2,3 ÷ 3,8%. Năm cỡ đầu cũng đúng là cỡ then của bảng 6.1 cho đường kính đó; với $d=90$ mm, $24\times14$ là cỡ theo tiêu chuẩn cũ ГОСТ 8788-58 (tiêu chuẩn ГОСТ 23360-78 sau này dùng $25\times14$).

$k_\sigma$, $k_\tau$ là hệ số tập trung ứng suất thực tế khi uốn và xoắn, tùy theo sự thay đổi tiết diện của trục, chọn theo bảng 12.3.

[12.9] Hình dạng chỗ tập trung ứng suất

**Bảng 12.3. Trị số hệ số $k_\sigma$, $k_\tau$ theo giới hạn bền của trục (N/mm²)**

| Chỗ tập trung | $r/D$ | $k_\sigma$: 500 | 800 | 1 000 | $k_\tau$: 500 | 800 | 1 000 |
| Góc lượn, $D/d=1{,}2$ | 0,02 | 2,00 | 2,24 | 2,47 | 1,40 | 1,52 | 1,62 |
| | 0,05 | 1,64 | 1,70 | 1,75 | 1,25 | 1,28 | 1,30 |
| | 0,10 | 1,37 | 1,42 | 1,45 | 1,12 | 1,16 | 1,18 |
| Góc lượn, $D/d=1{,}25$ | 0,02 | 2,12 | 2,68 | 3,10 | 1,65 | 1,73 | 1,80 |
| | 0,05 | 1,81 | 1,97 | 2,10 | 1,40 | 1,45 | 1,48 |
| | 0,10 | 1,47 | 1,54 | 1,60 | 1,20 | 1,27 | 1,32 |
| Góc lượn, $D/d=2{,}5$ | 0,02 | 2,42 | – | – | 1,76 | 1,97 | 2,14 |
| | 0,05 | 1,91 | 2,06 | 2,20 | 1,48 | 1,56 | 1,62 |
| | 0,10 | 1,58 | 1,61 | 1,57 | 1,24 | 1,32 | 1,38 |
| Rãnh then | | 1,50 | 1,80 | 2,00 | 1,40 | 1,70 | 1,90 |

**Ghi chú của web:** hàng $D/d=2{,}5$, $r/D=0{,}10$ ghi $k_\sigma$ = 1,58; 1,61; 1,57, tức giảm khi $\sigma_b$ tăng từ 800 lên 1 000, ngược với mọi hàng khác. Số 1,57 có thể in nhầm, nên kiểm lại khi dùng.

$\varepsilon_\sigma$, $\varepsilon_\tau$ là hệ số kích thước tuyệt đối ảnh hưởng đến giới hạn bền mỏi, bảng 12.4.

**Bảng 12.4. Trị số hệ số kích thước $\varepsilon_\sigma$, $\varepsilon_\tau$**

| Đường kính trục (mm) | 15 | 20 | 30 | 40 | 50 | 70 | 100 | 200 |
| $\varepsilon_\sigma$ của thép cacbon | 0,95 | 0,92 | 0,88 | 0,86 | 0,81 | 0,76 | 0,70 | 0,61 |
| $\varepsilon_\sigma$ của thép hợp kim và $\varepsilon_\tau$ của các loại thép | 0,87 | 0,83 | 0,77 | 0,73 | 0,70 | 0,65 | 0,59 | 0,55 |

$\psi_\sigma$ và $\psi_\tau$ là hệ số đặc trưng tính nhạy của vật liệu đối với chu trình không đối xứng:

- Thép cacbon có $\sigma_b=350\div750$ N/mm²: $\psi_\sigma=0{,}15\div0{,}2$ và $\psi_\tau=0{,}1$.
- Thép hợp kim: $\psi_\sigma=0{,}25$ và $\psi_\tau=0{,}1$.

$[n]$ là hệ số an toàn cho phép, thường chọn $[n]=1{,}5\div2{,}5$, đối với trục đặc biệt quan trọng $[n]>2{,}5\div3$.

### 12.4.4. Ví dụ tính trục

::vd Ví dụ 12.1. Tính trục mang bánh răng
Xác định kích thước của trục theo sơ đồ hình 12.10a. Trục chịu mômen xoắn $M_z=300\,000$ N·mm, lực tác dụng lên cặp bánh răng trụ răng thẳng là lực vòng $P=1\,500$ N, lực hướng tâm $P_r=540$ N. Vật liệu trục là thép C45 có $[\sigma]_u=55$ N/mm². Khi làm việc trục quay một chiều.

[12.10a] Sơ đồ trục và lực (kích thước mm)

**Bước 1. Phản lực.** Tách ra hai mặt phẳng, mỗi mặt phẳng lấy mômen quanh C.

Mặt phẳng đứng:

$$Y_A=\frac{540\cdot50}{150}=180\;\text{N};\qquad Y_C=540-180=360\;\text{N}$$

Mặt phẳng ngang:

$$X_A=\frac{1\,500\cdot50}{150}=500\;\text{N};\qquad X_C=1\,500-500=1\,000\;\text{N}$$

**Bước 2. Biểu đồ nội lực** (hình 12.10b).

$$M_x=180\cdot100=18\,000;\qquad M_y=500\cdot100=50\,000\;\text{N·mm}$$

[12.10b] Sơ đồ tính và biểu đồ nội lực

**Bước 3. Đường kính tại B (lắp bánh răng).** Tại B cả ba mômen đều có mặt.

$$M_\text{tđ}=\sqrt{18\,000^2+50\,000^2+0{,}75\cdot300\,000^2}\approx265\,187\;\text{N·mm}$$

$$d_B\ge\sqrt[3]{\frac{265\,187}{0{,}1\cdot55}}\approx36{,}4\;\text{mm}$$

Tại B có rãnh then nên tăng 7%: $36{,}4\cdot1{,}07\approx38{,}95$ mm. Chọn theo tiêu chuẩn $d_B=40$ mm.

**Bước 4. Các đoạn còn lại.** Tại C và D không có uốn nhưng vẫn còn mômen xoắn $M_z=300\,000$ N·mm:

$$M_\text{tđ}=\sqrt{0{,}75}\cdot300\,000\approx259\,808\;\text{N·mm};\qquad d\ge\sqrt[3]{\frac{259\,808}{0{,}1\cdot55}}\approx36{,}1\;\text{mm}$$

Đầu trục D có rãnh then: $36{,}1\cdot1{,}07\approx38{,}7$ mm, chọn $d_D=40$ mm. Trục phải to dần từ D vào B để lắp được chi tiết, nên lấy $d_C=45$ mm (đường kính trong ổ lăn tiêu chuẩn), $d_B=50$ mm, $d_A=45$ mm để hai ổ giống nhau.

**Ghi chú của web:** bản in chọn $d_A=d_C=30$ mm và $d_D=28$ mm. Các đoạn C, D vẫn chịu $M_z=300\,000$ N·mm nên cần $d\ge36{,}1$ mm; vì vậy web tính lại bước 4 và chọn kết cấu như trên.

[12.11] Kết cấu trục

**Bước 5. Kiểm tra an toàn tại B.** Ta kiểm tra với đường kính tối thiểu 40 mm. Nếu 40 mm đã an toàn thì trục thật 50 mm càng an toàn. Tra bảng 12.2: $W_x=5\,510$ mm³, $W_0=11\,790$ mm³.

Trục quay nên ứng suất uốn thay đổi đối xứng; trục quay một chiều nên ứng suất xoắn thay đổi mạch động:

$$\sigma_\text{bđ}=\frac{\sqrt{18\,000^2+50\,000^2}}{5\,510}\approx9{,}6\;\text{N/mm}^2;\qquad\sigma_\text{tb}=0$$

$$\tau_\text{bđ}=\tau_\text{tb}=\frac{300\,000}{2\cdot11\,790}\approx12{,}7\;\text{N/mm}^2$$

Thép C45 có $\sigma_b=600$ N/mm²: $\sigma_{-1}=0{,}4\cdot600=240$; $\tau_{-1}=0{,}25\cdot600=150$ N/mm². Tra bảng 12.3 và 12.4: $k_\sigma=1{,}5$; $k_\tau=1{,}4$; $\varepsilon_\sigma=0{,}86$; $\varepsilon_\tau=0{,}73$.

$$n_\sigma=\frac{240}{\dfrac{1{,}5}{0{,}86}\cdot9{,}6}\approx14{,}3;\qquad n_\tau=\frac{150}{\dfrac{1{,}4}{0{,}73}\cdot12{,}7+0{,}1\cdot12{,}7}\approx5{,}8$$

$$n=\frac{14{,}3\cdot5{,}8}{\sqrt{14{,}3^2+5{,}8^2}}\approx5{,}4>[n]=1{,}5\div2{,}5$$

Vậy trục đảm bảo an toàn.

**Ghi chú của web:** bản in dùng $W_x=5\,150$ mm³ (số in sai ở bảng 12.2) và ghi $\sigma_\text{bđ}=10$; $\tau_\text{bđ}=12{,}5$; $n_\sigma=13$; $n_\tau=7$; $n=6{,}2$. Web tính lại với $W_x=5\,510$ mm³: $300\,000/23\,580\approx12{,}7$ và $n_\tau\approx5{,}8$; kết luận an toàn không đổi. Bản in còn có câu "thép cacbon có $\sigma_b=300\div700$ N/mm² thì $\psi_\tau=1$", trái với mục trên ($\psi_\tau=0{,}1$) và chính lời giải dùng 0,1, nên web bỏ câu này.
::

## 12.5. Câu hỏi ôn tập

1. Phân biệt về công dụng, điều kiện làm việc, hình dáng của trục tâm, trục truyền. Lấy một số ví dụ thực tế minh họa.
2. Kết cấu của trục phụ thuộc vào yếu tố gì? Vì sao trên thực tế ít dùng trục có đường kính không đổi mà hay dùng trục bậc? Khi làm trục phải chú ý đến những điểm gì trong kết cấu?
3. Nêu các hiện tượng, nguyên nhân làm hỏng trục.
4. Nêu các biện pháp làm tăng sức bền cho trục.
5. Vật liệu chế tạo trục cần có những yêu cầu gì? Tại sao?
6. Trình bày các phương pháp tính toán thiết kế trục, tại sao cần kiểm nghiệm theo hệ số an toàn? Kiểm nghiệm theo hệ số an toàn áp dụng cho các trường hợp nào?

::note Ghi chú của web: chỗ web sửa so với bản in
- Mục 12.2, thép C45: bản in "tôi cải tiến" → "tôi cải thiện". Thép 40X: bản in "tôi bề mặt, HB = 210 ÷ 280" → "tôi cải thiện, HB = 210 ÷ 280", vì tôi bề mặt thì độ cứng phải cao hơn nhiều (khoảng HRC 45 ÷ 55).
- Công thức (12.8): bản in viết $\dfrac{k_\tau}{\varepsilon_\tau}\tau$ (thiếu chỉ số) → $\dfrac{k_\tau}{\varepsilon_\tau}\tau_\text{bđ}$.
- Mục 12.4.3, ứng suất trung bình và biên độ: bản in trỏ "hình 9.5" → hình 12.8.
- Hình 12.10a: bản in ghi bánh răng là C và ổ phải là B, khác lời giải và hình 12.10b → web ghi bánh răng tại B, hai ổ tại A và C.
::`,
    bai: [
      { ten: "Ví dụ 12.1", loai: "Tính trục mang bánh răng", hinh: "12.10a", de: String.raw`Trục chịu $M_z=300\,000$ N·mm từ bánh răng B đến đầu ra D; $P=1\,500$ N; $P_r=540$ N; $AB=100$ mm; $BC=50$ mm; $[\sigma]_u=55$ N/mm². Tính phản lực, mômen và đường kính tại B. (Tự làm lại ví dụ trong giáo trình.)`,
        cau: [["$Y_A$", "N", 180, 0, "Lấy mômen quanh C trong mặt phẳng đứng.", "Y_A=\\frac{540\\cdot50}{150}=180", [[360, "Đó là $Y_C$. Gối A ở xa bánh răng hơn nên chịu ít hơn."]]], ["$X_A$", "N", 500, 0, "Lấy mômen quanh C trong mặt phẳng ngang.", "X_A=\\frac{1\\,500\\cdot50}{150}=500", [[1000, "Đó là $X_C$."]]], ["$M_x$ tại B", "N·mm", 18000, 0, "Phản lực nhân cánh tay đòn.", "M_x=180\\cdot100=18\\,000", []], ["$M_y$ tại B", "N·mm", 50000, 0, "Phản lực nhân cánh tay đòn.", "M_y=500\\cdot100=50\\,000", []], ["$M_\\text{tđ}$ tại B", "N·mm", Math.sqrt(18000 ** 2 + 50000 ** 2 + .75 * 300000 ** 2), 0, "Thuyết bền 4, có hệ số 0,75.", "\\sqrt{18\\,000^2+50\\,000^2+0{,}75\\cdot300\\,000^2}\\approx265\\,187", [[304671, "Em dùng thuyết bền 3 (không có 0,75). Kết quả vẫn an toàn hơn, nhưng ví dụ dùng thuyết bền 4."], [368000, "Phải bình phương, cộng, rồi khai căn."]]], ["$d_B$ nhỏ nhất (chưa tăng 7%)", "mm", Math.cbrt(Math.sqrt(18000 ** 2 + 50000 ** 2 + .75 * 300000 ** 2) / 5.5), 2, "Hệ số uốn là 0,1. Đây là đường kính nhỏ nhất phải có.", "d_B\\ge\\sqrt[3]{\\frac{265\\,187}{0{,}1\\cdot55}}\\approx36{,}397\\;\\text{mm}", [[Math.cbrt(Math.sqrt(18000 ** 2 + 50000 ** 2 + .75 * 300000 ** 2) / 11), "Em dùng 0,2. Số 0,2 là của xoắn, uốn dùng 0,1."], [Math.sqrt(Math.sqrt(18000 ** 2 + 50000 ** 2 + .75 * 300000 ** 2) / 5.5), "Em khai căn bậc hai. Phải khai căn bậc ba."]], [], .01, { gh: "min" }]], ket: "Tăng 7% vì có rãnh then: $36{,}397\\cdot1{,}07\\approx38{,}945$ mm, chọn theo tiêu chuẩn $d_B=40$ mm (không nhỏ hơn số tính được)." },
      { ten: "Bài 12.1", loai: "Lực trên hệ ba trục", hinh: "12.12", de: String.raw`Cặp bánh răng trụ răng thẳng $Z_1=18$, $Z_2=72$, $m=3$ mm. Cặp bánh răng trụ răng nghiêng $Z_3=20$, $Z_4=100$, $m_n=3$ mm, $\beta=9^\circ26'$. Trục I truyền $N_I=4{,}8$ kW, $n_I=1\,460$ vòng/phút. Bỏ qua mất mát, góc ăn khớp 20°. Xác định tốc độ các trục và lực tác dụng lên các bánh răng.<br>**Ghi chú của web:** trong bản in, lời đề nói cặp 1 răng thẳng, cặp 2 răng nghiêng nhưng hình 9.12 vẽ ngược lại; web theo lời đề.`,
        cau: [["$n_\\text{II}$", "vòng/phút", 365, 0, "Chia cho tỉ số răng.", "n_\\text{II}=\\frac{1\\,460\\cdot18}{72}=365", []], ["$n_\\text{III}$", "vòng/phút", 73, 0, "Chia tiếp cho $Z_4/Z_3=5$.", "n_\\text{III}=\\frac{365\\cdot20}{100}=73", []], ["$M_\\text{I}$", "N·mm", 31397, 0, "$M=9\\,550\\,000N/n$.", "M_\\text{I}=\\frac{9\\,550\\,000\\cdot4{,}8}{1\\,460}\\approx31\\,397", []], ["$P_1$ (lực vòng cặp thẳng)", "N", 1162.9, 0, "$d_1=mZ_1=54$ mm.", "P_1=\\frac{2\\cdot31\\,397}{54}\\approx1\\,163", [[581.4, "Quên nhân 2."]]], ["$P_{r1}$", "N", 423.2, 0, "Răng thẳng: $P_r=P\\,\\operatorname{tg}20^\\circ$.", "P_{r1}=1\\,163\\cdot\\operatorname{tg}20^\\circ\\approx423", []], ["$M_\\text{II}$", "N·mm", 125589, 0, "Trục II quay chậm hơn 4 lần nên mômen lớn hơn 4 lần.", "M_\\text{II}=\\frac{9\\,550\\,000\\cdot4{,}8}{365}\\approx125\\,589", []], ["$P_3$ (lực vòng cặp nghiêng)", "N", 4129.7, 0, "$d_3=\\dfrac{m_nZ_3}{\\cos\\beta}=60{,}8$ mm.", "P_3=\\frac{2\\cdot125\\,589}{60{,}82}\\approx4\\,130", [[4186.3, "Đường kính răng nghiêng phải chia cho $\\cos\\beta$."]]], ["$P_{r3}$", "N", 1523.7, 0, "Răng nghiêng: chia thêm $\\cos\\beta$.", "P_{r3}=\\frac{4\\,130\\cdot\\operatorname{tg}20^\\circ}{\\cos9^\\circ26'}\\approx1\\,524", []], ["$P_{a3}$", "N", 686.1, 0, "Lực dọc trục.", "P_{a3}=4\\,130\\cdot\\operatorname{tg}9^\\circ26'\\approx686", []]], ket: "<b>Ghi chú của web:</b> đáp số bản in ghi \"$n_I=365$ v/ph\", có thể in nhầm; 365 vòng/phút là tốc độ trục II ($n_I=1\\,460$ vòng/phút là dữ kiện)." },
      { ten: "Bài 12.2", loai: "Kiểm tra an toàn", hinh: "12.13", de: String.raw`Trục thép C45 ($\sigma_{-1}=240$, $\tau_{-1}=150$ N/mm²) mang bánh răng trụ răng nghiêng $Z=27$, $m_n=4$ mm, $\beta=12^\circ10'$, truyền 10 kW, quay **hai chiều** với $n=1\,460$ vòng/phút. Kiểm tra an toàn tại mặt cắt 1–1 (⌀50, lắp bánh răng) và 2–2 (⌀40, đầu trục). Lấy $k_\sigma=1{,}5$; $k_\tau=1{,}4$; $W_x$, $W_0$, $\varepsilon$ tra bảng.<br>**Ghi chú của web:** đề trên web khác bản in: hình 9.13 bản in ghi các mặt cắt A-A, B-B, C-C, không cho đường kính đầu trục; web đặt mặt cắt 1–1 tại chỗ lắp bánh răng ⌀50, mặt cắt 2–2 tại đầu trục ⌀40 và cho thêm $k_\sigma$, $k_\tau$ để có đáp số.`,
        cau: [["$M_z$", "N·mm", 65411, 0, "$M=9\\,550\\,000N/n$.", "M_z=\\frac{9\\,550\\,000\\cdot10}{1\\,460}\\approx65\\,411", []], ["$P$", "N", 1184.1, 0, "$d=\\dfrac{4\\cdot27}{\\cos12^\\circ10'}=110{,}5$ mm.", "P=\\frac{2\\cdot65\\,411}{110{,}5}\\approx1\\,184", []], ["$P_r$", "N", 440.9, 0, "Răng nghiêng chia $\\cos\\beta$.", "P_r=\\frac{1\\,184\\,\\operatorname{tg}20^\\circ}{\\cos12^\\circ10'}\\approx441", []], ["$P_a$", "N", 255.3, 0, "Lực dọc trục.", "P_a=1\\,184\\,\\operatorname{tg}12^\\circ10'\\approx255", []], ["$M_u$ tại 1–1", "N·mm", 39034, 0, "Ngang: $592{,}05\\cdot57\\approx33\\,747$. Đứng: $220{,}44\\cdot57\\approx12\\,565$, cộng phần do lực dọc trục $\\dfrac{255{,}29\\cdot110{,}48}{4}\\approx7\\,051$, được $\\approx19\\,616$.", "M_u=\\sqrt{33\\,747^2+19\\,616^2}\\approx39\\,034", [[36010, "Em quên mômen do lực dọc trục $P_a$ gây ra."]]], ["$n$ tại 1–1", "", 21.1, 1, "Quay hai chiều: $\\tau_\\text{bđ}=M_z/W_0$, $\\tau_\\text{tb}=0$.", "n_\\sigma=\\frac{240}{\\frac{1{,}5}{0{,}81}\\cdot3{,}67}\\approx35{,}4;\\;n_\\tau=\\frac{150}{\\frac{1{,}4}{0{,}7}\\cdot2{,}86}\\approx26{,}3;\\;n\\approx21{,}1", [], [], .02], ["$n$ tại 2–2", "", 14.1, 1, "Ở đầu trục chỉ có xoắn nên $n=n_\\tau$.", "\\tau_\\text{bđ}=\\frac{65\\,411}{11\\,790}\\approx5{,}55;\\;n=\\frac{150}{\\frac{1{,}4}{0{,}73}\\cdot5{,}55}\\approx14{,}1", [[28.2, "Quay hai chiều thì không chia đôi ứng suất xoắn."], [26.8, "Quay hai chiều thì không chia đôi ứng suất xoắn."]], [], .02]], ket: "Cả hai mặt cắt có $n$ lớn hơn $[n]=1{,}5\\div2{,}5$ nhiều: thỏa điều kiện hệ số an toàn." },
      { ten: "Bài 12.3", loai: "Trục bánh răng nón", hinh: "12.14", de: String.raw`Trục vào của hộp giảm tốc bánh răng nón răng thẳng truyền $N=9$ kW, $n=960$ vòng/phút. Đường kính trung bình bánh nón $d_\text{tb}=91$ mm; $P=2\,000$ N; $P_r=690$ N; $P_a=280$ N. Vật liệu C45, $[\sigma]_u=55$ N/mm². Tính gần đúng đường kính trục tại ổ B và tại bánh răng (thuyết bền 4).`,
        cau: [["$M_z$", "N·mm", 89531, 0, "$M=9\\,550\\,000N/n$.", "M_z=\\frac{9\\,550\\,000\\cdot9}{960}\\approx89\\,531", []], ["$M_y$ tại B (do $P$)", "N·mm", 120000, 0, "Bánh răng nằm ngoài ổ, cánh tay đòn 60 mm.", "M_y=2\\,000\\cdot60=120\\,000", [[180000, "Cánh tay đòn tính từ B là 60 mm, không phải 90."]]], ["$M_x$ tại B (do $P_r$, $P_a$)", "N·mm", 28660, 0, "$P_a$ đặt cách tâm $d_\\text{tb}/2$ nên gây mômen ngược chiều với $P_r$.", "M_x=690\\cdot60-280\\cdot\\frac{91}{2}=28\\,660", [[41400, "Em quên mômen của $P_a$."], [54140, "$P_a$ gây mômen ngược chiều $P_r$, phải trừ."]]], ["$M_\\text{tđ}$ tại B", "N·mm", 145716, 0, "Thuyết bền 4.", "\\sqrt{28\\,660^2+120\\,000^2+0{,}75\\cdot89\\,531^2}\\approx145\\,716", []], ["$d_B$ nhỏ nhất", "mm", Math.cbrt(Math.sqrt(28660 ** 2 + 120000 ** 2 + .75 * (9550000 * 9 / 960) ** 2) / 5.5), 2, "Hệ số uốn 0,1, khai căn bậc ba. Đây là đường kính nhỏ nhất.", "d_B\\ge\\sqrt[3]{\\frac{145\\,716}{0{,}1\\cdot55}}\\approx29{,}811", [[Math.cbrt(Math.sqrt(28660 ** 2 + 120000 ** 2 + .75 * (9550000 * 9 / 960) ** 2) / 11), "Uốn dùng 0,1, không phải 0,2."]], [], .01, { gh: "min" }], ["$d$ nhỏ nhất tại bánh răng", "mm", Math.cbrt(Math.sqrt(12740 ** 2 + .75 * (9550000 * 9 / 960) ** 2) / 5.5), 2, "Tại đây chỉ còn mômen uốn do $P_a$: $M_x=280\\cdot45{,}5=12\\,740$ N·mm, và $M_z$.", "M_\\text{tđ}=\\sqrt{12\\,740^2+0{,}75\\cdot89\\,531^2}\\approx78\\,576;\\;d\\ge\\sqrt[3]{\\frac{78\\,576}{0{,}1\\cdot55}}\\approx24{,}265", [], [], .01, { gh: "min" }]], ket: "Ổ A và B chọn cùng 30 mm (đường kính trong ổ lăn tiêu chuẩn, không nhỏ hơn 29,811 mm). Chỗ lắp bánh răng có rãnh then: $24{,}265\\cdot1{,}07\\approx25{,}96$ mm, chọn 26 mm." },
    ],
    tn: String.raw`? Theo dạng đường tâm trục thì trục được chia thành:
+ Trục thẳng và trục khuỷu | Đúng. Trục khuỷu có đường tâm gấp khúc.
- Trục trơn và trục bậc | Đó là chia theo cấu tạo.
- Trục tâm và trục truyền | Đó là chia theo đặc điểm chịu tải.
- Trục tâm và trục thẳng | Hai loại này thuộc hai cách chia khác nhau.
? Cấu tạo của trục bậc gồm có:
+ Thân trục, đầu trục, ngõng trục | Đúng. Ngõng trục là chỗ lắp ổ.
- Thân trục, khớp nối, ngõng trục | Khớp nối là chi tiết khác.
- Thân trục, rãnh then, đầu trục | Rãnh then chỉ là một chi tiết trên thân trục.
- Thân trục, lỗ tâm, đầu trục | Lỗ tâm để gá khi tiện.
? Vai trục (gờ trục, đai trục) có công dụng gì?
- Làm giảm ứng suất, tăng độ bền cho trục hướng kính | Vai trục còn làm ứng suất tập trung.
- Cố định các chi tiết máy theo chiều ngang trục | Vai trục chặn theo chiều dọc.
+ Cố định các chi tiết máy theo chiều dọc trục | Đúng. Chi tiết tì vào vai thì không trượt dọc trục được.
- Tất cả đều sai | Có một đáp án đúng.
? Các yêu cầu của vật liệu làm trục:
- Có độ bền cao | Đúng nhưng chưa đủ.
- Ít nhạy với tập trung ứng suất | Đúng nhưng chưa đủ.
- Dễ gia công và có thể tôi luyện | Đúng nhưng chưa đủ.
+ Tất cả đều đúng | Đúng.
? Công thức tính gần đúng đường kính trục là:
- $d\ge\sqrt[3]{\dfrac{M_\text{tđ}}{0{,}1[\tau]}}$ | Dùng $M_\text{tđ}$ thì đi với $[\sigma]_u$.
+ $d\ge\sqrt[3]{\dfrac{M_\text{tđ}}{0{,}1[\sigma]_u}}$ | Đúng. Gộp cả uốn và xoắn vào $M_\text{tđ}$.
- $d\ge\sqrt[3]{\dfrac{M_z}{0{,}1[\sigma]_u}}$ | Thiếu mômen uốn.
- $d\ge\sqrt[3]{\dfrac{M_z}{0{,}1[\tau]}}$ | Xoắn phải dùng 0,2, và đây là tính sơ bộ.
? Công thức tính sơ bộ đường kính trục của đoạn bị xoắn là:
- $d\ge\sqrt[3]{\dfrac{M_z}{0{,}1[\sigma]_u}}$ | Xoắn dùng 0,2 và $[\tau]$.
- $d\ge\sqrt[3]{\dfrac{M_z}{0{,}2[\tau]}}$ | Đúng nhưng chưa đủ.
- $d\ge C\sqrt[3]{\dfrac Nn}$ | Đúng nhưng chưa đủ.
+ Cả hai công thức $0{,}2[\tau]$ và $C\sqrt[3]{N/n}$ đều đúng | Đúng. Công thức thứ hai chỉ là thay $M_z=9\,550\,000N/n$ vào.
? Biện pháp làm giảm ứng suất tập trung ở chỗ có mặt cắt thay đổi đột ngột, chỗ lắp ghép có độ dôi là:
- Tăng góc lượn, dùng dao phay đĩa làm giảm chiều sâu đoạn cuối của rãnh then | Đúng nhưng chưa đủ.
- Giảm áp lực đoạn trục lắp ghép có độ dôi | Đúng nhưng chưa đủ.
- Tăng độ cứng vững cho trục | Việc này chống biến dạng, không giảm ứng suất tập trung.
+ Cả tăng góc lượn, dùng dao phay đĩa và giảm áp lực chỗ lắp có độ dôi | Đúng.
? Trong công thức $n=\dfrac{n_\sigma n_\tau}{\sqrt{n_\sigma^2+n_\tau^2}}\ge[n]$, $n_\sigma$ là:
- Hệ số an toàn chỉ xét riêng về ứng suất xoắn | Đó là $n_\tau$.
- Giới hạn bền xoắn của vật liệu | $n$ là hệ số, không có đơn vị.
+ Hệ số an toàn chỉ xét riêng về ứng suất uốn | Đúng.
- Giới hạn bền uốn của vật liệu | Đó là đại lượng có đơn vị N/mm².
? Khi trục làm việc có thể bị hỏng theo các dạng:
- Trục gãy | Đúng nhưng chưa đủ.
- Trục bị biến dạng do uốn | Đúng nhưng chưa đủ.
- Trục bị biến dạng do xoắn | Đúng nhưng chưa đủ.
+ Cả ba dạng trên | Đúng.
? Nhược điểm của trục trơn là:
+ Không phù hợp với tình hình phân bố tải trọng trên suốt chiều dài trục | Đúng. Chỗ chịu ít vẫn to bằng chỗ chịu nhiều.
- Khó chế tạo | Trục trơn dễ chế tạo nhất.
- Khó lắp ghép | Lắp ghép cũng không thuận tiện, nhưng nhược điểm chính là không hợp với phân bố tải trọng.
- Truyền mômen xoắn nhỏ | Mômen phụ thuộc đường kính và vật liệu.
? {gay} Mặt gãy có các vân hình cung quây quanh góc rãnh then. Trục này gãy vì:
- Quá tải đột ngột | Quá tải đột ngột thì cả mặt gãy sần sùi.
+ Mỏi | Đúng. Mỗi vân là một giai đoạn vết nứt lan ra, bắt đầu từ góc rãnh then. (Câu web thêm.)
- Mòn | Mòn làm nhỏ ngõng trục, không tạo mặt gãy.
- Trục quá cứng | Vân hình cung là dấu của mỏi.
? Trục bánh xe lửa quay cùng bánh xe, không truyền mômen. Đó là:
+ Trục tâm quay | Đúng. Chỉ chịu uốn. (Câu web thêm.)
- Trục truyền | Trục truyền phải truyền mômen xoắn.
- Trục khuỷu | Trục khuỷu có đường tâm gấp khúc.
- Trục tâm không quay | Trục này quay cùng bánh.
? Trục quay một chiều, lực uốn có phương cố định. Ứng suất uốn trong trục thay đổi theo chu kỳ:
+ Đối xứng | Đúng. Điểm trên mặt trục lúc kéo lúc nén như nhau, $\sigma_\text{tb}=0$. (Câu web thêm.)
- Mạch động | Đó là ứng suất xoắn khi trục quay một chiều, chạy rồi dừng.
- Không thay đổi | Trục quay nên điểm trên mặt trục đổi vị trí liên tục.
- Bất kỳ | Có quy luật rõ ràng.`,
    tra: {
      ct: String.raw`Mômen xoắn | M_z=\frac{9\,550\,000\,N}{n} | N·mm; $N$: kW; $n$: vòng/phút
Đường kính sơ bộ | d\ge C\sqrt[3]{\frac Nn} | mm, $C=100\div130$ hoặc $150\div170$ (số làm tròn của giáo trình; tính đúng $\approx111\div117$ hoặc $134\div168$)
Đường kính theo xoắn | d\ge\sqrt[3]{\frac{M_z}{0{,}2[\tau]}} | mm
Mômen tương đương (thuyết bền 4) | M_\text{tđ}=\sqrt{M_x^2+M_y^2+0{,}75M_z^2} | N·mm
Mômen tương đương (thuyết bền 3) | M_\text{tđ}=\sqrt{M_x^2+M_y^2+M_z^2} | N·mm
Đường kính gần đúng | d\ge\sqrt[3]{\frac{M_\text{tđ}}{0{,}1[\sigma]_u}} | mm, có rãnh then tăng 7%
Hệ số an toàn | n=\frac{n_\sigma n_\tau}{\sqrt{n_\sigma^2+n_\tau^2}}\ge[n] | không đơn vị, $[n]=1{,}5\div2{,}5$
Hệ số an toàn khi uốn | n_\sigma=\frac{\sigma_{-1}}{\frac{k_\sigma}{\varepsilon_\sigma}\sigma_\text{bđ}+\psi_\sigma\sigma_\text{tb}} | không đơn vị
Hệ số an toàn khi xoắn | n_\tau=\frac{\tau_{-1}}{\frac{k_\tau}{\varepsilon_\tau}\tau_\text{bđ}+\psi_\tau\tau_\text{tb}} | không đơn vị`,
      them: String.raw`## Đường kính lắp ổ lăn (mm)

15, 17, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100

## $[\sigma]_u$ khi trục quay (N/mm²)

| $\sigma_b$ | 400 | 500 | 600 | 700 | 800 | 1 000 |
| $[\sigma]_u$ | 40 | 45 | 55 | 65 | 75 | 90 |

## Ứng suất khi kiểm tra mỏi

| Trục quay | $\sigma_\text{bđ}$ | $\sigma_\text{tb}$ | $\tau_\text{bđ}$ | $\tau_\text{tb}$ |
| Một chiều | $M_u/W_x$ | 0 | $M_z/2W_0$ | $M_z/2W_0$ |
| Hai chiều | $M_u/W_x$ | 0 | $M_z/W_0$ | 0 |

## Mẹo nhớ

**Uốn 0,1, xoắn 0,2.** Có rãnh then thì cộng 7%.`,
      loi: String.raw`Khai căn bậc hai khi tính $d$ | Đường kính trục là căn bậc ba. Trên máy: SHIFT rồi phím căn.
Lẫn 0,1 với 0,2 | Uốn (và $M_\text{tđ}$) dùng 0,1. Xoắn thuần túy dùng 0,2.
Quên 0,75 trước $M_z^2$ | 0,75 nhân với bình phương của $M_z$, không nhân với $M_z$ rồi mới bình phương.
Quên cộng 7% ở chỗ có rãnh then | Tính ra $d$, nhân 1,07, rồi mới chọn số tiêu chuẩn.
Bỏ qua mômen của lực dọc trục $P_a$ | $P_a$ đặt ở vành bánh răng nên gây thêm mômen uốn $P_a\cdot d/2$.
Lấy đường kính chỗ lắp ổ là 36 hay 42 mm | Ổ lăn chỉ có các cỡ 30, 35, 40, 45…
Quay hai chiều mà vẫn chia đôi $\tau$ | Chỉ chia 2 khi trục quay một chiều.`,
    },
  });
})();
