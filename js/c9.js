/* Chương 9. Truyền động bánh răng. Hình 3D: thư mục mo-hinh-3d, tệp f9.py và f3.py. */
"use strict";
(() => {
  const PI = Math.PI, D = PI / 180, A9 = "hinh/c9/", A3 = "hinh/c3/";
  // Màu kỹ thuật (js/ve.js): bánh dẫn cam, bánh bị dẫn xanh dương, trung gian chàm; lực đỏ; chiều quay, vận tốc xanh lục; đường phụ xám
  const F1 = "#FCD9A8", F2 = "#BCD1FA", V2 = "#6366F1";
  const kn = (pa, za, s, zb) => { const f = (s - pa) * za / (2 * PI); return s + PI - (.5 - f) * 2 * PI / zb; };
  const br = (V, x, y, z, mo, a, f, o = {}) => V.G(x, y, a / D, V.L(V.rang(z, mo), { f, w: o.w || 1.2, s: o.s || "#46566e" }));
  const nh3 = (V, ds) => ds.map(([x0, y0, x1, y1, s, a]) => V.nhan(x0, y0, x1, y1, s, a || "start")).join("");
  const s_ = (V, a, b) => V.sub(a, b);
  // Nền trắng dưới chữ (viền trắng vẽ trước nét chữ) để nhãn không lẫn vào nét vẽ phía sau
  const nen = s => s.replace(/<text /g, '<text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" ');
  // Bảng hệ số dạng răng y (dịch chỉnh 0), nội suy
  const YB = [[16, .338], [17, .357], [20, .392], [25, .429], [30, .451], [40, .476], [50, .49], [60, .499], [80, .511], [100, .517]];
  const heY = z => { if (z <= 16) return .338; for (let i = 1; i < YB.length; i++) if (z <= YB[i][0]) { const [a, b] = YB[i - 1], [c, d] = YB[i]; return b + (d - b) * (z - a) / (c - a); } return .517; };

  /* ---- Cặp bánh răng thẳng nhìn chính diện, đúng hình học thân khai ---- */
  function cap(V, W, mo, z1, z2) {
    const r1 = mo * z1 / 2, r2 = mo * z2 / 2, O1 = [W[0], W[1] + r1], O2 = [W[0], W[1] - r2], a = 20 * D, u = [Math.cos(a), -Math.sin(a)], n = [-Math.sin(a), -Math.cos(a)], b1 = r1 * Math.cos(a), b2 = r2 * Math.cos(a);
    const N1 = [O1[0] + b1 * n[0], O1[1] + b1 * n[1]], N2 = [O2[0] - b2 * n[0], O2[1] - b2 * n[1]], t1 = Math.sqrt((r1 + mo) ** 2 - b1 * b1), t2 = Math.sqrt((r2 + mo) ** 2 - b2 * b2);
    return { r1, r2, O1, O2, u, n, b1, b2, N1, N2, G2: [N1[0] + t1 * u[0], N1[1] + t1 * u[1]], G1: [N2[0] - t2 * u[0], N2[1] - t2 * u[1]], ve: (p = 0) => br(V, ...O2, z2, mo, kn(p, z1, -PI / 2, z2), F2) + br(V, ...O1, z1, mo, p, F1) };
  }
  const h93 = V => V.khung(560, 452, "Các thông số hình học của cặp bánh răng", m => {
    const W = [290, 262], g = cap(V, W, 11, 18, 30), { O1, O2, r1, r2 } = g, vt = (O, r, c, d) => V.C(...O, r, { s: c, w: 1.3, d }), dm = (O, r, gc, x, y, s, a, c) => { const p = V.P(...O, r, gc * D); return V.L(`M${V.S(O)}L${V.S(p)}L${x} ${y}`, { w: 1, s: c || V.M.ink }) + V.C(...p, 2.2, { f: c || V.M.ink, s: c || V.M.ink, w: 1 }) + V.T(x + (a === "end" ? -5 : 5), y + 5, s, { a, i: 1, c }); };
    const cl = "c" + m.id;   // bánh lớn chỉ vẽ phần gần vùng ăn khớp, cắt gọn theo khung
    return `<clipPath id="${cl}"><rect x="6" y="6" width="548" height="440" rx="12"/></clipPath><g clip-path="url(#${cl})">` + g.ve(.02) + vt(O1, r1, V.M.gia, "12 3 2 3") + vt(O2, r2, V.M.gia, "12 3 2 3") + vt(O1, g.b1, V.M.phu, "5 3") + vt(O2, g.b2, V.M.phu, "5 3") + "</g>" + V.R(6, 6, 548, 440, { r: 12, s: "#cbd5e1", w: 1 })
      + V.L(`M${V.S(O1)}V${O2[1] - 10}`, { w: 1, d: "12 3 2 3", s: "#5b6676" }) + V.L(`M${V.S(g.N1)}L${V.S(g.N2)}`, { s: V.M.luc, w: 2.4 }) + V.L(`M${V.S(g.O1)}L${V.S(g.N1)}M${V.S(g.O2)}L${V.S(g.N2)}`, { s: V.M.phu, w: 1.4 }) + V.L(`M${W[0] - 90} ${W[1]}H${W[0] + 150}`, { w: 1, d: "4 3" })
      + [g.N1, g.N2, g.G1, g.G2].map(p => V.C(...p, 3.6, { f: V.M.luc, s: "#fff", w: 1 })).join("") + V.C(...W, 4.5, { f: "#fff", w: 2 }) + V.C(...O1, 4, { f: V.M.ink }) + V.C(...O2, 4, { f: V.M.ink })
      + V.cung(...W, 128, 0, -20 * D, { s: V.M.phu, w: 1.8 }) + V.T(W[0] + 142, W[1] - 17, "α", { i: 1, b: 1, c: V.M.phu })
      + V.nhan(...g.N1, 168, 296, s_(V, "N", 1), "end", { b: 1, c: V.M.luc }) + V.nhan(...g.N2, 440, 214, s_(V, "N", 2), "start", { b: 1, c: V.M.luc }) + V.nhan(...g.G1, 150, 262, s_(V, "G", 1), "end") + V.nhan(...g.G2, 420, 296, s_(V, "G", 2)) + V.nhan(...W, 400, 330, "W")
      + V.T(O1[0] - 12, O1[1] - 5, s_(V, "O", 1), { a: "end", nen: 1 }) + V.T(O2[0] - 12, O2[1] - 4, s_(V, "O", 2), { a: "end" })
      + V.do(70, O2[1], 70, O1[1], "", m) + V.L(`M62 ${O2[1]}H${O2[0] - 8}M62 ${O1[1]}H${O1[0] - 8}`, { w: .8 }) + V.T(58, W[1] - 20, "A", { b: 1, a: "end" })
      + dm(O1, r1 + 11, 25, 450, 410, `r đỉnh ${s_(V, "d", "a1")}/2`, "start") + dm(O1, r1, 5, 450, 372, `r chia ${s_(V, "d", 1)}/2`, "start", V.M.gia) + dm(O1, g.b1, 48, 420, 432, `r cơ sở ${s_(V, "d", "b1")}/2`, "start", V.M.phu)
      + dm(O2, r2, -20, 480, 50, `${s_(V, "d", 2)}/2`, "start", V.M.gia) + dm(O2, g.b2, 8, 480, 118, `${s_(V, "d", "b2")}/2`, "start", V.M.phu) + dm(O2, r2 - 13.7, 158, 112, 180, `${s_(V, "d", "f2")}/2`, "end");
  }, { y: 0 });
  const h94 = V => V.khung(420, 290, "Bước pháp và bước ngang của răng nghiêng", m => {
    const b = 22 * D, x0 = 110, x1 = 300, L = y => [x0, y, x1, y - (x1 - x0) * Math.tan(b)], ds = [120, 175, 230, 285], xc = 190, y = q => q - (xc - x0) * Math.tan(b), cl = `c${m.id}`;
    const pt = 55, k = pt * Math.cos(b), p0 = [xc, y(230)], p1 = [xc, y(175)], q = [p1[0] + k * Math.sin(b), p1[1] + k * Math.cos(b)];
    return `<clipPath id="${cl}"><rect x="${x0}" y="30" width="${x1 - x0}" height="230"/></clipPath>` + V.R(x0, 30, x1 - x0, 230, { f: "#eef3fb", w: 2 }) + `<g clip-path="url(#${cl})">${ds.concat(340, 65).map(d => { const [a, c, e, f] = L(d); return V.L(`M${a} ${V.f(c - 9)}L${e} ${V.f(f - 9)}L${e} ${V.f(f + 9)}L${a} ${V.f(c + 9)}Z`, { f: F1, s: "#6b83ab", w: 1.2 }) + V.L(`M${a} ${c}L${e} ${V.f(f)}`, { w: 1, d: "10 3 2 3" }); }).join("")}</g>`
      + V.L(`M40 145H400`, { w: 1, d: "12 3 2 3" }) + V.L(`M${V.S(p0)}L${V.S(p1)}`, { s: V.M.phu, w: 3, m: m.phu }) + V.L(`M${V.S(p1)}L${V.S(q)}`, { s: V.M.phu, w: 3, m: m.phu }) + V.T(p0[0] - 10, (p0[1] + p1[1]) / 2 + 6, s_(V, "p", "t"), { a: "end", b: 1, i: 1, c: V.M.phu }) + V.nhan(...V.P(...p1, 0, 0).map((v, i) => (v + q[i]) / 2), 330, 215, s_(V, "p", "n"), "start", { b: 1, i: 1, c: V.M.phu })
      + V.L(`M${x0} ${L(230)[1]}h-78`, { w: 1 }) + V.L(`M${x0} ${L(230)[1]}l-78 ${78 * Math.tan(b)}`, { w: 1 }) + V.cung(x0, 230, 62, PI, PI - b, { s: V.M.phu, w: 2 }) + V.T(34, 246, "β", { b: 1, i: 1, c: V.M.phu }) + V.T(392, 138, "trục", {}) + V.T(205, 282, "mặt trụ chia trải phẳng", {});
  });
  const rg = (V, x, y, k, o = {}) => V.L(`M${x - k * 1.75} ${y + k * 2.3}L${x - k * 1.35} ${y + k * 1.95}Q${x - k * 1.0} ${y + k * 1.6} ${x - k * .95} ${y + k * 1.1}Q${x - k * .85} ${y + k * .35} ${x - k * .38} ${y}H${x + k * .38}Q${x + k * .85} ${y + k * .35} ${x + k * .95} ${y + k * 1.1}Q${x + k * 1.0} ${y + k * 1.6} ${x + k * 1.35} ${y + k * 1.95}L${x + k * 1.75} ${y + k * 2.3}`, { f: o.f || "#e6edf8", w: 2, ...o });
  const h95 = V => V.khung(600, 270, "Lực pháp tuyến và ứng suất thay đổi theo chu kỳ", m => {
    const tru = (y, s) => V.L(`M285 ${y}H585`, { m: m.ink, w: 1.4 }) + V.L(`M285 ${y + 40}V${y - 78}`, { m: m.ink, w: 1.4 }) + V.T(278, y - 66, s, { a: "end", i: 1 }) + V.T(590, y + 18, "t", { i: 1 });
    const a = [300, 450].map(x => V.L(`M${x} 100Q${x + 5} 40 ${x + 35} 40Q${x + 65} 40 ${x + 70} 100Z`, { f: "#cfe0fb", s: V.M.blue, w: 2 })).join(""), b = [300, 450].map(x => V.L(`M${x} 215V172L${x + 70} 215Z`, { f: "#fde3cb", s: V.M.org, w: 2 })).join("");
    return rg(V, 130, 70, 42) + V.L("M130 30V230", { w: 1, d: "12 3 2 3" }) + V.luc(212, 78, PI - .36, 52, "luc", m) + V.T(222, 84, s_(V, "P", "n"), { a: "start", b: 1, i: 1, c: V.M.luc }) + V.luc(166, 96, -PI / 2 - .35, 40, "luc", m) + V.T(176, 44, s_(V, "F", "ms"), { b: 1, i: 1, c: V.M.luc }) + V.L("M150 104q14 -2 22 6", { w: 3, s: V.M.blue }) + V.nhan(163, 106, 210, 138, s_(V, "σ", "tx"), "start", { c: V.M.blue, b: 1, i: 1 }) + V.nhan(170, 148, 206, 184, s_(V, "σ", "u"), "start", { c: V.M.org, b: 1, i: 1 }) + V.T(130, 258, "gốc răng chịu uốn")
      + tru(100, s_(V, "σ", "tx")) + a + tru(215, s_(V, "σ", "u")) + b + V.do(300, 236, 370, 236, "", m) + V.T(335, 254, s_(V, "t", 1), { i: 1 }) + V.do(300, 262, 450, 262, "", m) + V.T(420, 254, s_(V, "t", 2), { i: 1 });
  });
  const h96 = V => V.khung(520, 400, "Răng bị gãy và vết nứt ở chân răng", () => V.anh(A9 + "gay.webp", 0, 0, 492, 400) + nh3(V, [[258, 150, 300, 26, "mặt gãy", "start"], [352, 193, 440, 380, "vết nứt ở chân răng", "middle"]]));
  const h98 = V => V.khung(720, 230, "Các dạng hỏng bề mặt răng", () => [["ro", "a) tróc rỗ bề mặt"], ["mon", "b) mòn răng"], ["dinh", "c) dính răng"]].map(([k, t], i) => V.anh(A9 + k + ".webp", i * 240, 0, 240, 195) + V.T(i * 240 + 120, 218, t, { z: 15 })).join(""));
  const h99 = V => V.khung(520, 430, "Lực tác dụng lên cặp bánh răng trụ răng thẳng", m => {
    const W = [240, 250], g = cap(V, W, 11, 18, 28), { O1, O2 } = g, k = 105;
    const cl = "c" + m.id;   // bánh lớn chỉ vẽ phần gần vùng ăn khớp, cắt gọn theo khung
    return `<clipPath id="${cl}"><rect x="6" y="6" width="508" height="418" rx="12"/></clipPath><g clip-path="url(#${cl})">` + g.ve(.02) + V.C(...O1, g.r1, { s: V.M.gia, w: 1.2, d: "12 3 2 3" }) + V.C(...O2, g.r2, { s: V.M.gia, w: 1.2, d: "12 3 2 3" }) + "</g>" + V.R(6, 6, 508, 418, { r: 12, s: "#cbd5e1", w: 1 }) + V.L(`M${V.S(O1)}V${O2[1]}`, { w: 1, d: "12 3 2 3" }) + V.L(`M${V.S(g.N1)}L${V.S(g.N2)}`, { w: 1.4, s: "#5b6676", d: "6 3" }) + V.L(`M${V.S(O1)}L${V.S(g.N1)}M${V.S(O2)}L${V.S(g.N2)}`, { w: 1.2 }) + V.C(...O1, 4, { f: V.M.ink }) + V.C(...O2, 4, { f: V.M.ink })
      + V.luc(...W, PI, k, "luc", m) + V.luc(...W, PI / 2, k * Math.tan(20 * D), "luc", m) + V.luc(...W, PI - 20 * D, k / Math.cos(20 * D), "luc", m, { w: 3.2 }) + V.C(...W, 4, { f: "#fff", w: 2 })
      + V.T(W[0] - k - 8, W[1] + 5, s_(V, "P", 1), { a: "end", b: 1, i: 1, c: V.M.luc }) + V.T(W[0] + 10, W[1] + 38, s_(V, "P", "r1"), { a: "start", b: 1, i: 1, c: V.M.luc }) + V.T(W[0] - k - 20, W[1] + 44, s_(V, "P", "n1"), { b: 1, i: 1, c: V.M.luc })
      + V.quay(...O1, 44, -2.3, -.8, m, { s: V.M.vt, m: m.vt }) + V.T(O1[0] + 52, O1[1] - 12, s_(V, "ω", 1), { a: "start", c: V.M.vt, i: 1, b: 1 }) + V.quay(...O2, 44, -.8, -2.3, m, { s: V.M.vt, m: m.vt }) + V.T(O2[0] + 50, O2[1] - 20, s_(V, "ω", 2), { a: "start", c: V.M.vt, i: 1, b: 1 })
      + V.nhan(...g.N1, 124, 342, s_(V, "N", 1), "end") + V.nhan(...g.N2, 330, 176, s_(V, "N", 2)) + V.T(410, O2[1] + 5, "bánh bị dẫn", { a: "start" }) + V.T(410, O1[1] + 5, "bánh dẫn", { a: "start" }) + V.T(O2[0] - 10, O2[1] - 6, s_(V, "O", 2), { a: "end" }) + V.T(O1[0] - 10, O1[1] + 14, s_(V, "O", 1), { a: "end" });
  });
  const h910 = V => V.khung(480, 340, "Bán kính cong tại điểm ăn khớp", m => {
    const W = [220, 190], g = cap(V, W, 24, 18, 26), cl = "c" + m.id;
    const ds = (p, q, d) => { const a = V.goc(p, q) + PI / 2, h = [Math.cos(a) * d, Math.sin(a) * d]; return [p[0] + h[0], p[1] + h[1], q[0] + h[0], q[1] + h[1]]; };
    const [a, b, c, d] = ds(g.N1, W, 20), [e, f, h, i] = ds(W, g.N2, 20);
    return `<clipPath id="${cl}"><rect x="10" y="10" width="420" height="320" rx="12"/></clipPath><g clip-path="url(#${cl})">${g.ve(.02)}${V.C(...g.O1, g.r1, { s: V.M.gia, w: 1.2, d: "12 3 2 3" })}${V.C(...g.O2, g.r2, { s: V.M.gia, w: 1.2, d: "12 3 2 3" })}${V.C(...g.O1, g.b1, { s: V.M.phu, w: 1.3, d: "5 3" })}${V.C(...g.O2, g.b2, { s: V.M.phu, w: 1.3, d: "5 3" })}</g>` + V.L(`M${V.S(g.N1)}L${V.S(g.N2)}`, { s: V.M.luc, w: 2.6 }) + nen(V.do(a, b, c, d, s_(V, "ρ", 1), m, { dy: 22, b: 1, i: 1 }) + V.do(e, f, h, i, s_(V, "ρ", 2), m, { dy: 22, b: 1, i: 1 })) + [g.N1, g.N2].map(p => V.C(...p, 4, { f: V.M.luc, s: "#fff" })).join("") + V.C(...W, 5, { f: "#fff", w: 2 }) + nen(V.T(g.N1[0] - 8, g.N1[1] - 8, s_(V, "N", 1), { a: "end", b: 1 }) + V.T(g.N2[0] + 8, g.N2[1] - 6, s_(V, "N", 2), { a: "start", b: 1 }) + V.T(W[0] - 4, W[1] - 14, "W", { b: 1 }));
  });
  const h911 = V => V.khung(620, 330, "Ứng suất tại chân răng", m => {
    const x = 170, y = 60, k = 60, bd = (x0, t, l, r) => { const y0 = 150; return V.L(`M${x0 - 48} ${y0}V${y0 - l}L${x0 + 48} ${y0 - r}V${y0}Z`, { f: "#fde3cb", s: V.M.org, w: 2 }) + V.L(`M${x0 - 54} ${y0}H${x0 + 54}`, { w: 1.6 }) + V.T(x0, 235, t, { i: 1, b: 1 }); };
    return rg(V, x, y, k) + V.L(`M${x} 14V310`, { w: 1, d: "12 3 2 3" }) + V.L(`M${x - 61} ${y + 96}H${x + 61}`, { s: V.M.phu, w: 2, d: "6 3" }) + V.do(x - 61, y + 118, x + 61, y + 118, "s", m, { dy: 18, dx: -14, i: 1, b: 1 }) + V.luc(x + 82, 40, PI - 30 * D, 88, "luc", m) + V.T(x + 92, 40, s_(V, "P", "n"), { a: "start", b: 1, i: 1, c: V.M.luc })
      + V.luc(x, 84, PI, 92, "luc", m) + V.T(x - 98, 78, `${s_(V, "P", "n")}cosα′`, { a: "end", i: 1, b: 1, c: V.M.luc }) + V.luc(x, 84, PI / 2, 50, "luc", m) + V.T(x + 8, 128, `${s_(V, "P", "n")}sinα′`, { a: "start", i: 1, b: 1, c: V.M.luc }) + V.do(x - 100, 88, x - 100, y + 96, "", m) + V.T(x - 108, 126, "l", { i: 1, b: 1, a: "end" }) + V.nhan(x + 40, y + 96, x + 78, 250, "tiết diện nguy hiểm", "middle")
      + bd(400, s_(V, "σ", "u"), -46, 46) + V.T(400, 262, "do uốn") + bd(550, "σ", -62, 30) + V.T(550, 262, "tổng cộng") + V.T(376, 178, "−", { b: 1, nen: 1 }) + V.T(424, 142, "+", { b: 1, nen: 1 }) + V.T(526, 186, "−", { b: 1, nen: 1 }) + V.T(576, 144, "+", { b: 1, nen: 1 }) + V.T(475, 300, `${s_(V, "σ", "n")}\u00A0do nén: đều trên cả tiết diện, dấu −`, {});
  });

  /* ---- Lược đồ hệ thống: bánh răng nhìn thành hộp, ⊙ ra phía người đọc, ⊗ vào trong ---- */
  // Màu trục trong lược đồ theo vai trò: d trục dẫn, v trục trung gian, r và c trục bị dẫn (trục ra), k giá; he(V, { r: "v" }) đổi vai trò khi trục r là trục trung gian
  const LM = { d: "#D97706", v: V2, r: "#2563EB", c: "#2563EB", k: "#334155", t: V2 };
  const TO = { d: "#FDEBD3", v: "#E4E5FC", r: "#DCE7FD", c: "#DCE7FD", k: "#e8ecf2", t: "#E4E5FC" };
  const he = (V, o = {}) => {
    const lm = c => LM[o[c] || c], to = c => TO[o[c] || c];
    const cham = (x, y, ra, c = V.M.vt) => V.C(x, y, 7, { f: "#fff", s: c, w: 2 }) + (ra ? V.C(x, y, 2.3, { f: c, s: c }) : V.L(`M${x - 4} ${y - 4}l8 8M${x + 4} ${y - 4}l-8 8`, { s: c, w: 2 }));
    const vach = (x0, y0, x1, y1, s, c) => { const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, w = x1 - x0, h = y1 - y0; return s; };
    return {
      cham,
      H: (x1, x2, y, c) => V.L(`M${x1} ${y}H${x2}`, { s: lm(c), w: 3 }), D: (x, y1, y2, c) => V.L(`M${x} ${y1}V${y2}`, { s: lm(c), w: 3 }),
      oh: (x, y) => V.L(`M${x - 9} ${y - 5}h18M${x - 9} ${y + 5}h18`, { w: 2.2 }), od: (x, y) => V.L(`M${x - 5} ${y - 9}v18M${x + 5} ${y - 9}v18`, { w: 2.2 }),
      // bánh trụ, trục ngang: rộng w, bán kính r; s: "/" "\\" hướng răng nhìn từ trước
      gh: (x, y, w, r, c, s) => V.R(x - w / 2, y - r, w, 2 * r, { f: to(c), s: lm(c), w: 2 }) + (s ? [-.45, -.15, .15, .45].map(q => V.L(`M${x - w / 2} ${V.f(y + q * 2 * r * .8 + (s === "/" ? 5 : -5))}L${x + w / 2} ${V.f(y + q * 2 * r * .8 + (s === "/" ? -5 : 5))}`, { s: lm(c), w: 1.3 })).join("") : ""),
      gv: (x, y, r, w, c, s) => V.R(x - r, y - w / 2, 2 * r, w, { f: to(c), s: lm(c), w: 2 }) + (s ? [-.45, -.15, .15, .45].map(q => V.L(`M${V.f(x + q * 2 * r * .8 + (s === "/" ? -5 : 5))} ${y + w / 2}L${V.f(x + q * 2 * r * .8 + (s === "/" ? 5 : -5))} ${y - w / 2}`, { s: lm(c), w: 1.3 })).join("") : ""),
      // bánh nón: mặt lớn tại x (hoặc y), hẹp dần về phía k = ±1
      nh: (x, y, r, b, k, t, c) => V.L(`M${x} ${y - r}L${x + k * b} ${y - r + b * t}V${y + r - b * t}L${x} ${y + r}Z`, { f: to(c), s: lm(c), w: 2 }),
      nv: (x, y, r, b, k, t, c) => V.L(`M${x - r} ${y}L${x - r + b * t} ${y + k * b}H${x + r - b * t}L${x + r} ${y}Z`, { f: to(c), s: lm(c), w: 2 }),
      qh: (x, y, tr) => cham(x, y - 16, tr) + cham(x, y + 16, !tr), qv: (x, y, tr) => cham(x - 16, y, tr) + cham(x + 16, y, !tr),
      z: (x, y, s, c, a) => V.T(x, y, /'/.test(s) ? V.sub("Z′", s.replace("'", "")) : V.sub("Z", s), { i: 1, b: 1, c: lm(c), a }), l: (x, y, s, c, a) => V.T(x, y, s, { b: 1, c: lm(c || "k"), a }),
      f: (m, x, y, h, d, s, c, dx, dy, a) => V.luc(x, y, h, d, c, m) + V.T(x + d * Math.cos(h) + dx, y + d * Math.sin(h) + dy, V.sub("P", s), { i: 1, b: 1, c: V.M[c], a, nen: 1 }),
      p: (x, y, ra, s, dx, dy, a) => cham(x, y, ra, V.M.luc) + V.T(x + dx, y + dy, V.sub("P", s), { i: 1, b: 1, c: V.M.luc, a }),
    };
  };
  const chugiai = (V, x, y) => he(V).cham(x + 8, y - 5, 1) + V.T(x + 20, y, "ra phía em", { a: "start", c: V.M.vt }) + he(V).cham(x + 128, y - 5, 0) + V.T(x + 140, y, "vào trong", { a: "start", c: V.M.vt });
  const h912 = V => V.khung(640, 330, "Lực tác dụng lên bánh răng nghiêng", m => {
    const q = he(V), k = .62, W = [390 * k, 139 * k + 30], v = (dx, dy) => [W[0] + dx * k, W[1] + dy * k], ln = (p, c) => V.L(`M${V.S(W)}L${V.S(p)}`, { s: V.M[c], w: 3, m: m[c] }), P = v(139, 42), R = v(0, 72), Q = v(-47, 10), N = v(92, 124);
    const nen = (x, y, w) => V.R(x, y - 16, w, 23, { f: "rgba(255,255,255,.88)", s: "none", r: 5 }); return V.anh(A9 + "nghieng.webp", 0, 30, 760 * k, 620 * k) + ln(P, "luc") + ln(R, "luc") + ln(Q, "luc") + ln(N, "luc") + nen(P[0] + 3, P[1] + 4, 24) + nen(R[0] - 34, R[1] + 12, 29) + nen(Q[0] - 34, Q[1] - 4, 31) + nen(N[0] + 3, N[1] + 14, 25) + V.T(P[0] + 6, P[1] + 4, s_(V, "P", 1), { a: "start", b: 1, i: 1, c: V.M.luc }) + V.T(R[0] - 8, R[1] + 12, s_(V, "P", "r1"), { a: "end", b: 1, i: 1, c: V.M.luc }) + V.T(Q[0] - 6, Q[1] - 4, s_(V, "P", "a1"), { a: "end", b: 1, i: 1, c: V.M.luc }) + V.T(N[0] + 6, N[1] + 14, s_(V, "P", "n"), { a: "start", b: 1, i: 1, c: V.M.luc })
      + q.H(440, 630, 250, "d") + q.gh(540, 250, 50, 44, "d", "\\") + q.qh(608, 250, 0) + q.H(440, 630, 80, "r") + q.gh(540, 80, 50, 56, "r", "/") + q.qh(608, 80, 1)
      + q.p(540, 206, 1, "1", 14, -4, "start") + q.f(m, 526, 206, PI, 42, "a1", "luc", -4, 14, "end") + q.f(m, 540, 214, PI / 2, 34, "r1", "luc", 8, -2, "start") + q.p(540, 136, 0, "2", 14, 18, "start") + q.f(m, 554, 136, 0, 42, "a2", "luc", 2, 14, "start") + q.f(m, 540, 128, -PI / 2, 34, "r2", "luc", 8, 8, "start") + q.l(436, 282, "dẫn", "d", "start") + q.l(436, 66, "bị dẫn", "r", "start") + chugiai(V, 416, 322);
  });
  const h913 = V => V.khung(420, 250, "Phân bố tải trọng riêng trên đường tiếp xúc", m => {
    const A = [120, 210], B = [330, 40], n = 11;
    return V.L("M60 215L150 40H370L300 215Z", { f: "#e6edf8", w: 2 }) + V.L(`M${A}L${B}`, { s: V.M.gia, w: 2.6 }) + Array.from({ length: n + 1 }, (_, i) => { const t = i / n, x = A[0] + t * (B[0] - A[0]), y = A[1] + t * (B[1] - A[1]), q = 22 + 26 * Math.sin(PI * (.15 + .75 * t)); return V.L(`M${V.f(x - q)} ${V.f(y)}H${V.f(x)}`, { s: V.M.luc, w: 1.6, m: m.luc }); }).join("") + V.T(194, 106, "q", { i: 1, b: 1, c: V.M.luc }) + V.nhan(271, 88, 357, 108, "đường") + V.T(362, 129, "tiếp xúc", { a: "start" }) + V.T(180, 240, "mặt răng nghiêng");
  });

  /* ---- Bánh răng nón: mặt cắt qua hai trục, tỉ lệ thật ---- */
  function con(V, m, O, Re, z1, z2, b, o = {}) {
    const d1 = Math.atan(z1 / z2), me = 2 * Re / Math.hypot(z1, z2), ph = o.me || me, u = [Math.cos(d1), Math.sin(d1)], n = [-Math.sin(d1), Math.cos(d1)], pt = (R, h, f = 1) => [O[0] + R * u[0] + h * n[0], O[1] + f * (R * u[1] + h * n[1])], pt2 = (R, h, f = 1) => [O[0] + f * (R * u[0] + h * n[0]), O[1] + R * u[1] + h * n[1]], k = (Re - b) / Re, da = (s, f) => V.L("M" + s.map(V.S).join("L") + "Z", f);
    const r1 = f => da([pt(Re, 0, f), pt(Re, ph, f), pt(Re - b, ph * k, f), pt(Re - b, 0, f)], { f: "#fff", s: LM.d, w: 1.6 }) + da([pt(Re, 0, f), pt(Re, -1.2 * ph, f), pt(Re - b, -1.2 * ph * k, f), pt(Re - b, 0, f)], { f: "#fff", s: LM.d, w: 1.6 });
    const r2 = f => da([pt2(Re, 1.2 * ph, f), pt2(Re, -ph, f), pt2(Re - b, -ph * k, f), pt2(Re - b, 1.2 * ph * k, f)], { f: "#fff", s: LM.r, w: 1.6 });
    // thân bánh 1 (trục ngang) và bánh 2 (trục đứng)
    const than1 = f => { const a = pt(Re, -1.2 * ph, f), c = pt(Re - b, -1.2 * ph * k, f), h = o.t1 || 13; return da([a, [a[0], O[1] + f * h], [c[0] - 2, O[1] + f * h], c], { f: m.gach, s: LM.d, w: 1.6 }); };
    const than2 = f => { const a = pt2(Re, 1.2 * ph, f), c = pt2(Re - b, 1.2 * ph * k, f), h = o.t2 || 16, y = Math.max(a[1], c[1]) + 12; return da([a, [a[0], y], [O[0] + f * h, y], [O[0] + f * h, c[1] + 2], c], { f: m.gacho, s: LM.r, w: 1.6 }); };
    return { d1, u, n, me: ph, pt, pt2, k, E: pt(Re, 0), s: than1(1) + than1(-1) + than2(1) + than2(-1) + r2(1) + r2(-1) + da([pt(Re, ph * 1.0 * -1), pt(Re, 1.2 * ph * -1), pt(Re - b, -1.2 * ph * k), pt(Re - b, -ph * k)], { f: "#fff", s: LM.d, w: 1.2 }) + r1(-1) };
  }
  const h914 = V => V.khung(620, 380, "Các thông số hình học của bánh răng nón", m => {
    const O = [270, 150], Re = 220, c = con(V, m, O, Re, 1, 2, 62, { me: 17 }), E = c.E, T = c.pt(Re, 0, -1), L2 = c.pt2(Re, 0, -1), a = c.d1;
    const lech = (p, d) => [p[0] + c.n[0] * d, p[1] - c.n[1] * d];
    const e0 = lech(O, 0), Tn = T;
    return c.s + V.R(O[0] + 90, O[1] - 13, 190, 26, { f: m.thep, w: 1.4 }) + V.R(O[0] - 16, O[1] + 78, 32, 60, { f: m.thepd, w: 1.4 }) + V.L(`M${O[0] - 230} ${O[1]}H${O[0] + 310}M${O[0]} ${O[1] - 120}V${O[1] + 190}`, { w: 1, d: "12 3 2 3" }) + V.L(`M${V.S(O)}L${V.S(E)}M${V.S(O)}L${V.S(T)}M${V.S(O)}L${V.S(L2)}`, { w: 1.2, d: "8 3", s: "#5b6676" }) + V.C(...O, 4, { f: V.M.ink }) + V.T(O[0] - 10, O[1] - 8, "O", { a: "end", b: 1 })
      + V.cung(...O, 78, 0, -a, { s: V.M.phu, w: 2 }) + nen(V.T(O[0] + 94, O[1] - 27, s_(V, "δ", 1), { b: 1, c: V.M.phu, a: "start" })) + V.cung(...O, 46, PI / 2, PI - a, { s: V.M.phu, w: 2 }) + V.T(O[0] - 42, O[1] + 58, s_(V, "δ", 2), { b: 1, c: V.M.phu })
      + (() => { const w = -46, p = [O[0] - Math.sin(a) * -w * 1, O[1] + Math.cos(a) * w], q = [T[0] - Math.sin(a) * -w, T[1] + Math.cos(a) * w], r = [p[0] + (q[0] - p[0]) * (Re - 62) / Re, p[1] + (q[1] - p[1]) * (Re - 62) / Re], h = -14, r2 = [r[0] - Math.sin(a) * -h, r[1] + Math.cos(a) * h], q2 = [q[0] - Math.sin(a) * -h, q[1] + Math.cos(a) * h]; return V.L(`M${V.S(O)}L${V.S([p[0] - 6, p[1] - 12])}M${V.S(T)}L${V.S([q[0] - 14, q[1] - 26])}M${V.S(c.pt(Re - 62, 0, -1))}L${V.S([r2[0] - 4, r2[1] - 8])}`, { w: .8 }) + V.do(...p, ...q, s_(V, "R", "e"), m, { dy: -4, dx: -34, b: 1, i: 1 }) + V.do(...r2, ...q2, "b", m, { dy: -8, b: 1, i: 1 }); })()
      + V.L(`M${V.S(T)}H590M${V.S(E)}H590`, { w: .8 }) + V.do(580, T[1], 580, E[1], "", m) + V.T(588, O[1] + 24, s_(V, "d", "e1"), { a: "start", b: 1, i: 1 }) + V.L(`M${V.S(E)}V355M${V.S(L2)}V355`, { w: .8 }) + V.do(L2[0], 345, E[0], 345, s_(V, "d", "e2"), m, { b: 1, i: 1, dx: 60 })
      + V.nhan(...c.pt(Re, 9, 1), 520, 290, `${s_(V, "h", "ae")}, ${s_(V, "h", "fe")}`) + V.T(536, O[1] + 34 - 60, "bánh 1", { c: LM.d, b: 1 }) + V.T(O[0] - 100, O[1] + 150, "bánh 2", { c: LM.r, b: 1 });
  }, { y: -10 });
  const h915 = V => V.khung(640, 300, "Lực tác dụng lên bánh răng nón răng thẳng", m => {
    const q = he(V), O = [190, 110], c = con(V, m, O, 160, 1, 2, 46, { me: 13, t1: 10, t2: 12 }), M = c.pt(137, 0), x = M[0], y = M[1];
    return V.anh(A3 + "f.webp", 400, 30, 240, 240) + c.s + V.L(`M${O[0] - 160} ${O[1]}H${O[0] + 190}M${O[0]} ${O[1] - 60}V270`, { w: 1, d: "12 3 2 3" }) + V.C(...O, 3.5, { f: V.M.ink }) + V.T(O[0] - 8, O[1] - 8, "O", { a: "end" })
      + nen(q.f(m, x, y, -PI / 2, 60, "r1", "luc", -25, -10, "end")) + q.f(m, x, y, 0, 46, "a1", "luc", 4, 5, "start") + q.f(m, x, y, PI, 46, "r2", "luc", -8, 5, "end") + q.f(m, x, y, PI / 2, 60, "a2", "luc", 8, 4, "start") + V.C(x, y, 4, { f: "#fff", w: 2 })
      + q.cham(x + 26, y - 22, 0, V.M.luc) + V.T(x + 38, y - 17, s_(V, "P", 1), { a: "start", b: 1, i: 1, c: V.M.luc }) + q.cham(x - 24, y + 34, 1, V.M.luc) + V.T(x - 36, y + 39, s_(V, "P", 2), { a: "end", b: 1, i: 1, c: V.M.luc }) + V.T(330, 90 + 0, "1", { b: 1, c: LM.d }) + V.T(80, 230, "2", { b: 1, c: LM.r });
  });
  const h916 = V => V.khung(520, 230, "Số lần ăn khớp trong một vòng quay", () => [[90, [[0, 1, 34]], 1], [250, [[-PI / 2, 1, 26], [PI / 2, 1, 34]], 2], [420, [[-PI / 2, 1, 28], [.55, 1, 22], [2.5, 1, 26]], 3]].map(([x, ds, u]) => { const r = 22, y = 104; return (u === 1 ? [[PI / 2, 1, 38]] : ds).map(([a, , R]) => { const p = V.P(x, u === 1 ? 70 : y, r + R, a); return V.C(...p, R, { f: "#eef2f8", w: 1.8 }) + V.C(...p, 2, { f: V.M.ink }); }).join("") + V.C(x, u === 1 ? 70 : y, r, { f: F1, s: V.M.dan, w: 2.2 }) + V.T(x, (u === 1 ? 70 : y) + 6, "1", { b: 1, c: V.M.dan }) + V.T(x, 222, `u = ${u}`, { b: 1 }); }).join(""));
  const h917 = V => V.khung(420, 330, "Hệ thống truyền động ví dụ 9.2", () => {
    const q = he(V), x2 = 190, x4 = 300;
    return q.H(30, 118, 170, "d") + q.oh(56, 170) + q.qh(84, 170, 1) + q.nh(118, 170, 52, 26, 1, .62, "d") + q.D(x2, 30, 300, "v") + q.od(x2, 44) + q.od(x2, 288) + q.nv(x2, 116, 72, 20, 1, .9, "v") + q.gv(x2, 78, 40, 38, "v", "\\") + q.gv(x2, 240, 40, 38, "v", "/") + q.D(x4, 40, 116, "c") + q.gv(x4, 78, 70, 38, "c", "/") + q.od(x4, 48) + q.od(x4, 108) + q.D(x4, 200, 280, "r") + q.gv(x4, 240, 70, 38, "r", "\\") + q.od(x4, 210) + q.od(x4, 270)
      + q.l(34, 196, "I", "d") + q.l(172, 40, "II", "v", "end") + q.l(312, 38, "IV", "c", "start") + q.l(312, 290, "III", "r", "start") + q.z(112, 244, "1", "d") + q.z(268, 146, "2", "v", "start") + q.z(142, 246, "3", "v", "end") + q.z(378, 246, "4", "r", "start") + q.z(142, 84, "5", "v", "end") + q.z(378, 84, "6", "c", "start") + chugiai(V, 20, 322);
  });
  const h918 = V => V.khung(620, 390, "Chiều quay và lực trên từng bánh răng", m => {
    const q = he(V), x2 = 270, x4 = 480;
    return q.H(30, 110, 190, "d") + q.oh(52, 190) + q.qh(80, 190, 1) + q.nh(110, 190, 56, 26, 1, .62, "d") + q.p(110, 122, 0, "1", -12, 5, "end") + q.f(m, 122, 142, PI / 2, 36, "r1", "luc", 0, 18, "middle") + q.f(m, 122, 142, PI, 46, "a1", "luc", -4, -2, "end") + q.z(100, 266, "1", "d") + q.l(30, 216, "I", "d")
      + q.D(x2, 40, 360, "v") + q.od(x2, 52) + q.od(x2, 350) + q.qv(x2, 208, 1) + q.nv(x2, 160, 74, 20, 1, .9, "v") + q.gv(x2, 100, 40, 40, "v", "\\") + q.gv(x2, 290, 40, 40, "v", "/") + q.l(x2 + 14, 40, "II", "v", "start")
      + q.p(196, 184, 1, "2", 0, 24, "middle") + q.f(m, 204, 172, 0, 40, "r2", "luc", 6, 20, "start") + q.f(m, 204, 172, -PI / 2, 42, "a2", "luc", -6, 6, "end")
      + q.p(322, 84, 1, "5", 12, 0, "start") + nen(q.f(m, 310, 100, PI, 36, "r5", "luc", -8, 5, "end")) + q.f(m, 310, 100, PI / 2, 40, "a5", "luc", 8, 6, "start") + q.p(322, 306, 1, "3", 12, 10, "start") + nen(q.f(m, 310, 290, PI, 36, "r3", "luc", -8, 5, "end")) + q.f(m, 310, 290, -PI / 2, 40, "a3", "luc", 8, 4, "start")
      + q.D(x4, 40, 160, "c") + q.gv(x4, 100, 64, 40, "c", "/") + q.qv(x4, 148, 0) + q.l(x4 + 12, 48, "IV", "c", "start") + q.D(x4, 230, 350, "r") + q.gv(x4, 290, 64, 40, "r", "\\") + q.qv(x4, 242, 0) + q.l(x4 + 12, 350, "III", "r", "start")
      + q.p(404, 116, 0, "6", -12, 12, "end") + nen(q.f(m, 416, 100, 0, 38, "r6", "luc", 3, 5, "start")) + q.f(m, 416, 100, -PI / 2, 40, "a6", "luc", -6, 4, "end") + q.p(404, 274, 0, "4", -12, 0, "end") + nen(q.f(m, 416, 290, 0, 38, "r4", "luc", 3, 5, "start")) + q.f(m, 416, 290, PI / 2, 40, "a4", "luc", -6, 6, "end")
      + q.z(552, 106, "6", "c", "start") + q.z(552, 296, "4", "r", "start") + q.z(222, 96, "5", "v", "end") + q.z(222, 300, "3", "v", "end") + chugiai(V, 20, 382);
  });
  const h919 = V => V.khung(300, 250, "Cặp bánh răng nghiêng, bánh trên dẫn", () => { const q = he(V); return q.H(40, 240, 76, "d") + q.gh(150, 76, 54, 40, "d", "\\") + q.qh(70, 76, 0) + q.H(40, 240, 174, "r") + q.gh(150, 174, 54, 56, "r", "/") + q.oh(222, 76) + q.oh(222, 174) + q.oh(70, 174) + q.z(190, 48, "1", "d", "start") + q.z(190, 226, "2", "r", "start") + V.T(24, 122, "dẫn", { a: "start", c: LM.d }); });
  const h920 = V => V.khung(320, 250, "Cặp bánh răng nón, bánh dưới dẫn", () => { const q = he(V); return q.D(110, 150, 230, "d") + q.nv(110, 178, 74, 26, -1, .9, "d") + q.qv(110, 206, 1) + q.H(180, 290, 90, "r") + q.nh(200, 90, 62, 26, -1, .62, "r") + q.oh(264, 90) + q.z(28, 160, "1", "d") + q.z(216, 40, "2", "r", "start") + V.T(140, 236, "dẫn", { a: "start", c: LM.d }); });
  const h921a = V => V.khung(360, 300, "Sơ đồ truyền động hình a", m => { const q = he(V); return q.H(40, 230, 50, "d") + q.gh(120, 50, 46, 24, "d", "\\") + q.oh(60, 50) + q.oh(180, 50) + q.qh(214, 50, 0) + q.H(40, 300, 124, "v") + q.gh(120, 124, 46, 50, "v", "/") + q.gh(220, 124, 46, 24, "v", "/") + q.oh(60, 124) + q.oh(280, 124) + q.H(140, 300, 214, "r") + q.gh(220, 214, 46, 66, "r", "\\") + q.oh(160, 214) + q.oh(280, 214) + q.z(152, 32, "1", "d", "start") + q.z(90, 188, "2", "v", "end") + q.z(252, 100, "3", "v", "start") + q.z(252, 272, "4", "r", "start") + V.T(24, 296, "a)", { b: 1 }); });
  const h921b = V => V.khung(360, 300, "Sơ đồ truyền động hình b", () => { const q = he(V); return q.H(40, 200, 60, "r") + q.gh(110, 60, 46, 44, "r") + q.oh(56, 60) + q.oh(170, 60) + q.H(40, 270, 134, "v") + q.gh(110, 134, 46, 30, "v") + q.oh(56, 134) + q.nh(270, 134, 66, 26, -1, .62, "v") + q.D(212, 200, 285, "d") + q.nv(212, 212, 54, 26, -1, .9, "d") + q.od(212, 238) + q.qv(212, 264, 1) + q.z(144, 34, "4", "r", "start") + q.z(144, 160, "3", "v", "start") + q.z(284, 90, "2", "v", "start") + q.z(150, 220, "1", "d", "end") + V.T(24, 296, "b)", { b: 1 }); });
  const h922 = V => V.khung(620, 330, "Hệ thống truyền động từ động cơ đến máy công tác", m => {
    const q = he(V, { r: "v" });
    return V.R(20, 46, 74, 48, { f: m.gang, r: 6 }) + V.T(57, 38, "động cơ") + q.H(94, 140, 70, "k") + q.qh(112, 70, 0) + V.R(140, 50, 16, 40, { f: m.vang, w: 1.6 }) + V.R(140, 186, 16, 80, { f: m.vang, w: 1.6 }) + V.L("M143 50V266M153 50V266", { w: 2.4, s: "#5b6676" }) + V.T(130, 170, "đai", { a: "end" }) + V.T(166, 46, `${s_(V, "D", 1)} = 180`, { a: "start" }) + V.T(132, 284, `${s_(V, "D", 2)} = 360`, { a: "middle" })
      + V.R(196, 90, 170, 190, { f: "#f5f8fd", w: 2.4, r: 6 }) + q.H(156, 330, 226, "d") + q.gh(240, 226, 34, 26, "d", "\\") + q.H(196, 366, 160, "v") + q.gh(240, 160, 34, 40, "v", "/") + q.gh(316, 160, 34, 22, "v", "/") + q.H(196, 420, 116 - 26 + 6, "r").replace(/M196 96/, "M196 96") + q.gh(316, 96, 34, 42, "r", "\\") + [[206, 226], [322, 226], [206, 160], [356, 160], [206, 96], [356, 96]].map(p => q.oh(...p)).join("") + q.l(178, 218, "I", "d") + q.l(384, 165, "II", "v") + q.l(384, 88, "III", "r")
      + q.nh(420, 96, 34, 20, 1, .62, "r") + q.D(462, 60, 200, "c") + q.nv(462, 122 + 22, 52, 18, -1, .9, "c") + q.od(462, 180) + q.l(474, 210, "IV", "c", "start") + V.L("M446 60l16 -12l16 12l-16 12Z", { f: m.vang, w: 1.6 }) + V.L("M554 60l16 -12l16 12l-16 12Z", { f: m.vang, w: 1.6 }) + V.L("M462 48H570M462 72H570", { w: 2, d: "5 3" }) + V.T(516, 40, "xích") + q.D(570, 72, 130, "k") + q.l(580, 118, "V", "k", "start") + V.R(536, 130, 70, 46, { f: "#e8ecf2", r: 5 }) + V.T(571, 150, "máy") + V.T(571, 167, "công tác")
      + q.z(240, 270, "1", "d") + q.z(240, 114, "2", "v") + q.z(334, 194, "3", "v", "start") + q.z(294, 72, "4", "r", "end") + q.z(410, 60, "5", "r") + q.z(424, 162, "6", "c", "start");
  }, { y: 14 });
  const h923 = V => V.khung(330, 300, "Hộp giảm tốc đồng trục hai cấp", m => { const q = he(V); return V.R(4, 60, 304, 180, { f: "#f5f8fd", w: 2.4, r: 6 }) + q.D(100, 60, 240, "v") + q.D(210, 20, 124, "d") + q.gv(210, 100, 22, 34, "d", "\\") + V.R(12, 83, 176, 34, { f: TO.v, s: LM.v, w: 2 }) + [28, 56, 84, 112, 140, 164].map(x => V.L(`M${x} 117l10 -34`, { s: LM.v, w: 1.3 })).join("") + q.D(210, 176, 285, "r") + q.gv(100, 200, 20, 34, "v") + V.R(120, 183, 180, 34, { f: TO.r, s: LM.r, w: 2 }) + q.qv(210, 40, 1) + [[100, 70], [100, 230], [210, 70], [210, 230], [210, 150]].map(p => q.od(...p)).join("") + q.z(238, 106, "1", "d", "start") + q.z(80, 140, "2", "v", "end") + q.z(76, 206, "3", "v", "end") + q.z(240, 206, "4", "r") + q.l(228, 24, "trục nhanh", "d", "start") + q.l(228, 282, "trục chậm", "r", "start") + V.do(100, 262, 210, 262, "A", m, { b: 1, i: 1, dx: -20 }); });
  const h924 = V => V.khung(400, 310, "Hệ ba cặp bánh răng", () => { const q = he(V, { r: "v" }); return q.H(30, 112, 100, "d") + q.oh(50, 100) + q.qh(80, 100, 1) + q.nh(112, 100, 46, 24, 1, .62, "d") + q.D(180, 20, 190, "v") + q.od(180, 34) + q.nv(180, 54, 66, 20, 1, .9, "v") + q.gv(180, 158, 34, 34, "v", "/") + q.gv(280, 158, 66, 34, "r", "\\") + q.D(280, 120, 270, "r") + q.od(280, 128) + q.od(280, 262) + q.gv(280, 226, 34, 34, "r") + q.gv(180, 226, 66, 34, "c") + q.D(180, 200, 290, "c") + q.od(180, 268) + q.z(100, 170, "1", "d") + q.z(256, 58, "2", "v", "start") + q.z(138, 164, "3", "v", "end") + q.z(352, 164, "4", "r", "start") + q.z(322, 232, "5", "r", "start") + q.z(106, 232, "6", "c", "end") + q.l(194, 32, "II", "v", "start") + q.l(294, 124, "III", "r", "start") + q.l(194, 292, "IV", "c", "start") + q.l(34, 126, "I", "d"); });
  const h925 = V => V.khung(420, 320, "Hệ truyền động bài 9.13", () => { const q = he(V); return q.D(190, 20, 90, "d") + q.od(190, 34) + q.qv(190, 58, 1) + q.nv(190, 80, 54, 22, 1, .9, "d") + q.H(60, 370, 146, "v") + q.nh(262, 146, 62, 26, -1, .62, "v") + q.gh(110, 146, 40, 30, "v", "/") + q.gh(320, 146, 40, 30, "v", "\\") + q.gh(110, 226, 40, 50, "r", "\\") + q.H(60, 160, 226, "r") + q.gh(320, 226, 40, 50, "c", "/") + q.H(270, 370, 226, "c") + [[72, 146], [360, 146], [72, 226], [150, 226], [282, 226], [360, 226]].map(p => q.oh(...p)).join("") + q.l(204, 30, "I", "d", "start") + q.l(376, 140, "II", "v", "start") + q.l(44, 232, "III", "r") + q.l(376, 232, "IV", "c", "start") + q.z(126, 74, "1", "d", "end") + q.z(246, 216, "2", "v", "end") + q.z(90, 108, "3", "v", "end") + q.z(110, 298, "4", "r") + q.z(342, 108, "5", "v", "start") + q.z(320, 298, "6", "c"); });
  const h926 = V => V.khung(430, 344, "Hệ truyền động bài 9.14", () => { const q = he(V, { r: "v" }); return q.D(80, 20, 90, "d") + q.od(80, 34) + q.qv(80, 58, 1) + q.nv(80, 80, 46, 22, 1, .9, "d") + q.H(140, 390, 136, "v") + q.nh(140, 136, 52, 24, -1, .62, "v") + q.gh(210, 136, 34, 24, "v", "\\") + q.gh(330, 136, 34, 24, "v", "/") + q.H(180, 390, 204, "r") + q.gh(210, 204, 34, 44, "r", "/") + q.gh(330, 204, 34, 44, "r", "\\") + q.gh(270, 204, 34, 28, "r") + q.H(180, 390, 272, "c") + q.gh(270, 272, 34, 40, "c") + [[172, 136], [378, 136], [190 - 6, 204], [378, 204], [200, 272], [378, 272]].map(p => q.oh(...p)).join("") + q.l(94, 32, "I", "d", "start") + q.l(394, 130, "II", "v", "start") + q.l(394, 198, "III", "r", "start") + q.l(394, 266, "IV", "c", "start") + q.z(26, 74, "1", "d", "end") + q.z(136, 206, "2", "v") + q.z(210, 104, "3", "v") + q.z(330, 104, "3'", "v") + q.z(236, 252, "4", "r") + q.z(330, 266, "4'", "r") + q.z(270, 168, "5", "r") + q.z(270, 336, "6", "c"); }, { x: -6 });
  const h92 = V => V.khung(760, 430, "Các dạng bộ truyền bánh răng", () => [["c3/a", "a) trụ răng thẳng"], ["c3/b", "b) răng nghiêng"], ["c3/c", "c) răng chữ V"], ["c3/d", "d) ăn khớp trong"], ["c3/e", "e) thanh răng"], ["c3/f", "f) nón răng thẳng"], ["c3/h", "g) nón răng xoắn"], ["c9/hyp", "h) trục chéo, nón"], ["c3/i", "k) trục chéo, trụ"]].map(([k, t], i) => { const x = i < 5 ? i * 152 : 76 + (i - 5) * 152, y = i < 5 ? 0 : 214; return V.anh(`hinh/${k}.webp`, x, y, 150, 150 * 1) + V.T(x + 75, y + 182, t, { z: 15 }); }).join(""));

  const d2 = (x, k = 2) => Web.so(x, k).replace(",", "{,}");
  // "=" khi số hiển thị đúng bằng giá trị thật, "≈" khi đã làm tròn
  const xb = (x, k = 2) => (Math.abs(x - +x.toFixed(k)) < 1e-9 ? "=" : "\\approx ") + d2(x, k);
  const PSI = .4, K0 = 1.4;
  Chuong({
    so: 9, ten: "Truyền động bánh răng", hoi: "Hộp số chỉ cần sai một răng là kẹt. Tính bánh răng bắt đầu từ đâu?",
    hinh: {
      "9.1": [A9 + "hop.webp", 900, 660, 640, "Hộp giảm tốc bánh răng hai cấp đã tháo nắp"], "9.2": h92, "9.3": h93, "9.4": h94, "9.5": h95, "9.6": h96, "9.7": [A9 + "ro.webp", 640, 520, 440, "Bề mặt răng bị tróc rỗ gần vòng chia"], "9.8": h98, "9.9": h99, "9.10": h910, "9.11": h911, "9.12": h912, "9.13": h913, "9.14": h914, "9.15": h915, "9.16": h916, "9.17": h917, "9.18": h918, "9.19": h919, "9.20": h920, "9.21a": h921a, "9.21b": h921b, "9.22": h922, "9.23": h923, "9.24": h924, "9.25": h925, "9.26": h926,
    },
    hoc: {
      ten: "Bánh răng thu nhỏ", dong: true,
      so: { z: ["$Z_1$", "răng", 17, 40, 1, 20], m: ["Môđun $m$", "", 0, 6, 1, 3, ["1,5 mm", "2 mm", "2,5 mm", "3 mm", "4 mm", "5 mm", "6 mm"]], z2: ["$Z_2$", "răng", 30, 80, 1, 40], be: ["Góc nghiêng $\\beta$", "°", 0, 40, 1, 15], N: ["Công suất $N$", "kW", 1, 20, 1, 5], n: ["$n_1$", "vòng/phút", 200, 1500, 50, 750], s: ["$[\\sigma]_{\\text{tx}}$", "N/mm²", 350, 900, 10, 500] },
      tinh(v) {
        const m = [1.5, 2, 2.5, 3, 4, 5, 6][v.m], cb = Math.cos(v.be * D), i = v.z2 / v.z, M1 = 9550000 * v.N / v.n, d1n = m * v.z / cb, P = 2 * M1 / d1n, A = (i + 1) * Math.cbrt((1.05e6 / (v.s * i)) ** 2 * K0 * v.N / (PSI * v.n / i)), y = heY(v.z), At = m * (v.z + v.z2) / 2, b = Math.max(10, Math.round(PSI * At)), su = 19.1e6 * K0 * v.N / (m * m * b * y * v.z * v.n);
        return { m, cb, i, M1, d1n, P, Pr: P * Math.tan(20 * D) / cb, Pa: P * Math.tan(v.be * D), A, y, At, b, su };
      },
      ve(v, r, b, t, V) {
        const { T, M } = V, vs = (x, k = 1) => Web.so(x, k);
        return V.khung(360, 270, "Mô phỏng bánh răng", m => {
          if (b === 0) {
            const d = r.m * v.z, k = Math.min(1.35, 218 / (d + 2 * r.m)), O = [180, 126], q = t * .3;
            return br(V, ...O, v.z, r.m * k, q, F1) + V.C(...O, d * k / 2, { s: M.gia, w: 1.4, d: "12 3 2 3" }) + V.C(...O, 9, { f: "#fff", w: 1.6 }) + V.T(180, 264, `d = ${vs(d)}; đỉnh ${vs(d + 2 * r.m)}; chân ${vs(d - 2.5 * r.m)} mm`, { b: 1 }) + V.L("M10 10h27", { w: 3 }) + T(12, 30, `${vs(27 / k / 1, 0)} mm`, { a: "start" });
          }
          if (b === 1) {
            const W = r.m * (v.z + v.z2), k = Math.min(.95, 344 / (W + 2 * r.m), 214 / (r.m * (v.z2 + 2))), mo = r.m * k, x1 = 180 - W * k / 2 + mo * v.z / 2, x2 = 180 + W * k / 2 - mo * v.z2 / 2, y = 118, a = t * .8;
            return br(V, x1, y, v.z, mo, a, F1) + br(V, x2, y, v.z2, mo, kn(a, v.z, 0, v.z2), F2) + V.C(x1, y, 5, { f: "#fff", w: 1.6 }) + V.C(x2, y, 5, { f: "#fff", w: 1.6 }) + V.L(`M${V.f(x1)} ${y}V250M${V.f(x2)} ${y}V250`, { w: .9 }) + V.do(x1, 242, x2, 242, `A = ${vs(r.At)} mm`, m, { b: 1 }) + V.quay(x1, y, 20, -2.2, -.6, m, { s: M.vt, m: m.vt }) + V.quay(x2, y, 26, -.6, -2.2, m, { s: M.vt, m: m.vt });
          }
          if (b === 2) {
            const cl = "h" + m.id, tb = Math.tan(v.be * D), pt = 26 / r.cb, sh = (t * 18) % pt, w = 150, x0 = 30;
            return `<clipPath id="${cl}"><rect x="${x0}" y="20" width="${w}" height="190"/></clipPath>` + V.R(x0, 20, w, 190, { f: "#eef3fb", w: 2 }) + `<g clip-path="url(#${cl})">${Array.from({ length: 22 }, (_, i) => { const y = 20 - 60 + i * pt + sh; return V.L(`M${x0} ${V.f(y)}L${x0 + w} ${V.f(y - w * tb)}v${V.f(11 / r.cb)}L${x0} ${V.f(y + 11 / r.cb)}Z`, { f: F1, s: "#6b83ab", w: 1.2 }); }).join("")}</g>` + V.L(`M10 115H200`, { w: 1, d: "12 3 2 3" }) + V.T(105, 234, `β = ${v.be}°`, { b: 1, c: M.phu })
              + V.C(275, 100, 38 / r.cb, { f: F1, s: M.dan, w: 2 }) + V.C(275, 100, 38, { d: "5 3", w: 1.4 }) + T(275, 178, `d₁ ${Math.abs(r.d1n - +r.d1n.toFixed(2)) < 1e-9 ? "=" : "≈"} ${vs(r.d1n, 2)} mm`, { b: 1, c: M.dan }) + T(275, 200, `thẳng: ${vs(r.m * v.z)} mm`) + T(180, 262, v.be === 0 ? "răng thẳng" : v.be < 8 ? "nghiêng ít quá, chưa êm hơn bao nhiêu" : v.be <= 20 ? "bánh răng nghiêng thường dùng 8° đến 20°" : v.be < 30 ? "lực dọc trục lớn, chỉ nên dùng cho răng chữ V" : "bánh răng chữ V dùng 30° đến 40°");
          }
          if (b === 3) {
            const k = 120 / Math.max(r.P, 1), W = [170, 78], kk = Math.min(1, r.P / 6000 * .7 + .45), L = x => x * k * kk, q = he(V);
            return q.H(20, 320, 150, "d") + q.gh(170, 150, 110, 72, "d", v.be ? "/" : 0) + q.qh(296, 150, 1) + q.cham(...W, 0, M.luc) + T(184, 60, `P ≈ ${vs(r.P, 0)} N`, { a: "start", b: 1, c: M.luc, nen: 1 }) + T(184, 75, "hướng vào trong", { a: "start", c: M.luc, nen: 1 }) + V.luc(170, 86, PI / 2, Math.max(16, L(r.Pr)), "luc", m) + T(180, 86 + Math.max(16, L(r.Pr)) - 2, `${s_(V, "P", "r")} ≈ ${vs(r.Pr, 0)} N`, { a: "start", b: 1, c: M.luc, nen: 1 }) + (v.be ? V.luc(160, 78, PI, Math.max(14, L(r.Pa)), "luc", m) + T(160 - Math.max(14, L(r.Pa)) - 4, 68, `${s_(V, "P", "a")} ≈ ${vs(r.Pa, 0)} N`, { a: "middle", b: 1, c: M.luc, nen: 1 }) : T(90, 68, `${s_(V, "P", "a")} = 0`, { b: 1, c: M.luc })) + T(180, 244, "Bánh dẫn: phía trên đang đi ra,", { z: 14 }) + T(180, 263, "lực P đẩy ngược vào", { z: 14 });
          }
          if (b === 4) {
            const A = r.A, k = Math.min(1.2, 250 / (A * 2 * 1.02)), a1 = A / (r.i + 1), a2 = A - a1, x1 = 180 - (a2 - a1) * k - A * k / 2 + (a2 - a1) * k / 2 + (a2 - a1) * k / 2 - 0, X1 = 180 - A * k / 2 - (a2 - a1) * k / 2, X2 = X1 + A * k, y = 116;
            return V.C(X1, y, a1 * k, { f: F1, s: M.dan, w: 2 }) + V.C(X2, y, a2 * k, { f: F2, s: M.bd, w: 2 }) + V.C(X1, y, 4, { f: M.ink }) + V.C(X2, y, 4, { f: M.ink }) + V.C(X1 + a1 * k, y, 5, { f: M.luc, s: "#fff" }) + V.L(`M${V.f(X1)} ${y}V248M${V.f(X2)} ${y}V248`, { w: .9 }) + V.do(X1, 240, X2, 240, `A ≥ ${vs(Math.ceil(A * 10 - 1e-9) / 10, 1)} mm`, m, { b: 1 }) + T(X1 + a1 * k, y - 12, "tiếp xúc", { c: M.luc, b: 1 }).replace("<text ", '<text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" ');
          }
          const xau = r.su > 110, k = 9 + r.m * 7.4, y0 = 212 - k * 2.3, q = 1 + .06 * Math.sin(t * 5) * (xau ? 1 : 0);
          return V.L("M20 212H340V240H20Z", { f: "#dfe5ee", w: 1.6 }) + rg(V, 180, y0, k, { f: xau ? "#f7d3d0" : "#e2e8f0", s: xau ? M.luc : M.gia }) + V.L(`M${180 - k * 1.02} ${y0 + k * 1.6}H${180 + k * 1.02}`, { s: xau ? M.luc : M.phu, w: 2.4, d: "6 3" }) + V.luc(180 + k * .38 + 60 * q, y0 - 22 * q, PI - .36, 58, "luc", m) + T(180 + k * .38 + 66, y0 - 24, s_(V, "P", "n"), { a: "start", b: 1, i: 1, c: M.luc }) + T(180, 262, `${s_(V, "σ", "u")} ≈ ${vs(r.su)} N/mm² ${xau ? ">" : "≤"} ${s_(V, "[σ]", "u")} = 110 N/mm²`, { b: 1, c: xau ? M.luc : M.gia });
        }, { tuDo: 1 });
      },
      buoc: [
        { ten: "Môđun", keo: ["z", "m"], bai: String.raw`Mọi kích thước của bánh răng đều suy ra từ **hai số**: số răng $Z$ và **môđun** $m$. Môđun nói răng to hay nhỏ: $m$ càng lớn, răng càng to.

- Đường kính chia: $d=mZ$
- Đỉnh răng cao $1m$, chân răng sâu $1{,}25m$

$$d_a=d+2m\qquad d_f=d-2{,}5m$$

Môđun phải lấy đúng số trong bảng tiêu chuẩn vì dao cắt răng chỉ làm sẵn các cỡ đó.

Bánh răng tiêu chuẩn ($\alpha=20^\circ$, $h_a=m$) cắt bằng dao thanh răng cần $Z\ge17$ để **không bị cắt chân răng**. Vì vậy thanh kéo $Z_1$ bắt đầu từ 17.`, hoi: ["Bánh răng 20 răng, $m=4$ mm. Đường kính đỉnh là bao nhiêu?", ["80 mm", 0, "Đó là đường kính chia $d=mZ$."], ["88 mm", 1, "Đúng. $80+2\\cdot4=88$: mỗi bên thêm một môđun."]], so: (v, r) => [`d=${d2(r.m)}\\cdot ${v.z}=${d2(r.m * v.z)}\\;\\text{mm}`, `d_a=${d2(r.m * v.z)}+2\\cdot ${d2(r.m)}=${d2(r.m * (v.z + 2))}\\;\\text{mm}`, `d_f=${d2(r.m * v.z)}-2{,}5\\cdot ${d2(r.m)}=${d2(r.m * (v.z - 2.5))}\\;\\text{mm}`] },
        { ten: "Khoảng cách trục", keo: ["z", "z2", "m"], bai: String.raw`Hai bánh ăn khớp thì **cùng môđun**. Hai vòng chia lăn sát vào nhau nên khoảng cách trục là tổng hai bán kính:

$$A=\frac{d_1+d_2}{2}=\frac{m\,(Z_1+Z_2)}{2}$$

Tỉ số truyền tính bằng số răng:

$$i=\frac{n_1}{n_2}=\frac{Z_2}{Z_1}$$

Ăn khớp trong thì đổi dấu cộng thành dấu trừ: $A=m(Z_2-Z_1)/2$.`, hoi: ["Bánh $m=3$ có ăn khớp được với bánh $m=4$ không?", ["Có, nếu số răng phù hợp", 0, "Bước răng khác nhau thì răng này không lọt vào rãnh kia."], ["Không", 1, "Đúng. Phải cùng môđun."]], so: (v, r) => [`A=\\frac{${d2(r.m)}\\,(${v.z}+${v.z2})}{2}=${d2(r.At)}\\;\\text{mm}`, `i=\\frac{${v.z2}}{${v.z}}${xb(r.i, 3)}`] },
        { ten: "Răng nghiêng", keo: ["be", "z", "m"], bai: String.raw`Răng thẳng vào khớp cả bề rộng cùng một lúc nên dễ va đập, ồn hơn. Răng **nghiêng** góc $\beta$ vào khớp từ từ nên êm hơn, chạy nhanh được.

Dao cắt đi theo hướng răng, nên môđun tiêu chuẩn là **môđun pháp** $m_n$. Nhìn từ mặt đầu, răng bị kéo giãn ra, phải **chia** cho $\cos\beta$:

$$d_1=\frac{m_nZ_1}{\cos\beta}\qquad A=\frac{m_n(Z_1+Z_2)}{2\cos\beta}$$

Chiều cao răng vẫn tính theo $m_n$, không chia.`, hoi: ["Tăng $\\beta$ thì đường kính chia thế nào?", ["Tăng", 1, "Đúng. $\\cos\\beta$ giảm, chia cho số nhỏ hơn nên $d$ tăng."], ["Giảm", 0, "Đó là khi nhân nhầm với $\\cos\\beta$."]], so: (v, r) => ({ ct: [`d_1=\\frac{${d2(r.m)}\\cdot ${v.z}}{\\cos ${v.be}^\\circ}${xb(r.d1n)}\\;\\text{mm}`], xau: v.be > 20 && v.be < 30 }) },
        { ten: "Ba lực trên răng", keo: ["be", "N", "n", "z", "m"], bai: String.raw`Từ mômen xoắn suy ra **lực vòng** $P$, rồi hai lực kia suy ra từ $P$:

$$M_1=9\,550\,000\,\frac{N}{n_1}\;\text{(N·mm)}\qquad P=\frac{2M_1}{d_1}$$

$$P_r=\frac{P\operatorname{tg}20^\circ}{\cos\beta}\qquad P_a=P\operatorname{tg}\beta$$

Chiều của lực:

- $P$ trên bánh **dẫn**: **ngược** chiều quay. Trên bánh bị dẫn: cùng chiều quay.
- $P_r$: hướng vào **tâm** bánh răng (với cặp ăn khớp ngoài).
- $P_a$: dọc trục, đẩy vào mặt răng đang làm việc. Răng thẳng thì $P_a=0$.`, hoi: ["Vì sao dùng $M_1$ bằng N·mm mà không dùng N·m?", ["Vì $d_1$ tính bằng mm", 1, "Đúng. N·mm chia mm mới ra N."], ["Vì số to dễ nhìn hơn", 0, "Lý do là đơn vị: $d_1$ đo bằng mm."]], so: (v, r) => { const c = Math.cos(v.be * D), k = Web.duSo({ M1: [r.M1, 1], d1: [r.d1n, 2], P: [r.P, 1], Pr: [r.Pr, 1], Pa: [r.Pa, 1] }, [["Pr", q => q.P * Math.tan(20 * D) / c], ["Pa", q => q.P * Math.tan(v.be * D)], ["P", q => 2 * q.M1 / q.d1]]); return [`M_1=9\\,550\\,000\\cdot\\frac{${v.N}}{${v.n}}${xb(r.M1, k.M1)}\\;\\text{N·mm}`, `d_1=\\frac{${d2(r.m)}\\cdot ${v.z}}{\\cos ${v.be}^\\circ}${xb(r.d1n, k.d1)}\\;\\text{mm};\\quad P=\\frac{2M_1}{d_1}${xb(r.P, k.P)}\\;\\text{N}`, `P_r=\\frac{P\\operatorname{tg}20^\\circ}{\\cos ${v.be}^\\circ}${xb(r.Pr, k.Pr)}\\;\\text{N};\\quad P_a=P\\operatorname{tg} ${v.be}^\\circ${xb(r.Pa, k.Pa)}\\;\\text{N}`]; } },
        { ten: "Chọn khoảng cách trục", keo: ["N", "n", "s"], bai: String.raw`Bộ truyền kín, bôi trơn tốt thường hỏng chủ yếu vì **tróc rỗ**: mặt răng bị ép đi ép lại rồi bong ra. Muốn mặt răng chịu nổi thì bánh răng phải đủ to, tức khoảng cách trục đủ lớn:

$$A\ge(i\pm1)\sqrt[3]{\left(\frac{1{,}05\cdot10^6}{[\sigma]_\text{tx}\,i}\right)^2\frac{KN}{\psi_A\,n_2}}$$

Ở đây xét răng thẳng, lấy $K=1{,}4$ và $\psi_A=0{,}4$. Trong giáo trình, công suất ở công thức này là $N_2$ (trục bị dẫn, đi cùng $n_2$); mô phỏng bỏ qua tổn thất nên lấy $N_2\approx N$. Giá trị tính được là **khoảng cách trục nhỏ nhất**; khi thiết kế phải lấy tròn lên rồi chọn theo dãy tiêu chuẩn.

Kéo $[\sigma]_\text{tx}$ lên: thép tôi cứng hơn thì hộp nhỏ hẳn lại. Vì vậy hộp số ô tô thường dùng bánh răng thấm than rồi tôi.`, hoi: ["Tốc độ $n$ giảm một nửa, công suất giữ nguyên. Hộp phải to lên hay nhỏ đi?", ["To lên", 1, "Đúng. Quay chậm thì mômen lớn, lực trên răng lớn."], ["Nhỏ đi", 0, "$n_2$ nằm dưới mẫu: $n_2$ giảm thì $A$ tăng."]], so: (v, r) => { const k = Web.duSo({ i: [r.i, 3], n: [v.n / r.i, 2], A: [r.A, 1] }, [["A", q => (q.i + 1) * Math.cbrt((1.05e6 / (v.s * q.i)) ** 2 * 1.4 * v.N / (.4 * q.n))], ["n", q => v.n / q.i]]); return [`i=\\frac{${v.z2}}{${v.z}}${xb(r.i, k.i)};\\quad n_2=\\frac{n_1}{i}${xb(v.n / r.i, k.n)}\\;\\text{vòng/phút}`, `A\\ge{(i+1)\\sqrt[3]{\\left(\\frac{1{,}05\\cdot10^6}{${v.s}\\,i}\\right)^2\\frac{1{,}4\\cdot ${v.N}}{0{,}4\\,n_2}}}${xb(r.A, k.A)}\\;\\text{mm}`]; } },
        { ten: "Kiểm tra bền uốn", keo: ["m", "z", "N", "n"], bai: String.raw`Mỗi răng như một cái **thanh ngàm** một đầu, bị đẩy ở ngọn, nên gốc răng chịu uốn. Kiểm tra (răng thẳng):

$$\sigma_u=\frac{19{,}1\cdot10^6\,KN}{m^2\,b\,y\,Z\,n}\le[\sigma]_u$$

- $y$: hệ số dạng răng, tra bảng theo số răng. Ít răng thì gốc răng mỏng, $y$ nhỏ.
- $b=\psi_AA$: chiều rộng răng.
- Ở đây lấy $K=1{,}4$ và $[\sigma]_u=110$ N/mm².

Môđun nằm dưới mẫu với **bình phương**. Răng không đủ bền uốn thì tăng $m$ thường là cách hiệu quả nhất.

Trong mô phỏng này $Z_1$, $Z_2$ giữ nguyên, nên $A=m(Z_1+Z_2)/2$ và $b=\psi_AA$ đều **tăng theo** $m$. Mẫu số có $m^2b$, tức tỉ lệ với $m^3$: tăng $m$ gấp đôi thì $\sigma_u$ còn khoảng **một phần tám**. Nếu giữ nguyên $b$ (chỉ đổi $m$ trong công thức) thì $\sigma_u$ còn một phần tư. Giáo trình cũng đặt $b=\psi_m m$ khi lập công thức thiết kế (9.14), nên ở đó $m$ có mũ ba.`, hoi: ["Trong mô phỏng, tăng $m$ từ 3 lên 6 mm (giữ $Z_1$, $Z_2$, $N$, $n$). Ứng suất uốn còn khoảng bao nhiêu?", ["Một nửa", 0, "Trong công thức là $m^2$, lại thêm $b$ tăng theo."], ["Một phần tư", 0, "Đó là khi giữ nguyên $b$. Ở đây $A$ gấp đôi nên $b=\\psi_AA$ cũng gấp đôi."], ["Một phần tám", 1, "Đúng. $m^2$ tăng 4 lần, $b$ tăng 2 lần, nên $m^2b$ tăng 8 lần."]], so: (v, r) => { const k = Web.duSo({ y: [r.y, 3], su: [r.su, 1] }, [["su", q => 19.1e6 * 1.4 * v.N / (r.m ** 2 * r.b * q.y * v.z * v.n)]]); return { ct: [`y${xb(r.y, k.y)}\\;(\\text{bảng 9.8})\\qquad b=\\psi_AA=0{,}4\\cdot ${d2(r.At)}${Math.abs(.4 * r.At - r.b) < 1e-9 ? "=" : "\\approx "}${r.b}\\;\\text{mm}`, `\\sigma_u=\\frac{19{,}1\\cdot10^6\\cdot1{,}4\\cdot ${v.N}}{${d2(r.m)}^2\\cdot ${r.b}\\cdot ${d2(r.y, k.y)}\\cdot ${v.z}\\cdot ${v.n}}${xb(r.su, k.su)}\\;\\text{N/mm}^2`], xau: r.su > 110, loi: r.su > 110 ? "Lớn hơn $[\\sigma]_u=110$ N/mm²: không thỏa điều kiện bền uốn. Nên tăng môđun." : "Không vượt $[\\sigma]_u=110$ N/mm²: thỏa điều kiện bền uốn đang xét." }; } },
      ],
    },
    gt: String.raw`## 9.1. Khái niệm chung

**Bộ truyền bánh răng** dùng để truyền chuyển động và công suất nhờ sự ăn khớp trực tiếp giữa các răng trên vành bánh răng.

[9.1] Bộ truyền bánh răng trong hộp giảm tốc

### 9.1.1. Phân loại

#### a. Theo vị trí tương đối giữa các trục

- Trục **song song**: bánh răng trụ răng thẳng, răng nghiêng và răng chữ V (hình 9.2 a – d).
- Trục **cắt nhau**: bánh răng nón răng thẳng và răng xoắn (hình 9.2 f, g).
- Trục **chéo nhau**: bánh răng nón và bánh răng trụ có trục chéo nhau (hình 9.2 h, k).

#### b. Theo sự phân bố giữa các răng trên bánh răng

- Bộ truyền **ăn khớp ngoài**: các bánh răng đều có răng ở phía ngoài (hình 9.2 a, b, c, f – k).
- Bộ truyền **ăn khớp trong**: một bánh răng có răng phía trong, một bánh răng có răng phía ngoài (hình 9.2 d).

[9.2] Các dạng bộ truyền bánh răng chủ yếu

#### c. Theo phương của răng so với đường sinh

Ta có bánh răng với răng **thẳng** (hình 9.2 a, d, e, f), răng **nghiêng** (hình 9.2 b), răng **chữ V** (hình 9.2 c), răng **xoắn** (hình 9.2 g, h, k).

#### d. Theo biên dạng răng

- Bánh răng **thân khai** (nhà bác học Ơle tìm ra).
- Bánh răng **xicloit** (biên dạng răng là đường cong xicloit), sử dụng chủ yếu trong đồng hồ và dụng cụ đo.
- Bánh răng **Nôvicốp** (biên dạng răng là cung tròn, làm tăng khả năng tải của bộ truyền).

Trong chương này chỉ khảo sát bánh răng thân khai.

### 9.1.2. Ưu, nhược điểm và phạm vi sử dụng

#### a. Ưu điểm

- Kích thước bộ truyền nhỏ gọn, khả năng tải lớn.
- Tỉ số truyền không thay đổi.
- Hiệu suất cao, có thể đạt $\eta=0{,}97\div0{,}99$.
- Tuổi thọ cao, làm việc với độ tin cậy cao.
- Làm việc với vận tốc cao, phạm vi công suất và tỉ số truyền khá rộng.

#### b. Nhược điểm

- Có nhiều tiếng ồn khi làm việc với vận tốc lớn.
- Chế tạo tương đối phức tạp, đòi hỏi chính xác cao.

#### c. Phạm vi sử dụng

Do có nhiều ưu điểm, bộ truyền bánh răng được sử dụng rộng rãi trong ngành chế tạo máy. Trong đó bộ truyền bánh răng trụ được sử dụng rộng rãi nhất, các bộ truyền còn lại sử dụng tùy vào kết cấu máy.

### 9.1.3. Các thông số của bộ truyền bánh răng

#### a. Bánh răng trụ răng thẳng không dịch chỉnh

Vòng tròn trên đó bước răng $p$ và góc ăn khớp $\alpha$ bằng bước răng và góc áp lực của thanh răng sinh gọi là **vòng chia**, có đường kính $d$. Hình trụ có đường kính $d$ gọi là hình trụ chia.

Vòng tròn đi qua tâm ăn khớp $W$ (vị trí hai bánh răng lăn và không trượt lên nhau) gọi là **vòng lăn**, có đường kính $d_w$. Khi thay đổi khoảng cách trục thì đường kính vòng lăn thay đổi. Đối với bánh răng không dịch chỉnh, vòng lăn trùng với vòng chia: $d=d_w$. Giáo trình này chỉ xét bánh răng tiêu chuẩn không dịch chỉnh.

Cung chắn giữa hai biên dạng răng cùng phía của hai răng liền kề nhau đo trên vòng chia gọi là **bước răng** $p$. Để các bánh răng ăn khớp với nhau thì hai bánh răng phải có cùng trị số **môđun**:

$$m=\frac{p}{\pi}$$

Giá trị môđun $m$ được tiêu chuẩn hóa, tra bảng 9.1.

[9.3] Các thông số hình học của bộ truyền bánh răng

Đường tiếp tuyến chung $N_1N_2$ của hai vòng cơ sở gọi là **đường ăn khớp**. Góc $\alpha$ tạo nên bởi đường $N_1N_2$ và đường vuông góc với đường nối tâm $O_1O_2$ gọi là **góc ăn khớp**. Giá trị tiêu chuẩn của $\alpha$ là 14,5°; 20°; 25°; 30°, thông thường sử dụng $\alpha=20^\circ$.

Đường kính vòng cơ sở là đường kính tạo nên đường thân khai biên dạng răng:

$$d_{b1}=d_1\cos\alpha;\qquad d_{b2}=d_2\cos\alpha$$

**Bảng 9.1. Trị số môđun của bánh răng trụ và bánh răng nón (mm)**

| Dãy | Môđun |
| Dãy 1 (ưu tiên) | 1; 1,25; 1,5; 2; 2,5; 3; 4; 5; 6; 8; 10; 12; 16; 20; 25; 32; 40; 50 |
| Dãy 2 | 1,125; 1,375; 1,75; 2,25; 2,75; 3,5; 4,5; 5,5; 7; 9; 11; 14; 18; 22; 28; 36; 45 |

Chú thích: đối với bánh răng nghiêng và bánh răng chữ V, trị số trong bảng là trị số môđun pháp $m_n$. Đối với bánh răng nón, trị số trong bảng là trị số môđun $m_e$ trên mặt nón lớn.

Khi ăn khớp, các điểm ăn khớp nằm trên đường ăn khớp và bắt đầu từ điểm $G_1$ (giao điểm của đường ăn khớp với vòng đỉnh răng bánh bị dẫn) đến điểm $G_2$ (giao điểm của đường ăn khớp với vòng đỉnh bánh dẫn). Chiều dài đoạn $G_1G_2$ gọi là **chiều dài đoạn ăn khớp**.

Tỉ số truyền của bộ truyền:

$$i=\frac{n_1}{n_2}=\frac{Z_2}{Z_1}\tag{9.1}$$

Trong đó $Z_1$, $Z_2$ là số răng bánh dẫn và bánh bị dẫn; $n_1$, $n_2$ là số vòng quay bánh dẫn và bị dẫn, vòng/phút.

#### b. Bánh răng trụ răng nghiêng

Bước pháp $p_n$ và môđun pháp $m_n$ đo trong tiết diện **vuông góc với phương răng**. Bước ngang $p_t$ và môđun ngang $m_t$ đo trong tiết diện **vuông góc với trục** bánh răng. Ta có:

$$p_n=p_t\cos\beta\tag{9.2}$$

$$m_n=m_t\cos\beta\tag{9.3}$$

Góc nghiêng răng $\beta$ thường chọn trong khoảng $8^\circ\le\beta\le20^\circ$, bánh răng chữ V trong khoảng $30^\circ\le\beta\le40^\circ$. Đối với bánh răng trụ răng nghiêng, giá trị môđun pháp $m_n$ được tiêu chuẩn hóa, tra bảng 9.1. Các thông số hình học khác cho trong bảng 9.2.

[9.4] Bước pháp và bước ngang trên mặt trụ chia trải phẳng

**Bảng 9.2. Các thông số hình học của bánh răng trụ không dịch chỉnh**

| Thông số | Răng thẳng | Răng nghiêng |
| Khoảng cách trục | $A=\dfrac{m}{2}(Z_2\pm Z_1)$ | $A=\dfrac{m_n}{2\cos\beta}(Z_2\pm Z_1)$ |
| Chiều cao đỉnh răng | $h_a=m$ | $h_a=m_n$ |
| Chiều cao chân răng | $h_f=1{,}25m$ | $h_f=1{,}25m_n$ |
| Chiều cao răng | $h=2{,}25m$ | $h=2{,}25m_n$ |
| Đường kính vòng chia | $d_1=mZ_1;\;d_2=mZ_2$ | $d_1=\dfrac{m_nZ_1}{\cos\beta};\;d_2=\dfrac{m_nZ_2}{\cos\beta}$ |
| Đường kính vòng lăn | $d_{w1}=d_1;\;d_{w2}=d_2$ | $d_{w1}=d_1;\;d_{w2}=d_2$ |
| Vòng đỉnh, ăn khớp ngoài | $d_{a1}=d_1+2m;\;d_{a2}=d_2+2m$ | $d_{a1}=d_1+2m_n;\;d_{a2}=d_2+2m_n$ |
| Vòng đỉnh, ăn khớp trong | $d_{a1}=d_1+2m;\;d_{a2}=d_2-2m$ | $d_{a1}=d_1+2m_n;\;d_{a2}=d_2-2m_n$ |
| Vòng chân, ăn khớp ngoài | $d_{f1}=d_1-2{,}5m;\;d_{f2}=d_2-2{,}5m$ | $d_{f1}=d_1-2{,}5m_n;\;d_{f2}=d_2-2{,}5m_n$ |
| Vòng chân, ăn khớp trong | $d_{f1}=d_1-2{,}5m;\;d_{f2}\approx2A+d_{a1}+0{,}5m$ | $d_{f1}=d_1-2{,}5m_n;\;d_{f2}\approx2A+d_{a1}+0{,}5m_n$ |
| Góc ăn khớp | $\alpha=20^\circ$ | $\alpha_n=20^\circ$; $\operatorname{tg}\alpha_t=\dfrac{\operatorname{tg}\alpha_n}{\cos\beta}$ |
| Vòng cơ sở | $d_b=d\cos\alpha$ | $d_b=d\cos\alpha_t$ |

Dấu **+** dùng cho ăn khớp ngoài, dấu **−** dùng cho ăn khớp trong.

**Ghi chú của web:** bản in ghi khoảng cách trục theo $(Z_1\pm Z_2)$; web viết $(Z_2\pm Z_1)$ vì khi ăn khớp trong bánh 2 là bánh răng trong có $Z_2>Z_1$, viết $Z_1-Z_2$ sẽ ra $A$ âm. Với răng nghiêng, $20^\circ$ là góc trong mặt phẳng pháp ($\alpha_n$); web ghi thêm góc trong mặt đầu $\alpha_t$ và hàng vòng cơ sở.

::note Số răng nhỏ nhất
Khi cắt bánh răng tiêu chuẩn ($\alpha=20^\circ$, $h_a=m$) bằng dao thanh răng, nếu số răng quá ít thì dao ăn lẹm vào chân răng, gọi là hiện tượng **cắt chân răng**: chân răng yếu đi và đoạn ăn khớp ngắn lại. Điều kiện không cắt chân răng (theo lý thuyết ăn khớp thân khai):

$$Z\ge Z_\text{min}=\frac{2h_a}{m\sin^2\alpha}=\frac{2}{\sin^220^\circ}\approx17{,}1$$

Vì vậy bánh răng tiêu chuẩn thường lấy $Z\ge17$ (bảng 9.8 cũng bắt đầu từ $Z=16$, 17). Muốn dùng ít răng hơn phải dịch chỉnh dao.
::

### 9.1.4. Độ chính xác của bộ truyền bánh răng

Khi chế tạo bánh răng không tránh khỏi các sai số: sai số bước răng, sai số dạng răng, độ không song song, độ đảo, sai số khoảng cách trục… Các sai số này dẫn đến hiện tượng tăng tiếng ồn khi làm việc và gây nên các dạng hỏng hóc cho bộ truyền.

Theo tiêu chuẩn hiện nay, khi chế tạo bánh răng có **12 cấp chính xác** giảm dần theo thứ tự từ 1 đến 12, thường dùng nhất là cấp chính xác 6, 7, 8 và 9.

**Bảng 9.3. Chọn cấp chính xác theo vận tốc vòng (m/s)**

| Loại bánh răng | Cấp 6 | Cấp 7 | Cấp 8 | Cấp 9 |
| Trụ, răng thẳng | ≤ 16 | ≤ 10 | ≤ 6 | ≤ 3 |
| Trụ, răng nghiêng và chữ V | ≤ 30 | ≤ 20 | ≤ 9 | ≤ 5 |
| Nón, răng thẳng | ≤ 9 | ≤ 6 | ≤ 3 | ≤ 2 |
| Nón, răng nghiêng và cong | ≤ 18 | ≤ 12 | ≤ 7 | ≤ 4 |

### 9.1.5. Kết cấu bánh răng

- Bánh răng **thẳng** thường dùng trong những bộ truyền có vận tốc trung bình hoặc thấp, trong các bộ truyền hở, trong các hộp tốc độ, hộp số cần di chuyển bánh răng dọc theo chiều trục để thay đổi tỉ số truyền.
- Bánh răng **nghiêng** thường dùng trong những bộ truyền có vận tốc trung bình hoặc cao.
- Bánh răng **chữ V** thường dùng trong những bộ truyền làm việc với tải trọng lớn, có vận tốc trung bình hoặc cao.

Nếu đường kính vòng chân bánh răng ít chênh lệch so với đường kính trục thì nên chế tạo **liền trục**. Khi khoảng cách từ vòng chân răng đến đáy rãnh then trên mayơ nhỏ hơn $2{,}5m$ đối với bánh răng trụ và $1{,}6m$ đối với bánh răng nón, thông thường nên chế tạo liền trục. Nếu đường kính vòng chân đủ lớn thì nên chế tạo bánh răng và trục riêng rồi lắp lên trục, truyền mômen xoắn bằng then hoặc trục then.

Bánh răng có $d<500$ mm thường được chế tạo thành một khối nguyên, phôi thường được rèn hoặc dập. Bánh răng có $d>500$ mm thường được chế tạo thành từng phần riêng như vành răng, mayơ, gân chịu lực rồi ghép lại bằng bu lông hoặc hàn.

### 9.1.6. Tải trọng

Khi bộ truyền bánh răng làm việc, do trục, ổ trục, vỏ hộp và bản thân bánh răng bị biến dạng hoặc do những sai số chế tạo cũng như lắp ghép, sẽ xuất hiện những tải trọng phụ. Đồng thời tải trọng có ích có thể phân bố không đều trên suốt chiều dài răng, ảnh hưởng đến sức bền của răng. Do đó khi tính toán phải kể đến những yếu tố trên bằng cách nhân thêm một **hệ số tải trọng** $K$.

Nếu gọi $P$ là tải trọng danh nghĩa, $N$ là công suất danh nghĩa, $P_t$, $N_t$ là tải trọng và công suất tính toán thì:

$$P_t=KP\quad\text{hoặc}\quad N_t=KN\tag{9.4}$$

với $K=K_t\cdot K_d$, trong đó:

- $K_t$: **hệ số tập trung tải trọng**, phụ thuộc vào độ cứng của bề mặt răng, độ cứng của trục, chiều rộng vành răng, tra bảng 9.4.
- $K_d$: **hệ số tải trọng động**, phụ thuộc vào cấp chính xác của bánh răng và vận tốc của bộ truyền, tra bảng 9.5 và bảng 9.6.

**Bảng 9.4. Hệ số tập trung tải trọng $K_t$**

| $\psi_d=\dfrac{b}{d_1}=\psi_A\dfrac{i\pm1}{2}$ | Ổ đối xứng, sát bánh răng | Không đối xứng, trục rất cứng | Không đối xứng, trục ít cứng | Bánh răng côngxôn |
| 0,2 | 1,00 | 1,00 | 1,05 | 1,15 |
| 0,4 | 1,00 | 1,04 | 1,10 | 1,22 |
| 0,6 | 1,03 | 1,08 | 1,16 | 1,32 |
| 0,8 | 1,05 | 1,13 | 1,22 | 1,45 |
| 1,0 | 1,10 | 1,18 | 1,29 | – |
| 1,2 | 1,14 | 1,23 | 1,36 | – |
| 1,4 | 1,19 | 1,29 | 1,45 | – |
| 1,6 | 1,25 | 1,35 | 1,55 | – |

Chú thích:

1. Đối với bộ truyền bánh răng nón $\psi_d=b/d_1$.
2. Trục được coi là ít cứng khi tỉ số khoảng cách hai ổ trục với đường kính trục lớn hơn 3.

**Bảng 9.5. Hệ số tải trọng động $K_d$ cho bánh răng thẳng và bánh răng nghiêng có $b\le\dfrac{2{,}5m_n}{\sin\beta}$**

| Cấp chính xác | Độ rắn HB | v < 1 m/s | 1 ÷ 3 | 3 ÷ 8 | 8 ÷ 12 |
| 6 | ≤ 350 | – | – | 1,20 | 1,30 |
| 6 | > 350 | – | – | 1,20 | 1,30 |
| 7 | ≤ 350 | – | 1,25 | 1,45 | 1,55 |
| 7 | > 350 | – | 1,20 | 1,30 | 1,40 |
| 8 | ≤ 350 | 1,00 | 1,35 | 1,55 | – |
| 8 | > 350 | 1,00 | 1,30 | 1,40 | – |
| 9 | ≤ 350 | 1,10 | 1,45 | – | – |
| 9 | > 350 | 1,10 | 1,40 | – | – |

**Bảng 9.6. Hệ số tải trọng động $K_d$ cho bánh răng chữ V hoặc bánh răng nghiêng có $b>\dfrac{2{,}5m_n}{\sin\beta}$**

| Cấp chính xác | Độ rắn HB | v < 3 m/s | 3 ÷ 8 | 8 ÷ 12 | 12 ÷ 18 | 18 ÷ 25 |
| 6 | ≤ 350 | – | 1,00 | 1,10 | 1,20 | 1,40 |
| 6 | > 350 | – | 1,00 | 1,00 | 1,10 | 1,20 |
| 7 | ≤ 350 | 1,00 | 1,00 | 1,20 | 1,30 | 1,50 |
| 7 | > 350 | 1,00 | 1,00 | 1,10 | 1,20 | 1,30 |
| 8 | ≤ 350 | 1,10 | 1,30 | 1,40 | – | – |
| 8 | > 350 | 1,10 | 1,20 | 1,30 | – | – |
| 9 | ≤ 350 | 1,20 | 1,40 | – | – | – |
| 9 | > 350 | 1,20 | 1,30 | – | – | – |

## 9.2. Các dạng hỏng và chỉ tiêu tính toán

Khi truyền mômen xoắn, tại vị trí ăn khớp sẽ sinh ra **lực pháp tuyến** $P_n$, lực này nằm trên đường ăn khớp và vuông góc với bề mặt thân khai của răng. Ngoài ra, khi ăn khớp cặp răng sẽ trượt lên nhau, tạo nên lực ma sát $F_\text{ms}=f\,P_n$. Dưới tác dụng của các lực này răng chịu trạng thái ứng suất phức tạp: **ứng suất tiếp xúc** $\sigma_\text{tx}$ và **ứng suất uốn** $\sigma_u$. Khả năng tải của bộ truyền chủ yếu phụ thuộc vào các giá trị ứng suất này. Các giá trị ứng suất thay đổi theo chu kỳ mạch động gián đoạn.

[9.5] Lực pháp tuyến và ứng suất trong răng thay đổi theo chu kỳ

Ứng suất thay đổi là nguyên nhân gây nên hỏng răng do mỏi: **gãy răng** do ứng suất uốn và **tróc rỗ bề mặt** do ứng suất tiếp xúc. Ngoài ra, ứng suất tiếp xúc cùng với ma sát sinh ra trên bề mặt răng là nguyên nhân gây mòn, dính và các dạng hư hỏng bề mặt khác của răng.

### 9.2.1. Gãy răng

Gãy răng là dạng hỏng rất nghiêm trọng do ứng suất uốn gây nên, không những làm cho bộ truyền mất khả năng làm việc mà còn làm hỏng trục, ổ trục. Gãy răng thường bắt đầu ở **chân răng**, nơi ứng suất uốn sinh ra lớn nhất. Răng bị gãy có thể do quá tải, mỏi, vật liệu giòn, chế tạo không chính xác hay sử dụng sai quy cách…

[9.6] Gãy răng

Để tránh răng bị gãy phải tính theo độ bền uốn, và nếu phải làm việc quá tải cần kiểm tra ứng suất quá tải. Mặt khác phải tăng môđun răng, dùng phương pháp nhiệt luyện để tăng bền, giảm tập trung ứng suất bằng cách tăng bán kính góc lượn chân răng.

### 9.2.2. Tróc rỗ bề mặt răng

Tróc rỗ bề mặt răng là dạng hỏng chủ yếu của các bộ truyền **kín, bôi trơn tốt**, do ứng suất tiếp xúc và ma sát trên bề mặt răng gây nên. Sau một thời gian làm việc, trên bề mặt răng xuất hiện những vết nứt mỏi. Những vết này phát triển theo hướng vận tốc trượt (hướng lực ma sát). Khi ăn khớp, các vết nứt chịu tác dụng thêm của áp suất dầu làm cho vết nứt phát triển nhanh thêm, cuối cùng các mảnh kim loại tróc ra.

[9.7] Tróc rỗ bề mặt răng, tập trung gần vòng chia về phía chân răng

- Độ rắn bề mặt thấp, $HB<350$: hiện tượng tróc chỉ xảy ra một thời gian ngắn rồi dừng lại, gọi là **tróc nhất thời**.
- Độ rắn bề mặt cao, $HB>350$: hiện tượng tróc thường phát triển thêm, gọi là **tróc lan**.
- Bộ truyền ít được bôi trơn hoặc bộ truyền hở: hiện tượng tróc thường không xảy ra, vì bề mặt răng bị mài mòn trước khi vết nứt mỏi xuất hiện.

Để tránh tróc rỗ phải tính răng theo độ bền tiếp xúc, nâng cao độ rắn bề mặt răng bằng nhiệt luyện, nâng cao cấp chính xác của răng theo chỉ tiêu tiếp xúc.

### 9.2.3. Dính răng

Dính răng xảy ra ở các bộ truyền chịu **tải lớn**, làm việc với **vận tốc cao**. Tại chỗ ăn khớp nhiệt độ sinh ra quá cao, màng dầu bôi trơn bị phá vỡ làm cho cặp răng trực tiếp tiếp xúc với nhau, áp suất và nhiệt độ làm cặp răng dính vào nhau. Khi chúng chuyển động thì những mảnh kim loại nhỏ sẽ đứt khỏi bánh răng này và bám chặt vào bánh răng kia, làm cho bề mặt răng gồ ghề, dạng răng bị méo mó.

### 9.2.4. Mòn răng

Mòn răng thường xảy ra trong các bộ truyền bôi trơn không tốt, dầu bôi trơn bị bẩn, hay trong các bộ truyền **hở** làm việc với môi trường nhiều bụi. Răng thường mòn nhiều ở đỉnh và chân răng, vì đây là vị trí có vận tốc trượt lớn. Mòn răng làm cho dạng răng thay đổi, tải trọng động tăng lên, tiết diện răng giảm xuống, ứng suất tăng lên, cuối cùng răng bị gãy.

Để giảm mòn có thể tăng độ rắn và độ nhẵn bề mặt răng, giữ không cho các hạt mài mòn, bụi rơi vào bộ truyền, dùng dầu bôi trơn tốt và thích hợp.

[9.8] Các dạng hỏng bề mặt răng

## 9.3. Tính sức bền bộ truyền bánh răng trụ răng thẳng

### 9.3.1. Lực tác dụng lên bộ truyền

Khi bộ truyền làm việc, các răng của bánh dẫn và bị dẫn chịu lực pháp tuyến $P_n$, lực này nằm trên đường ăn khớp và vuông góc với bề mặt thân khai của răng. Phân tích lực $P_n$ thành 2 lực: **lực vòng** $P$ và **lực hướng tâm** $P_r$.

Lực vòng $P_1$ **ngược** chiều với chiều quay bánh dẫn, $P_2$ **cùng** chiều với chiều quay bánh bị dẫn. Với cặp ăn khớp ngoài, lực hướng tâm $P_{r1}$, $P_{r2}$ hướng vào tâm bánh răng tương ứng.

$$P_{n1}=\frac{P_1}{\cos\alpha}=P_{n2}\tag{9.5}$$

$$P_1=\frac{2M_1}{d_1}=P_2\tag{9.6}$$

$$P_{r1}=P_1\operatorname{tg}\alpha=P_{r2}\tag{9.7}$$

Trong đó $M_1$ là mômen xoắn trên bánh răng dẫn 1; $\alpha$ là góc áp lực, thường lấy $\alpha=20^\circ$.

[9.9] Lực tác dụng lên bánh dẫn của cặp bánh răng trụ răng thẳng

### 9.3.2. Tính theo sức bền tiếp xúc

Ứng suất tiếp xúc được tính theo công thức Héc (Hertz):

$$\sigma_\text{tx}=0{,}418\sqrt{\frac{qE}{\rho}}\tag{9.8}$$

**Tải trọng riêng** $q$ tác dụng lên cặp răng ăn khớp:

$$q=\frac{P_n}{b}=\frac{P}{b\cos\alpha}=\frac{2\cdot9{,}55\cdot10^6\,KN_2}{b\,d_2\cos\alpha\,n_2}=\frac{9{,}55\cdot10^6\,(i\pm1)\,KN_2}{b\,A\,i\cos\alpha\,n_2}$$

**Bán kính cong tương đương** $\rho$ của cặp bánh răng ăn khớp:

$$\frac1\rho=\frac1{\rho_1}\pm\frac1{\rho_2};\qquad\rho_1=\frac{d_1}{2}\sin\alpha=\frac{A}{i\pm1}\sin\alpha;\qquad\rho_2=\frac{d_2}{2}\sin\alpha=\frac{A\,i}{i\pm1}\sin\alpha$$

$$\rho=\frac{A\,i}{(i\pm1)^2}\sin\alpha$$

[9.10] Bán kính cong tại tâm ăn khớp

**Môđun đàn hồi tương đương** của vật liệu làm bánh răng:

$$E=\frac{2E_1E_2}{E_1+E_2}$$

với $E_1$, $E_2$ là môđun đàn hồi của vật liệu bánh dẫn, bị dẫn. Cặp bánh răng đều làm bằng thép thì $E=2{,}15\cdot10^5$ N/mm².

Với dạng răng tiêu chuẩn $\alpha=20^\circ$, thay $q$, $E$, $\rho$ vào công thức Héc ta được điều kiện bền tiếp xúc:

$$\sigma_\text{tx}=\frac{1{,}05\cdot10^6}{A\,i}\sqrt{\frac{(i\pm1)^3\,KN_2}{b\,n_2}}\le[\sigma]_\text{tx}\tag{9.9}$$

$K$ là hệ số tải trọng, thường chọn sơ bộ $K=1{,}3\div1{,}5$. Khi thiết kế thường chọn trước **hệ số bề rộng vành răng** $\psi_A=b/A$:

- $\psi_A=0{,}15\div0{,}3$: tải trọng nhỏ;
- $\psi_A=0{,}3\div0{,}45$: tải trọng trung bình;
- $\psi_A=0{,}45\div0{,}6$: tải trọng nặng;
- $\psi_A=0{,}8\div1$: bánh răng chữ V.

Nếu lấy $\psi_A$ lớn thì kích thước bộ truyền nhỏ gọn, khả năng tải tăng nhưng bề rộng bánh răng lớn. Vì vậy bánh răng phải chế tạo chính xác và trục phải đảm bảo độ cứng vững.

Thế $\psi_A$ vào (9.9) và biến đổi ta được công thức **thiết kế** tính khoảng cách trục:

$$A\ge(i\pm1)\sqrt[3]{\left(\frac{1{,}05\cdot10^6}{[\sigma]_\text{tx}\,i}\right)^2\frac{KN_2}{\psi_A\,n_2}}\tag{9.10}$$

**Ghi chú của web:** trong các công thức theo sức bền tiếp xúc (9.9), (9.10), (9.19), (9.20), (9.46), (9.47), $N_2$ là công suất trên trục bị dẫn (kW), đi cùng số vòng quay $n_2$ của trục đó; bỏ qua mất mát thì $N_2\approx N_1$.

### 9.3.3. Tính theo sức bền uốn

Trong quá trình ăn khớp, lực pháp tuyến $P_n$ di chuyển trên suốt bề mặt răng, và khi $P_n$ tác dụng tại **đỉnh răng** sẽ làm cho răng chịu ứng suất uốn lớn nhất. Trượt lực $P_n$ theo đường ăn khớp về mặt phẳng đối xứng của răng và phân tích thành 2 thành phần: $P_n\cos\alpha'$ gây nên uốn và $P_n\sin\alpha'$ gây nên nén.

[9.11] Ứng suất uốn và nén tại chân răng

Ứng suất danh nghĩa tại chân răng:

$$\sigma=\sigma_u-\sigma_n=\frac{M_u}{W_u}-\frac{P_c}{F}\tag{9.11}$$

- $\sigma_u$, $\sigma_n$: ứng suất uốn và ứng suất nén sinh ra trong răng;
- $M_u=P_nl\cos\alpha'$: mômen uốn; $W_u=\dfrac{bs^2}{6}$: mômen chống uốn;
- $P_c=P_n\sin\alpha'$: lực gây nén; $F=bs$: diện tích tiết diện nguy hiểm;
- $b$, $s$: bề rộng, chiều dày răng tại tiết diện nguy hiểm;
- $\alpha'$: góc áp lực ở đỉnh răng, thông thường $\alpha'=28^\circ\div30^\circ$;
- $l$: chiều dài cánh tay đòn của lực uốn.

**Ghi chú của web:** bản in ký hiệu lực gây nén là $P$; web đổi thành $P_c$ để khỏi trùng với lực vòng $P$ dùng ngay bên dưới ($P_n=P/\cos\alpha_w$).

Thay vào (9.11), thế $P_n=P/\cos\alpha_w$, nhân tử và mẫu với môđun $m$:

$$\sigma=\frac{P}{mb}\left(\frac{6ml\cos\alpha'}{s^2\cos\alpha_w}-\frac{m\sin\alpha'}{s\cos\alpha_w}\right);\qquad\frac1y=\frac{6ml\cos\alpha'}{s^2\cos\alpha_w}-\frac{m\sin\alpha'}{s\cos\alpha_w}$$

$y$ gọi là **hệ số dạng răng**, tra bảng 9.8. Điều kiện bền uốn:

$$\sigma_u=\frac{P}{m\,b\,y}\le[\sigma]_u\tag{9.12}$$

Đổi lực vòng $P$ sang công suất $N$ và số vòng quay $n$:

$$\sigma_u=\frac{19{,}1\cdot10^6\,KN}{m^2\,b\,y\,Z\,n}\le[\sigma]_u\tag{9.13}$$

Đặt $\psi_m=b/m$ là hệ số chiều rộng vành răng theo môđun (bảng 9.7), thế $b=\psi_mm$ ta được công thức thiết kế môđun:

$$m\ge\sqrt[3]{\frac{19{,}1\cdot10^6\,KN}{y\,Z\,\psi_m\,[\sigma]_u\,n}}\tag{9.14}$$

Để khỏi phải kiểm nghiệm sức bền uốn cho cả 2 bánh răng, ta so sánh tích $[\sigma]_{u1}y_1$ và $[\sigma]_{u2}y_2$, chỉ cần kiểm nghiệm cho bánh nào có **tích nhỏ**; nếu đủ bền thì bánh kia sẽ thừa bền.

**Bảng 9.7. Trị số lớn nhất của $\psi_m=b/m$**

| Loại truyền động | Độ rắn | $\psi_m$ không quá |
| Bộ truyền chính xác cao, chịu tải trọng lớn; trục, ổ và vỏ có độ cứng cao | HB ≤ 350 | 45 ÷ 30 |
| Như trên | HB ≥ 350 | 30 ÷ 20 |
| Bộ truyền thông thường trong hộp giảm tốc, trục và ổ tương đối cứng | HB ≤ 350 | 30 ÷ 20 |
| Như trên | HB ≥ 350 | 20 ÷ 15 |
| Bộ truyền kém chính xác, bộ truyền hở, bộ truyền lắp côngxôn như bánh răng nón, bánh răng di động trong hộp giảm tốc | – | 15 ÷ 10 |

**Ghi chú của web:** hai hàng "HB ≤ 350" và "HB ≥ 350" trùng nhau ở HB = 350; bảng 9.5 và 9.6 chia "≤ 350" và "> 350". Hàng cuối ghi "hộp giảm tốc" đúng bản in; bánh răng di động (bánh răng trượt để đổi số) thường gặp trong hộp tốc độ. Chữ trong bảng giữ đúng giáo trình.

## 9.4. Tính sức bền bộ truyền bánh răng trụ răng nghiêng

### 9.4.1. Lực tác dụng lên bộ truyền

Phân tích lực pháp tuyến $P_n$ thành 3 lực thành phần: **lực vòng** $P$, **lực hướng tâm** $P_r$ và **lực dọc trục** $P_a$.

$$P_{n1}=P_{n2}=\frac{P_1}{\cos\alpha_n\cos\beta}\tag{9.15}$$

$$P_1=\frac{2M_1}{d_1}=P_2=\frac{2\cdot9{,}55\cdot10^6\,KN_1}{d_1n_1}\tag{9.16}$$

$$P_{r1}=\frac{P_1\operatorname{tg}\alpha_n}{\cos\beta}=P_{r2}\tag{9.17}$$

$$P_{a1}=P_1\operatorname{tg}\beta=P_{a2}\tag{9.18}$$

Trong đó $\alpha_n$ là góc ăn khớp trong mặt phẳng pháp tuyến, thường $\alpha_n=20^\circ$; $\beta$ là góc nghiêng răng; $M_1$ là mômen xoắn trên bánh dẫn.

**Ghi chú của web:** trong (9.16), $K$ là hệ số tải trọng, dùng khi tính sức bền; khi đó $M_1$ là mômen đã nhân $K$. Nếu chỉ tính lực danh nghĩa như các bài tập thì lấy $K=1$.

Khi xác định chiều của các lực, cần chú ý:

- Lực vòng $P_1$ luôn **ngược** chiều quay bánh dẫn, $P_2$ **cùng** chiều quay bánh bị dẫn.
- Lực dọc trục $P_a$ phụ thuộc vào chiều quay, hướng nghiêng răng và bánh răng là dẫn hay bị dẫn, nhưng nó luôn hướng **vào mặt răng làm việc**.
- Lực hướng tâm hướng về phía tâm trục (cặp ăn khớp ngoài).

[9.12] Lực trên bánh răng nghiêng: ba thành phần trên bánh dẫn, và chiều của chúng trên cả hai bánh

::note Tìm nhanh chiều lực dọc trục
Trên bánh **dẫn**: răng nghiêng phải dùng bàn tay phải, nghiêng trái dùng bàn tay trái. Nắm các ngón theo chiều quay, ngón cái chỉ chiều $P_{a1}$. Trên bánh bị dẫn, $P_{a2}$ ngược lại.
::

### 9.4.2. Tính theo sức bền tiếp xúc

Tính tương tự bộ truyền bánh trụ răng thẳng nhưng chú ý thay các thông số $q$, $\rho$ cho phù hợp:

- Bán kính cong của bánh trụ răng nghiêng lớn hơn bán kính cong của bánh trụ răng thẳng $1/\cos^2\beta$ lần.
- Tải trọng riêng $q$ phân bố không đều trên suốt chiều dài răng nên phải nhân thêm hệ số $k_n$.

[9.13] Phân bố tải trọng riêng $q$ dọc theo đường tiếp xúc

Đặt $\theta=\dfrac{1}{k_n\cos^2\beta}$, thường lấy $\theta=1{,}15\div1{,}35$:

$$\sigma_\text{tx}=0{,}418\sqrt{\frac{qE}{\rho\,\theta}}=\frac{1{,}05\cdot10^6}{A\,i}\sqrt{\frac{(i\pm1)^3\,KN_2}{b\,\theta\,n_2}}\le[\sigma]_\text{tx}\tag{9.19}$$

**Ghi chú của web:** với $\beta=8^\circ\div20^\circ$ thì $1/\cos^2\beta=1{,}02\div1{,}13$, nhỏ hơn $\theta=1{,}15\div1{,}35$. Trị số khuyên dùng có thể đã kể thêm việc nhiều đôi răng cùng ăn khớp; web giữ nguyên trị số này.

Đặt $\psi_A=b/A$, công thức thiết kế khoảng cách trục:

$$A\ge(i\pm1)\sqrt[3]{\left(\frac{1{,}05\cdot10^6}{[\sigma]_\text{tx}\,i}\right)^2\frac{KN_2}{\psi_A\,\theta\,n_2}}\tag{9.20}$$

### 9.4.3. Tính theo sức bền uốn

Tính tương tự bánh trụ răng thẳng với hai điểm thay đổi. Thứ nhất, hệ số dạng răng $y$ tra bảng 9.8 theo **số răng tương đương**:

$$Z_\text{tđ}=\frac{Z}{\cos^3\beta}$$

Hệ số dạng răng $y$ của bánh răng trụ răng nghiêng lớn hơn $y$ của bánh răng trụ răng thẳng.

Thứ hai, vì đường tiếp xúc nằm chếch trên bề mặt răng, ứng suất nguy hiểm về uốn sinh ra tại tiết diện chéo. Ứng suất tại tiết diện chéo này bằng $\cos^2\beta$ lần ứng suất tại tiết diện đáy răng.

**Bảng 9.8. Hệ số dạng răng $y$ khi $\alpha=20^\circ$, $h_a=m_n$ và $c=0{,}25m_n$** ($\xi$: hệ số dịch chỉnh dao)

| $Z$ hoặc $Z_\text{tđ}$ | $\xi=-0{,}2$ | $\xi=0$ | $\xi=0{,}2$ | $\xi=0{,}5$ |
| 16 | – | 0,338 | 0,436 | 0,526 |
| 17 | – | 0,357 | 0,444 | 0,528 |
| 20 | – | 0,392 | 0,461 | 0,532 |
| 25 | 0,353 | 0,429 | 0,478 | 0,536 |
| 30 | 0,392 | 0,451 | 0,492 | 0,539 |
| 40 | 0,435 | 0,476 | 0,510 | 0,546 |
| 50 | 0,458 | 0,490 | 0,519 | 0,549 |
| 60 | 0,471 | 0,499 | 0,525 | 0,553 |
| 80 | 0,487 | 0,511 | – | – |
| ≥ 100 | 0,495 | 0,517 | – | – |

Bánh răng thẳng có $\sigma_u=\dfrac{P}{mby}$, bánh răng nghiêng có $\sigma_u=\dfrac{P\cos^2\beta}{m_tby}$. Thế $m_t=\dfrac{m_n}{\cos\beta}$, $d=\dfrac{m_nZ}{\cos\beta}$ và $P=\dfrac{2\cdot9{,}55\cdot10^6KN}{dn}$ ta được $\sigma_u=\dfrac{19{,}1\cdot10^6KN\cos^4\beta}{m_n^2Zbyn}$. Gộp phần phụ thuộc $\beta$ vào hệ số $\theta'$, lấy $\theta'=1{,}4\div1{,}6$, điều kiện bền uốn là:

$$\sigma_u=\frac{19{,}1\cdot10^6\,KN}{m_n^2\,Z\,b\,y\,n\,\theta'}\le[\sigma]_u\tag{9.21}$$

**Ghi chú của web:** bản in thế $d=m_nZ$ và đặt $\theta'=1/\cos^3\beta$; web sửa thành $d=m_nZ/\cos\beta$ (bảng 9.2) nên thừa số theo $\beta$ là $\cos^4\beta$. Với $\beta=8^\circ\div20^\circ$, cả $1/\cos^3\beta$ ($1{,}03\div1{,}21$) lẫn $1/\cos^4\beta$ ($1{,}04\div1{,}28$) đều nhỏ hơn $\theta'=1{,}4\div1{,}6$ mà bản in khuyên dùng; trị số này có thể đã kể thêm ảnh hưởng của nhiều đôi răng cùng ăn khớp, bản in không nói rõ, nên kiểm lại. Web giữ $\theta'=1{,}4\div1{,}6$ như bản in.

Đặt $\psi_m=b/m_n$ (bảng 9.7), công thức thiết kế môđun pháp:

$$m_n\ge\sqrt[3]{\frac{19{,}1\cdot10^6\,KN}{y\,Z\,\psi_m\,[\sigma]_u\,n\,\theta'}}\tag{9.22}$$

## 9.5. Tính sức bền bộ truyền bánh răng nón răng thẳng

### 9.5.1. Các thông số cơ bản

Bộ truyền bánh răng nón thường dùng để truyền chuyển động giữa các trục **giao nhau** một góc nào đó, thường là góc vuông. Dưới đây chỉ trình bày bộ truyền bánh răng nón có trục vuông góc.

Tương tự như bánh răng trụ có mặt trụ chia và mặt trụ lăn, bánh răng nón cũng có mặt nón lăn và **mặt nón chia**, thường trùng nhau. Các góc nón chia được kí hiệu $\delta_1$ đối với bánh dẫn 1 và $\delta_2$ đối với bánh bị dẫn 2.

Các mặt nón có đường sinh vuông góc với đường sinh mặt nón chia gọi là các **mặt nón phụ**. Nếu cắt bánh răng nón bởi mặt nón phụ, ta được dạng răng gần giống bánh răng trụ có bán kính vòng chia bằng chiều dài mặt nón phụ. Bánh răng trụ này gọi là **bánh răng trụ tương đương** với bánh răng nón.

Vành bánh răng nón được giới hạn bởi hai mặt nón phụ ngoài và trong, gọi là **mặt nón lớn** và **mặt nón nhỏ**. Khoảng cách giữa chúng đo theo đường sinh mặt nón chia gọi là chiều rộng vành răng $b$. Môđun và kích thước của bánh răng nón thường cho trên mặt nón lớn để tiện cho việc đo.

[9.14] Các thông số hình học của bộ truyền bánh răng nón răng thẳng

Với góc giữa hai trục $\delta_1+\delta_2=90^\circ$:

$$\delta_1=\operatorname{arctg}\frac{Z_1}{Z_2}=\operatorname{arctg}\frac1i\tag{9.23}$$

$$\delta_2=\operatorname{arctg}\frac{Z_2}{Z_1}=\operatorname{arctg} i=90^\circ-\delta_1\tag{9.24}$$

$$i=\frac{n_1}{n_2}=\frac{Z_2}{Z_1}\tag{9.25}$$

Môđun mặt nón lớn $m_e$ (được tiêu chuẩn) và môđun trung bình $m$:

$$m_e=\frac{p_e}{\pi};\qquad m=\frac{p}{\pi}\tag{9.26}$$

Đường kính vòng chia mặt nón lớn và mặt nón trung bình:

$$d_{e1}=m_eZ_1;\quad d_{e2}=m_eZ_2\tag{9.27}$$

$$d_1=mZ_1;\quad d_2=mZ_2\tag{9.28}$$

Chiều cao răng, chiều cao đỉnh răng, chiều cao chân răng trên mặt nón lớn:

$$h_e=h_{ae}+h_{fe}=2{,}2m_e\tag{9.29}$$

$$h_{ae}=m_e\tag{9.30}$$

$$h_{fe}=1{,}2m_e\tag{9.31}$$

Đường kính vòng đỉnh răng trên mặt nón lớn:

$$d_{ae1}=d_{e1}+2h_{ae}\cos\delta_1=m_e(Z_1+2\cos\delta_1);\quad d_{ae2}=m_e(Z_2+2\cos\delta_2)\tag{9.32}$$

Đường kính vòng chân răng trên mặt nón lớn:

$$d_{fe1}=d_{e1}-2h_{fe}\cos\delta_1=m_e(Z_1-2{,}4\cos\delta_1);\quad d_{fe2}=m_e(Z_2-2{,}4\cos\delta_2)\tag{9.33}$$

Chiều dài nón và chiều dài nón trung bình:

$$R_e=\frac{m_e}{2}\sqrt{Z_1^2+Z_2^2}\tag{9.34}$$

$$R=R_e-\frac b2=\frac m2\sqrt{Z_1^2+Z_2^2}\tag{9.35}$$

Mối liên hệ giữa $m_e$ và $m$:

$$m=m_e\,\frac{R_e-0{,}5b}{R_e}\tag{9.36}$$

Đường kính vòng chia trung bình còn tính theo:

$$d_1=2(R_e-0{,}5b)\sin\delta_1=\frac{2R}{\sqrt{i^2+1}}\tag{9.37}$$

$$d_2=2(R_e-0{,}5b)\sin\delta_2=\frac{2Ri}{\sqrt{i^2+1}}\tag{9.38}$$

Đường kính vòng chia và số răng của bánh răng trụ tương đương (tại mặt cắt trung bình):

$$d_{\text{tđ}1}=\frac{d_1}{\cos\delta_1};\quad d_{\text{tđ}2}=\frac{d_2}{\cos\delta_2}\tag{9.39}$$

$$Z_{\text{tđ}1}=\frac{Z_1}{\cos\delta_1};\quad Z_{\text{tđ}2}=\frac{Z_2}{\cos\delta_2}\tag{9.40}$$

### 9.5.2. Lực tác dụng lên bộ truyền

Phân tích lực pháp tuyến $P_n$ thành 3 thành phần: lực vòng $P$, lực hướng tâm $P_r$, lực dọc trục $P_a$. Hai trục vuông góc nên lực **hướng tâm** của bánh này là lực **dọc trục** của bánh kia:

$$P_1=\frac{2M_1}{d_1}=P_2\tag{9.41}$$

$$P_{r1}=P_1\operatorname{tg}\alpha\cos\delta_1=P_{a2}\tag{9.42}$$

$$P_{a1}=P_1\operatorname{tg}\alpha\sin\delta_1=P_{r2}\tag{9.43}$$

$$P_{n1}=\frac{P_1}{\cos\alpha}=P_{n2}\tag{9.44}$$

[9.15] Lực tác dụng lên cặp bánh răng nón răng thẳng. Lực dọc trục luôn đẩy bánh răng ra xa đỉnh nón O

### 9.5.3. Tính theo sức bền tiếp xúc

Thực nghiệm cho thấy bộ truyền bánh nón chỉ có thể truyền được công suất khoảng **0,85** lần bộ truyền bánh trụ tương đương. Công thức Héc:

$$\sigma_\text{tx}=0{,}418\sqrt{\frac{qE}{0{,}85\,\rho}}\tag{9.45}$$

Bán kính cong tương đương của cặp bánh răng ăn khớp:

$$\frac1\rho=\frac1{\rho_1}+\frac1{\rho_2};\quad\rho_1=\frac{d_1\sin\alpha}{2\cos\delta_1};\quad\rho_2=\frac{d_2\sin\alpha}{2\cos\delta_2}\;\Rightarrow\;\rho=\frac{(R_e-0{,}5b)\,i\sin\alpha}{i^2+1}$$

Tải trọng riêng:

$$q=\frac{P_n}{b}=\frac{P}{b\cos\alpha}=\frac{2\cdot9{,}55\cdot10^6KN_2}{b\cos\alpha\,d_2\,n_2}=\frac{9{,}55\cdot10^6\,KN_2\sqrt{i^2+1}}{b\cos\alpha\,(R_e-0{,}5b)\,i\,n_2}$$

Với cặp bánh răng thép ($E=2{,}15\cdot10^5$ N/mm²) và $\alpha=20^\circ$:

$$\sigma_\text{tx}=\frac{1{,}14\cdot10^6}{(R_e-0{,}5b)\,i}\sqrt{\frac{(i^2+1)^{3/2}\,KN_2}{b\,n_2}}\le[\sigma]_\text{tx}\tag{9.46}$$

Đặt $\psi_R=b/R_e$, công thức thiết kế chiều dài nón:

$$R_e\ge\sqrt{i^2+1}\,\sqrt[3]{\left(\frac{1{,}14\cdot10^6}{(1-0{,}5\psi_R)\,i\,[\sigma]_\text{tx}}\right)^2\frac{KN_2}{\psi_R\,n_2}}\tag{9.47}$$

Thường lấy $\psi_R=0{,}3\div0{,}33$.

### 9.5.4. Tính theo sức bền uốn

Cũng tương tự sức bền uốn bộ truyền bánh trụ, sức bền uốn bộ truyền bánh nón không thay đổi trên suốt chiều dài răng. Để tiện tính toán thường tính cho **tiết diện trung bình**, công thức cũng được suy từ bộ truyền bánh trụ với hệ số 0,85:

$$\sigma_u=\frac{P}{0{,}85\,m\,b\,y}$$

Trong đó $y$ tra bảng 9.8 theo $Z_\text{tđ}=\dfrac{Z}{\cos\delta}$. Thế $P=\dfrac{2\cdot9{,}55\cdot10^6KN}{dn}$ và $d=mZ$:

$$\sigma_u=\frac{22{,}5\cdot10^6\,KN}{m^2\,b\,y\,Z\,n}\le[\sigma]_u\tag{9.48}$$

Đặt $\psi_m=b/m$ (bảng 9.7), công thức thiết kế môđun trung bình:

$$m\ge\sqrt[3]{\frac{22{,}5\cdot10^6\,KN}{y\,Z\,\psi_m\,[\sigma]_u\,n}}\tag{9.49}$$

Từ môđun trung bình $m$ suy ra môđun trên mặt nón lớn $m_e$:

$$m_e=m\,\frac{R_e}{R_e-0{,}5b}\tag{9.50}$$

$$R_e=\frac m2\sqrt{Z_1^2+Z_2^2}+0{,}5b\tag{9.51}$$

## 9.6. Vật liệu và ứng suất cho phép

### 9.6.1. Vật liệu

Vật liệu làm bánh răng phải thỏa mãn sức bền uốn để răng không bị gãy, thỏa sức bền tiếp xúc để hạn chế tróc rỗ bề mặt, mòn và dính răng. **Thép nhiệt luyện** có thể đáp ứng được các yêu cầu trên, là loại vật liệu chủ yếu dùng để chế tạo bánh răng, ngoài ra còn dùng gang và vật liệu không kim loại.

- Bộ truyền chịu **tải lớn**, yêu cầu nhỏ gọn: dùng thép cacbon chất lượng tốt hoặc thép hợp kim nhiệt luyện đạt $HB>350$. Độ rắn của 2 bánh răng nên tương tự nhau hoặc chênh lệch khoảng 2 ÷ 3 HRC.
- Bộ truyền chịu **tải nhỏ hoặc trung bình**: dùng thép cacbon thường hóa, tôi cải thiện hoặc thép đúc, $HB\le350$. Chọn độ rắn bánh răng nhỏ lớn hơn bánh răng lớn khoảng 25 ÷ 30 HB:

$$HB_1=HB_2+(25\div30)$$

- Bộ truyền **hở**, vận tốc thấp, tải nhỏ, không yêu cầu nhỏ gọn: có thể dùng gang.
- Bộ truyền chịu tải nhỏ, yêu cầu **êm**: có thể dùng chất dẻo.

Nhiệt luyện bánh răng thường dùng các phương pháp sau:

- **Tôi thể tích**: đạt độ cứng 45 ÷ 55 HRC, dùng cho thép có thành phần cacbon cao như C45, 40Cr, 40CrNi…
- **Tôi bề mặt**: 48 ÷ 50 HRC, dùng cho bánh răng có môđun $m\ge5$ mm, vật liệu C45, 40Cr, 40CrNi…
- **Thấm than**: quy trình lâu và đắt tiền, đạt độ cứng cao 58 ÷ 63 HRC, áp dụng cho thép cacbon thấp như C15, C20 và thép hợp kim như 20Cr, 12CrNi3A… Bề dày lớp thấm 0,1 ÷ 0,15 mm.
- **Thấm nitơ**: bề dày thấm 0,1 ÷ 0,6 mm. Bánh răng nhạy với quá tải và không thích hợp khi có sự mài mòn, dùng cho thép 38CrWVAlA, 38CrAlA…
- **Thấm nitơ – cacbon**: thấm cacbon trong môi trường khí nitơ, đạt 60 ÷ 63 HRC. Bề dày thấm 0,3 ÷ 0,8 mm, dùng cho thép 25CrMnMo, 25CrMnTi…

**Ghi chú của web:** hai chỗ ở mục này chép đúng bản in nhưng nên kiểm lại: ở tôi thể tích, C45, 40Cr là thép cacbon trung bình (khoảng 0,4 ÷ 0,45% cacbon) chứ chưa phải cacbon cao; ở thấm than, bề dày lớp thấm 0,1 ÷ 0,15 mm là quá mỏng so với thực tế bánh răng (thường vài phần mười milimét đến 1 ÷ 2 mm, hay lấy theo môđun, cỡ $(0{,}1\div0{,}15)m$), có thể bản in thiếu chữ $m$.

**Bảng 9.9. Cơ tính của một số loại thép**

| Thép, nhiệt luyện | Đường kính phôi, mm | $\sigma_\text{bk}$, N/mm² | $\sigma_\text{ch}$, N/mm² | Độ rắn HB |
| 35 thường hóa | dưới 100 | 520 | 270 | 140 ÷ 190 |
| 35 thường hóa | 100 ÷ 300 | 500 | 260 | 140 ÷ 190 |
| 35 thường hóa | 300 ÷ 500 | 480 | 240 | 140 ÷ 190 |
| 35 thường hóa | 500 ÷ 750 | 460 | 230 | 140 ÷ 190 |
| 40 thường hóa | dưới 100 | 560 | 280 | 150 ÷ 210 |
| 40 thường hóa | 100 ÷ 300 | 540 | 270 | 150 ÷ 210 |
| 40 thường hóa | 300 ÷ 500 | 520 | 260 | 150 ÷ 210 |
| 40 thường hóa | 500 ÷ 750 | 500 | 250 | 150 ÷ 210 |
| 45 thường hóa | dưới 100 | 600 | 300 | 170 ÷ 220 |
| 45 thường hóa | 100 ÷ 300 | 580 | 290 | 170 ÷ 220 |
| 45 thường hóa | 300 ÷ 500 | 560 | 280 | 170 ÷ 220 |
| 45 thường hóa | 500 ÷ 750 | 540 | 270 | 170 ÷ 220 |
| 45 tôi cải thiện | 60 ÷ 90 | 750 ÷ 850 | 450 | 210 ÷ 240 |
| 45 tôi cải thiện | 90 ÷ 120 | 700 ÷ 800 | 400 | 190 ÷ 220 |
| 45 tôi cải thiện | 180 ÷ 250 | 650 ÷ 750 | 350 | 180 ÷ 210 |
| 50 thường hóa | dưới 100 | 620 | 320 | 180 ÷ 230 |
| 50 thường hóa | 100 ÷ 300 | 600 | 300 | 180 ÷ 230 |
| 50 thường hóa | 300 ÷ 500 | 580 | 290 | 180 ÷ 230 |

**Ghi chú của web:** hàng thép 45 tôi cải thiện chép đúng bản in, các khoảng đường kính phôi nhảy từ 90 ÷ 120 sang 180 ÷ 250, không có 120 ÷ 180; có thể bản in sót hoặc in nhầm (ví dụ 120 ÷ 180), nên kiểm lại.

### 9.6.2. Ứng suất cho phép

#### a. Ứng suất tiếp xúc cho phép

Gọi $N_0$ là số chu kỳ cơ sở của bộ truyền, phụ thuộc vào nhiệt luyện, tra bảng 9.10. Gọi $N$ là số chu kỳ làm việc thực tế:

$$N=60\,u\,n\,T$$

- $u$: số lần ăn khớp của bánh răng khi bánh răng quay 1 vòng (hình 9.16);
- $n$: số vòng quay trong 1 phút;
- $T$: tổng số thời gian làm việc tính bằng giờ.

[9.16] Số lần ăn khớp $u$ của bánh răng 1

Nếu $N<N_0$ thì ứng suất được xác định theo giới hạn mỏi ngắn hạn:

$$[\sigma]_\text{tx}=[\sigma]_{0\text{tx}}\,K_N;\qquad K_N=\sqrt[6]{\frac{N_0}{N}}$$

Trong đó $[\sigma]_{0\text{tx}}$ là ứng suất tiếp xúc cho phép khi bánh răng làm việc lâu dài, tra bảng 9.10. Nếu $N\ge N_0$ thì $[\sigma]_\text{tx}=[\sigma]_{0\text{tx}}$ (khi đó $K_N=1$).

**Bảng 9.10. Ứng suất tiếp xúc cho phép $[\sigma]_{0\text{tx}}$ khi làm việc lâu dài**

| Vật liệu và nhiệt luyện | $[\sigma]_{0\text{tx}}$, N/mm² | $N_0$ |
| Thép cacbon trung bình và thép hợp kim, thường hóa hoặc tôi cải thiện, 200 ÷ 250 HB | 2,6 HB | $10^7$ |
| Như trên, 260 ÷ 300 HB | 2,5 HB | $1{,}5\cdot10^7$ |
| Như trên, 320 ÷ 350 HB | 2,3 HB | $2{,}5\cdot10^7$ |
| Thép hợp kim và thép cacbon trung bình, tôi, HRC 45 ÷ 50 | 17 HRC | $15\cdot10^7$ |
| Như trên, tôi bằng dòng điện tần số cao, HRC 50 ÷ 55 | (14 ÷ 16) HRC | $20\cdot10^7$ |
| Thép hợp kim thấm than và tôi, HRC 56 ÷ 62: 15Cr, 20Cr… ($[\sigma]_{0\text{tx}}$ lớn khi HRC lõi lớn) | (15 ÷ 17) HRC | $25\cdot10^7$ |
| Thép hợp kim có sức bền cao, thấm than và tôi HRC 56 ÷ 62: 12CrNi3, 20CrNi3, 18CrNiWA và HRC lõi ≥ 35 | 19 HRC | $25\cdot10^7$ |
| Như trên, HRC lõi < 35 | 17 HRC | $25\cdot10^7$ |
| Thép thấm nitơ, HRC lõi ≥ 35 | 1 300 | $10\cdot10^7$ |
| Thép thấm nitơ, HRC lõi < 35 | 1 200 | $10\cdot10^7$ |
| Gang cải tiến | 1,8 HB | – |
| Téctôlit | 43 ÷ 57 | – |
| Linhôphôn | 52 ÷ 63 | – |

Chú thích: đối với bánh răng thép tôi, chế tạo rất chính xác, $N_0$ có thể giảm đi 50%, do đó $[\sigma]_{0\text{tx}}$ lấy tăng 12%.

#### b. Ứng suất uốn cho phép

Số chu kỳ cơ sở thường lấy $N_0=5\cdot10^6$. Bộ truyền làm việc **1 chiều**, ứng suất uốn thay đổi theo chu kỳ mạch động:

$$[\sigma]_u=\frac{\sigma_0}{n_s\,K_\sigma}K'_N=\frac{(1{,}4\div1{,}6)\,\sigma_{-1}}{n_s\,K_\sigma}K'_N\tag{9.52}$$

$$K'_N=\sqrt[m]{\frac{N_0}{N}}\tag{9.53}$$

Bộ truyền làm việc **2 chiều**, ứng suất uốn thay đổi theo chu kỳ đối xứng:

$$[\sigma]_u=\frac{\sigma_{-1}}{n_s\,K_\sigma}K'_N\tag{9.54}$$

- $m=6$ khi bánh răng làm bằng thép tôi; $m=9$ khi bánh răng làm bằng thép thường hóa hay tôi cải thiện (số mũ này không phải môđun); **Ghi chú của web:** hai trị số $m$ chép đúng bản in (tr. 108: $m=6$ khi thép tôi, $m=9$ khi thép tôi thường hóa hay tôi cải thiện). Nhiều tài liệu thiết kế khác ghi ngược lại: $m=6$ khi độ rắn mặt răng HB ≤ 350 (thường hóa, tôi cải thiện), $m=9$ khi HB > 350 (tôi); trị số này nên kiểm lại theo sổ tay trước khi dùng.
- $\sigma_0$: giới hạn mỏi uốn ứng với chu kỳ mạch động; $\sigma_{-1}$: giới hạn mỏi uốn ứng với chu kỳ đối xứng;
- $\sigma_{-1}=(0{,}4\div0{,}5)\,\sigma_\text{bk}$ đối với thép; $\sigma_{-1}=0{,}25\,\sigma_\text{bk}$ đối với gang;
- $\sigma_\text{bk}$: giới hạn bền kéo, tra bảng 9.9;
- $n_s$: hệ số an toàn. $n_s=1{,}5$ thép thường hóa hay tôi cải thiện; $n_s=1{,}8$ thép tôi; $n_s=2$ thép không tôi;
- $K_\sigma$: hệ số tập trung ứng suất thực tế. $K_\sigma=1{,}8$ thép thường hóa hay tôi cải thiện; $2$ thép tôi thể tích; $1{,}2$ thép tôi bề mặt; $1$ gang hoặc chất dẻo.

Nếu $N\ge N_0$ thì ứng suất được tính như trên nhưng $K'_N=1$.

## 9.7. Hiệu suất và bôi trơn

### 9.7.1. Hiệu suất

Trong bộ truyền bánh răng thường có những mất mát công suất do ăn khớp, do ma sát trong ổ và do khuấy dầu, trong đó mất mát do ăn khớp là chủ yếu:

$$\eta=1-(\mu_k+\mu_o+\mu_d)$$

Trong đó $\mu_k=2{,}3f\left(\dfrac1{Z_1}+\dfrac1{Z_2}\right)$ là hệ số mất mát do ăn khớp với $f=0{,}06\div0{,}1$ là hệ số ma sát; $\mu_o+\mu_d=0{,}01\div0{,}03$ là hệ số mất mát do ma sát trong ổ và do khuấy dầu.

### 9.7.2. Bôi trơn

Bôi trơn bộ truyền nhằm giảm mất mát công suất do ma sát, giảm nhiệt độ sinh ra tại chỗ ăn khớp, giảm mài mòn và chống rỉ. Bộ truyền bánh răng **kín** thường được bôi trơn bằng **dầu**, bánh răng **hở** thường được bôi trơn bằng **mỡ**. Khi chọn độ nhớt cần chú ý:

- Dầu có độ nhớt quá lớn: tăng khả năng tải nhưng công suất mất mát do khuấy dầu tăng.
- Dầu có độ nhớt quá nhỏ: mất mát công suất do ăn khớp tăng, giảm khả năng tải, nhưng giảm mất mát do khuấy dầu.
- Vận tốc bộ truyền quá lớn: nên chọn dầu có độ nhớt nhỏ để giảm mất mát do khuấy dầu.
- Nhiệt độ sinh ra trong bộ truyền lớn: chọn dầu có độ nhớt lớn.

## 9.8. Trình tự thiết kế bộ truyền

Khi thiết kế thường cho trước: công dụng, chế độ làm việc của bộ truyền, công suất cần truyền, số vòng quay của trục dẫn và trục bị dẫn, đôi khi cho biết trước vật liệu và phương pháp nhiệt luyện. Yêu cầu xác định số răng, môđun, góc nghiêng, khoảng cách trục đối với bánh trụ và chiều dài nón $R_e$ đối với bánh nón, ngoài ra cần xác định lực tác dụng lên bộ truyền.

Trình tự gồm 10 bước:

1. **Chọn vật liệu**: dựa vào yêu cầu làm việc thực tế để chọn vật liệu, phương pháp nhiệt luyện, độ cứng.
2. **Tính ứng suất cho phép**.
3. **Chọn sơ bộ hệ số tải trọng** $K_\text{sb}=1{,}3\div1{,}5$.
4. **Chọn sơ bộ hệ số chiều rộng bánh răng** $\psi_A$ hoặc $\psi_R$ theo công suất.
5. **Xác định khoảng cách trục** $A$ hoặc chiều dài nón $R_e$ theo sức bền tiếp xúc.
6. **Tính chính xác lại hệ số tải trọng** $K$. So sánh với $K_\text{sb}$, nếu sai lệch hơn 5% thì tính lại $A=A_\text{sb}\sqrt[3]{\dfrac{K}{K_\text{sb}}}$ hoặc $R_e=R_\text{sb}\sqrt[3]{\dfrac{K}{K_\text{sb}}}$.
7. **Xác định số răng, môđun, góc nghiêng**, sau đó kiểm nghiệm ứng suất uốn cho phép.
8. **Kiểm nghiệm sức bền quá tải** nếu có.
9. **Tính các kích thước còn lại** của bộ truyền.
10. **Tính lực tác dụng** lên bộ truyền.

::vd Ví dụ 9.1. Bộ truyền bánh răng nghiêng
Bộ truyền bánh răng trụ răng nghiêng có tỉ số truyền $i=2{,}5$; khoảng cách trục $A=120$ mm; môđun $m_n=2$ mm. Xác định số răng của các bánh răng, góc nghiêng răng $\beta$, đường kính vòng chia với điều kiện $8^\circ\le\beta\le20^\circ$. Tính giá trị của các lực nếu biết mômen trên bánh dẫn là $M_1=80$ N·m.

**Số răng.** Từ $A=\dfrac{m_n(Z_1+Z_2)}{2\cos\beta}$ với $Z_2=iZ_1$ và điều kiện của $\beta$ suy ra:

$$\frac{2A\cos8^\circ}{m_n(i+1)}\ge Z_1\ge\frac{2A\cos20^\circ}{m_n(i+1)}\;\Rightarrow\;33{,}95\ge Z_1\ge32{,}22$$

Chọn $Z_1=33$, số răng bánh bị dẫn $Z_2=iZ_1=33\cdot2{,}5=82{,}5$. Chọn $Z_2=82$ hoặc 83.

**Góc nghiêng răng** với $Z_2=82$:

$$\beta=\arccos\frac{m_n(Z_1+Z_2)}{2A}=\arccos\frac{2\,(33+82)}{2\cdot120}\approx16{,}6^\circ$$

Khi $Z_2=83$ thì $\beta\approx14{,}8^\circ$.

**Đường kính vòng chia:**

$$d_1=\frac{m_nZ_1}{\cos\beta}=\frac{2\cdot33}{\cos16{,}6^\circ}\approx68{,}87\;\text{mm};\qquad d_2=\frac{2\cdot82}{\cos16{,}6^\circ}\approx171{,}13\;\text{mm}$$

**Lực tác dụng lên bộ truyền** ($M_1=80$ N·m $=80\cdot10^3$ N·mm):

$$P_1=P_2=\frac{2M_1}{d_1}=\frac{2\cdot80\cdot10^3}{68{,}87}\approx2\,323{,}2\;\text{N}$$

$$P_{r1}=P_{r2}=\frac{P_1\operatorname{tg}20^\circ}{\cos16{,}6^\circ}\approx882{,}4\;\text{N};\qquad P_{a1}=P_{a2}=P_1\operatorname{tg}16{,}6^\circ\approx692{,}5\;\text{N}$$

Các số trên tính với góc chưa làm tròn $\beta=\arccos(230/240)$. Nếu thay đúng $\beta=16{,}6^\circ$ đã làm tròn thì $P_a\approx692{,}6$ N; sai khác này do làm tròn góc.
::

::vd Ví dụ 9.2. Chiều quay và chiều lực
Cho hệ thống truyền động như hình 9.17. Xác định chiều quay các trục II, III, IV và phương chiều các lực tác dụng lên các cặp bánh răng 1–2, 3–4 và 5–6.

[9.17] Hệ thống truyền động ví dụ 9.2

**Cách làm.** Tại chỗ ăn khớp, hai răng đi cùng chiều nên ký hiệu ⊙ ⊗ hai bên giống nhau. Lực vòng: bánh dẫn (1, 3, 5) **ngược** chiều chuyển động của răng, bánh bị dẫn (2, 4, 6) **cùng** chiều. Lực hướng tâm đi vào trục. Lực dọc trục của bánh nón đẩy ra xa đỉnh nón; của bánh răng nghiêng tìm bằng quy tắc bàn tay.

[9.18] Lời giải: chiều quay các trục và lực trên từng bánh răng

Hai bánh 3 và 5 cùng trên trục II có răng nghiêng ngược nhau nên $P_{a3}$ và $P_{a5}$ ngược chiều, triệt tiêu bớt lực dọc trục lên ổ.
::

## 9.9. Câu hỏi ôn tập

1. Bộ truyền bánh răng có ưu nhược điểm gì? Phạm vi sử dụng?
2. Thế nào là góc ăn khớp?
3. Định nghĩa bước và môđun răng. Phân biệt môđun ngang và môđun pháp của bánh răng nghiêng? Môđun nào là tiêu chuẩn?
4. Góc nghiêng răng thường có giá trị bằng bao nhiêu đối với bánh răng nghiêng? Tại sao?
5. Trình bày các dạng hỏng của răng.
6. Trình bày lực tác dụng lên bộ truyền bánh răng trụ răng thẳng, răng nghiêng và bánh răng nón răng thẳng.
7. Công thức tính đường kính vòng chia, vòng đỉnh, vòng chân, vòng cơ sở của bánh răng trụ răng thẳng?
8. Công thức tính đường kính vòng chia, vòng đỉnh, vòng chân, vòng cơ sở của bánh răng trụ răng nghiêng?
9. Công thức tính đường kính vòng chia, vòng đỉnh, vòng chân trên mặt nón lớn và đường kính vòng chia trung bình của bánh răng nón răng thẳng?
10. Công thức tính chiều dài nón và chiều dài nón trung bình?
11. Mối liên hệ giữa môđun trên mặt nón lớn $m_e$ và môđun trung bình $m$ của bánh răng nón?
12. Trình tự tính toán các bộ truyền bánh răng?

::note Ghi chú của web: chỗ web sửa so với bản in
- Mục 9.1.1d: bản in “(Nhà Bác học Ơle tìm ra năm 1970)” → web bỏ năm (Ơle mất năm 1783; biên dạng thân khai do ông đề xuất từ thế kỷ 18).
- Mục 9.1.3a: bản in “đường tiếp xúc chung $N_1N_2$ của hai vòng cơ sở” → web “đường tiếp tuyến chung $N_1N_2$”.
- Mục 9.4.1: bản in “chiều của lực dọc trục luôn hướng về phía tâm trục” → web “lực hướng tâm hướng về phía tâm trục”.
- Mục 9.5.4: bản in “$y$ được tra ở bảng 6.7” → web “bảng 9.8”; mục 9.6.2b: bản in “$\sigma_\text{bk}$ tra bảng 6.8” → web “bảng 9.9”.
- Bảng 9.10: bản in ghi mác thép theo ký hiệu Nga 15X, 20X, 12XH3, 20XH3, 18XHBA → web 15Cr, 20Cr, 12CrNi3, 20CrNi3, 18CrNiWA.
- Đáp số bài 9.6: bản in “$\delta_1=18{,}43^\circ$; $\delta_1=71{,}57^\circ$” → web “$\delta_2=71{,}57^\circ$”. Đề bài 9.7: bản in “môđun trung bình $m_e=7$ mm” → web “môđun mặt nón lớn $m_e=7$ mm”.
- Đáp số bài 9.11 câu c: bản in ghi lực cặp 3–4 là “$P_1=P_2=9\,550$ N; $P_{r1}=P_{r2}=3\,475{,}92$ N” → web “$P_3=P_4$; $P_{r3}=P_{r4}$”.
::`,
    bai: [
      { ten: "Bài 9.1", loai: "Tìm môđun", de: String.raw`Bánh răng dẫn không dịch chỉnh có số răng $Z_1=21$, đường kính vòng đỉnh $d_{a1}=126{,}5$ mm. Xác định môđun $m$ của răng.`,
        cau: [["Môđun $m$", "mm", 5.5, 1, "Đề cho đường kính **đỉnh** nên dùng $d_a=mZ+2m=m(Z+2)$, rút $m$ ra.".replace(/\*\*/g, ""), "m=\\frac{d_{a1}}{Z_1+2}=\\frac{126{,}5}{23}=5{,}5\\;\\text{mm}", [[6.02, "Em chia cho $Z$. Số đo là vòng đỉnh, phải chia cho $Z+2$."]]]], ket: "5,5 mm có trong dãy 2 của bảng 9.1." },
      { ten: "Bài 9.2", loai: "Kích thước, ăn khớp ngoài và trong", de: String.raw`Bộ truyền bánh răng trụ răng thẳng có $m=10$ mm, $Z_1=18$ và $Z_2=47$, không dịch chỉnh. Tính các kích thước khi ăn khớp ngoài và ăn khớp trong.`,
        cau: [["$d_1$", "mm", 180, 0, "Vòng chia: $d=mZ$.", "d_1=10\\cdot18=180", []], ["$d_2$", "mm", 470, 0, "Vòng chia: $d=mZ$, giống nhau cho cả hai kiểu ăn khớp.", "d_2=10\\cdot47=470", []],
          ["Ngoài: $d_{a2}$", "mm", 490, 0, "Răng mọc ra ngoài nên đỉnh răng xa tâm hơn: cộng $2m$.", "d_{a2}=470+2\\cdot10=490", []], ["Ngoài: $d_{f2}$", "mm", 445, 0, "Chân răng sâu $1{,}25m$ mỗi bên.", "d_{f2}=470-2{,}5\\cdot10=445", []],
          ["Ngoài: $A$", "mm", 325, 0, "Tổng hai bán kính chia.", "A=\\frac{10\\,(47+18)}{2}=325", [[650, "Em quên chia 2."]]],
          ["Trong: $d_{a2}$", "mm", 450, 0, "Răng của vành mọc vào trong nên đỉnh răng gần tâm hơn: trừ $2m$.", "d_{a2}=470-2\\cdot10=450", [[490, "Đó là ăn khớp ngoài. Vành răng trong có đỉnh răng hướng vào tâm."]]],
          ["Trong: $d_{f2}$", "mm", 495, 0, "Chân răng của vành nằm xa tâm hơn vòng chia.", "d_{f2}\\approx2A+d_{a1}+0{,}5m=2\\cdot145+200+5=495", [[445, "Vành răng trong có chân răng nằm ngoài vòng chia: cộng $2{,}5m$."]]],
          ["Trong: $A$", "mm", 145, 0, "Hai tâm nằm cùng một phía của chỗ ăn khớp: hiệu hai bán kính.", "A=\\frac{10\\,(47-18)}{2}=145", [[325, "Đó là ăn khớp ngoài. Ăn khớp trong thì trừ."]]]], ket: "Bánh nhỏ giống nhau cho hai trường hợp: $d_{a1}=200$ mm, $d_{f1}=155$ mm." },
      { ten: "Bài 9.3", loai: "Chọn môđun pháp và góc nghiêng", de: String.raw`Bộ truyền bánh răng trụ răng nghiêng có $A=710$ mm, $Z_1=24$, $Z_2=151$, không dịch chỉnh. Chọn môđun pháp tiêu chuẩn $m_n$ và tính góc nghiêng $\beta$ (trong khoảng 8° đến 20°).`,
        cau: [["$m_n$ tiêu chuẩn", "mm", 8, 0, "Rút $m_n$ từ công thức khoảng cách trục, thay $\\beta$ từ 8° đến 20° rồi chọn số tiêu chuẩn nằm trong khoảng.", "m_n=\\frac{2A\\cos\\beta}{Z_1+Z_2}=\\frac{1\\,420\\cos\\beta}{175}\\;\\Rightarrow\\;7{,}625\\le m_n\\le8{,}035\\;\\Rightarrow\\; m_n=8", [[8.114, "Đó là khi $\\beta=0$. Môđun phải lấy số tiêu chuẩn."]]],
          ["$\\beta$", "độ", 9.628, 2, "Có $m_n$ rồi thì $\\beta$ là góc duy nhất cho đúng khoảng cách trục.", "\\beta=\\arccos\\frac{8\\cdot175}{2\\cdot710}\\approx\\arccos0{,}98592\\approx9{,}63^\\circ", []]] },
      { ten: "Bài 9.4", loai: "Bộ truyền răng nghiêng", de: String.raw`Cặp bánh răng trụ răng nghiêng có $Z_1=24$, $n_1=1\,200$ vòng/phút, $n_2=480$ vòng/phút, $A=250$ mm, $m_n=5{,}5$ mm. Tính tỉ số truyền, $Z_2$, góc nghiêng, đường kính vòng chia và vòng đỉnh.`,
        cau: [["$i$", "", 2.5, 2, "Đề cho tốc độ nên dùng tỉ số tốc độ.", "i=\\frac{1\\,200}{480}=2{,}5", [[.4, "Em lấy ngược. Bánh dẫn ở tử số."]]], ["$Z_2$", "răng", 60, 0, "Tỉ số truyền cũng bằng tỉ số răng.", "Z_2=2{,}5\\cdot24=60", []],
          ["$\\beta$", "độ", 22.48, 2, "Rút từ công thức khoảng cách trục.", "\\beta=\\arccos\\frac{5{,}5\\,(24+60)}{2\\cdot250}=\\arccos0{,}924\\approx22{,}48^\\circ", []],
          ["$d_1$", "mm", 142.86, 2, "Phải chia cho $\\cos\\beta$, vì $m_n$ là môđun pháp.", "d_1=\\frac{5{,}5\\cdot24}{0{,}924}\\approx142{,}86", [[132, "Em quên chia cho $\\cos\\beta$."], [121.97, "Em nhân với $\\cos\\beta$. Phải chia."]]],
          ["$d_2$", "mm", 357.14, 2, "Như $d_1$.", "d_2=\\frac{5{,}5\\cdot60}{0{,}924}\\approx357{,}14", []], ["$d_{a1}$", "mm", 153.86, 2, "Chiều cao răng tính theo $m_n$, không chia $\\cos\\beta$.", "d_{a1}=d_1+2m_n\\approx142{,}86+2\\cdot5{,}5=153{,}86", []], ["$d_{a2}$", "mm", 368.14, 2, "Như $d_{a1}$.", "d_{a2}=d_2+2m_n\\approx357{,}14+11=368{,}14", []]], ket: "Kiểm tra: $(142{,}86+357{,}14)/2=250$ mm, đúng bằng $A$. Góc 22,48° hơi lớn hơn khoảng khuyên dùng 8° ÷ 20° nên lực dọc trục khá lớn." },
      { ten: "Bài 9.5", loai: "Tìm số răng và góc nghiêng", de: String.raw`Bộ truyền bánh răng trụ răng nghiêng có $A=940$ mm, $m_n=16$ mm, không dịch chỉnh, tỉ số truyền $i=5$. Xác định số răng và góc nghiêng $\beta$.`,
        cau: [["$Z_1$", "răng", 19, 0, "Thay $Z_2=5Z_1$ rồi cho $\\beta$ chạy từ 8° đến 20°, chọn số nguyên trong khoảng.", "\\frac{2\\cdot940\\cos20^\\circ}{16\\cdot6}\\le Z_1\\le\\frac{2\\cdot940\\cos8^\\circ}{16\\cdot6}\\;\\Rightarrow\\;18{,}40\\le Z_1\\le19{,}39\\;\\Rightarrow\\; Z_1=19", [[20, "$Z_1=20$ cho $\\cos\\beta>1$, không có góc nào thỏa."]]],
          ["$Z_2$", "răng", 95, 0, "$Z_2=iZ_1$.", "Z_2=5\\cdot19=95", []], ["$\\beta$", "độ", 14.02, 2, "Tính lại góc cho đúng $A$.", "\\beta=\\arccos\\frac{16\\,(19+95)}{2\\cdot940}\\approx\\arccos0{,}97021\\approx14{,}02^\\circ", []]] },
      { ten: "Bài 9.6", loai: "Bánh răng nón", de: String.raw`Bộ truyền bánh răng nón răng thẳng có $R_e=158$ mm, $Z_1=25$, $Z_2=75$, hai trục vuông góc. Xác định môđun $m_e$ và các góc nón chia.`,
        cau: [["$m_e$ tiêu chuẩn", "mm", 4, 0, "Rút $m_e$ từ công thức chiều dài nón rồi lấy tròn theo bảng 9.1.", "m_e=\\frac{2R_e}{\\sqrt{25^2+75^2}}\\approx\\frac{316}{79{,}057}\\approx3{,}997\\;\\Rightarrow\\;m_e=4", []], ["$\\delta_1$", "độ", 18.43, 2, "Bánh ít răng thì nón nhọn hơn.", "\\delta_1=\\operatorname{arctg}\\frac{25}{75}\\approx18{,}43^\\circ", [[71.57, "Đó là $\\delta_2$ của bánh lớn."]]], ["$\\delta_2$", "độ", 71.57, 2, "Hai trục vuông góc nên tổng hai góc bằng 90°.", "\\delta_2=90^\\circ-18{,}43^\\circ=71{,}57^\\circ", []]] },
      { ten: "Bài 9.7", loai: "Bánh răng nón", de: String.raw`Bộ truyền bánh răng nón răng thẳng có môđun mặt nón lớn $m_e=7$ mm, chiều rộng vành răng $b=75$ mm, $Z_1=25$, $Z_2=50$. Xác định các góc nón chia, chiều dài nón $R_e$ và môđun trung bình $m$.`,
        cau: [["$\\delta_1$", "độ", 26.57, 2, "Hai trục vuông góc.", "\\delta_1=\\operatorname{arctg}\\frac{25}{50}\\approx26{,}57^\\circ", []], ["$\\delta_2$", "độ", 63.43, 2, "Phụ với $\\delta_1$.", "\\delta_2=90^\\circ-26{,}57^\\circ=63{,}43^\\circ", []], ["$R_e$", "mm", 195.66, 2, "Nửa môđun lớn nhân căn tổng bình phương số răng.", "R_e=\\frac72\\sqrt{25^2+50^2}\\approx195{,}66", [[391.3, "Em quên chia 2."]]],
          ["$m$", "mm", 5.66, 2, "Mặt trung bình cách mặt lớn nửa bề rộng răng, nên môđun nhỏ đi theo tỉ lệ.", "m=7\\cdot\\frac{195{,}66-0{,}5\\cdot75}{195{,}66}\\approx5{,}66", [[4.317, "Em trừ cả $b$. Mặt trung bình chỉ lùi vào nửa $b$."]]]] },
      { ten: "Bài 9.9a", loai: "Lực trên hai cặp răng nghiêng", hinh: "9.21a", de: String.raw`Tính các lực tác dụng lên các cặp bánh răng theo sơ đồ. $M_1=80$ N·m; $Z_1=20$; $Z_2=40$; $Z_3=18$; $Z_4=54$; $m_n=4$ mm; $\beta=10^\circ$; $\alpha=20^\circ$; hiệu suất bằng 1.<br>**Ghi chú của web:** phần bài tập của bản in đánh số 1–7 rồi 9–14, không có bài 8; web giữ số bài như bản in.`,
        cau: [["$P_1=P_2$", "N", 1969.62, 1, "Tính $d_1$ trước. Mômen đổi ra N·mm.", "d_1=\\frac{4\\cdot20}{\\cos10^\\circ}\\approx81{,}234;\\quad P_1=\\frac{2\\cdot80\\,000}{81{,}234}\\approx1\\,969{,}6", [[2000, "Em quên chia $d_1$ cho $\\cos\\beta$."], [1.97, "Mômen phải đổi ra N·mm."]]],
          ["$P_{a1}=P_{a2}$", "N", 347.3, 1, "Lực dọc trục theo góc nghiêng.", "P_{a1}=P_1\\operatorname{tg}10^\\circ\\approx347{,}3", []], ["$P_{r1}=P_{r2}$", "N", 727.94, 1, "Răng nghiêng phải chia cho $\\cos\\beta$.", "P_{r1}=\\frac{P_1\\operatorname{tg}20^\\circ}{\\cos10^\\circ}\\approx727{,}9", [[716.88, "Em quên chia cho $\\cos\\beta$. Sai khác nhỏ nhưng công thức của răng nghiêng có phần này."]]],
          ["$P_3=P_4$", "N", 4376.92, 1, "Trục II quay chậm hơn 2 lần nên mômen lớn hơn 2 lần: $M_2=160$ N·m.", "d_3=\\frac{4\\cdot18}{\\cos10^\\circ}\\approx73{,}111;\\quad P_3=\\frac{2\\cdot160\\,000}{73{,}111}\\approx4\\,376{,}9", [[2188.5, "Em dùng $M_1$. Bánh 3 nằm trên trục II, phải dùng $M_2=iM_1$."]]],
          ["$P_{a3}=P_{a4}$", "N", 771.77, 1, "Như cặp 1–2.", "P_{a3}=P_3\\operatorname{tg}10^\\circ\\approx771{,}8", []], ["$P_{r3}=P_{r4}$", "N", 1617.64, 1, "Như cặp 1–2.", "P_{r3}=\\frac{P_3\\operatorname{tg}20^\\circ}{\\cos10^\\circ}\\approx1\\,617{,}6", []]], ket: "Lực trên cặp chậm lớn hơn cặp nhanh hơn 2 lần. Vì vậy cấp chậm trong hộp giảm tốc thường phải làm to hơn.<br><b>Ghi chú của web:</b> đáp số bản in ghi $P_1=P_2=16\\,969{,}62$ N; web sửa thành 1 969,62 N (bản in thừa chữ số 6), khớp với $P_{a1}=P_1\\operatorname{tg}10^\\circ=347{,}30$ N của chính bản in." },
      { ten: "Bài 9.9b", loai: "Lực trên cặp nón và cặp trụ thẳng", hinh: "9.21b", de: String.raw`Như bài 9.9a nhưng theo sơ đồ b: cặp 1–2 là bánh răng nón có $m_e=4$ mm, $b=30$ mm; cặp 3–4 là bánh răng trụ răng thẳng $m=4$ mm. $M_1=80$ N·m; $Z_1=20$; $Z_2=40$; $Z_3=18$; $Z_4=54$.`,
        cau: [["Môđun trung bình $m$", "mm", 3.329, 3, "Lực đặt ở giữa bề rộng răng nên phải dùng đường kính trung bình.", "R_e=\\frac42\\sqrt{20^2+40^2}\\approx89{,}443;\\quad m=4\\cdot\\frac{89{,}443-15}{89{,}443}\\approx3{,}329", []],
          ["$P_1=P_2$", "N", 2403, 0, "Dùng $d_1=mZ_1$ với môđun trung bình.", "d_1=mZ_1\\approx66{,}584;\\quad P_1=\\frac{2\\cdot80\\,000}{66{,}584}\\approx2\\,403{,}0", [[2000, "Em dùng $m_e$. Lực tính ở mặt trung bình, dùng $m$."]]],
          ["$P_{r1}=P_{a2}$", "N", 782.28, 1, "Bánh nhỏ có góc nón nhỏ nên phần hướng tâm lớn.", "\\delta_1=\\operatorname{arctg}\\frac{20}{40}\\approx26{,}57^\\circ;\\quad P_{r1}=P_1\\operatorname{tg}20^\\circ\\cos\\delta_1\\approx782{,}3", [[391.14, "Đó là $P_{a1}$, dùng sin."]]], ["$P_{a1}=P_{r2}$", "N", 391.14, 1, "Dùng sin của góc nón.", "P_{a1}=P_1\\operatorname{tg}20^\\circ\\sin\\delta_1\\approx391{,}1", []],
          ["$P_3=P_4$", "N", 4444.4, 1, "$M_2=2M_1=160$ N·m, răng thẳng nên $d_3=mZ_3$.", "P_3=\\frac{2\\cdot160\\,000}{4\\cdot18}\\approx4\\,444{,}4", []], ["$P_{r3}=P_{r4}$", "N", 1617.6, 1, "Răng thẳng: không chia $\\cos\\beta$, không có lực dọc trục.", "P_{r3}=P_3\\operatorname{tg}20^\\circ\\approx1\\,617{,}6", []]], ket: "<b>Ghi chú của web:</b> đáp số bản in ghi $P_{a3}=P_{r4}=723{,}43$ N, $P_{r3}=P_{a4}=1\\,446{,}86$ N, tức tính cặp 3–4 như bánh nón với góc nón của cặp 1–2. Hình 9.21b vẽ cặp 3–4 là bánh trụ răng thẳng nên web tính $P_{r3}=P_{r4}=P_3\\operatorname{tg}20^\\circ\\approx1\\,617{,}6$ N và cặp này không có lực dọc trục." },
      { ten: "Bài 9.10", loai: "Tốc độ các trục", hinh: "9.22", de: String.raw`Hệ thống truyền chuyển động từ động cơ sang bộ truyền đai, hộp giảm tốc khai triển, bộ truyền bánh răng nón để hở, bộ truyền xích rồi đến máy công tác. $n_\text{đc}=968$ vòng/phút; đai: $D_1=180$, $D_2=360$ mm; $Z_1=17$; $Z_2=34$; $Z_3=20$; $Z_4=60$; $Z_5=18$; $Z_6=36$. Tính tốc độ các trục I, II, III, IV.`,
        cau: [["$n_\\text{I}$", "vòng/phút", 484, 0, "Bộ truyền đai: bánh to quay chậm hơn.", "n_\\text{I}=968\\cdot\\frac{180}{360}=484", [[1936, "Bánh đai trên trục I to hơn nên phải quay chậm hơn."]]], ["$n_\\text{II}$", "vòng/phút", 242, 0, "Cặp 1–2.", "n_\\text{II}=484\\cdot\\frac{17}{34}=242", []], ["$n_\\text{III}$", "vòng/phút", 80.67, 2, "Cặp 3–4.", "n_\\text{III}=242\\cdot\\frac{20}{60}\\approx80{,}67", []], ["$n_\\text{IV}$", "vòng/phút", 40.33, 2, "Cặp bánh răng nón 5–6.", "n_\\text{IV}=n_\\text{III}\\cdot\\frac{18}{36}\\approx40{,}33", []]] },
      { ten: "Bài 9.11", loai: "Hộp giảm tốc đồng trục", hinh: "9.23", de: String.raw`Hộp giảm tốc hai cấp đồng trục nhận $N_1=5$ kW ở $n_1=500$ vòng/phút. Cặp nhanh 1–2 răng nghiêng $i_{12}=4$, cặp chậm 3–4 răng thẳng $i_{34}=5$; $m_n=m=4$ mm; $A=240$ mm; $8^\circ\le\beta\le20^\circ$. Lấy $\alpha=20^\circ$, bỏ qua mất mát. Tính số răng, $\beta$ và các lực.`,
        cau: [["$Z_1$", "răng", 23, 0, "Cho $\\beta$ từ 8° đến 20° rồi chọn số nguyên.", "\\frac{480\\cos20^\\circ}{4\\cdot5}\\le Z_1\\le\\frac{480\\cos8^\\circ}{4\\cdot5}\\;\\Rightarrow\\;22{,}55\\le Z_1\\le23{,}77\\;\\Rightarrow\\; Z_1=23,\\;Z_2=92", []], ["$Z_3$", "răng", 20, 0, "Đồng trục nên cặp chậm có cùng $A$; răng thẳng nên không có $\\cos\\beta$.", "Z_3=\\frac{2A}{m(i+1)}=\\frac{480}{4\\cdot6}=20,\\;Z_4=100", []], ["$\\beta$", "độ", 16.6, 1, "Tính lại từ khoảng cách trục.", "\\beta=\\arccos\\frac{4\\,(23+92)}{480}\\approx16{,}6^\\circ", []],
          ["$P_1=P_2$", "N", 1989.6, 1, "$M_1$ từ công suất, đơn vị N·mm.", "M_1=9\\,550\\,000\\cdot\\frac{5}{500}=95\\,500;\\quad d_1=\\frac{4\\cdot23}{\\cos\\beta}=\\frac{2A\\,Z_1}{Z_1+Z_2}=96;\\quad P_1=\\frac{191\\,000}{96}\\approx1\\,989{,}6", []], ["$P_{a1}=P_{a2}$", "N", 593, 0, "Theo góc nghiêng.", "P_{a1}=P_1\\operatorname{tg}\\beta\\approx593{,}0", []], ["$P_{r1}=P_{r2}$", "N", 755.6, 1, "Chia cho $\\cos\\beta$.", "P_{r1}=\\frac{P_1\\operatorname{tg}20^\\circ}{\\cos\\beta}\\approx755{,}6", []],
          ["$P_3=P_4$", "N", 9550, 0, "$M_2=4M_1$; $d_3=4\\cdot20=80$ mm.", "P_3=\\frac{2\\cdot382\\,000}{80}=9\\,550", [[2387.5, "Em quên nhân mômen với $i_{12}=4$."]]], ["$P_{r3}=P_{r4}$", "N", 3475.9, 1, "Răng thẳng.", "P_{r3}=9\\,550\\operatorname{tg}20^\\circ\\approx3\\,475{,}9", []]], ket: "Chiều quay: trục giữa ngược chiều trục vào, trục ra cùng chiều trục vào." },
      { ten: "Bài 9.12", loai: "Hệ ba cặp bánh răng", hinh: "9.24", de: String.raw`$M_1=100$ N·m. Cặp nón 1–2 có $m_e=4$ mm, môđun trung bình $m=3{,}43$ mm. Cặp nghiêng 3–4 và cặp thẳng 5–6 cùng môđun 4 mm. $Z_1=20$; $Z_2=40$; $Z_3=20$; $Z_4=60$; $Z_5=28$; $Z_6=56$. Bỏ qua mất mát. Tính góc $\beta$ để trục II và IV đồng tâm, và các lực.`,
        cau: [["$\\beta$", "độ", 17.75, 2, "Đồng tâm nên hai cặp 3–4 và 5–6 có cùng khoảng cách trục.", "\\frac{4\\,(20+60)}{2\\cos\\beta}=\\frac{4\\,(28+56)}{2}\\;\\Rightarrow\\;\\cos\\beta=\\frac{80}{84}\\;\\Rightarrow\\;\\beta\\approx17{,}75^\\circ", []], ["$P_1=P_2$", "N", 2915, 0, "Dùng môđun trung bình.", "P_1=\\frac{2\\cdot100\\,000}{3{,}43\\cdot20}\\approx2\\,915{,}5", [[2500, "Em dùng $m_e$. Phải dùng môđun trung bình."]]], ["$P_{r1}=P_{a2}$", "N", 949.1, 1, "$\\delta_1=\\operatorname{arctg}(20/40)=26{,}57^\\circ$.", "P_{r1}=P_1\\operatorname{tg}20^\\circ\\cos\\delta_1\\approx949{,}1", []], ["$P_{a1}=P_{r2}$", "N", 474.56, 1, "Dùng sin.", "P_{a1}=P_1\\operatorname{tg}20^\\circ\\sin\\delta_1\\approx474{,}6", []],
          ["$P_3=P_4$", "N", 4761.9, 1, "$M_2=2\\cdot100=200$ N·m.", "d_3=\\frac{4\\cdot20}{\\cos\\beta}=4\\cdot20\\cdot\\frac{84}{80}=84;\\quad P_3=\\frac{400\\,000}{84}\\approx4\\,761{,}9", []], ["$P_{a3}=P_{a4}$", "N", 1524.55, 1, "Theo góc nghiêng.", "P_{a3}=P_3\\operatorname{tg}\\beta\\approx1\\,524{,}6", []], ["$P_{r3}=P_{r4}$", "N", 1819.85, 1, "Chia cho $\\cos\\beta$.", "P_{r3}=\\frac{P_3\\operatorname{tg}20^\\circ}{\\cos\\beta}\\approx1\\,819{,}9", []],
          ["$P_5=P_6$", "N", 10714.29, 1, "$M_3=3\\cdot200=600$ N·m; $d_5=4\\cdot28=112$ mm.", "P_5=\\frac{1\\,200\\,000}{112}\\approx10\\,714{,}3", []], ["$P_{r5}=P_{r6}$", "N", 3899.68, 1, "Răng thẳng.", "P_{r5}=P_5\\operatorname{tg}20^\\circ\\approx3\\,899{,}7", []]] },
      { ten: "Bài 9.13", loai: "Đổi chiều quay", hinh: "9.25", de: String.raw`Cho hệ truyền động như hình. Em tự xác định chiều quay các trục và chiều các lực. Khi đổi chiều quay trục I, có bao nhiêu lực đổi chiều trên mỗi bánh răng nghiêng? (Đếm trong ba lực $P$, $P_r$, $P_a$.)`,
        cau: [["Số lực đổi chiều", "", 2, 0, "Lực vòng ngược với chiều quay của bánh dẫn nên đổi theo. Lực dọc trục phụ thuộc chiều quay và hướng răng nên cũng đổi. Lực hướng tâm luôn đi vào tâm nên giữ nguyên.", "P\\;\\text{đổi},\\quad P_a\\;\\text{đổi},\\quad P_r\\;\\text{giữ nguyên}", [[3, "Lực hướng tâm chỉ vào tâm bánh răng, không phụ thuộc chiều quay."], [1, "Lực dọc trục cũng đổi chiều theo chiều quay."]]]], ket: "Trên bánh răng nón răng thẳng chỉ lực vòng đổi chiều: lực dọc trục luôn đẩy ra xa đỉnh nón. Với chiều quay như hình (trục I bên trái đi ra): trục II phía trên đi vào trong tại chỗ ăn khớp với bánh 1, trục III và IV quay ngược chiều trục II." },
      { ten: "Bài 9.14", loai: "Tốc độ trục ra", hinh: "9.26", de: String.raw`Trục I quay $n_1=986$ vòng/phút. $Z_1=23$; $Z_2=46$; $Z_3=Z'_3=20$; $Z_4=Z'_4=60$; $Z_5=20$; $Z_6=40$. Xác định tốc độ quay trục IV.`,
        cau: [["$n_\\text{II}$", "vòng/phút", 493, 0, "Cặp nón 1–2.", "n_\\text{II}=986\\cdot\\frac{23}{46}=493", []], ["$n_\\text{III}$", "vòng/phút", 164.33, 2, "Hai cặp 3–4 và 3′–4′ giống nhau, chạy song song (chia đôi lực), chỉ tính một lần.", "n_\\text{III}=493\\cdot\\frac{20}{60}\\approx164{,}33", [[54.78, "Em nhân tỉ số hai lần. Hai cặp này cùng nối trục II với trục III."]]], ["$n_\\text{IV}$", "vòng/phút", 82.17, 2, "Cặp 5–6.", "n_\\text{IV}=n_\\text{III}\\cdot\\frac{20}{40}\\approx82{,}17", [[27.39, "Em tính hai cặp song song thành hai cấp."]]]], ket: "Hai cặp răng nghiêng ngược chiều nhau nên lực dọc trục triệt tiêu, giống một bánh răng chữ V." },
    ],
    tn: String.raw`? Một cặp bánh răng ăn khớp, khi nào chiều quay hai bánh răng cùng chiều?
- Truyền động kín | Kín hay hở không ảnh hưởng chiều quay.
- Truyền động hở | Kín hay hở không ảnh hưởng chiều quay.
+ Ăn khớp trong | Đúng. Bánh nhỏ nằm trong vành răng nên hai bánh quay cùng chiều.
- Ăn khớp ngoài | Ăn khớp ngoài quay ngược chiều.
? Các dạng hỏng của bộ truyền bánh răng?
- Gãy răng | Đúng nhưng chưa đủ.
- Mòn bề mặt răng | Đúng nhưng chưa đủ.
- Tróc rỗ bề mặt răng | Đúng nhưng chưa đủ.
+ Tất cả đều đúng | Đúng. Ngoài ra còn dính răng.
? Sai số về phương răng sẽ ảnh hưởng tới:
+ Phân bố tải trọng không đều trên suốt chiều dài răng | Đúng. Răng lệch phương thì chỉ tì vào một đầu.
- Tải trọng động và tiếng ồn | Chủ yếu do sai số bước răng và dạng răng.
- Tỉ số truyền thay đổi | Tỉ số truyền do số răng quyết định.
- Tất cả đều đúng | Tỉ số truyền không thay đổi.
? Bộ truyền bánh răng trụ răng thẳng không dịch chỉnh có $Z_1=20$; $Z_2=65$; $m=3$; $\alpha=20^\circ$. Khoảng cách trục?
- 127 mm | Tính lại: $3\cdot85/2$.
+ 127,5 mm | Đúng. $A=3(20+65)/2=127{,}5$.
- 130 mm | Khoảng cách trục không cần làm tròn thành số chẵn.
- 137 mm | Tính lại: $3\cdot85/2$.
? Trong bộ truyền bánh trụ răng nghiêng, góc nghiêng răng $\beta$ thường có giá trị:
+ $8^\circ\le\beta\le20^\circ$ | Đúng. Đủ êm mà lực dọc trục chưa quá lớn.
- $8^\circ\le\beta\le30^\circ$ | Trên 20° lực dọc trục lớn.
- $30^\circ\le\beta\le40^\circ$ | Góc lớn như vậy thường dùng cho bánh răng chữ V, vì lực dọc trục hai nửa triệt tiêu nhau.
- Tất cả đều đúng | Chỉ một khoảng dùng cho răng nghiêng.
? Trong bộ truyền bánh răng, những biện pháp giúp hạn chế dạng hỏng mòn răng:
- Tăng độ rắn bề mặt | Đúng nhưng chưa đủ.
- Bôi trơn tốt | Đúng nhưng chưa đủ.
- Tăng độ nhẵn bề mặt | Đúng nhưng chưa đủ.
+ Tất cả đều đúng | Đúng.
? Trong bộ truyền bánh răng, nguyên nhân chủ yếu gây dạng hỏng gãy răng là:
- Bôi trơn không đầy đủ, dầu bôi trơn nhiều cặn bẩn | Nguyên nhân này gây mòn.
+ Quá tải, mỏi | Đúng. Gốc răng chịu uốn lặp lại nhiều lần.
- Truyền động với vận tốc lớn | Vận tốc lớn kèm tải lớn dễ gây dính răng.
- Tất cả đều sai | Có một phương án đúng.
? So với bộ truyền bánh trụ răng thẳng, bộ truyền bánh trụ răng nghiêng có ưu điểm gì?
- Truyền động gây nhiều tiếng ồn hơn | Ngược lại, và đó không phải ưu điểm.
+ Truyền động êm hơn | Đúng. Răng vào khớp từ từ.
- Truyền động với vận tốc thấp hơn | Răng nghiêng chạy được vận tốc cao hơn.
- Tất cả đều sai | Có một phương án đúng.
? Bộ truyền răng nghiêng: $m_n=4$ mm, $n_1=1\,350$ vòng/phút, $Z_1=32$, $Z_2=64$, $\beta=17^\circ$. Tỉ số truyền là:
- 5 | Lấy $Z_2/Z_1$.
- 4 | Đó là môđun.
+ 2 | Đúng. $64/32=2$.
- 3 | Lấy $Z_2/Z_1$.
? Cùng bộ truyền trên ($i=2$, $n_1=1\,350$). Tốc độ $n_2$ của bánh bị dẫn là:
- 2 700 vòng/phút | Em nhân thay vì chia.
+ 675 vòng/phút | Đúng. $1\,350/2=675$.
- 580 vòng/phút | Tính lại: $1\,350/2$.
- 1 500 vòng/phút | Bánh bị dẫn to hơn nên quay chậm hơn.
? Cùng bộ truyền trên ($m_n=4$, $Z_1=32$, $\beta=17^\circ$). Đường kính vòng chia $d_1$ là:
- 106,45 mm | Tính lại: $4\cdot32/\cos17^\circ$.
- 68,21 mm | Tính lại: $4\cdot32/\cos17^\circ$.
- 128 mm | Em quên chia cho $\cos\beta$.
+ 133,85 mm | Đúng. $128/0{,}9563=133{,}85$. Ghi chú của web: bản in ghi phương án này là 133,76 mm, không khớp phép tính; web sửa thành 133,85 mm.
? Cùng bộ truyền trên ($m_n=4$). Chiều cao răng $h$ là:
- 7,5 mm | $h=2{,}25m_n$.
- 9,4 mm | Chiều cao răng không chia cho $\cos\beta$.
+ 9 mm | Đúng. $2{,}25\cdot4=9$.
- 8,2 mm | $h=2{,}25m_n$.
? Cùng bộ truyền trên. Khoảng cách trục $A$ là:
- 133,85 mm | Đó là $d_1$.
- 100,39 mm | Em chia 2 thêm một lần.
- 209,95 mm | $\cos17^\circ=0{,}9563$, tính lại.
+ 200,77 mm | Đúng. $4\cdot96/(2\cdot0{,}9563)=200{,}77$.
? Bộ truyền răng thẳng: $m=2$ mm, $Z_1=29$, $n_1=900$ vòng/phút, $i=3{,}5$. Tốc độ $n_2$ là:
- 504,14 vòng/phút | $n_2=n_1/i$.
+ 257,14 vòng/phút | Đúng. $900/3{,}5=257{,}14$.
- 900 vòng/phút | Đó là $n_1$.
- 761 vòng/phút | $n_2=n_1/i$.
? Cùng bộ truyền trên ($Z_1=29$, $i=3{,}5$). Số răng $Z_2$ là:
- 70 | $Z_2=iZ_1$.
- 89 | $Z_2=iZ_1$.
+ 101 | Đúng. $3{,}5\cdot29=101{,}5$, lấy số nguyên 101.
- 15 | Bánh bị dẫn phải nhiều răng hơn.
? Cùng bộ truyền trên ($m=2$, $Z_1=29$). Đường kính vòng chia $d_1$ là:
- 37 mm | $d=mZ$.
- 23 mm | $d=mZ$.
- 41 mm | $d=mZ$.
+ 58 mm | Đúng. $2\cdot29=58$.
? Cùng bộ truyền trên ($m=2$). Chiều cao răng $h$ là:
- 3,8 mm | $h=2{,}25m$.
+ 4,5 mm | Đúng. $2{,}25\cdot2=4{,}5$.
- 5,6 mm | $h=2{,}25m$.
- 6,3 mm | $h=2{,}25m$.
? Cùng bộ truyền trên. Đường kính đỉnh răng $d_{a1}$ là:
+ 62 mm | Đúng. $58+2\cdot2=62$.
- 31 mm | Đó là bán kính đỉnh.
- 93 mm | $d_a=d+2m$.
- 49 mm | Nhỏ hơn cả vòng chia, không thể là vòng đỉnh.
? Cùng bộ truyền trên ($Z_2=101$). Khoảng cách trục $A$ là:
- 260 mm | Em quên chia 2.
+ 130 mm | Đúng. $2(29+101)/2=130$.
- 72 mm | Đó là hiệu, dùng cho ăn khớp trong.
- 144 mm | Tính lại: $2\,(29+101)/2$.
? Thông số hình học cơ bản của bộ truyền bánh răng:
- Môđun, khoảng cách trục | Khoảng cách trục suy ra được từ môđun và số răng.
+ Môđun, số răng | Đúng. Với bánh răng tiêu chuẩn, có hai số này là tính được các đường kính và chiều cao răng.
- Môđun, chiều cao răng | Chiều cao răng suy ra từ môđun.
- Môđun, đường kính vòng chia | Đường kính chia suy ra từ môđun và số răng.
? Dạng hỏng tróc rỗ bề mặt thường xảy ra ở các bộ truyền:
- Hở, có bụi rơi vào | Răng bị mòn trước khi kịp tróc.
- Kín, không có bụi rơi vào | Đúng nhưng chưa đủ.
- Bôi trơn tốt và đầy đủ | Đúng nhưng chưa đủ.
+ Kín, không có bụi và bôi trơn tốt | Đúng. Khi không mòn, mỏi bề mặt mới kịp xuất hiện.
? Bộ truyền bánh răng nón được sử dụng khi:
- Hai trục song song | Dùng bánh răng trụ.
+ Hai trục cắt nhau, thường vuông góc | Đúng. Bánh răng nón truyền chuyển động giữa hai trục cắt nhau.
- Hai trục chéo nhau | Dùng trục vít – bánh vít hoặc bánh răng trụ chéo.
- Cả ba trường hợp trên | Bánh răng nón thường dùng cho hai trục cắt nhau.
? {9.19} Bánh $Z_1$ là bánh dẫn, răng nhìn từ trước như hình. Lực tác dụng lên $Z_1$ tại chỗ ăn khớp:
+ $P_1$ hướng vào trong, $P_{r1}$ hướng lên, $P_{a1}$ sang trái | Đúng. Phía dưới bánh 1 đang đi ra nên $P_1$ hướng vào; $P_{r1}$ về tâm; răng nghiêng phải nên dùng tay phải, ngón cái chỉ sang trái. Ghi chú của web: đề trên web khác bản in; bản in cho 4 phương án là 4 hình vẽ lực (hình 6.19), web đổi thành phương án bằng chữ.
- $P_1$ hướng ra ngoài, $P_{r1}$ hướng lên, $P_{a1}$ sang trái | Bánh dẫn: lực vòng ngược chiều chuyển động của răng.
- $P_1$ hướng vào trong, $P_{r1}$ hướng xuống, $P_{a1}$ sang trái | Lực hướng tâm của bánh 1 phải đi về trục của bánh 1.
- $P_1$ hướng vào trong, $P_{r1}$ hướng lên, $P_{a1}$ sang phải | Sai chiều lực dọc trục: răng nghiêng phải thì dùng bàn tay phải.
? {9.20} Bánh $Z_1$ là bánh dẫn. Lực tác dụng lên bánh nón $Z_2$ tại chỗ ăn khớp:
- $P_2$ hướng ra ngoài, $P_{r2}$ hướng lên, $P_{a2}$ sang phải | Bánh bị dẫn: lực vòng cùng chiều chuyển động của răng, tức là đi vào.
+ $P_2$ hướng vào trong, $P_{r2}$ hướng lên, $P_{a2}$ sang phải | Đúng. Bên phải bánh 1 đi vào; $P_{r2}$ về trục 2; $P_{a2}$ đẩy ra xa đỉnh nón. Ghi chú của web: đề trên web khác bản in; bản in cho 4 phương án là 4 hình vẽ lực (hình 6.20), web đổi thành phương án bằng chữ.
- $P_2$ hướng vào trong, $P_{r2}$ hướng xuống, $P_{a2}$ sang phải | Trục của bánh 2 ở phía trên chỗ ăn khớp.
- $P_2$ hướng vào trong, $P_{r2}$ hướng lên, $P_{a2}$ sang trái | Lực dọc trục luôn đẩy ra xa đỉnh nón, không kéo vào.
? Vì sao độ rắn bánh nhỏ thường chọn cao hơn bánh lớn 25 ÷ 30 HB (khi HB ≤ 350)?
+ Vì mỗi răng của bánh nhỏ ăn khớp nhiều lần hơn | Đúng. Bánh nhỏ quay nhanh hơn nên mau mỏi hơn. Ghi chú của web: câu này web thêm, không có trong bản in.
- Vì bánh nhỏ chịu lực vòng lớn hơn | Lực vòng trên hai bánh bằng nhau.
- Vì bánh nhỏ dễ gia công hơn | Độ rắn cao thì khó gia công hơn.`,
    tra: {
      ct: String.raw`Tỉ số truyền | i=\frac{n_1}{n_2}=\frac{Z_2}{Z_1} | không đơn vị
Vòng chia, răng thẳng | d=mZ | mm
Vòng chia, răng nghiêng | d=\frac{m_nZ}{\cos\beta} | mm, **chia** $\cos\beta$
Vòng đỉnh, vòng chân | d_a=d+2m\qquad d_f=d-2{,}5m | mm, bánh răng ngoài
Chiều cao răng | h=2{,}25m | mm
Số răng nhỏ nhất (không cắt chân răng) | Z_\text{min}=\frac{2h_a}{m\sin^2\alpha}\approx17 | răng, $\alpha=20^\circ$, $h_a=m$
Khoảng cách trục, răng thẳng | A=\frac{m(Z_2\pm Z_1)}{2} | mm, + ngoài, − trong
Khoảng cách trục, răng nghiêng | A=\frac{m_n(Z_2\pm Z_1)}{2\cos\beta} | mm
Mômen xoắn | M=9\,550\,000\,\frac Nn | N·mm, $N$: kW, $n$: vòng/phút
Lực vòng | P=\frac{2M_1}{d_1} | N
Lực hướng tâm | P_r=\frac{P\operatorname{tg}20^\circ}{\cos\beta} | N, răng thẳng: $\beta=0$
Lực dọc trục | P_a=P\operatorname{tg}\beta | N
Thiết kế khoảng cách trục | A\ge(i\pm1)\sqrt[3]{\left(\frac{1{,}05\cdot10^6}{[\sigma]_\text{tx}i}\right)^2\frac{KN_2}{\psi_A\theta n_2}} | mm, răng thẳng: $\theta=1$
Kiểm tra uốn | \sigma_u=\frac{19{,}1\cdot10^6KN}{m^2byZn\,\theta'}\le[\sigma]_u | N/mm², răng thẳng: $\theta'=1$
Góc nón chia | \delta_1=\operatorname{arctg}\frac{Z_1}{Z_2}\qquad\delta_2=90^\circ-\delta_1 | độ
Chiều dài nón | R_e=\frac{m_e}{2}\sqrt{Z_1^2+Z_2^2} | mm
Môđun trung bình | m=m_e\frac{R_e-0{,}5b}{R_e} | mm
Lực trên bánh nón | P_{r1}=P\operatorname{tg}\alpha\cos\delta_1=P_{a2}\qquad P_{a1}=P\operatorname{tg}\alpha\sin\delta_1=P_{r2} | N`.replace(/\*\*/g, ""),
      them: String.raw`## Môđun tiêu chuẩn (mm)

| Dãy | Môđun |
| Ưu tiên | 1; 1,25; 1,5; 2; 2,5; 3; 4; 5; 6; 8; 10; 12; 16; 20 … |
| Dãy 2 | … 1,75; 2,25; 2,75; 3,5; 4,5; 5,5; 7; 9; 11; 14; 18 … |

## Chiều của lực

| Lực | Bánh dẫn | Bánh bị dẫn |
| Lực vòng $P$ | ngược chiều quay | cùng chiều quay |
| Hướng tâm $P_r$ (ăn khớp ngoài) | vào tâm | vào tâm |
| Dọc trục $P_a$, răng nghiêng | tay phải nếu răng nghiêng phải, tay trái nếu nghiêng trái | ngược với bánh dẫn |
| Dọc trục $P_a$, bánh nón | ra xa đỉnh nón | ra xa đỉnh nón |`,
      loi: String.raw`Nhân với $\cos\beta$ thay vì chia | Răng nghiêng thì bánh to ra: $d$ và $A$ đều chia cho $\cos\beta$.
Chia cả chiều cao răng cho $\cos\beta$ | $h$, $d_a-d$, $d-d_f$ chỉ tính theo $m_n$.
Dùng $M$ bằng N·m với $d$ bằng mm | Lực ra nhỏ đi 1 000 lần. Đổi 1 N·m = 1 000 N·mm.
Dùng $M_1$ cho bánh 3 | Bánh 3 nằm trên trục II: $M_2=iM_1$ (bỏ qua mất mát).
Dùng $m_e$ để tính lực bánh nón | Lực đặt ở giữa răng, dùng môđun trung bình $m$.
Lấy môđun lẻ | Môđun phải có trong bảng. Tính ra $m\ge3{,}2$ thì chọn 3,5 (dãy 2) hoặc 4 (dãy 1, ưu tiên), không để 3,2 và không lấy tròn xuống 3.
Vành răng trong vẫn cộng $2m$ cho vòng đỉnh | Răng hướng vào tâm: $d_{a2}=d_2-2m$.`,
    },
  });
})();
