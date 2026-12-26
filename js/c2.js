/* Chương 2. Động học cơ cấu. Mọi họa đồ đều tính từ kích thước, không vẽ tay. */
"use strict";
{
  const { soTex: s } = Web, PI = Math.PI, D = PI / 180;
  // dấu "=" khi số hiển thị đúng bằng giá trị, "≈" khi đã làm tròn
  const eq = (x, d) => (Math.abs(x - Math.round(x * 10 ** d) / 10 ** d) < 1e-9 * Math.max(1, Math.abs(x)) ? "=" : "\\approx ") + s(x, d);
  /* ---- Tính động học, trục y hướng lên ---- */
  const cong = (a, b, k = 1) => [a[0] + k * b[0], a[1] + k * b[1]], tru = (a, b) => cong(a, b, -1), dai = a => Math.hypot(a[0], a[1]), vg = a => [-a[1], a[0]], cuc = (r, a) => [r * Math.cos(a), r * Math.sin(a)], cham = (a, b) => a[0] * b[0] + a[1] * b[1];
  // Giao hai đường thẳng: điểm p hướng u, điểm q hướng v
  const cat = (p, u, q, v) => { const d = u[0] * v[1] - u[1] * v[0], w = tru(q, p); return cong(p, u, (w[0] * v[1] - w[1] * v[0]) / d); };
  const giao = (p, r1, q, r2, k = 1) => Ve.giao(p, r1, q, r2, k);
  const O = [0, 0], X = [1, 0], Y = [0, 1];
  // Tay quay AB = r góc a, thanh BC = l, con trượt trên đường y = e
  function tqct(r, l, a, w, e = 0) {
    const B = cuc(r, a), C = [B[0] + Math.sqrt(l * l - (e - B[1]) ** 2), e], vB = cong(O, vg(B), w), n = tru(C, B), vC = cat(vB, vg(n), O, X), vCB = tru(vC, vB), w2 = cham(vCB, vg(n)) / l / l, aB = cong(O, B, -w * w), nCB = cong(aB, n, -w2 * w2), aC = cat(nCB, vg(n), O, X);
    return { A: O, B, C, vB, vC, vCB, w2, aB, nCB, aC, n };
  }
  // Bốn khâu A(0,0), B, C, Dd
  function bon(r, l, r3, Dd, a, w, k = 1) {
    const B = cuc(r, a), C = giao(B, l, Dd, r3, k), vB = cong(O, vg(B), w), n = tru(C, B), n3 = tru(C, Dd), vC = cat(vB, vg(n), O, vg(n3)), w2 = cham(tru(vC, vB), vg(n)) / l / l, w3 = cham(vC, vg(n3)) / r3 / r3, aB = cong(O, B, -w * w), nCB = cong(aB, n, -w2 * w2), nC = cong(O, n3, -w3 * w3), aC = cat(nCB, vg(n), nC, vg(n3));
    return { A: O, B, C, D: Dd, vB, vC, vCB: tru(vC, vB), w2, w3, aB, nCB, nC, aC, n, n3 };
  }
  // Culit: tay quay AB = r góc a, thanh 3 quay quanh P đi qua B
  function culit(r, P, a, w) {
    const B = cuc(r, a), n = tru(B, P), l = dai(n), u = cong(O, n, 1 / l), vB = cong(O, vg(B), w), v3 = cong(O, vg(u), cham(vB, vg(u))), vr = tru(v3, vB), w3 = cham(v3, vg(u)) / l, aB = cong(O, B, -w * w), aK = cong(O, vg(vr), 2 * w3), k = cong(aB, aK), n3 = cong(O, u, -w3 * w3 * l), a3 = cat(k, u, n3, vg(u));
    return { A: O, B, P, l, u, vB, v3, vr, w3, aB, aK, k, n3, a3 };
  }
  /* ---- Vẽ ---- */
  const T_ = (x, y, k) => p => [x + k * p[0], y - k * p[1]];
  // Phép biến đổi để các điểm nằm gọn trong khung w × h tâm (x, y)
  const vua = (ps, x, y, w, h) => { const a = ps.map(q => q[0]), b = ps.map(q => q[1]), x0 = Math.min(...a), x1 = Math.max(...a), y0 = Math.min(...b), y1 = Math.max(...b), k = Math.min(w / (x1 - x0 || 1), h / (y1 - y0 || 1)); return T_(x - k * (x0 + x1) / 2, y + k * (y0 + y1) / 2, k); };
  const chu_ = (V, p, t, o) => V.T(p[0], p[1], t, { i: 1, ...o }), so = (V, x, y, n) => V.T(x, y, n, { c: V.M.gia, b: 1 });
  /* Màu họa đồ: vận tốc xanh lục (vt), gia tốc tím (gtoc). Kiểu nét theo vai trò: b vectơ đã biết (nét liền), g vectơ cần tìm (nét liền đậm),
     o vectơ tương đối hoặc thành phần tiếp chưa biết độ lớn (nét đứt), k gia tốc pháp, Côriôlit hoặc vectơ phụ tính được ngay (nét mảnh). */
  const KIEU = { b: { w: 2.4 }, g: { w: 3.2 }, o: { w: 2.2, d: "6 4" }, k: { w: 1.6 } };
  // Họa đồ: vt = [[từ, đến, màu, nét đứt?]], pg = [[điểm, hướng, lùi, tới, nhãn, dx, dy]], ten = [[điểm, chữ, dx?, dy?]]
  // Họa đồ trong hình giáo trình: vectơ, đường phương, nhãn đỉnh. Nhãn đặt ở chỗ cho sẵn; nếu chạm nét thì dời quanh điểm cho tới chỗ trống.
  function hd(V, m, f, vt, pg, ten, W = 620, H = 340) {
    const gt = ten.some(q => q[1] === "π"), c = gt ? "gtoc" : "vt", ps = ten.map(q => f(q[0])), g = [ps.reduce((a, q) => a + q[0], 0) / ps.length, ps.reduce((a, q) => a + q[1], 0) / ps.length], N = nhanCo(V, W, H);
    const dg = pg.map(([p, u, a, b, t, dx = 0, dy = 0]) => { const l = dai(u), z = f(p), e = [u[0] / l, -u[1] / l], P = [z[0] + e[0] * b, z[1] + e[1] * b], Q = [z[0] - e[0] * a, z[1] - e[1] * a]; N.net([Q, P], .5); return [Q, P, t, dx, dy]; });
    vt.forEach(([a, b]) => N.net([f(a), f(b)], 1.6)); N.tron(4, ...ps);
    let r = dg.map(([Q, P]) => V.L(`M${V.S(Q)}L${V.S(P)}`, { w: 1, s: V.M.phu })).join("") + vt.map(([a, b, k]) => V.L(`M${V.S(f(a))}L${V.S(f(b))}`, { s: V.M[c], m: m[c], ...KIEU[k] })).join("");
    r += ten.map(([, t, dx, dy], i) => { const q = ps[i], k = Math.hypot(q[0] - g[0], q[1] - g[1]) || 1, x = dx ?? 14 * (q[0] - g[0]) / k, y = dy ?? 13 * (q[1] - g[1]) / k; return N.thu(q, [q[0] + x, q[1] + y], t, { i: 1, b: 1 }); }).join("");
    r += dg.map(([, P, t, dx, dy]) => t ? N.thu(P, [P[0] + dx, P[1] + dy - 4.5], t, { z: 13 }, 13) : "").join("");
    return r + V.C(...f(O), 3, { f: V.M.ink });
  }

  const quay = (V, x, y, r, a, b, m, o = {}) => V.quay(x, y, r, a, b, m, { s: V.M.vt, m: m.vt, ...o });
  const nd = (V, f, ...a) => a.map(q => V.kq(...f(q))).join("");
  const goc0 = (V, p, r, a0, a1, t, dx = 0, dy = 0) => V.cung(p[0], p[1], r, -a0, -a1, { s: V.M.phu, w: 1.6 }) + V.T(p[0] + (r + 15) * Math.cos((a0 + a1) / 2) + dx, p[1] - (r + 15) * Math.sin((a0 + a1) / 2) + 5 + dy, t, { c: V.M.phu, z: 13 });
  // Lược đồ có sẵn
  const veTQ = (V, m, q, f, o = {}) => { const [A, B, C] = [q.A, q.B, q.C].map(f); return V.L(`M${V.S(A)}H${C[0]}`, { d: "7 5", w: 1, s: V.M.phu }) + V.th([A, B], { s: V.M.dan }) + V.th([B, C], { s: V.M.tg }) + V.ct(...C, 0, { k: 1 }) + V.G(C[0], C[1] + 11, 0, V.gachgia(76)) + V.gd(...A) + V.kq(...B) + (o.trai ? quay(V, ...A, 24, -2.2, -3.6, m) : quay(V, ...A, 24, -2.3, -.7, m)) + (o.kchu ? "" : chu_(V, [A[0] - 17, A[1] + 4], "A") + chu_(V, [B[0] - 4, B[1] - 12], "B") + chu_(V, [C[0] + 4, C[1] - 18], "C") + so(V, (A[0] + B[0]) / 2 - 13, (A[1] + B[1]) / 2, 1) + so(V, (B[0] + C[0]) / 2 + 6, (B[1] + C[1]) / 2 - 10, 2) + so(V, C[0] + 26, C[1] - 14, 3)); };
  const ve4 = (V, m, q, f, o = {}) => { const [A, B, C, E] = [q.A, q.B, q.C, q.D].map(f); return V.L(`M${V.S(A)}L${V.S(E)}`, { d: "7 5", w: 1, s: V.M.phu }) + V.th([A, B], { s: V.M.dan }) + V.th([B, C], { s: V.M.tg }) + V.th([C, E], { s: V.M.bd }) + V.gd(...A) + V.gd(...E) + V.kq(...B) + V.kq(...C) + quay(V, ...A, 24, -2.3, -.7, m) + (o.kchu ? "" : chu_(V, [A[0] - 17, A[1] + 4], "A") + chu_(V, [B[0] - 6, B[1] - 12], "B") + chu_(V, [C[0] + 4, C[1] - 12], "C") + chu_(V, [E[0] + 18, E[1] + 4], "D") + so(V, (A[0] + B[0]) / 2 - 13, (A[1] + B[1]) / 2, 1) + so(V, (B[0] + C[0]) / 2, (B[1] + C[1]) / 2 - 10, 2) + so(V, (C[0] + E[0]) / 2 + 14, (C[1] + E[1]) / 2, 3)); };
  const veCu = (V, m, q, f, o = {}) => { const [A, B, P] = [q.A, q.B, q.P].map(f), t = o.t || ["A", "B", "C"], g = Math.atan2(P[1] - B[1], B[0] - P[0]), e = [B[0] + (o.du || 50) * Math.cos(g), B[1] - (o.du || 50) * Math.sin(g)]; return V.th([P, e], { s: V.M.bd }) + V.ct(...B, -g / D, { k: 1, w: 34, h: 22, f: V.M.soft }) + V.th([A, B], { s: V.M.dan }) + V.kq(...B) + V.gd(...A, o.ga || 0) + V.gd(...P, o.gp || 0) + (o.trai ? quay(V, ...A, 22, -.7, -2.3, m) : quay(V, ...A, 22, -2.3, -.7, m)) + chu_(V, [A[0] - 17, A[1] + 4], t[0]) + chu_(V, [B[0] + (o.bx ?? 22), B[1] + (o.by ?? 4)], t[1]) + chu_(V, [P[0] + (o.px ?? -17), P[1] + 4], t[2]) + so(V, (A[0] + B[0]) / 2 + (o.x1 || 0), (A[1] + B[1]) / 2 - 8, 1) + so(V, B[0] + (o.x2 ?? -20), B[1] + (o.y2 ?? -12), 2) + so(V, (P[0] + B[0]) / 2 + (o.x3 ?? 16), (P[1] + B[1]) / 2 + (o.y3 ?? 12), 3); };

  // Cơ cấu của các ví dụ và bài tập
  const v21 = a => tqct(250, 600, a, 2), v23 = tqct(250, 250 * Math.tan(60 * D), 60 * D, -2), v24 = (() => { const B = cuc(200, 60 * D), C = cong(B, cuc(500, 15 * D)); return bon(200, 500, C[1], [C[0], 0], 60 * D, -2); })(), v25 = culit(80, [-32, -110], 35 * D, -2);
  const b1 = bon(60, 280, 150, [204, 0], 113 * D, -.8), b2 = tqct(90, 290, 125 * D, -2), b3 = culit(150, [146, -130], 57 * D, -2);
  const sang = (() => { const q = bon(60, 170, 110, [170, -50], 90 * D, -2, 1), C = [170, 5], E = [170 + Math.sqrt(140 ** 2 - 55 ** 2), -50], vC = cong(O, q.vC, .5), n = tru(E, C), vE = cat(vC, vg(n), O, X), w4 = cham(tru(vE, vC), vg(n)) / 140 ** 2, aC = cong(O, q.aC, .5), aE = cat(cong(aC, n, -w4 * w4), vg(n), O, X); return { ...q, Cg: C, E, vCg: vC, vE, aCg: aC, aE }; })();
  const b5 = (() => { const w = 10 * PI / 3, B = cuc(100, 210 * D), Dd = [-300, -100], C = giao(B, 300, Dd, 200, -1), E = tru(cong(Dd, Dd), C), F = [E[0] + Math.sqrt(250 ** 2 - (E[1] + 250) ** 2), -250], vB = cong(O, vg(B), w), vC = cat(vB, vg(tru(C, B)), O, vg(tru(C, Dd))), w3 = cham(vC, vg(tru(C, Dd))) / 4e4, vE = cong(O, vC, -1), vF = cat(vE, vg(tru(F, E)), O, X); return { B, D: Dd, C, E, F, vB, vC, w3, vE, vF }; })();
  const b6 = (() => { const w = -5 * PI, B = cuc(150, 30 * D), C = [B[0] + Math.sqrt(450 ** 2 - 37.5 ** 2), 37.5], Dd = [C[0] - Math.sqrt(450 ** 2 - 412.5 ** 2), 450], E = cong(Dd, tru(C, Dd), 1 / 3), F = [E[0] + Math.sqrt(350 ** 2 - (375 - E[1]) ** 2), 375], vB = cong(O, vg(B), w), vC = cat(vB, vg(tru(C, B)), O, vg(tru(C, Dd))), w3 = cham(vC, vg(tru(C, Dd))) / 450 ** 2, vE = cong(O, vC, 1 / 3), vF = cat(vE, vg(tru(F, E)), O, X); return { B, D: Dd, C, E, F, vB, vC, w3, vE, vF }; })();
  // Máy bào ngang (trắc nghiệm): AB=110, AC=290, CD=600, DE=200, a=610
  const bao = (() => { const q = culit(110, [0, -290], 22 * D, 2), u = q.u, Dd = cong(q.P, u, 600), E = [Dd[0] - Math.sqrt(200 ** 2 - (320 - Dd[1]) ** 2), 320], vD = cong(O, q.v3, 600 / q.l), vE = cat(vD, vg(tru(E, Dd)), O, X); return { ...q, D: Dd, E, vD, vE }; })();
  // Dập đứng: AB=100, BC=300, CD=290, CE=400
  const dap = (() => { const B = [0, -100], Dd = [320, 0], C = giao(B, 300, Dd, 290, -1), E = [300, C[1] - Math.sqrt(400 ** 2 - (300 - C[0]) ** 2)], vB = [400, 0], vC = cat(vB, vg(tru(C, B)), O, vg(tru(C, Dd))), vE = cat(vC, vg(tru(E, C)), O, Y); return { B, D: Dd, C, E, vB, vC, vE }; })();

  const veBao = (V, m) => { const f = T_(150, 200, .3), q = bao, [A, B, P, Dd, E] = [q.A, q.B, q.P, q.D, q.E].map(f), g = -Math.atan2(q.u[1], q.u[0]) / D; return V.th([P, Dd, E]) + V.th([[20, E[1]], [290, E[1]]]) + V.G(46, E[1] + 9, 0, V.gachgia(34)) + V.G(46, E[1] - 9, 180, V.gachgia(34)) + V.G(262, E[1] + 9, 0, V.gachgia(34)) + V.G(262, E[1] - 9, 180, V.gachgia(34)) + V.ct(...B, g, { w: 32, h: 20, f: V.M.soft }) + V.th([A, B]) + V.gd(...A) + V.gd(...P) + kh_(V, B, Dd, E) + quay(V, ...A, 24, -.7, -2.4, m) + V.L(`M100 ${E[1]}V${P[1]}`, { w: 1, m: m.hai }) + V.T(88, 200, "a", { i: 1 }) + V.dan(`M94 ${P[1]}H${P[0] - 8}`) + chu_(V, [A[0] - 24, A[1] + 14], "A") + chu_(V, [B[0] + 24, B[1] + 4], "B") + chu_(V, [P[0] + 20, P[1] + 4], "C") + chu_(V, [Dd[0] + 16, Dd[1] + 4], "D") + chu_(V, [E[0], E[1] - 14], "E"); };
  const kh_ = (V, ...p) => p.map(q => V.kq(...q)).join("");
  const veDap = (V, m) => { const f = T_(70, 40, .32), q = dap, [A, B, C, Dd, E] = [O, q.B, q.C, q.D, q.E].map(f); return V.th([A, B, C, Dd]) + V.th([C, E]) + V.th([E, [E[0], E[1] + 60]]) + V.ct(...E, 90, { g: 1, k: 1, d: 40 }) + V.gd(...A, 180) + V.gd(...Dd, 180) + kh_(V, B, C) + quay(V, ...A, 24, 1.1, -.5, m) + chu_(V, [A[0] - 18, A[1] + 4], "A") + chu_(V, [B[0] - 14, B[1] + 6], "B") + chu_(V, [C[0] + 16, C[1] + 6], "C") + chu_(V, [Dd[0] + 18, Dd[1] + 4], "D") + chu_(V, [E[0] + 34, E[1] + 4], "E") + so(V, (A[0] + B[0]) / 2 - 14, (A[1] + B[1]) / 2 + 4, 1) + so(V, (B[0] + C[0]) / 2, (B[1] + C[1]) / 2 - 8, 2) + so(V, (C[0] + Dd[0]) / 2 + 14, (C[1] + Dd[1]) / 2 + 6, 3) + so(V, (C[0] + E[0]) / 2 - 12, (C[1] + E[1]) / 2, 4) + so(V, E[0] - 34, E[1] + 4, 5); };
  const hdBao = (V, m, f, dy = 0, W, H) => { const q = bao; return hd(V, m, f, [[O, q.vB, "b"], [q.vB, q.v3, "o"], [O, q.vD, "g"], [O, q.v3, "k"], [q.vD, q.vE, "o"], [O, q.vE, "g"]], [[q.vB, q.u, 60, 34, "∥ CD", 26, 6], [O, q.vD, 0, 290, "⊥ CD", 0, -8], [q.vD, vg(tru(q.E, q.D)), 60, 40, "⊥ DE", 26, 4], [O, [-1, 0], 0, 290, "ngang", 0, 18]], [[O, "p", 12, 8], [q.vB, "b₁ ≡ b₂", 34, 4], [q.v3, "b₃", 6, -12], [q.vD, "d", -2, -12], [q.vE, "e", -12, 8]], W, H); };
  const hdDap = (V, m, f, W, H) => { const q = dap; return hd(V, m, f, [[O, q.vB, "b"], [q.vB, q.vC, "o"], [O, q.vC, "g"], [q.vC, q.vE, "o"], [O, q.vE, "g"]], [[q.vB, vg(tru(q.C, q.B)), 40, 40, "⊥ BC", 0, 0], [O, q.vC, 0, 170, "⊥ CD", 22, 6], [q.vC, vg(tru(q.E, q.C)), 40, 120, "⊥ CE", 0, 0], [O, [0, -1], 0, 110, "đứng", 0, 16]], [[O, "p", -12, -6], [q.vB, "b", 4, -12], [q.vC, "c", 6, 16], [q.vE, "e", -14, 0]], W, H); };

  // Họa đồ vị trí tay quay con trượt: 8 vị trí
  // Họa đồ vị trí: nhãn đặt sau khi đã ghi nhận mọi nét, chọn chỗ trống quanh mỗi điểm
  const viTri = V => V.khung(620, 330, "Họa đồ vị trí cơ cấu tay quay con trượt", m => {
    const N = nhanCo(V, 620, 330), f = T_(150, 150, .4), P = Array.from({ length: 8 }, (_, i) => v21((90 - 45 * (i + 1)) * D)), M = P.map(q => cong(q.B, tru(q.C, q.B), .5)), q = v21(64 * D), A = f(O);
    let g = V.C(...A, 100, { s: V.M.dan, d: "8 5" }), d = "", dd = []; N.cung(A, 100, 0, 2 * PI, 40, 1);
    for (let i = 0; i <= 72; i++) { const z = v21(i * 5 * D), Z = f(cong(z.B, tru(z.C, z.B), .5)); dd.push(Z); d += (i ? "L" : "M") + V.S(Z); } g += V.L(d, { s: V.M.tg, w: 2, d: "8 4" }); N.net(dd, 1);
    const c1 = f(v21(0).C), c2 = f(v21(PI).C), Bq = f(q.B), Cq = f(q.C);
    P.forEach((z, i) => { const B = f(z.B), C = f(z.C), Z = f(M[i]); N.net([A, B, C], .6); N.tron(5, B, Z, C); g += V.L(`M${V.S(A)}L${V.S(B)}L${V.S(C)}`, { w: .8, s: V.M.phu }) + V.kq(...B, 3.5) + V.C(...Z, 2.6, { f: V.M.tg, s: V.M.tg }); });
    N.net([c2, c1], 2); N.net([[c2[0], 226], [c1[0], 226]], .6); N.net([[c2[0], 156], [c2[0], 232]], .6); N.net([[c1[0], 156], [c1[0], 232]], .6); N.net([A, Bq], 1.7); N.net([Bq, Cq], 1.7); N.tron(6, A, Bq); N.hcn(Cq, 19, 11); N.hcn([A[0] - 3, A[1] + 16], 18, 12);
    g += V.L(`M${V.S(c2)}L${V.S(c1)}`, { s: V.M.bd, w: 3.4 }) + P.map(z => V.kq(...f(z.C), 3.2)).join("") + V.L(`M${c2[0]} 226H${c1[0]}`, { w: 1, m: m.hai }) + V.dan(`M${c2[0]} 156V232M${c1[0]} 156V232`);
    g += V.th([A, Bq], { s: V.M.dan }) + V.th([Bq, Cq], { s: V.M.tg }) + V.ct(...Cq, 0, { k: 1 }) + V.gd(...A) + V.kq(...Bq) + V.nhan(90, 232, 60, 290, "quỹ đạo của B", "start", { c: V.M.dan }) + V.nhan(f(M[0])[0], f(M[0])[1] - 2, 330, 40, "quỹ đạo của M", "start", { c: V.M.tg }) + V.nhan(470, 150, 500, 100, "quỹ đạo của C", "start", { c: V.M.bd });
    N.net([[90, 232], [60, 290]], .6); N.net([f(M[0]), [330, 40]], .6); N.net([[470, 150], [500, 100]], .6); N.hcn([118, 296], 40, 8); N.hcn([370, 41], 42, 8); N.hcn([540, 101], 42, 8);
    g += N.thu([(c1[0] + c2[0]) / 2, 226], [(c1[0] + c2[0]) / 2, 212], "50 mm", {}) + N.chon(c1, V.sub("C", 2), {}, -PI / 2, 16) + N.chon(c2, V.sub("C", 6), {}, -PI / 2, 16);
    P.forEach((z, i) => { const B = f(z.B); g += N.chon(B, V.sub("B", i + 1), { z: 13 }, Math.atan2(B[1] - A[1], B[0] - A[0]), 15); });
    return g + N.chon(A, "A", { i: 1 }, PI * 1.1, 18) + N.chon(Bq, "B", { i: 1 }, Math.atan2(Bq[1] - A[1], Bq[0] - A[0]), 15) + N.chon(Cq, "C", { i: 1 }, -PI / 2, 21);
  });
  const viTri4 = V => V.khung(620, 330, "Họa đồ vị trí cơ cấu bốn khâu bản lề", m => {
    const N = nhanCo(V, 620, 330), f = T_(130, 200, .42), Dd = [720, 0], th = (a, w = 1) => bon(200, 700, 300, Dd, a, w), A = f(O), E = f(Dd); let g = V.C(...A, 84, { s: V.M.dan, d: "8 5" }); N.cung(A, 84, 0, 2 * PI, 40, 1);
    // Hai vị trí giới hạn: AC = BC + AB và AC = BC − AB
    const xa = giao(O, 900, Dd, 300), gan = giao(O, 500, Dd, 300), cx = f(xa), cg = f(gan), Bp = f(cong(O, gan, -200 / 500)), Bs = f(cong(O, xa, 200 / 900)), q = th(66 * D), Bq = f(q.B), Cq = f(q.C);
    g += V.L(`M${V.S(cg)}A126 126 0 0 1 ${V.S(cx)}`, { s: V.M.bd, w: 3.2 }) + V.L(`M${V.S(A)}L${V.S(cx)}L${V.S(E)}M${V.S(Bp)}L${V.S(cg)}L${V.S(E)}`, { s: V.M.phu, w: 1 });
    { const a0 = Math.atan2(cg[1] - E[1], cg[0] - E[0]), a1 = Math.atan2(cx[1] - E[1], cx[0] - E[0]); N.cung(E, 126, a0, a1, 16, 2); } N.net([A, cx, E], .6); N.net([Bp, cg, E], .6);
    const Bs8 = [];
    for (let i = 1; i <= 8; i++) { const z = th((90 + 45 * (i - 1)) * D), B = f(z.B), C = f(z.C); Bs8.push(B); N.net([A, B, C], 1); N.tron(5, B, C); g += V.L(`M${V.S(A)}L${V.S(B)}L${V.S(C)}`, { w: .7, s: "#a9b4c4" }) + V.kq(...B, 3.5) + V.kq(...C, 3.2); }
    N.net([A, Bq], 1.7); N.net([Bq, Cq], 1.7); N.net([Cq, E], 1.7); N.tron(6, A, Bq, Cq, E, cx, cg, Bp, Bs); N.hcn([A[0] - 3, A[1] + 16], 18, 12); N.hcn([E[0] - 3, E[1] + 16], 18, 12);
    g += V.th([A, Bq], { s: V.M.dan }) + V.th([Bq, Cq], { s: V.M.tg }) + V.th([Cq, E], { s: V.M.bd }) + V.gd(...A) + V.gd(...E) + kh_(V, Bq, Cq) + [cx, cg, Bp, Bs].map(z => V.C(...z, 4, { f: V.M.luc, s: V.M.luc })).join("");
    g += V.nhan(68, 256, 24, 312, "quỹ đạo của B", "start", { c: V.M.dan }) + V.nhan((cg[0] + cx[0]) / 2 - 26, 84, 440, 30, "quỹ đạo của C: cung C′C″", "middle", { c: V.M.bd }); N.net([[68, 256], [24, 312]], .6); N.net([[(cg[0] + cx[0]) / 2 - 26, 84], [440, 30]], .6); N.hcn([82, 317], 60, 8); N.hcn([440, 15], 90, 8);
    g += N.chon(cx, "C″", { c: V.M.luc, b: 1 }, 0, 16) + N.chon(cg, "C′", { c: V.M.luc, b: 1 }, PI, 16) + N.chon(Bp, "B′", { c: V.M.luc, b: 1 }, PI * .75, 16) + N.chon(Bs, "B″", { c: V.M.luc, b: 1, nen: 1 }, 0, 16);
    Bs8.forEach((B, i) => { g += N.chon(B, V.sub("B", i + 1), { z: 13 }, Math.atan2(B[1] - A[1], B[0] - A[0]), 15); });
    return g + N.chon(A, "A", { i: 1 }, PI * 1.1, 18) + N.chon(E, "D", { i: 1 }, 0, 18) + N.chon(Bq, "B", { i: 1 }, -PI / 2, 15) + N.chon(Cq, "C", { i: 1 }, -PI / 2, 15);
  });
  /* ---- Nhãn cho hình của bước Học: không để chữ đè nét ----
     ne: vật cản (đoạn [p, q, nửa bề dày], tròn [tâm, r], chữ nhật xoay [tâm, nửa dài, nửa rộng, góc]); hoChu: khoảng hở (âm là chạm) */
  const hoChu = (x, y, n, ne, W = 360, H = 290) => {
    const w = n * 4.8 + .5, h = [x - w, y - 11, x + w, y + 3.8]; let m = 1e9;
    for (let i = 0; i <= 6; i++) for (let j = 0; j <= 4; j++) {
      const p = [h[0] + (h[2] - h[0]) * i / 6, h[1] + (h[3] - h[1]) * j / 4];
      for (const [a, b, k] of ne.d) { const v = [b[0] - a[0], b[1] - a[1]], z = [p[0] - a[0], p[1] - a[1]], t = Math.max(0, Math.min(1, (v[0] * z[0] + v[1] * z[1]) / (v[0] ** 2 + v[1] ** 2 || 1))); m = Math.min(m, Math.hypot(z[0] - t * v[0], z[1] - t * v[1]) - k); }
      for (const [c, r] of ne.c) m = Math.min(m, Math.hypot(p[0] - c[0], p[1] - c[1]) - r);
      for (const [c, a, b, g] of ne.r) { const dx = p[0] - c[0], dy = p[1] - c[1], lx = Math.abs(dx * Math.cos(g) + dy * Math.sin(g)) - a, ly = Math.abs(-dx * Math.sin(g) + dy * Math.cos(g)) - b; m = Math.min(m, lx > 0 || ly > 0 ? Math.hypot(Math.max(lx, 0), Math.max(ly, 0)) : Math.max(lx, ly)); }
    }
    return Math.min(m, x - w - 2, W - 2 - x - w, y - 12, H - 2 - y - 3);   // không ra khỏi khung W × H
  };
  const nhanCo = (V, W = 360, H = 290) => { const ne = { d: [], c: [], r: [] }, dai_ = s => [...String(s).replace(/<[^>]*>/g, "")].length, hop = (p, n) => ne.r.push([[p[0], p[1] + 1.2], n * 4.8 + .5, 6.6, 0]);
    const N = { ne,
      net(ps, k = 1.7) { for (let i = 1; i < ps.length; i++) ne.d.push([ps[i - 1], ps[i], k]); },
      tron(r, ...ps) { ps.forEach(p => ne.c.push([p, r])); },
      hcn(c, a, b, g = 0) { ne.r.push([c, a, b, g]); },
      cung(c, r, a, b, n = 10, k = 1.5) { for (let i = 0; i < n; i++) ne.d.push([V.P(...c, r, a + (b - a) * i / n), V.P(...c, r, a + (b - a) * (i + 1) / n), k]); },
      // đặt nhãn tại tâm p; mờ dần khi có nét chạy tới gần (chỉ xảy ra ở hình động)
      dat(p, chu, st) { const n = dai_(chu), g = hoChu(p[0], p[1] + 5, n, ne, W, H), op = Math.max(0, Math.min(1, (g - 1.5) / 1.5)); if (op < .02) return ""; hop(p, n); return `<g${op < 1 ? ` opacity="${op.toFixed(2)}"` : ""}>${V.T(p[0], p[1] + 5, chu, st)}</g>`; },
      // chọn chỗ đặt quanh điểm K, ưu tiên hướng a; dùng cho hình đứng yên
      chon(K, chu, st, a, r = 14, rr = 0) { const n = dai_(chu); let tot = null; for (const R of [r, r + 6, r + 12, r + 20]) { for (let i = 0; i < 24; i++) { const g = a + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * PI / 12, p = [K[0] + (R + rr * Math.abs(Math.cos(g)) * n) * Math.cos(g), K[1] + R * Math.sin(g)], h = hoChu(p[0], p[1] + 5, n, ne, W, H); if (!tot || h > tot[1] + .3) tot = [p, h]; if (h >= 3) { tot = [p, h]; break; } } if (tot[1] >= 3) break; } hop(tot[0], n); return V.T(tot[0][0], tot[0][1] + 5, chu, st); },
      // thử chỗ cho sẵn p (tâm nhãn); chạm nét thì tìm quanh K
      thu(K, p, chu, st, fz = 14) { const n = dai_(chu) * fz / 14, h = hoChu(p[0], p[1] + 5, n, ne, W, H); if (h >= 3) { hop(p, n); return V.T(p[0], p[1] + 5, chu, st); } return N.chon(K, chu, st, Math.atan2(p[1] - K[1], p[0] - K[0]), Math.max(10, Math.hypot(p[0] - K[0], p[1] - K[1])), n > 2 ? 2.4 : 0); },
      // nhãn khớp nằm trên phân giác góc ngoài của hai khâu, mờ dần khi hai khâu gần thẳng hàng (lúc đổi phía)
      pg(K, P1, P2, k, chu) { const e = P => { const l = Math.hypot(P[0] - K[0], P[1] - K[1]); return [(P[0] - K[0]) / l, (P[1] - K[1]) / l]; }, a = e(P1), c = e(P2), u = [a[0] + c[0], a[1] + c[1]], l = Math.hypot(u[0], u[1]), w = Math.max(0, Math.min(1, (l - .3) / .3)); if (w < .02) return ""; const s0 = N.dat([K[0] - k * u[0] / l, K[1] - k * u[1] / l], chu, { i: 1 }); return w < 1 && s0 ? `<g opacity="${w.toFixed(2)}">${s0}</g>` : s0; },
      // số khâu ghi ngay trên khâu, nền trắng
      the(p, chu, c) { ne.r.push([p, 6.5, 7.5, 0]); return `<g class="the"><rect x="${V.f(p[0] - 6.5)}" y="${V.f(p[1] - 7.5)}" width="13" height="15" rx="3" fill="#fff"/>${V.T(p[0], p[1] + 5, chu, { c, b: 1 })}</g>`; } };
    return N; };
  // Họa đồ của bước Học: như hd() nhưng nhãn đỉnh chọn chỗ không đè nét
  const hdHoc = (V, m, f, vt, pg, ten, N) => {
    const gt = ten.some(q => q[1] === "π"), c = gt ? "gtoc" : "vt", ps = ten.map(q => f(q[0])), g = [ps.reduce((a, q) => a + q[0], 0) / ps.length, ps.reduce((a, q) => a + q[1], 0) / ps.length];
    let r = pg.map(([p, u, a, b]) => { const l = dai(u), z = f(p), e = [u[0] / l, -u[1] / l], P = [z[0] + e[0] * b, z[1] + e[1] * b], Q = [z[0] - e[0] * a, z[1] - e[1] * a]; N.net([Q, P], .5); return V.L(`M${V.S(Q)}L${V.S(P)}`, { w: 1, s: V.M.phu }); }).join("");
    r += vt.map(([a, b, k]) => { N.net([f(a), f(b)], 1.6); return V.L(`M${V.S(f(a))}L${V.S(f(b))}`, { s: V.M[c], m: m[c], ...KIEU[k] }); }).join("") + V.C(...f(O), 3, { f: V.M.ink });
    N.tron(4, ...ps);
    return r + ten.map(([, t], i) => N.chon(ps[i], t, { i: 1, b: 1 }, Math.atan2(ps[i][1] - g[1], ps[i][0] - g[0]) || -PI / 2, 12, [...t].length > 2 ? 2.6 : 0)).join("");
  };

  Chuong({
    kiemTra: { tqct, bon, culit, v21, v23, v24, v25, b1, b2, b3, sang, b5, b6, bao, dap },
    so: 2, ten: "Động học cơ cấu", hoi: "Tay quay quay đều, con trượt chạy nhanh hay chậm?",
    hinh: {
      may: V => V.khung(620, 480, "Máy bào ngang: tay quay, con trượt, thanh lắc, đầu bào", m => V.anh("hinh/c2/baongang.webp", 40, 0, 560, 472) + V.nhan(411, 194, 500, 230, "con trượt B") + V.nhan(300, 190, 200, 210, "bánh răng mang tay quay", "end").replace("bánh răng mang tay quay", "tay quay AB") + V.nhan(416, 150, 500, 150, "thanh lắc CD") + V.nhan(448, 66, 500, 96, "thanh DE") + V.nhan(230, 32, 210, 100, "đầu bào", "middle") + V.nhan(116, 96, 110, 140, "dao", "middle") + V.nhan(364, 388, 500, 352, "gối C")),
      "2.1": V => V.khung(420, 180, "Cơ cấu tay quay con trượt có điểm M giữa thanh truyền", m => { const f = T_(50, 134, .38), q = v21(66 * D), M = f(cong(q.B, tru(q.C, q.B), .5)); return veTQ(V, m, q, f) + V.C(...M, 4, { f: V.M.tg, s: V.M.tg }) + V.T(M[0] - 4, M[1] + 22, "M", { i: 1 }); }),
      "2.2": viTri,
      "2.3": V => V.khung(430, 190, "Cơ cấu bốn khâu bản lề", m => { const f = T_(60, 150, .42); return ve4(V, m, bon(200, 700, 300, [720, 0], 66 * D, 1), f); }),
      "2.4": viTri4,
      "2.5": V => V.khung(340, 170, "Đa giác vectơ khép kín", m => { const O1 = [40, 120], a = [110, 66], b = [250, 36], c = [300, 100], v = (p, q, k, n) => V.L(`M${V.S(p)}L${V.S(q)}`, { s: k, w: 2.6, m: m[n] }); return v(O1, a, V.M.phu, "phu") + v(a, b, V.M.phu, "phu") + v(b, c, V.M.phu, "phu") + v(O1, c, V.M.vt, "vt") + V.T(64, 86, "b", { i: 1, b: 1 }) + V.T(178, 40, "c", { i: 1, b: 1 }) + V.T(290, 64, "d", { i: 1, b: 1 }) + V.T(176, 128, "a", { i: 1, b: 1, c: V.M.vt }) + V.T(26, 126, "O", { i: 1 }); }),
      "2.6": V => V.khung(560, 260, "Vận tốc của khâu tịnh tiến và khâu quay", m => { const kh = x => V.L(`M${x} 30C${x + 60} 20 ${x + 66} 90 ${x + 56} 130C${x + 48} 190 ${x - 10} 214 ${x - 34} 196C${x - 66} 170 ${x - 40} 40 ${x} 30Z`, { f: "#eef3fb", w: 1.6 }), v = (x, y, t) => V.C(x, y, 3, { f: V.M.ink }) + V.L(`M${x} ${y}h72`, { s: V.M.vt, w: 2.4, m: m.vt }) + V.T(x - 12, y + 5, t, { i: 1 }) + V.T(x + 84, y + 5, V.sub("v", t), { c: V.M.vt, b: 1, a: "start" }); return kh(110) + v(118, 60, "B") + v(100, 116, "C") + v(104, 172, "A") + V.T(120, 246, "a) khâu tịnh tiến") + kh(370) + V.th([[362, 178], [400, 60]]) + V.gd(362, 178) + V.kq(400, 60) + V.L("M400 60L468 82", { s: V.M.vt, w: 2.4, m: m.vt }) + V.L("M397 69L406 72L409 63", { w: 1.2 }) + quay(V, 362, 178, 44, -2, -.6, m) + V.T(358, 123, "ω", { c: V.M.vt, b: 1 }) + V.T(386, 54, "B", { i: 1 }) + V.T(342, 184, "A", { i: 1 }) + V.T(484, 90, V.sub("v", "B"), { c: V.M.vt, b: 1 }) + V.T(380, 246, "b) khâu quay"); }),
      "2.7": V => V.khung(560, 260, "Vận tốc của khâu song phẳng và của điểm trùng nhau", m => { const A = [96, 176], B = [150, 60], a = [70, 0], ba = [58, 27]; return V.L("M130 26C190 16 206 90 192 130C178 194 100 220 76 200C44 172 80 36 130 26Z", { f: "#eef3fb", w: 1.6 }) + V.th([A, B]) + V.L(`M${V.S(A)}h70`, { s: V.M.vt, w: 2.4, m: m.vt }) + V.L(`M${V.S(B)}h70`, { s: V.M.vt, w: 2.4, m: m.vt }) + V.L(`M${B[0] + 70} ${B[1]}l${ba[0]} ${ba[1]}`, { s: V.M.vt, w: 2.2, d: "6 4", m: m.vt }) + V.L(`M${V.S(B)}l${a[0] + ba[0]} ${ba[1]}`, { s: V.M.vt, w: 3.2, m: m.vt }) + kh_(V, A, B) + quay(V, ...A, 40, -1.9, -.4, m) + V.T(76, 182, "A", { i: 1 }) + V.T(136, 50, "B", { i: 1 }) + V.T(178, 198, V.sub("v", "A"), { c: V.M.vt, b: 1 }) + V.T(196, 50, V.sub("v", "A"), { c: V.M.vt, b: 1 }) + V.T(262, 66, V.sub("v", "BA"), { c: V.M.vt, b: 1 }) + V.T(294, 100, V.sub("v", "B"), { c: V.M.vt, b: 1 }) + V.T(140, 246, "a) khâu song phẳng") + V.th([[400, 190], [470, 30]]) + V.ct(450, 76, -66.4, { w: 38, h: 24, f: V.M.soft }) + V.C(450, 76, 3, { f: V.M.ink }) + V.gd(400, 190) + V.T(380, 194, "A", { i: 1 }) + V.T(478, 84, "B", { i: 1 }) + so(V, 440, 142, 1) + so(V, 428, 66, 2) + V.T(430, 246, "b) điểm trùng nhau"); }),
      "2.8": V => V.khung(620, 280, "Nguyên lý đồng dạng họa đồ vận tốc", m => { const q = bon(110, 230, 190, [170, 0], 112 * D, -1, 1), f = T_(110, 230, 1), E = cong(q.B, [110 * Math.cos(64 * D), 110 * Math.sin(64 * D)]), n = tru(E, q.B), vE = cong(q.vB, vg(n), q.w2), F = T_(420, 150, 1.25), [A, B, C, Dd, e] = [q.A, q.B, q.C, q.D, E].map(f); return V.L(`M${V.S(A)}H${Dd[0]}`, { w: 1.6 }) + V.G(195, 231, 0, V.gachgia(40)) + V.th([B, e, C], { kin: 1, f: m.gach, w: 2.6 }) + V.th([A, B]) + V.th([C, Dd]) + V.gd(...A) + V.gd(...Dd) + kh_(V, B, C, e) + quay(V, ...A, 24, -2.3, -.7, m) + chu_(V, [A[0] - 17, A[1] + 4], "A") + chu_(V, [B[0] - 14, B[1]], "B") + chu_(V, [C[0] + 16, C[1]], "C") + chu_(V, [Dd[0] + 18, Dd[1] + 4], "D") + chu_(V, [e[0] - 4, e[1] - 12], "E") + V.th([q.vB, vE, q.vC].map(F), { kin: 1, f: m.gacho, w: 1 }) + hd(V, m, F, [[O, q.vB, "b"], [q.vB, q.vC, "o"], [O, q.vC, "g"], [q.vB, vE, "o"], [q.vC, vE, "o"], [O, vE, "g"]], [], [[O, "p", -12, 0], [q.vB, "b", 4, 18], [q.vC, "c", 14, -4], [vE, "e", 12, 8]]) + V.T(480, 266, "Tam giác bec đồng dạng với BEC"); }),
      "2.9": V => V.khung(400, 190, "Cơ cấu tay quay con trượt ở vị trí 60 độ", m => { const f = T_(60, 146, .46); return veTQ(V, m, v23, f) + goc0(V, f(O), 34, 0, 60 * D, "60°", 0, -2); }),
      "2.10": V => V.khung(620, 220, "Họa đồ vận tốc cơ cấu tay quay con trượt", m => { const f = T_(50, 156, .42), q = v23, F = T_(380, 80, .28); return veTQ(V, m, q, f) + goc0(V, f(O), 34, 0, 60 * D, "60°") + hd(V, m, F, [[O, q.vB, "b"], [q.vB, q.vC, "o"], [O, q.vC, "g"]], [[q.vB, vg(q.n), 24, 110, "α ⊥ BC", 6, -6], [O, X, 0, 215, "β ngang", 0, 18], [O, q.vB, 0, 170, "⊥ AB", 22, 6]], [[O, "p"], [q.vB, "b", -8, 14], [q.vC, "c", 14, 14]]) + V.L(`M380 58H${380 + dai(q.vC) * .28}`, { w: 1, m: m.hai }) + V.dan(`M380 76V52M${380 + dai(q.vC) * .28} 76V52`) + V.T(380 + dai(q.vC) * .14, 52, "23,09"); }),
      "2.11": V => V.khung(400, 220, "Cơ cấu bốn khâu bản lề, góc 60 và 15 độ", m => { const f = T_(56, 180, .45), q = v24, B = f(q.B); return ve4(V, m, q, f) + goc0(V, f(O), 32, 0, 60 * D, "60°") + V.L(`M${V.S(B)}h110`, { d: "7 5", w: 1 }) + goc0(V, B, 76, 0, 15 * D, "15°", 4); }),
      "2.12": V => V.khung(620, 240, "Họa đồ vận tốc cơ cấu bốn khâu bản lề", m => { const f = T_(50, 190, .42), q = v24, F = T_(410, 92, .36); return ve4(V, m, q, f) + hd(V, m, F, [[O, q.vB, "b"], [q.vB, q.vC, "o"], [O, q.vC, "g"]], [[q.vB, vg(q.n), 20, 150, "α ⊥ BC", 0, -6], [O, X, 0, 180, "β ⊥ CD", 0, 18], [O, q.vB, 0, 185, "⊥ AB", 24, 6]], [[O, "p"], [q.vB, "b", -6, 16], [q.vC, "c", 14, 14]]) + V.L(`M410 70H${410 + dai(q.vC) * .36}`, { w: 1, m: m.hai }) + V.T(410 + dai(q.vC) * .18, 64, "14,64"); }),
      "2.13": V => V.khung(250, 280, "Cơ cấu culit", m => { const f = T_(80, 118, 1.15); return veCu(V, m, v25, f, { du: 66 }); }),
      "2.14": V => V.khung(560, 290, "Họa đồ vận tốc cơ cấu culit", m => { const f = T_(80, 124, 1.15), q = v25, F = T_(330, 76, .85); return veCu(V, m, q, f, { du: 66 }) + hd(V, m, F, [[O, q.vB, "b"], [q.vB, q.v3, "o"], [O, q.v3, "g"]], [[q.vB, q.u, 40, 150, "α ∥ BC", 12, -6], [O, q.v3, 0, 200, "β ⊥ BC", 8, 18], [O, q.vB, 0, 190, "⊥ AB", 22, 8]], [[O, "p"], [q.vB, "b₁ ≡ b₂", -34, 12], [q.v3, "b₃", 14, -10]]); }),
      "2.15": V => V.khung(620, 330, "Họa đồ vận tốc cơ cấu máy bào xọc", m => { // O gốc, tay quay OA = 62, B gối
        const w = -1, B0 = [-72, 38], q = culit(62, B0, 54 * D, w), u = q.u, Cc = cong(B0, u, -92), xD = -210, Dd = [xD, Cc[1] + Math.sqrt(58 * 58 - (Cc[0] - xD) ** 2)], vC = cong(O, q.v3, -92 / q.l), vD = cat(vC, vg(tru(Dd, Cc)), O, Y), f = T_(250, 230, 1), F = T_(450, 170, 1.9), [A0, A, B, C, E] = [O, q.B, B0, Cc, Dd].map(f), g = -Math.atan2(u[1], u[0]) / D;
        return V.th([E, C]) + V.th([[E[0], E[1] - 44], [E[0], E[1] + 110]]) + V.ct(E[0], E[1] + 88, 90, { g: 1, w: 34, h: 14, d: 34 }) + V.th([C, [A[0] + 40 * u[0], A[1] - 40 * u[1]]]) + V.ct(...A, g, { w: 32, h: 20, f: V.M.soft }) + V.th([A0, A]) + V.gd(...A0) + V.gd(...B) + kh_(V, A, C, E) + quay(V, ...A0, 24, -2.2, -.9, m) + chu_(V, [A0[0] - 17, A0[1] + 4], "O") + chu_(V, [A[0] - 2, A[1] - 18], "A") + chu_(V, [B[0], B[1] - 13], "B") + chu_(V, [C[0] + 4, C[1] + 20], "C") + chu_(V, [E[0] - 16, E[1] + 4], "D") + chu_(V, [E[0] + 26, E[1] + 92], "E") + hd(V, m, F, [[O, q.vB, "b"], [q.vB, q.v3, "o"], [O, q.v3, "k"], [O, vC, "g"], [vC, vD, "o"], [O, vD, "g"]], [[q.vB, u, 100, 40, "∥ AB", 14, -4], [O, q.v3, 0, 105, "⊥ AB", 28, 4], [vC, vg(tru(Dd, Cc)), 40, 60, "⊥ CD", 0, -6]], [[O, "p", 14, 0], [q.vB, "a₁ ≡ a₂", 36, 6], [q.v3, "a₃", -16, 6], [vC, "c", -12, 4], [vD, "d ≡ e", 26, -4]]) + V.T(450, 320, "pa₃ : pc = BA : BC"); }),
      "2.16": V => V.khung(620, 250, "Họa đồ vận tốc cơ cấu dập ngang", m => { const A0 = [250, 80], B0 = [250, 20], q = (() => { const A = [0, 0], C = cuc(66, 142 * D), Bb = [0, -48], Dd = giao(C, 72, Bb, 82, -1), E = [Dd[0] - Math.sqrt(84 ** 2 - (Dd[1] + 42) ** 2), -42], vC = cong(O, vg(C), -1), vD = cat(vC, vg(tru(Dd, C)), O, vg(tru(Dd, Bb))), vE = cat(vD, vg(tru(E, Dd)), O, X); return { A, C, Bb, Dd, E, vC, vD, vE }; })(), f = T_(270, 96, 1.2), F = T_(400, 180, 1.7), [A, C, B, Dd, E] = [q.A, q.C, q.Bb, q.Dd, q.E].map(f); return V.th([A, C, Dd, B]) + V.th([Dd, E]) + V.L(`M10 ${E[1]}H${E[0] + 40}`, { w: 2 }) + V.ct(...E, 0, { k: 1 }) + V.G(E[0], E[1] + 11, 0, V.gachgia(76)) + V.gd(...A, -90) + V.gd(...B, -90) + kh_(V, C, Dd) + quay(V, ...A, 26, -2.8, -1.4, m) + chu_(V, [A[0], A[1] - 12], "A") + chu_(V, [B[0], B[1] + 22], "B") + chu_(V, [C[0], C[1] - 12], "C") + chu_(V, [Dd[0] - 2, Dd[1] + 18], "D") + chu_(V, [E[0] + 24, E[1] - 14], "E") + hd(V, m, F, [[O, q.vC, "b"], [q.vC, q.vD, "o"], [O, q.vD, "g"], [q.vD, q.vE, "o"], [O, q.vE, "g"]], [[q.vC, vg(tru(q.Dd, q.C)), 120, 20, "", 0, 0], [O, X, 0, 175, "ngang", 0, 18], [q.vD, vg(tru(q.E, q.Dd)), 30, 40, "", 0, 0]], [[O, "p", -13, 4], [q.vC, "c"], [q.vD, "d"], [q.vE, "e", 4, 18]]) + V.T(500, 236, "dc ⊥ CD, pd ⊥ BD, de ⊥ DE"); }),
      "2.17": V => V.khung(620, 250, "Họa đồ vận tốc cơ cấu nén", m => { const q = (() => { const A = cuc(68, 230 * D), yC = -14, C = [A[0] - Math.sqrt(192 ** 2 - (A[1] - yC) ** 2), yC], B = cong(A, tru(C, A), 64 / 192), xD = -128, Dd = [xD, B[1] - Math.sqrt(74 ** 2 - (B[0] - xD) ** 2)], vA = cong(O, vg(A), 1), vC = cat(vA, vg(tru(C, A)), O, X), vB = cong(vA, tru(vC, vA), 1 / 3), vD = cat(vB, vg(tru(Dd, B)), O, Y); return { A, B, C, Dd, vA, vB, vC, vD }; })(), f = T_(290, 56, 1), F = T_(400, 70, 1.7), [O1, A, B, C, Dd] = [O, q.A, q.B, q.C, q.Dd].map(f); return V.th([O1, A, C]) + V.th([B, Dd, [Dd[0], 235]]) + V.ct(...C, 0, { g: 1, k: 1 }) + V.ct(...Dd, 90, { g: 1, k: 1 }) + V.gd(...O1, -90) + kh_(V, A, B) + quay(V, ...O1, 28, 2.8, 1.5, m) + chu_(V, [O1[0], O1[1] - 14], "O") + chu_(V, [A[0] + 8, A[1] + 18], "A") + chu_(V, [B[0] + 6, B[1] - 12], "B") + chu_(V, [C[0], C[1] - 26], "C") + chu_(V, [Dd[0] - 36, Dd[1] + 4], "D") + hd(V, m, F, [[O, q.vA, "b"], [q.vA, q.vC, "o"], [O, q.vC, "g"], [O, q.vB, "g"], [q.vB, q.vD, "o"], [O, q.vD, "g"]], [[O, X, 0, 190, "ngang", 0, -8], [O, [0, -1], 0, 130, "đứng", 0, 16]], [[O, "p", -10, -8], [q.vA, "a", 6, 14], [q.vC, "c", 8, -12], [q.vB, "b", 14, 4], [q.vD, "d", -13, 0]]) + V.T(500, 236, "ab : ac = AB : AC"); }),
      "2.18": V => V.khung(620, 330, "Họa đồ vận tốc cơ cấu máy bào ngang", m => { const q = (() => { const P = [0, -92], z = culit(40, P, 146 * D, -1), C = cong(P, z.u, 184), Dd = [C[0] - Math.sqrt(44 ** 2 - (108 - C[1]) ** 2), 108], vC = cong(O, z.v3, 184 / z.l), vD = cat(vC, vg(tru(Dd, C)), O, X); return { ...z, C, Dd, vC, vD }; })(), f = T_(210, 170, 1.25), F = T_(370, 230, 2), [A, B, P, C, Dd] = [q.A, q.B, q.P, q.C, q.Dd].map(f), g = -Math.atan2(q.u[1], q.u[0]) / D; return V.th([P, C, Dd]) + V.th([[20, Dd[1]], [290, Dd[1]]]) + V.G(250, Dd[1] + 9, 0, V.gachgia(36)) + V.G(250, Dd[1] - 9, 180, V.gachgia(36)) + V.ct(...B, g, { w: 32, h: 20, f: V.M.soft }) + V.th([A, B]) + V.gd(...A) + V.gd(...P) + kh_(V, B, C, Dd) + quay(V, ...A, 22, -1.6, -.1, m) + chu_(V, [A[0] + 22, A[1] + 14], "O₃") + chu_(V, [P[0] + 24, P[1] + 4], "O₂") + chu_(V, [B[0] - 24, B[1] + 4], "B") + chu_(V, [C[0] + 16, C[1] + 4], "C") + chu_(V, [Dd[0], Dd[1] - 12], "D") + chu_(V, [262, Dd[1] + 30], "E") + hd(V, m, F, [[O, q.vB, "b"], [q.vB, q.v3, "o"], [O, q.v3, "k"], [O, q.vC, "g"], [q.vC, q.vD, "o"], [O, q.vD, "g"]], [[q.vB, q.u, 80, 30, "∥ O₂C", -6, -6], [O, q.vC, 0, 200, "⊥ O₂C", 6, -8], [O, X, 0, 200, "ngang", 0, 18]], [[O, "p", -13, 4], [q.vB, "b₁ ≡ b₂", -34, 0], [q.v3, "b₃", -4, -14], [q.vC, "c", 6, -12], [q.vD, "d ≡ e", 6, 18]]) + V.T(470, 312, "pb₃ : pc = O₂B : O₂C"); }),
      "2.19": V => V.khung(620, 270, "Họa đồ gia tốc nhóm loại 2", m => { const B = [0, 0], C = [120, 46], Dd = [140, -40], E = [28, 74], aB = [44, -16], aD = [66, 14], n = tru(C, B), n3 = tru(C, Dd), nCB = cong(aB, n, -.35), nCD = cong(aD, n3, -.55), aC = cat(nCB, vg(n), nCD, vg(n3)), f = T_(50, 150, 1.4), F = T_(370, 80, 1.7), [b, c, d, e] = [B, C, Dd, E].map(f); return V.th([b, e, c], { kin: 1, w: 2.6, f: m.gach }) + V.th([c, d]) + kh_(V, b, c, d, e) + V.L(`M${V.S(b)}L${V.S(f(cong(B, aB)))}`, { s: V.M.gtoc, w: 2.4, m: m.gtoc }) + V.L(`M${V.S(d)}L${V.S(f(cong(Dd, aD)))}`, { s: V.M.gtoc, w: 2.4, m: m.gtoc }) + V.T(f(aB)[0] + 6, f(aB)[1] + 18, V.sub("a", "B"), { c: V.M.gtoc, b: 1 }) + V.T(f(cong(Dd, aD))[0] - 6, f(cong(Dd, aD))[1] + 22, V.sub("a", "D"), { c: V.M.gtoc, b: 1 }) + chu_(V, [b[0] - 14, b[1] + 4], "B") + chu_(V, [c[0] + 14, c[1]], "C") + chu_(V, [d[0] - 14, d[1] + 8], "D") + chu_(V, [e[0], e[1] - 12], "E") + hd(V, m, F, [[O, aB, "b"], [O, aD, "b"], [aB, nCB, "k"], [aD, nCD, "k"], [nCB, aC, "o"], [nCD, aC, "o"], [O, aC, "g"]], [[nCB, vg(n), 50, 30, "", 0, 0], [nCD, vg(n3), 30, 130, "", 0, 0]], [[O, "π", -6, -12], [aB, "b", 6, -12], [aD, "d", 14, -4], [nCB, "n_CB", -28, -4].map(z => z === "n_CB" ? V.sub("n", "CB") : z), [nCD, V.sub("n", "CD"), 26, 6], [aC, "c", -4, 18]]); }),
      "2.20": V => V.khung(620, 240, "Họa đồ gia tốc nhóm loại 2 có con trượt", m => { const u = cuc(1, 28 * D), B = O, C = cong(O, u, 100), aB = [14, 56], a2 = [52, -14], k = cong(a2, vg(u), -42), nCB = cong(aB, u, -72), a1 = cat(nCB, vg(u), k, u), f = T_(50, 150, 1.3), F = T_(370, 100, 1), [b, c] = [B, C].map(f); return V.th([b, f(cong(O, u, 160))]) + V.ct(...c, -28, { w: 48, h: 28, k: 1, f: V.M.soft }) + V.kq(...b) + V.L(`M${V.S(b)}L${V.S(f([12, 48]))}`, { s: V.M.gtoc, w: 2.4, m: m.gtoc }) + V.L(`M${V.S(c)}l56 14`, { s: V.M.gtoc, w: 2.4, m: m.gtoc }) + V.T(60, 74, V.sub("a", "B"), { c: V.M.gtoc, b: 1 }) + V.T(238, 122, V.sub("a", "C2"), { c: V.M.gtoc, b: 1 }) + chu_(V, [b[0] - 14, b[1] + 6], "B") + chu_(V, [c[0] - 4, c[1] - 22], "C") + so(V, 100, 142, 1) + so(V, 188, 58, 2) + hd(V, m, F, [[O, aB, "b"], [O, a2, "b"], [aB, nCB, "k"], [a2, k, "k"], [nCB, a1, "o"], [k, a1, "o"], [O, a1, "g"]], [], [[O, "π", 14, -8], [aB, "b", 6, -10], [a2, V.sub("c", 2), 14, -4], [k, V.sub("K", "C1C2"), 30, 10], [nCB, V.sub("n", "CB"), -24, 0], [a1, V.sub("c", 1), -4, 18]]) + V.L("M530 150L586 120", { s: V.M.vt, w: 2.2, d: "6 4", m: m.vt }) + V.L("M530 150L556 200", { s: V.M.gtoc, w: 1.6, m: m.gtoc }) + quay(V, 530, 150, 38, -.45, 1, m) + V.T(568, 108, V.sub("v", "C1C2"), { b: 1, c: V.M.vt }) + V.T(566, 222, "aᴷ", { b: 1, c: V.M.gtoc }) + V.T(586, 166, "ω", { c: V.M.vt, b: 1 }); }),
      "2.21": V => V.khung(640, 320, "Vận tốc và gia tốc cơ cấu culit", m => { // tay quay AB có con trượt chạy dọc AB, khâu 3 nối B với C
        const B = cuc(120, 30 * D), C = [0, -110], n = tru(B, C), l = dai(n), u = cuc(1, 30 * D), w = -1, v1 = cong(O, vg(B), w), v2 = cat(v1, u, O, vg(n)), vr = tru(v2, v1), w3 = cham(v2, vg(n)) / l / l, a1 = cong(O, B, -w * w), k = cong(a1, vg(vr), 2 * w), nn = cong(O, n, -w3 * w3), a2 = cat(k, u, nn, vg(n)), f = T_(50, 150, 1.05), F1 = T_(390, 50, .62), F2 = T_(540, 184, .62), [A, b, c, e] = [O, B, C, cong(O, u, 190)].map(f);
        return V.th([A, e]) + V.th([c, b]) + V.ct(...b, -30, { w: 40, h: 24, k: 1, f: V.M.soft }) + V.gd(...A) + V.gd(...c) + quay(V, ...A, 28, -1.6, -.1, m) + chu_(V, [A[0] - 17, A[1] + 4], "A") + chu_(V, [b[0] - 2, b[1] - 22], "B") + chu_(V, [c[0] - 17, c[1] + 4], "C") + so(V, 112, 110, 1) + so(V, b[0] + 30, b[1] + 16, 2) + so(V, 124, 188, 3) + V.T(430, 22, "Họa đồ vận tốc", { b: 1 }) + hd(V, m, F1, [[O, v1, "b"], [v1, v2, "o"], [O, v2, "g"]], [[v1, u, 20, 70, "∥ AB", 6, -6]], [[O, "p", -12, 0], [v1, V.sub("b", 1), -6, 16], [v2, V.sub("b", 2), 14, 10]]) + V.T(480, 164, "Họa đồ gia tốc", { b: 1 }) + hd(V, m, F2, [[O, a1, "b"], [a1, k, "k"], [k, a2, "o"], [O, nn, "k"], [nn, a2, "o"], [O, a2, "g"]], [], [[O, "π", 14, -2], [a1, V.sub("b", 1), -12, 0], [k, V.sub("K", "B2B1"), -28, 8], [nn, V.sub("n", "3"), 16, 0], [a2, V.sub("b", 3), 12, 12]]); }),
      "2.22": V => V.khung(620, 220, "Họa đồ vận tốc cơ cấu tay quay con trượt", m => { const f = T_(50, 156, .42), q = v23, F = T_(400, 70, .3); return veTQ(V, m, q, f) + goc0(V, f(O), 34, 0, 60 * D, "60°") + hd(V, m, F, [[O, q.vB, "b"], [q.vB, q.vC, "o"], [O, q.vC, "g"]], [[q.vB, vg(q.n), 24, 110, "⊥ BC", 6, -6], [O, X, 0, 210, "ngang", 0, 18], [O, q.vB, 0, 180, "⊥ AB", 22, 6]], [[O, "p"], [q.vB, "b", -8, 14], [q.vC, "c", 14, 14]]); }),
      "2.23": V => V.khung(620, 260, "Họa đồ gia tốc cơ cấu tay quay con trượt", m => { const f = T_(50, 176, .42), q = v23, F = T_(530, 50, .17); return veTQ(V, m, q, f) + hd(V, m, F, [[O, q.aB, "b"], [q.aB, q.nCB, "k"], [q.nCB, q.aC, "o"], [O, q.aC, "g"]], [[q.aB, q.n, 0, 60, "∥ BC", 16, 14], [q.nCB, vg(q.n), 24, 160, "⊥ BC", 6, -6]], [[O, "π", 14, 0], [q.aB, "b", 12, 12], [q.nCB, V.sub("n", "CB"), -24, 8], [q.aC, "c", -12, -8]]); }),
      ...(() => { const q = bon(140, 270, 175, [265, 0], 50 * D, -1), F = (V, m, k) => ve4(V, m, q, T_(50, 190, .85)); return {
        "2.24": V => V.khung(620, 240, "Họa đồ vận tốc cơ cấu bốn khâu bản lề", m => F(V, m) + hd(V, m, T_(420, 70, .85), [[O, q.vB, "b"], [q.vB, q.vC, "o"], [O, q.vC, "g"]], [[q.vB, vg(q.n), 20, 120, "⊥ BC", 0, -6], [O, q.vC, 0, 150, "⊥ CD", 24, 6]], [[O, "p"], [q.vB, "b", -8, 14], [q.vC, "c", 12, -8]])),
        "2.25": V => V.khung(620, 280, "Họa đồ gia tốc cơ cấu bốn khâu bản lề", m => F(V, m) + hd(V, m, T_(560, 60, .95), [[O, q.aB, "b"], [q.aB, q.nCB, "k"], [O, q.nC, "k"], [q.nCB, q.aC, "o"], [q.nC, q.aC, "o"], [O, q.aC, "g"]], [], [[O, "π", 14, -2], [q.aB, "b", 8, 16], [q.nCB, V.sub("n", "CB"), -26, 10], [q.nC, V.sub("n", "C"), 18, 8], [q.aC, "c", -8, -10]])) }; })(),
      ...(() => { const q = culit(110, [150, 0], 112 * D, -1), oo = { t: ["O", "A", "B"], bx: 4, by: -20, px: 18, x1: -14, x3: 8, y3: -8, x2: -22, y2: 22 }, f = T_(100, 180, 1.1), tach = V => V.khung(620, 250, "Tách nhóm Atxua cơ cấu culit", m => { const g = T_(345, 180, 1.1), h = T_(440, 150, 1), u = q.u, A = g(q.B), A2 = h(q.B), P = h(q.P); return veCu(V, m, q, f, { ...oo, du: 40 }) + V.th([g(O), A], { s: V.M.dan }) + V.gd(...g(O)) + quay(V, ...g(O), 24, -2.3, -.7, m) + V.T(A[0] - 6, A[1] - 8, "A", { i: 1 }) + so(V, A[0] + 4, A[1] + 60, 1) + V.th([P, [A2[0] + 40 * u[0], A2[1] - 40 * u[1]]], { s: V.M.bd }) + V.ct(...A2, -Math.atan2(u[1], u[0]) / D, { k: 1, w: 34, h: 22, f: V.M.soft }) + V.kq(...P) + V.T(A2[0] + 6, A2[1] - 20, "A", { i: 1 }) + V.T(P[0] + 16, P[1] + 6, "B", { i: 1 }) + so(V, A2[0] - 10, A2[1] + 26, 2) + so(V, (A2[0] + P[0]) / 2, (A2[1] + P[1]) / 2 - 12, 3) + V.T(170, 240, "cơ cấu") + V.T(335, 240, "khâu dẫn") + V.T(500, 240, "nhóm Atxua loại 2"); }); return {
        "2.26a": V => V.khung(330, 230, "Cơ cấu culit", m => veCu(V, m, q, f, { ...oo, du: 40 })), "2.26b": tach,
        "2.27": V => V.khung(620, 260, "Họa đồ vận tốc cơ cấu culit", m => veCu(V, m, q, f, { ...oo, du: 40 }) + hd(V, m, T_(410, 160, 1.15), [[O, q.vB, "b"], [q.vB, q.v3, "o"], [O, q.v3, "g"]], [[q.vB, q.u, 60, 140, "∥ AB", 0, -8], [O, q.v3, 0, 150, "⊥ AB", 0, -8]], [[O, "p", -10, 12], [q.vB, "a₁ ≡ a₂", 36, 8], [q.v3, "a₃", -14, -4]])),
        "2.28": V => V.khung(620, 280, "Họa đồ gia tốc cơ cấu culit", m => veCu(V, m, q, f, { ...oo, du: 40 }) + hd(V, m, T_(420, 60, 1.35), [[O, q.aB, "b"], [q.aB, q.k, "k"], [O, q.n3, "k"], [q.k, q.a3, "o"], [q.n3, q.a3, "o"], [O, q.a3, "g"]], [], [[O, "π", -8, -10], [q.aB, "a₂", -4, 18], [q.k, "K", 14, 8], [q.n3, "n", 12, -4], [q.a3, "a₃", -16, 4]])) }; })(),
      "2.29": V => V.khung(420, 240, "Bài 2.1: bốn khâu bản lề", m => ve4(V, m, b1, T_(80, 200, 1.05)) + V.T(158, 226, "AD = 204 mm", { z: 13 })), "2.30": V => V.khung(420, 190, "Bài 2.2: tay quay con trượt", m => veTQ(V, m, b2, T_(110, 146, 1))),
      "2.31": V => V.khung(340, 360, "Bài 2.3: culit", m => veCu(V, m, b3, T_(70, 180, .95), { t: ["O", "A", "B"], du: 50, px: 20, bx: 26, by: 0, x1: -10, x3: 18, x2: -26 })),
      "2.32": V => V.khung(430, 210, "Bài 2.4: sàng lắc", m => { const f = T_(50, 90, 1.1), q = sang, [A0, A, B, C, Dd, E] = [O, q.B, q.C, q.Cg, q.D, q.E].map(f); return V.th([A0, A, B, Dd]) + V.th([C, E]) + V.ct(...E, 0, { k: 1 }) + V.G(E[0], E[1] + 11, 0, V.gachgia(80)) + V.gd(...A0) + V.gd(...Dd) + kh_(V, A, B, C) + quay(V, ...A0, 26, -2.3, -.7, m) + chu_(V, [A0[0] - 17, A0[1] + 4], "O") + chu_(V, [A[0] - 14, A[1] - 4], "A") + chu_(V, [B[0] + 12, B[1] - 8], "B") + chu_(V, [C[0] - 14, C[1] + 4], "C") + chu_(V, [Dd[0] - 18, Dd[1] + 4], "D") + chu_(V, [E[0], E[1] - 18], "E"); }),
      "2.33": V => V.khung(430, 330, "Bài 2.5", m => { const f = T_(330, 100, .62), q = b5, [A, B, C, Dd, E, F] = [O, q.B, q.C, q.D, q.E, q.F].map(f); return V.th([A, B, C, E, F]) + V.ct(...F, 0, { k: 1 }) + V.G(F[0], F[1] + 11, 0, V.gachgia(80)) + V.gd(...A, -90) + V.gd(...Dd, -90) + kh_(V, B, C, E) + quay(V, ...A, 26, 2.9, 1.6, m) + V.L(`M${A[0]} ${A[1]}H60`, { w: 1, d: "7 5" }) + V.L(`M66 ${A[1]}V${Dd[1]}`, { w: 1, m: m.hai }) + V.L(`M66 ${Dd[1]}V${F[1]}`, { w: 1, m: m.hai }) + V.dan(`M60 ${Dd[1]}H${Dd[0]}M60 ${F[1]}H${F[0] - 20}`) + V.T(44, A[1] + 36, "100", { z: 13 }) + V.T(44, Dd[1] + 52, "150", { z: 13 }) + V.L(`M${Dd[0]} 206H${A[0]}`, { w: 1, m: m.hai }) + V.dan(`M${A[0]} 126V212`) + V.T(250, 200, "300", { z: 13 }) + V.T(A[0] - 50, A[1] - 8, "30°", { c: V.M.phu, z: 13 }) + chu_(V, [A[0], A[1] - 14], "A") + chu_(V, [B[0] + 6, B[1] + 20], "B") + chu_(V, [C[0], C[1] - 12], "C") + chu_(V, [Dd[0] - 14, Dd[1] - 8], "D") + chu_(V, [E[0] - 4, E[1] + 20], "E") + chu_(V, [F[0], F[1] - 18], "F"); }),
      "2.34": V => V.khung(540, 320, "Bài 2.6", m => { const f = T_(70, 280, .52), q = b6, [A, B, C, Dd, E, F] = [O, q.B, q.C, q.D, q.E, q.F].map(f); return V.th([A, B, C, Dd]) + V.th([E, F]) + V.ct(...F, 0, { k: 1 }) + V.G(F[0], F[1] + 11, 0, V.gachgia(80)) + V.gd(...A) + V.gd(...Dd, 180) + kh_(V, B, C, E) + quay(V, ...A, 26, -2.3, -.9, m) + V.L(`M36 ${A[1]}V${Dd[1]}`, { w: 1, m: m.hai }) + V.dan(`M30 ${A[1]}H${A[0] + 100}M30 ${Dd[1]}H440`) + V.T(18, 160, "450", { z: 13, r: -90 }) + V.L(`M425 ${Dd[1]}V${F[1]}`, { w: 1, m: m.hai }) + V.T(408, 72, "75", { z: 13 }) + goc0(V, A, 44, 0, 30 * D, "30°", 4) + chu_(V, [A[0] - 18, A[1] - 6], "A") + chu_(V, [B[0], B[1] - 12], "B") + chu_(V, [C[0] + 14, C[1] + 6], "C") + chu_(V, [Dd[0] - 18, Dd[1] + 16], "D") + chu_(V, [E[0] - 16, E[1] + 6], "E") + chu_(V, [F[0] + 2, F[1] - 18], "F"); }),
      tq: V => V.khung(400, 190, "Cơ cấu tay quay con trượt", m => veTQ(V, m, v23, T_(60, 146, .46))), bk: V => V.khung(430, 190, "Cơ cấu bốn khâu bản lề", m => ve4(V, m, bon(200, 700, 300, [720, 0], 66 * D, 1), T_(60, 150, .42))), cu: V => V.khung(250, 280, "Cơ cấu culit", m => veCu(V, m, v25, T_(80, 118, 1.15), { du: 66 })),
      bao: V => V.khung(330, 330, "Máy bào ngang", veBao.bind(null, V)), hdbao: V => V.khung(440, 240, "Họa đồ vận tốc máy bào ngang", m => hdBao(V, m, T_(350, 190, .55), 0, 440, 240)), dap: V => V.khung(300, 320, "Cơ cấu dập đứng", m => veDap(V, m)), hddap: V => V.khung(360, 280, "Họa đồ vận tốc cơ cấu dập đứng", m => hdDap(V, m, T_(60, 70, .48), 360, 280)),
    },
    hoc: {
      ten: "Vẽ họa đồ", dong: true,
      so: { a: ["Góc tay quay $\\varphi$", "°", 5, 355, 5, 60], w: ["$\\omega$, tốc độ góc", "rad/s", 1, 10, 1, 2], r: ["$AB$, tay quay", "mm", 100, 300, 10, 250], l: ["$BC$, thanh truyền", "mm", 350, 700, 10, 430] },
      chan(v) { if (v.l < v.r + 50) v.l = v.r + 50; },
      tinh: v => { const q = tqct(v.r, v.l, v.a * D, v.w), c = culit(v.r, [0, -350], v.a * D, v.w); return { q, c, vB: v.r * v.w, vC: Math.abs(q.vC[0]) }; },
      ve(v, r, b, t, V) {
        const { T, M } = V;
        return V.khung(360, 290, "Mô phỏng động học cơ cấu", m => {
          const N = nhanCo(V), go = (p, q) => Math.atan2(p[1] - q[1], p[0] - q[0]);
          // Tay quay con trượt trên hình: A gốc, B, C; ω > 0 là ngược chiều kim đồng hồ (mũi tên vẽ cùng chiều)
          const tq = (q, f, dong) => { const [A, B, C] = [q.A, q.B, q.C].map(f), lt = Math.hypot(B[0] - A[0], B[1] - A[1]);
            // số 2 trên thanh truyền: chọn chỗ trên thanh cách xa các khớp
            const xa = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), giua = cong(B, tru(C, B), .5), p1 = [.5, .32, .68].map(u => cong(A, tru(B, A), u)).find(p => xa(p, giua) > 15 && xa(p, A) > 15 && xa(p, B) > 15) || cong(A, tru(B, A), .5), the2 = () => { for (const [u, cachM] of dong ? [[.74, 15], [.67, 15], [.86, 15], [.3, 15], [.6, 0], [.74, 0], [.86, 0]] : [.5, .35, .65, .25, .75].map(u => [u, 0])) { const p = cong(B, tru(C, B), u); if (xa(p, giua) >= cachM && [A, B, C].every(z => Math.hypot(z[0] - p[0], z[1] - p[1]) > 17) && Math.hypot(p1[0] - p[0], p1[1] - p[1]) > (lt > 44 ? 18 : 30)) return N.the(p, 2, M.tg); } return N.dat(cong(B, tru(C, B), .5).map((z, i) => z + [0, -13][i]), 2, { c: M.tg, b: 1 }); };
            N.net([A, B]); N.net([B, C]); N.net([[A[0], A[1]], [C[0] + 18, C[1]]], .6); N.tron(6, A, B, C); N.hcn([C[0], C[1]], 19, 11); N.hcn([C[0], C[1] + 14], 40, 4); N.hcn([A[0] - 3, A[1] + 16], 18, 12); N.cung(A, 24, -.8, -2.3);
            let s0 = V.L(`M${V.S(A)}H${C[0]}`, { d: "7 5", w: 1, s: M.phu }) + V.G(C[0], C[1] + 11, 0, V.gachgia(76)) + V.gd(...A) + quay(V, ...A, 24, -.8, -2.3, m) + V.th([A, B], { s: M.dan }) + V.th([B, C], { s: M.tg }) + V.ct(...C, 0, { k: 1 }) + the2() + V.kq(...A) + V.kq(...B);
            s0 += lt > 44 ? N.the(p1, 1, M.dan) : N.dat(cong(cong(A, tru(B, A), .5), [-(B[1] - A[1]) / lt * 13, (B[0] - A[0]) / lt * 13]), 1, { c: M.dan, b: 1, nen: 1 });
            return s0 + (dong ? N.dat([A[0] - 30, A[1] + 19], "A", { i: 1 }) + N.dat(cong(B, tru(B, A), 17 / lt), "B", { i: 1 }) + N.dat([C[0] + 28, C[1] - 15], 3, { c: M.bd, b: 1 }) + N.dat([C[0] + 4, C[1] - 21], "C", { i: 1 })
              : N.chon(A, "A", { i: 1 }, PI * .8, 18) + N.chon(B, "B", { i: 1 }, go(B, A)) + N.chon(C, "C", { i: 1 }, -PI / 2, 21) + N.chon(C, 3, { c: M.bd, b: 1 }, -PI / 4, 28)); };
          if (b === 0) { // họa đồ vị trí: tỉ lệ tự co để con trượt không ra khỏi khung
            const k = Math.min(.27, 220 / (v.r + v.l)), f = T_(90, 140, k), a = t * 1.4, q = tqct(v.r, v.l, a, 1); let d = "", dd = []; for (let i = 0; i <= 60; i++) { const z = tqct(v.r, v.l, i * PI / 30, 1), P = f(cong(z.B, tru(z.C, z.B), .5)); dd.push(P); d += (i ? "L" : "M") + V.S(P); }
            const M1 = f(cong(q.B, tru(q.C, q.B), .5)), x1 = 90 + (v.l - v.r) * k, x2 = 90 + (v.l + v.r) * k; N.net(dd, 1); N.net([[x1, 140], [x2, 140]], 3); N.cung([90, 140], v.r * k, 0, 2 * PI, 24, 1);
            return V.C(90, 140, v.r * k, { s: M.dan, d: "7 5" }) + V.L(d, { s: M.tg, d: "7 5", w: 2 }) + V.L(`M${V.f(x1)} 140H${V.f(x2)}`, { s: M.bd, w: 6, o: .35 }) + tq(q, f, 1) + V.C(...M1, 4.5, { f: M.tg, s: M.tg }) + (() => { const B1 = f(q.B), C1 = f(q.C), l = Math.hypot(C1[0] - B1[0], C1[1] - B1[1]), n = [(C1[1] - B1[1]) / l, -(C1[0] - B1[0]) / l], s1 = n[1] > 0 ? -1 : 1; return N.dat([M1[0] + s1 * 15 * n[0], M1[1] + s1 * 15 * n[1]], "M", { i: 1 }); })() + T(180, 274, `con trượt chạy một đoạn 2 · AB = ${2 * v.r} mm`, { z: 14 }); }
          if (b === 1) { const k = .3, f = T_(150, 145, k), A = [150, 145], B = f(r.q.B), u = [r.q.vB[0] / r.vB, -r.q.vB[1] / r.vB], L = 20 + 60 * r.vB / 3000, e = [B[0] + u[0] * L, B[1] + u[1] * L], g = (B[0] - A[0]) / v.r / k, h = (B[1] - A[1]) / v.r / k;
            N.net([A, B], 2.5); N.net([B, e], 1.5); N.tron(6, A, B); N.hcn([A[0] - 3, A[1] + 16], 18, 12); N.cung(A, 26, -v.a * D - .2, -v.a * D - 1.6); N.cung(A, v.r * k, 0, 2 * PI, 32, .6);
            return V.C(...A, v.r * k, { s: M.phu, d: "7 5" }) + V.gd(...A) + V.th([A, B], { w: 5, s: M.dan }) + V.kq(...B) + V.L(`M${V.S(B)}L${V.S(e)}`, { s: M.vt, w: 3, m: m.vt }) + quay(V, ...A, 26, -v.a * D - .2, -v.a * D - 1.6, m)
              + V.L(`M${V.S([B[0] + u[0] * 10, B[1] + u[1] * 10])}L${V.S([B[0] + u[0] * 10 - g * 10, B[1] + u[1] * 10 - h * 10])}L${V.S([B[0] - g * 10, B[1] - h * 10])}`, { w: 1.2, s: M.phu })
              + N.chon(e, V.sub("v", "B"), { c: M.vt, b: 1 }, Math.atan2(u[1], u[0]), 16, 2) + N.chon(A, "A", { i: 1 }, PI * .85, 18) + N.chon(B, "B", { i: 1 }, Math.atan2(B[1] - A[1], B[0] - A[0])); }
          if (b === 4) { const c = r.c, f = T_(90, 110, .24), [A, B, P] = [c.A, c.B, c.P].map(f), g = Math.atan2(P[1] - B[1], B[0] - P[0]), du = 22, e = [B[0] + du * Math.cos(g), B[1] - du * Math.sin(g)], F = vua([O, c.vB, c.v3], 268, 150, 120, 120);
            N.net([P, e]); N.net([A, B]); N.tron(6, A, B, P); N.hcn(B, 18, 12, -g); N.hcn([A[0] - 3, A[1] + 16], 18, 12); N.hcn([P[0] - 3, P[1] + 16], 18, 12); N.cung(A, 22, -.7, -2.3);
            const co = V.th([P, e], { s: M.bd }) + V.th([A, B], { s: M.dan }) + V.ct(...B, -g / D, { k: 1, w: 34, h: 22, f: M.soft }) + V.gd(...A) + V.gd(...P) + quay(V, ...A, 22, -.7, -2.3, m);
            return co + hdHoc(V, m, F, [[O, c.vB, "b"], [c.vB, c.v3, "o"], [O, c.v3, "g"]], [[c.vB, c.u, 26, 26], [c.v3, vg(c.u), 20, 20]], [[O, "p"], [c.vB, "b₂"], [c.v3, "b₃"]], N)
              + N.chon(A, "A", { i: 1 }, PI * .85) + N.chon(P, "C", { i: 1 }, PI) + N.chon(B, "B", { i: 1 }, -g - PI / 2, 20) + N.chon(cong(A, tru(B, A), .5), 1, { c: M.dan, b: 1 }, Math.atan2(B[1] - A[1], B[0] - A[0]) + PI / 2, 12) + N.chon(B, 2, { c: M.tg, b: 1 }, -g + PI / 2, 22) + N.chon(cong(P, tru(B, P), .5), 3, { c: M.bd, b: 1 }, -g + PI / 2, 12); }
          // bước 3, 4, 6: cơ cấu ở trên, họa đồ ở dưới; họa đồ tự co cho vừa ô dưới
          const k = Math.min(.18, 230 / (v.r + v.l)), f = T_(80, 84, k), q = r.q, gt = b === 5;
          const dv = gt ? [[O, q.aB, "b"], [q.aB, q.nCB, "k"], [q.nCB, q.aC, "o"], [O, q.aC, "g"]] : [[O, q.vB, "b"], [q.vB, q.vC, "o"], [O, q.vC, "g"]];
          const F2 = vua(gt ? [O, q.aB, q.nCB, q.aC] : [O, q.vB, q.vC], 180, 222, gt ? 230 : 200, 86);
          N.net([[10, 156], [350, 156]], .5);
          return tq(q, f) + V.L("M10 156H350", { w: 1, s: "#d5dbe5" }) + hdHoc(V, m, F2, dv, gt ? [[q.nCB, vg(q.n), 24, 24], [O, X, 60, 60]] : [[q.vB, vg(q.n), 24, 24], [O, X, 70, 70]], gt ? [[O, "π"], [q.aB, "b"], [q.nCB, "n"], [q.aC, "c"]] : [[O, "p"], [q.vB, "b"], [q.vC, "c"]], N);
        }, { tuDo: 1 });
      },
      buoc: [
        { ten: "Họa đồ vị trí", keo: ["r", "l"], bai: String.raw`Tay quay AB quay tròn. Vậy các điểm khác đi đường nào?

- **B** đi vòng tròn tâm A.
- **C** chạy qua lại trên đường thẳng.
- **M**, giữa thanh BC, vẽ ra hình trứng.

Đường mà một điểm vẽ ra gọi là **quỹ đạo**. Trên giấy, em vẽ thu nhỏ theo **tỉ lệ xích**:

$$\mu_l=\frac{\text{chiều dài thật (m)}}{\text{chiều dài vẽ (mm)}}$$`, hoi: ["Tăng chiều dài thanh truyền BC thì hành trình con trượt thay đổi thế nào?", ["Dài ra", 0, "Em kéo thử BC: đoạn tô xanh dương (hành trình con trượt) chỉ dời chỗ, không dài thêm."], ["Không đổi", 1, "Đúng. Với cơ cấu không lệch tâm như hình, hành trình bằng 2 lần AB."]], so: v => [`2\\cdot AB=2\\cdot ${v.r}=${2 * v.r}\\ \\mathrm{mm}`] },
        { ten: "Vận tốc điểm quay", keo: ["r", "w", "a"], bai: String.raw`Điểm B quay quanh A. Vận tốc của nó:

$$v_B=\omega\cdot AB$$

- Phương: **vuông góc** với AB.
- Chiều: theo chiều quay.

$\omega$ phải tính bằng rad/s. Nếu đề cho vòng/phút thì đổi: $\omega=\dfrac{\pi n}{30}$.`, hoi: ["Tay quay dài gấp đôi, $\\omega$ giữ nguyên. $v_B$ thế nào?", ["Gấp đôi", 1, "Đúng. Càng xa tâm càng chạy nhanh."], ["Không đổi", 0, "$\\omega$ không đổi nhưng quãng đường mỗi vòng dài gấp đôi."]], so: (v, r) => [`v_B=${v.w}\\cdot ${v.r}${eq(r.vB, 0)}\\ \\mathrm{mm/s}`] },
        { ten: "Họa đồ vận tốc", keo: ["a"], bai: String.raw`C vừa đi theo B, vừa quay quanh B:

$$\vec v_C=\vec v_B+\vec v_{CB}$$

Vẽ trên giấy, 4 nét:

1. Từ **p** vẽ $\vec v_B$, vuông góc AB (nét liền).
2. Từ **b** kẻ đường vuông góc BC.
3. Từ **p** kẻ đường ngang (vì C chỉ chạy ngang).
4. Hai đường cắt nhau tại **c**. Đoạn **$pc$** là $\vec v_C$ (nét đậm), đoạn **$bc$** là $\vec v_{CB}$ (nét đứt).`, hoi: ["Vì sao $\\vec v_{CB}$ vuông góc với BC?", ["Vì C quay quanh B", 1, "Đúng. Quay thì vận tốc luôn vuông góc bán kính."], ["Vì C trượt dọc BC", 0, "Thanh BC cứng, C không thể chạy dọc theo nó."]], so: (v, r) => ["\\vec v_C=\\vec v_B+\\vec v_{CB}"] },
        { ten: "Đo ra vận tốc thật", keo: ["a", "w", "r", "l"], bai: String.raw`Vẽ $pb$ dài tùy ý, ví dụ 20 mm. Tỉ lệ xích của họa đồ:

$$\mu_v=\frac{v_B}{pb}$$

Lấy thước đo $pc$ rồi nhân lại:

$$v_C=\mu_v\cdot pc$$

Kéo góc về gần 0° và 180°: con trượt **dừng** để đổi chiều. Đó là hai điểm chết.`, hoi: ["Ở 0° và 180°, B vẫn chạy mà C đứng yên. Vì sao?", ["Vì $\\vec v_B$ vuông góc với phương trượt", 1, "Đúng. B đi theo phương thẳng đứng, không kéo C sang ngang chút nào."], ["Vì tay quay dừng lại", 0, "Tay quay vẫn quay đều."]], so: (v, r) => ({ ct: [`\\mu_v=\\frac{${s(r.vB, 0)}}{20}${eq(r.vB / 20, 1)}`, `pc${eq(r.vC / r.vB * 20, 2)}\\ \\mathrm{mm}\\;\\Rightarrow\\;v_C${eq(r.vC, 0)}\\ \\mathrm{mm/s}`], loi: r.vC < r.vB * .2 ? "Gần điểm chết: con trượt gần như dừng." : r.vC > r.vB * (1 + 1e-9) ? "Lúc này con trượt nhanh hơn cả điểm B." : "" }) },
        { ten: "Culit: hai khâu trượt nhau", keo: ["a", "w"], bai: String.raw`Con trượt 2 chạy dọc thanh 3. Tại chỗ B có hai điểm chồng nhau: $B_2$ trên con trượt, $B_3$ trên thanh.

$$\vec v_{B3}=\vec v_{B2}+\vec v_{B3B2}$$

- $\vec v_{B2}=\vec v_{B1}$ (con trượt quay theo chốt B của tay quay): vuông góc AB, đã biết.
- $\vec v_{B3B2}$ **song song** thanh BC, vì trượt dọc thanh.
- $\vec v_{B3}$ **vuông góc** BC, vì thanh quay quanh C.

Rồi tính tốc độ góc thanh lắc: $\omega_3=\dfrac{v_{B3}}{BC}$. Ở đây AC = 350 mm.`, hoi: ["Ở bước trước vận tốc tương đối vuông góc BC, ở đây lại song song. Vì sao?", ["Vì ở đây hai điểm trượt lên nhau, không quay quanh nhau", 1, "Đúng. Quay thì vuông góc, trượt thì song song."], ["Vì con trượt nằm ngang", 0, "Con trượt nghiêng theo thanh."]], so: (v, r) => { const v3 = dai(r.c.v3), w3 = Math.abs(r.c.w3), k = Web.duSo({ v3: [v3, 0], l: [r.c.l, 0], w3: [w3, 2] }, [["w3", q => q.v3 / q.l]]); return [`v_{B3}${eq(v3, k.v3)}\\ \\mathrm{mm/s}`, `\\omega_3=\\frac{${s(v3, k.v3)}}{${s(r.c.l, k.l)}}${eq(w3, k.w3)}\\ \\mathrm{rad/s}`]; } },
        { ten: "Họa đồ gia tốc", keo: ["a", "w"], bai: String.raw`Điểm quay có **gia tốc pháp** hướng về tâm. Tay quay quay đều nên $a_B$ chỉ có phần này:

$$a_B=\omega^2\cdot AB$$

Điểm C:

$$\vec a_C=\vec a_B+\vec a_{CB}^{\,n}+\vec a_{CB}^{\,t}$$

- $a_{CB}^{\,n}=\dfrac{v_{CB}^2}{BC}$, hướng từ C về B: tính được ngay (nét mảnh).
- $a_{CB}^{\,t}$ vuông góc BC: chưa biết độ dài (nét đứt).
- $a_C$ nằm ngang (nét đậm).

Vì vậy phải vẽ **vận tốc trước**, gia tốc sau.`, hoi: ["Tăng $\\omega$ gấp đôi thì gia tốc tăng mấy lần?", ["2 lần", 0, "Vận tốc mới tăng 2 lần."], ["4 lần", 1, "Đúng, vì có $\\omega^2$. Máy quay nhanh thì lực quán tính tăng rất mạnh."]], so: (v, r) => [`a_B=${v.w}^2\\cdot ${v.r}${eq(dai(r.q.aB), 0)}\\ \\mathrm{mm/s^2}`, `a_C${eq(Math.abs(r.q.aC[0]), 0)}\\ \\mathrm{mm/s^2}`] },
      ],
    },
    gt: String.raw`## 2.1. Mục đích và phương pháp nghiên cứu

**Phân tích động học** của cơ cấu là xác định vị trí, quỹ đạo, vận tốc và gia tốc của các khâu hoặc các điểm trên khâu khi biết chuyển động của khâu dẫn. Nói cách khác, đó là nghiên cứu tổng thể quy luật chuyển động của cơ cấu. Các phương pháp thường dùng: giải tích, vẽ đồ thị, vẽ họa đồ vectơ và thực nghiệm.

[may] Máy bào ngang: muốn biết dao chạy nhanh hay chậm phải phân tích động học

Phân tích động học có ý nghĩa rất quan trọng trong thiết kế máy. Xác định vị trí các khâu, quỹ đạo của các điểm ứng với nhiều thời điểm khác nhau cho biết khoảng không gian làm việc của cơ cấu, từ đó thiết kế hợp lý các chi tiết, bộ phận khác của máy. Vận tốc và gia tốc là những thông số không thể thiếu khi thiết kế các chi tiết chuyển động.

Giáo trình tập trung giải bài toán động học cơ cấu loại 2 bằng phương pháp **vẽ họa đồ**, gồm 3 bài toán:

- Vẽ họa đồ vị trí
- Vẽ họa đồ vận tốc
- Vẽ họa đồ gia tốc

::note Màu dùng trong các họa đồ

Vận tốc vẽ màu xanh lục, gia tốc vẽ màu tím. Nét liền: vectơ đã biết. Nét liền đậm: vectơ cần tìm. Nét đứt: vectơ tương đối, hoặc thành phần chưa biết độ lớn. Nét mảnh: gia tốc pháp tuyến, gia tốc Côriôlit, tính được ngay. Trên lược đồ: khâu dẫn màu cam, khâu trung gian màu tím, khâu bị dẫn màu xanh dương.

::

## 2.2. Phân tích động học cơ cấu loại 2

Để thiết lập mối quan hệ giữa chuyển động của khâu dẫn với các khâu còn lại có nhiều phương pháp, trong đó phương pháp vẽ họa đồ thường được dùng trong kỹ thuật ở nước ta. Khi vẽ họa đồ, các thông số chuyển động tại mỗi thời điểm hoàn toàn được xác định nếu biết chuyển động của khâu dẫn.

### 2.2.1. Bài toán vẽ họa đồ vị trí

Hình vẽ biểu diễn vị trí các khâu ứng với từng vị trí của khâu dẫn được gọi là **họa đồ vị trí** của cơ cấu.

#### a) Quỹ đạo của điểm trên khâu

Khi cơ cấu chuyển động, mỗi điểm trên khâu vẽ nên một đường thẳng hoặc đường cong. Đường đó được gọi là **quỹ đạo** của điểm.

#### b) Tỉ lệ xích của họa đồ vị trí

Giả sử chiều dài thật của khâu AB là $l_{AB}$ (m), được biểu diễn bằng đoạn AB (mm) trên họa đồ, thì **tỉ lệ xích** $\mu_l$ là:

$$\mu_l=\frac{l_{AB}}{AB}\quad\left(\frac{\mathrm{m}}{\mathrm{mm}}\right)\tag{2.1}$$

Tỉ lệ xích được chọn sao cho họa đồ rõ ràng và phù hợp với khổ giấy. Một số giá trị thường chọn:

| 1:1 | 1:10 | 1:100 | 1:1 000 | 1:10 000 |
| 1:2 | 1:20 | 1:200 | 1:2 000 | 1:20 000 |
| 1:5 | 1:50 | 1:500 | 1:5 000 | 1:50 000 |

**Ghi chú của web:** $\mu_l$ có đơn vị m/mm nên khác tỷ lệ bản vẽ. $\mu_l=\dfrac{1}{100}$ m/mm nghĩa là 1 mm trên giấy ứng với 0,01 m = 10 mm thật, tức bản vẽ 1:10. $\mu_l=\dfrac{1}{200}$ m/mm là bản vẽ 1:5.

#### c) Một số ví dụ

::vd Ví dụ 2.1. Cơ cấu tay quay con trượt

[2.1] Cơ cấu tay quay con trượt

Tay quay AB dài $l_{AB}=0{,}25$ m, thanh truyền BC dài $l_{BC}=0{,}6$ m, M là trung điểm của BC. Vẽ họa đồ vị trí thể hiện quỹ đạo của điểm B, C và M.

**Giải.** Vẽ trên giấy tập hoặc giấy A4 với các khâu dài khoảng vài chục mm nên chọn $\mu_l=\dfrac{1}{100}\ \left(\dfrac{\mathrm{m}}{\mathrm{mm}}\right)$. Chiều dài trên họa đồ:

$$AB=\frac{l_{AB}}{\mu_l}=\frac{0{,}25}{1/100}=25\ \mathrm{mm}\qquad BC=\frac{l_{BC}}{\mu_l}=\frac{0{,}6}{1/100}=60\ \mathrm{mm}$$

[2.2] Họa đồ vị trí cơ cấu tay quay – con trượt

- **Điểm B** thuộc khâu 1 quay quanh A cố định: quỹ đạo là vòng tròn tâm A, bán kính 25 mm.
- **Điểm C** thuộc khâu 3 trượt ngang: quỹ đạo là đoạn thẳng nằm ngang.
- Chia vòng tròn của B thành 8 phần bằng nhau: $B_1$, $B_2$, …, $B_8$. Khi B ở $B_1$ thì C ở $C_1$ sao cho $B_1C_1=BC$: vẽ đường tròn tâm $B_1$ bán kính BC, giao với đường trượt là $C_1$. Làm tương tự cho các điểm còn lại.

Quỹ đạo của C là đoạn $C_2C_6$, đo được 50 mm. Chiều dài di chuyển thật của con trượt:

$$l_C=\mu_l\cdot C_2C_6=\frac{1}{100}\cdot50=0{,}5\ \mathrm{m}=500\ \mathrm{mm}$$

- **Điểm M** luôn nằm chính giữa khâu 2. Khi khâu 2 ở $B_1C_1$ thì $B_1M_1=C_1M_1$. Xác định tương tự $M_2$, …, $M_8$ rồi vẽ đường cong đi qua các điểm này.

::

::vd Ví dụ 2.2. Cơ cấu bốn khâu bản lề

[2.3] Cơ cấu bốn khâu bản lề

Kích thước thật: AB = 0,2 m, BC = 0,7 m, CD = 0,3 m. Vẽ họa đồ vị trí, xác định quỹ đạo của điểm B và C.

**Ghi chú của web:** đề không cho khoảng cách AD; hình vẽ lấy AD = 0,72 m.

**Giải.** Chọn $\mu_l=\dfrac{1}{200}\ \left(\dfrac{\mathrm{m}}{\mathrm{mm}}\right)$. Chiều dài các khâu trên lược đồ:

$$AB=\frac{0{,}2}{1/200}=40\ \mathrm{mm},\quad BC=\frac{0{,}7}{1/200}=140\ \mathrm{mm},\quad CD=\frac{0{,}3}{1/200}=60\ \mathrm{mm}$$

[2.4] Họa đồ vị trí cơ cấu bốn khâu bản lề

- **Điểm B** quay quanh A cố định: quỹ đạo là vòng tròn tâm A, bán kính 40 mm.
- **Điểm C** quay quanh D cố định: nếu khâu 3 quay toàn vòng thì quỹ đạo là vòng tròn tâm D bán kính 60 mm; nếu không quay toàn vòng thì quỹ đạo là một **cung tròn**.

Chia vòng tròn của B thành 8 phần. Khi B tới $B_1$ thì C tới $C_1$ sao cho $B_1C_1=BC$ và $C_1$ nằm trên vòng tròn tâm D bán kính CD. Các điểm khác làm tương tự.

Khâu 3 không quay toàn vòng mà **lắc qua lại**. Gọi C′ và C″ là giới hạn trái và phải. C′ ứng với lúc B ở B′, khi ba điểm B′, A, C′ thẳng hàng. C″ ứng với lúc A, B″, C″ thẳng hàng. Quỹ đạo của C là cung tròn C′C″.

::

### 2.2.2. Bài toán vẽ họa đồ vận tốc

Mục đích: xác định vận tốc của các khâu hoặc các điểm trên khâu khi biết chuyển động của khâu dẫn.

#### a) Tổng vectơ

$$\vec a=\vec b+\vec c+\vec d\tag{2.2}$$

[2.5] Đa giác vectơ khép kín

Các vectơ thành phần được vẽ từ gốc và lần lượt nối đuôi nhau. Vectơ tổng xuất phát từ gốc và khép kín đa giác. Vectơ $\vec a$ và $\vec b$ có cùng gốc, $\vec a$ và $\vec d$ có cùng ngọn.

#### b) Vectơ vận tốc

[2.6] Vận tốc của khâu tịnh tiến và khâu quay

**Khâu tịnh tiến** (hình 2.6a): vận tốc của mọi điểm trên khâu đều như nhau.

$$\vec v_A=\vec v_B=\vec v_C\tag{2.3}$$

**Khâu quay quanh một điểm cố định** (hình 2.6b):

$$v_B=\omega\cdot AB\tag{2.4}$$

- Phương: $\vec v_B\perp AB$.
- Chiều: theo chiều quay $\omega$ của khâu.

[2.7] Vận tốc của điểm trên khâu song phẳng và của điểm trùng nhau thuộc hai khâu

**Khâu chuyển động song phẳng** (hình 2.7a):

$$\vec v_B=\vec v_A+\vec v_{BA}\tag{2.5}$$

Trong đó $\vec v_{BA}$ là vận tốc tương đối của điểm B quay quanh điểm A, do đó $\vec v_{BA}\perp AB$.

**Hai điểm trùng nhau thuộc hai khâu chuyển động tương đối với nhau** (hình 2.7b): gọi $B_1$ là điểm B thuộc khâu 1, $B_2$ là điểm B thuộc khâu 2.

$$\vec v_{B2}=\vec v_{B1}+\vec v_{B2B1}\tag{2.6}$$

Ở đây khâu 2 trượt đối với khâu 1 theo phương AB, do đó $\vec v_{B2B1}\parallel AB$.

**Tỉ lệ xích của họa đồ vận tốc:**

$$\mu_v=\frac{\text{vận tốc thật}}{\text{độ dài vectơ biểu diễn vận tốc}}\tag{2.7}$$

Tùy theo khổ giấy vẽ, giá trị thật của vận tốc và cách bố trí hình vẽ mà chọn tỉ lệ xích thích hợp.

#### c) Nguyên lý đồng dạng của họa đồ vận tốc

Hình 2.8 là cơ cấu bốn khâu bản lề và họa đồ vận tốc của nó. Vận tốc điểm E thuộc khâu 2 xác định nhờ hệ phương trình:

$$\begin{cases}\vec v_E=\vec v_B+\vec v_{EB}\\\vec v_E=\vec v_C+\vec v_{EC}\end{cases}\tag{2.8}$$

[2.8] Nguyên lý đồng dạng họa đồ vận tốc

Vì $\vec v_{EB}\perp EB$ và $\vec v_{EC}\perp EC$ nên ngọn của $\vec v_E$ là giao điểm của hai đường thẳng vuông góc với EB và EC, xuất phát từ b và c. Hai tam giác BEC và bec đồng dạng vì có các cạnh tương ứng vuông góc với nhau. Từ đó ta có **nguyên lý đồng dạng**:

::note Nguyên lý đồng dạng của họa đồ vận tốc

Đầu mút các vectơ biểu diễn vận tốc của các điểm trên cùng một khâu ở họa đồ vận tốc lập thành hình đồng dạng thuận với hình của các điểm đó trên khâu.

::

Nếu biết vận tốc của 2 điểm trên một khâu thì tìm được vận tốc của các điểm khác trên khâu đó nhờ nguyên lý này.

#### d) Một số ví dụ

::vd Ví dụ 2.3. Tay quay con trượt

[2.9] Cơ cấu tay quay con trượt

Tay quay AB dài 25 cm, quay với tốc độ $\omega=2$ rad/s, góc ABC vuông. Vẽ họa đồ vận tốc ở vị trí như hình, từ đó xác định vận tốc của con trượt C.

**Giải.** Điểm B quay quanh A cố định:

$$\vec v_B\perp AB,\qquad v_B=\omega\cdot AB=2\cdot25=50\ \mathrm{cm/s}=500\ \mathrm{mm/s}$$

Khâu 2 chuyển động song phẳng:

$$\vec v_C=\vec v_B+\vec v_{CB}$$

Trong đó $\vec v_{CB}\perp BC$, còn $\vec v_C$ nằm ngang vì C là con trượt. Trình tự vẽ:

1. Gọi p là gốc của họa đồ vận tốc.
2. Từ p vẽ vectơ $pb$ dài 20 mm (chọn tùy ý cho vừa giấy), vuông góc AB, biểu diễn $\vec v_B$. Tỉ lệ xích: $\mu_v=\dfrac{v_B}{pb}=\dfrac{500}{20}=25$.
3. Từ b vẽ đường thẳng α vuông góc BC biểu diễn phương của $\vec v_{CB}$.
4. Từ p vẽ đường thẳng β nằm ngang biểu diễn phương của $\vec v_C$.
5. Hai đường α và β giao nhau tại c.

[2.10] Họa đồ vận tốc cơ cấu tay quay con trượt

Đo trên họa đồ: $pc=23{,}09$ mm. Vận tốc của con trượt C:

$$v_C=\mu_v\cdot pc=25\cdot23{,}09\approx577{,}3\ \mathrm{mm/s}$$

Ngoài độ lớn, họa đồ còn cho biết phương và chiều chuyển động của con trượt C.

::

::vd Ví dụ 2.4. Bốn khâu bản lề

[2.11] Cơ cấu bốn khâu bản lề

AB = 20 cm, BC = 50 cm, $\omega=2$ rad/s, CD thẳng đứng. Vẽ họa đồ vận tốc, xác định vận tốc của điểm C.

**Giải.** Điểm B quay quanh A:

$$v_B=\omega\cdot AB=2\cdot20=40\ \mathrm{cm/s}=400\ \mathrm{mm/s},\qquad\vec v_B\perp AB$$

Khâu 2 song phẳng: $\vec v_C=\vec v_B+\vec v_{CB}$ với $\vec v_{CB}\perp BC$. Điểm C còn thuộc khâu 3 quay quanh D nên $\vec v_C\perp CD$.

Vẽ $pb=20$ mm vuông góc AB, tỉ lệ xích $\mu_v=\dfrac{400}{20}=20$. Từ b kẻ $\alpha\perp BC$, từ p kẻ $\beta\perp CD$, giao điểm là c.

[2.12] Họa đồ vận tốc cơ cấu bốn khâu bản lề

Đo trên họa đồ: $pc=14{,}64$ mm. Vận tốc của điểm C:

$$v_C=\mu_v\cdot pc=20\cdot14{,}64=292{,}8\ \mathrm{mm/s}$$

::

::vd Ví dụ 2.5. Cơ cấu culit

[2.13] Cơ cấu culit

Vẽ họa đồ vận tốc và xác định vận tốc góc của khâu 3. Kích thước đo trực tiếp trên hình.

**Giải.** Gọi $B_1$, $B_2$, $B_3$ là điểm B thuộc khâu 1, 2, 3. Điểm $B_1$ quay quanh A: $\vec v_{B1}\perp AB$, $v_{B1}=\omega\cdot AB$.

Khâu 1 nối với khâu 2 bằng khớp quay nên $\vec v_{B2}=\vec v_{B1}$. Khâu 2 nối với khâu 3 bằng khớp trượt, chuyển động tương đối là trượt theo phương BC:

$$\vec v_{B3}=\vec v_{B2}+\vec v_{B3B2}$$

với $\vec v_{B3B2}\parallel BC$, còn $\vec v_{B3}\perp BC$ vì khâu 3 quay quanh C.

1. Từ p vẽ $pb_1$ vuông góc AB biểu diễn $\vec v_{B1}$. Tỉ lệ xích $\mu_v=\dfrac{v_{B1}}{pb_1}$. Điểm $b_2$ trùng $b_1$.
2. Từ $b_2$ vẽ α song song BC.
3. Từ p vẽ β vuông góc BC. Giao điểm là $b_3$.

[2.14] Họa đồ vận tốc cơ cấu culit

Đo $pb_3$ rồi tính:

$$v_{B3}=\mu_v\cdot pb_3,\qquad\omega_3=\frac{v_{B3}}{BC}$$

::

::vd Ví dụ 2.6. Cơ cấu máy bào xọc

[2.15] Họa đồ vận tốc cơ cấu máy bào xọc

Khâu dẫn quay với tốc độ $\omega$, chiều dài các khâu đo trực tiếp trên hình.

**Giải.** Tại A có $A_1$ trên khâu 1, $A_2$ trên khâu 2, $A_3$ trên khâu 3. $v_{A1}=\omega\cdot OA$, vuông góc OA, và $\vec v_{A2}=\vec v_{A1}$.

- Chuyển động của $A_3$ so với $A_2$: $\vec v_{A3}=\vec v_{A2}+\vec v_{A3A2}$, với $\vec v_{A3A2}\parallel AB$, $\vec v_{A3}\perp AB$.
- Điểm C quay quanh B nên $\vec v_C\perp BC$, **ngược chiều** $\vec v_{A3}$. Dùng nguyên lý đồng dạng để xác định c.
- Điểm D chuyển động thẳng đứng: $\vec v_D=\vec v_C+\vec v_{DC}$, với $\vec v_{DC}\perp CD$.
- E và D cùng thuộc khâu 5 tịnh tiến nên $\vec v_E=\vec v_D$.

Tỉ lệ xích $\mu_v=\dfrac{v_{A1}}{pa_1}$. Vận tốc của mỗi điểm bằng tỉ lệ xích nhân với độ dài biểu diễn tương ứng.

::

#### e) Bài tập tham khảo

::vd Bài 1. Cơ cấu dập ngang

[2.16] Họa đồ vận tốc cơ cấu dập ngang

$\vec v_C\perp AC$ đã biết. Điểm D: $\vec v_D=\vec v_C+\vec v_{DC}$ với $\vec v_{DC}\perp CD$ và $\vec v_D\perp BD$. Điểm E: $\vec v_E=\vec v_D+\vec v_{ED}$ với $\vec v_{ED}\perp DE$ và $\vec v_E$ nằm ngang.

::

::vd Bài 2. Cơ cấu nén

[2.17] Họa đồ vận tốc cơ cấu nén

$\vec v_A\perp OA$ đã biết. Pittông C chạy ngang: $\vec v_C=\vec v_A+\vec v_{CA}$ với $\vec v_{CA}\perp AC$. Điểm B nằm trên khâu AC, tìm bằng nguyên lý đồng dạng $\dfrac{ab}{ac}=\dfrac{AB}{AC}$. Pittông D chạy đứng: $\vec v_D=\vec v_B+\vec v_{DB}$ với $\vec v_{DB}\perp BD$.

::

::vd Bài 3. Cơ cấu máy bào ngang

[2.18] Họa đồ vận tốc cơ cấu máy bào ngang

$\vec v_{B1}\perp O_3B$ đã biết. $\vec v_{B3}=\vec v_{B2}+\vec v_{B3B2}$ với $\vec v_{B3B2}\parallel O_2C$ và $\vec v_{B3}\perp O_2C$. Điểm C: $\dfrac{pb_3}{pc}=\dfrac{O_2B}{O_2C}$. Điểm D chạy ngang: $\vec v_{DC}\perp CD$.

::

### 2.2.3. Bài toán vẽ họa đồ gia tốc

#### a) Vectơ gia tốc

**Khâu tịnh tiến thẳng:** gia tốc của mọi điểm trên khâu đều giống nhau.

**Khâu quay quanh một điểm cố định:** gia tốc của điểm B quay quanh A cố định:

$$\vec a_B=\vec a_{AB}^{\,t}+\vec a_{AB}^{\,n}\tag{2.9}$$

- $\vec a_{AB}^{\,t}$: **gia tốc tiếp**, độ lớn $\varepsilon\cdot AB$, phương vuông góc AB, chiều theo gia tốc góc $\varepsilon$.
- $\vec a_{AB}^{\,n}$: **gia tốc pháp**, độ lớn $\omega^2\cdot AB=\dfrac{v_B^2}{AB}$, phương AB, chiều từ B đến A.

**Ghi chú của web:** ở (2.9), chỉ số AB là tên khâu quay quanh A. Ở (2.10), chỉ số BA đọc là "của B đối với A". Hai cách viết chỉ cùng một loại gia tốc: B quay quanh A.

**Khâu song phẳng:** gia tốc của điểm B đối với điểm A:

$$\vec a_B=\vec a_A+\vec a_{BA}^{\,n}+\vec a_{BA}^{\,t}\tag{2.10}$$

- $\vec a_{BA}^{\,n}$: gia tốc pháp tương đối, phương AB, chiều từ B đến A, độ lớn $\omega^2\cdot AB$.
- $\vec a_{BA}^{\,t}$: gia tốc tiếp tương đối, phương vuông góc AB, độ lớn $\varepsilon\cdot AB$.

Bài toán gia tốc giải được khi bài toán vận tốc đã giải và gia tốc các khớp chờ đã cho trước. Cách làm không khác nhiều so với vận tốc.

#### b) Một số ví dụ

::vd Ví dụ 2.7. Nhóm loại 2 có ba khớp quay

[2.19] Họa đồ gia tốc nhóm loại 2

Cho trước gia tốc của hai khớp chờ B và D. B và C cùng thuộc một khâu:

$$\vec a_C=\vec a_B+\vec a_{CB}^{\,n}+\vec a_{CB}^{\,t}$$

$a_{CB}^{\,n}=\omega_2^2\,l_{BC}$, chiều từ C đến B; $a_{CB}^{\,t}=\varepsilon_2\,l_{BC}$, vuông góc BC. Xét C và D thuộc khâu CD:

$$\vec a_C=\vec a_D+\vec a_{CD}^{\,n}+\vec a_{CD}^{\,t}$$

$a_{CD}^{\,n}=\omega_3^2\,l_{CD}$, chiều từ C đến D; $a_{CD}^{\,t}=\varepsilon_3\,l_{CD}$, vuông góc CD.

**Tỉ lệ xích của họa đồ gia tốc:**

$$\mu_a=\frac{\text{gia tốc thật }(\mathrm{m/s^2})}{\text{độ dài vectơ biểu diễn gia tốc }(\mathrm{mm})}\tag{2.11}$$

Gọi $\pi$ là gốc của họa đồ gia tốc: $\pi b$ biểu diễn $\vec a_B$, $\pi d$ biểu diễn $\vec a_D$, $bn_{CB}$ biểu diễn $\vec a_{CB}^{\,n}$, $dn_{CD}$ biểu diễn $\vec a_{CD}^{\,n}$. Điểm c là giao điểm của hai đường thẳng từ $n_{CB}$ và $n_{CD}$, vuông góc với BC và CD:

$$a_C=\mu_a\cdot\pi c$$

Gia tốc tiếp biểu diễn bằng $n_{CB}c$ và $n_{CD}c$. Gia tốc góc của khâu BC: $\varepsilon_2=\dfrac{a_{CB}^{\,t}}{l_{CB}}$.

::

::vd Ví dụ 2.8. Nhóm loại 2 có khớp trượt

[2.20] Họa đồ gia tốc nhóm loại 2 có con trượt

Hai khớp chờ B và $C_2$ đã biết gia tốc. Xác định gia tốc điểm $C_1$.

$C_1$ và B cùng thuộc khâu 1:

$$\vec a_{C1}=\vec a_B+\vec a_{C1B}^{\,n}+\vec a_{C1B}^{\,t}$$

$a_{C1B}^{\,n}=\omega_1^2\,l_{BC}=\dfrac{v_{C1B}^2}{l_{BC}}$, chiều từ C đến B; $\vec a_{C1B}^{\,t}$ vuông góc CB.

Giữa khâu 1 và 2 có chuyển động tương đối tịnh tiến dọc theo khâu 1. Khâu 1 vừa chuyển động theo cùng khâu 2, vừa chuyển động tương đối với vận tốc $v_{C1C2}$:

$$\vec a_{C1}=\vec a_{C2}+\vec a_{C1C2}^{\,K}+\vec a_{C1C2}^{\,r}\tag{2.12}$$

- $\vec a_{C1C2}^{\,K}$ là **gia tốc Côriôlit**, độ lớn $a^{K}=2\,\omega_2\,v_{C1C2}$. Chiều của nó là chiều của $\vec v_{C1C2}$ **quay đi 90°** theo chiều $\omega_2$.
- $\vec a_{C1C2}^{\,r}$ là gia tốc trong chuyển động tương đối, song song với phương trượt giữa hai khâu.

Mỗi phương trình chỉ còn 1 vectơ biết phương mà chưa biết độ lớn, nên ngọn của $\vec a_{C1}$ là giao điểm phương của 2 vectơ này.

::

::vd Ví dụ 2.9. Họa đồ vận tốc và gia tốc cơ cấu hình 2.21

[2.21] Động học cơ cấu loại 2

Khâu dẫn 1 quay đều với vận tốc góc $\omega_1$. Cơ cấu gồm một nhóm Atxua loại 2 và khâu dẫn. Hai khớp chờ là C ($v_C=0$, $a_C=0$) và khớp tịnh tiến ($v_{B1}=\omega_1l_{AB}$, $a_{B1}=\omega_1^2l_{AB}$).

**Vận tốc:**

$$\vec v_{B2}=\vec v_{B1}+\vec v_{B2B1},\qquad\vec v_{B1}\perp AB,\;\vec v_{B2B1}\parallel AB$$

$$\vec v_{B2}=\vec v_{B3}=\vec v_C+\vec v_{B3C},\qquad\vec v_{B3C}\perp BC$$

**Gia tốc:** khâu 2 vừa quay theo khâu 1, vừa tịnh tiến tương đối với vận tốc trượt $v_{B2B1}$:

$$\vec a_{B2}=\vec a_{B1}+\vec a_{B2B1}^{\,K}+\vec a_{B2B1}^{\,r},\qquad a_{B2B1}^{\,K}=2\,\omega_1\,v_{B2B1}$$

$$\vec a_{B3}=\vec a_C+\vec a_{B3C}^{\,n}+\vec a_{B3C}^{\,t}$$

$\vec a_{B2B1}^{\,r}$ song song AB, $\vec a_{B3C}^{\,t}$ vuông góc BC, $\vec a_{B3C}^{\,n}$ luôn tính được từ bài toán vận tốc.

::

#### c) Nguyên lý đồng dạng họa đồ gia tốc

::note Nguyên lý đồng dạng của họa đồ gia tốc

Đầu mút các vectơ biểu diễn gia tốc các điểm trên cùng một khâu ở họa đồ gia tốc lập thành hình đồng dạng thuận với hình lập bởi các điểm đó trên khâu.

::

#### d) Bài tập tham khảo

::vd Bài 4. Tay quay con trượt

[2.22] Họa đồ vận tốc

**Vận tốc.** $\vec v_C=\vec v_B+\vec v_{CB}$, với $v_B=\omega\cdot AB$ vuông góc AB, $\vec v_{CB}\perp BC$, $\vec v_C$ nằm ngang. Cách vẽ như ví dụ 2.3.

**Gia tốc** của điểm C đối với điểm B trên khâu 2:

$$\vec a_C=\vec a_B+\vec a_{CB}^{\,n}+\vec a_{CB}^{\,t}$$

- B quay đều quanh A nên $a_B^{\,t}=0$; $a_B^{\,n}=\omega^2\cdot AB$, hướng từ B tới A.
- $a_{CB}^{\,n}=\omega_2^2\cdot CB=\dfrac{v_{CB}^2}{CB}$, hướng từ C tới B.
- $\vec a_{CB}^{\,t}$ vuông góc BC. $\vec a_C$ nằm ngang.

[2.23] Họa đồ gia tốc

**Cách vẽ.** Từ $\pi$ vẽ $\pi b$ biểu diễn $\vec a_B$. Từ b vẽ $bn_{CB}$ biểu diễn $\vec a_{CB}^{\,n}$. Từ $n_{CB}$ kẻ đường vuông góc BC. Từ $\pi$ kẻ đường ngang. Giao điểm là c, $\pi c$ biểu diễn $\vec a_C$.

::

::vd Bài 5. Bốn khâu bản lề

[2.24] Họa đồ vận tốc

**Vận tốc.** $\vec v_C=\vec v_B+\vec v_{CB}$, với $\vec v_B\perp AB$ đã biết, $\vec v_{CB}\perp BC$, $\vec v_C\perp CD$.

**Gia tốc.**

$$\vec a_C=\vec a_B^{\,n}+\vec a_{CB}^{\,n}+\vec a_{CB}^{\,t}\qquad\vec a_C=\vec a_C^{\,n}+\vec a_C^{\,t}$$

- $a_B^{\,n}=\omega^2\cdot AB$, từ B tới A.
- $a_{CB}^{\,n}=\dfrac{v_{CB}^2}{BC}$, từ C tới B. $\vec a_{CB}^{\,t}\perp BC$.
- $a_C^{\,n}=\dfrac{v_C^2}{CD}$, từ C tới D. $\vec a_C^{\,t}\perp CD$.

[2.25] Họa đồ gia tốc

**Cách vẽ.** Vẽ $\pi b$, rồi $bn_{CB}$ song song BC, từ $n_{CB}$ kẻ đường vuông góc BC. Từ $\pi$ vẽ $\pi n_C$, từ $n_C$ kẻ đường vuông góc CD. Giao điểm hai đường là c.

::

::vd Bài 6. Cơ cấu culit

[2.26a] Cơ cấu culit
[2.26b] Tách nhóm Atxua

Tính bậc tự do, xếp loại cơ cấu, vẽ họa đồ vận tốc và gia tốc. Chiều dài khâu đo trực tiếp trên hình.

$n=3$, $p_5=4$ (3 khớp quay O, A, B và 1 khớp tịnh tiến tại A), $p_4=0$:

$$W=3\cdot3-(2\cdot4+0)=1$$

Cơ cấu loại 2.

**Vận tốc.** $v_{A1}=\omega\cdot OA$, $\vec v_{A2}=\vec v_{A1}$:

$$\vec v_{A3}=\vec v_{A2}+\vec v_{A3A2}$$

[2.27] Họa đồ vận tốc cơ cấu culit

Từ p vẽ $pa_1$ vuông góc OA, tỉ lệ xích $\mu_v=\dfrac{v_{A1}}{pa_1}$, $a_2$ trùng $a_1$. Từ $a_2$ kẻ đường song song AB, từ p kẻ đường vuông góc AB, giao điểm là $a_3$.

**Gia tốc.**

$$\vec a_{A3}=\vec a_{A2}+\vec a_{A3A2}^{\,K}+\vec a_{A3A2}^{\,r}\qquad\vec a_{A3}=\vec a_{A3}^{\,n}+\vec a_{A3}^{\,t}$$

$$a_{A2}=\omega^2\cdot OA,\qquad a_{A3A2}^{\,K}=2\,\omega_3\,v_{A3A2},\qquad a_{A3}^{\,n}=\omega_3^2\,l_{A3B},\qquad\omega_3=\frac{v_{A3}}{l_{A3B}}$$

$\vec a_{A3A2}^{\,K}$ có chiều của $\vec v_{A3A2}$ quay 90° theo chiều $\omega_3$.

[2.28] Họa đồ gia tốc cơ cấu culit

**Cách vẽ.** Từ π vẽ $\pi a_2$ biểu diễn $\vec a_{A2}$. Từ $a_2$ vẽ $a_2K$ biểu diễn gia tốc Côriôlit. Từ K kẻ đường song song AB. Từ $\pi$ vẽ $\pi n$ song song AB biểu diễn $\vec a_{A3}^{\,n}$. Từ n kẻ đường vuông góc AB. Giao điểm là $a_3$.

::

## 2.3. Câu hỏi ôn tập

1. Trình bày mục đích nghiên cứu của động học cơ cấu. Nhận xét phương pháp vẽ họa đồ có những ưu điểm và nhược điểm gì so với các phương pháp khác.
2. Tổng hợp lý thuyết về vận tốc, gia tốc của điểm. Xác định phương, chiều, độ lớn của vectơ vận tốc, gia tốc (gia tốc pháp, gia tốc tiếp).
3. Trình bày công thức tính tỉ lệ xích của họa đồ vị trí, vận tốc và gia tốc.
4. Nêu trình tự và những lưu ý khi vẽ họa đồ vị trí, vận tốc và gia tốc.`,
    bai: (() => {
      const S = .03, c = (n, dv, x, le, vi, tx, sai = [], nhan = []) => [n, dv, x, le, vi, tx, sai, nhan, S], d = dai, a = Math.abs;
      const W = ["Bậc tự do $W$", "", 1, 0, "Năm khâu động, bảy khớp loại 5.", "W=3\\cdot5-2\\cdot7=1", [[4, "Hình như em đếm cả giá vào số khâu động."]]], L2 = ["Loại cơ cấu", "", 2, 0, "Hai nhóm Atxua, mỗi nhóm 2 khâu 3 khớp.", "\\text{loại 2}", []];
      const kv = "Đo trên họa đồ rồi nhân với tỉ lệ xích.";
      return [
        { ten: "Bài 2.1. Bốn khâu bản lề", loai: "Vận tốc và gia tốc", hinh: "2.29", de: "AB = 60 mm, BC = 280 mm, CD = 150 mm, AD = 204 mm (nằm ngang). AB nghiêng 113° so với phương AD. Tay quay quay đều $\\omega=0{,}8$ rad/s cùng chiều kim đồng hồ. Vẽ họa đồ ra giấy rồi nhập số đo. Sai số vẽ 3% vẫn tính đúng.",
          cau: [c("$v_B$", "mm/s", d(b1.vB), 0, "B quay quanh A nên dùng $v=\\omega\\cdot R$.", "v_B=0{,}8\\cdot60=48\\ \\mathrm{mm/s}"), c("$v_C$", "mm/s", d(b1.vC), 1, "Từ b kẻ vuông góc BC, từ p kẻ vuông góc CD, cắt nhau tại c. " + kv, `v_C=\\mu_v\\cdot pc${eq(d(b1.vC), 1)}\\ \\mathrm{mm/s}`), c("$a_B$", "mm/s²", d(b1.aB), 1, "Quay đều nên chỉ có gia tốc pháp.", "a_B=0{,}8^2\\cdot60=38{,}4\\ \\mathrm{mm/s^2}", [[48, "Em quên bình phương $\\omega$."]]), c("$a_C$", "mm/s²", d(b1.aC), 1, "Gia tốc pháp của CB và CD tính từ họa đồ vận tốc; hai đường tiếp vuông góc BC và CD cắt nhau tại c.", `a_{CB}^{\\,n}=\\frac{v_{CB}^2}{BC}${eq(d(b1.vCB) ** 2 / 280, 1)},\\quad a_C^{\\,n}=\\frac{v_C^2}{CD}${eq(d(b1.vC) ** 2 / 150, 1)}\\;\\Rightarrow\\;a_C${eq(d(b1.aC), 1)}\\ \\mathrm{mm/s^2}`)], ket: "Vẽ càng to, đo càng chính xác. Chọn $pb$ khoảng 50 mm." },
        { ten: "Bài 2.2. Tay quay con trượt", loai: "Vận tốc và gia tốc", hinh: "2.30", de: "AB = 90 mm, BC = 290 mm, AB nghiêng 125° so với chiều trượt sang phải. Tay quay quay đều $\\omega=2$ rad/s cùng chiều kim đồng hồ.",
          cau: [c("$v_B$", "mm/s", 180, 0, "B quay quanh A.", "v_B=2\\cdot90=180\\ \\mathrm{mm/s}"), c("$v_C$", "mm/s", d(b2.vC), 1, "Từ b kẻ vuông góc BC, từ p kẻ ngang. " + kv, `v_C${eq(d(b2.vC), 1)}\\ \\mathrm{mm/s}`), c("$a_B$", "mm/s²", 360, 0, "Quay đều nên chỉ có gia tốc pháp.", "a_B=2^2\\cdot90=360\\ \\mathrm{mm/s^2}", [[180, "Em quên bình phương $\\omega$."]]), c("$a_C$", "mm/s²", d(b2.aC), 1, "Từ $n_{CB}$ kẻ vuông góc BC, từ π kẻ ngang.", `a_{CB}^{\\,n}=\\frac{v_{CB}^2}{BC}=\\frac{${s(d(b2.vCB), 1)}^2}{290}${eq(d(b2.vCB) ** 2 / 290, 1)}\\;\\Rightarrow\\;a_C${eq(d(b2.aC), 1)}\\ \\mathrm{mm/s^2}`)], ket: "Con trượt chỉ chạy ngang nên $\\vec v_C$ và $\\vec a_C$ luôn nằm ngang." },
        { ten: "Bài 2.3. Culit", loai: "Có khớp trượt", hinh: "2.31", de: "OA = 150 mm, nghiêng 57° so với phương ngang. Gối B cách O 146 mm sang phải và 130 mm xuống dưới. Tay quay quay đều $\\omega=2$ rad/s cùng chiều kim đồng hồ.",
          cau: [c("$v_{A1}$", "mm/s", 300, 0, "A quay quanh O.", "v_{A1}=2\\cdot150=300\\ \\mathrm{mm/s}"), c("$v_{A3}$", "mm/s", d(b3.v3), 1, "Từ $a_2$ kẻ song song AB, từ p kẻ vuông góc AB.", `v_{A3}${eq(d(b3.v3), 1)}\\ \\mathrm{mm/s}`), c("$\\omega_3$", "rad/s", a(b3.w3), 3, "Khâu 3 quay quanh B, bán kính là AB.", `AB${eq(b3.l, 1)}\\ \\mathrm{mm},\\quad\\omega_3=\\frac{${s(d(b3.v3), 1)}}{${s(b3.l, 1)}}${eq(a(b3.w3), 3)}\\ \\mathrm{rad/s}`), c("$a^{K}$, gia tốc Côriôlit", "mm/s²", d(b3.aK), 0, "Có trượt trên thanh đang quay thì có gia tốc Côriôlit.", `a^{K}=2\\,\\omega_3\\,v_{A3A2}=2\\cdot ${s(a(b3.w3), 3)}\\cdot ${s(d(b3.vr), 1)}${eq(d(b3.aK), 0)}\\ \\mathrm{mm/s^2}`, [[d(b3.aK) / 2, "Em quên số 2 trong công thức Côriôlit."], [4 * d(b3.vr), "Em dùng ω = 2 rad/s của tay quay. Côriôlit dùng $\\omega_3$ của thanh 3 mà con trượt chạy trên đó."]])], ket: "Trượt thì song song, quay thì vuông góc." },
        { ten: "Bài 2.4. Sàng lắc", loai: "Vị trí đặc biệt", hinh: "2.32", de: "OA = 60 mm, AB = 170 mm, BC = CD = 55 mm, CE = 140 mm. E trượt ngang trên đường đi qua gối D. Lúc này OA và BD thẳng đứng, AB nằm ngang. Tay quay OA quay đều $\\omega=2$ rad/s.",
          cau: [W, L2, c("$v_C$", "mm/s", d(sang.vCg), 0, "Lúc này $\\vec v_A$ nằm ngang, dọc theo AB, nên $v_B=v_A=120$. C ở giữa BD nên bằng một nửa.", "v_B=2\\cdot60=120,\\quad v_C=\\frac{CD}{BD}v_B=60\\ \\mathrm{mm/s}", [[120, "Đó là $v_B$. C ở giữa BD nên chỉ bằng một nửa."]]), c("$v_E$", "mm/s", d(sang.vE), 0, "$\\vec v_C$ nằm ngang đúng phương trượt của E nên $v_{EC}=0$.", "v_E=v_C=60\\ \\mathrm{mm/s}"), c("$a_C$", "mm/s²", d(sang.aCg), 1, "$\\vec a_A$ thẳng đứng và khâu AB không quay ở lúc này, nên $a_B$ chỉ có phần pháp.", "a_B=\\frac{v_B^2}{BD}=\\frac{120^2}{110}\\approx 130{,}9,\\quad a_C=\\frac{a_B}{2}\\approx 65{,}5\\ \\mathrm{mm/s^2}"), c("$a_E$", "mm/s²", d(sang.aE), 1, "$v_{EC}=0$ nên $a_{EC}^{\\,n}=0$. Từ c kẻ vuông góc CE, từ π kẻ ngang.", `a_E${eq(d(sang.aE), 1)}\\ \\mathrm{mm/s^2}`)], ket: "Vận tốc bằng nhau không có nghĩa gia tốc bằng nhau." },
        { ten: "Bài 2.5. Hai con trượt nối tiếp", loai: "Có đáp số giáo trình", hinh: "2.33", de: "Tay quay AB quay đều $\\omega=\\dfrac{10\\pi}{3}$ rad/s. AB = 100 mm, BC = 300 mm, CD = DE = 200 mm, EF = 250 mm. Các khoảng cách khác ghi trên hình.",
          cau: [W, L2, c("$v_B$", "m/s", d(b5.vB) / 1e3, 3, "B quay quanh A.", "v_B=\\frac{10\\pi}{3}\\cdot0{,}1\\approx 1{,}047\\ \\mathrm{m/s}", [[1047.2, "Đơn vị câu này là m/s."]]), c("$v_F$", "m/s", d(b5.vF) / 1e3, 3, "Tìm $v_C$ trên khâu CDE. D ở giữa nên $\\vec v_E=-\\vec v_C$. Từ e kẻ vuông góc EF, từ p kẻ ngang.", `v_C=v_E${eq(d(b5.vC) / 1e3, 3)},\\quad v_F${eq(d(b5.vF) / 1e3, 2)}\\ \\mathrm{m/s}`, [[1239, "Đơn vị câu này là m/s."]], [[1.26, "Đúng. Giáo trình đo trên hình vẽ được 1,26; tính chính xác là 1,24."]])], ket: "C và E ở hai đầu, D ở giữa: chạy ngược chiều nhau." },
        { ten: "Bài 2.6. Tay quay dẫn thanh lắc", loai: "Có đáp số giáo trình", hinh: "2.34", de: "Tay quay AB quay đều $\\omega=5\\pi$ rad/s. AB = 150 mm, BC = 450 mm, CE = 300 mm, DE = 150 mm, EF = 350 mm. C cao hơn A 37,5 mm.",
          cau: [W, L2, c("$v_F$", "mm/s", d(b6.vF), 0, "Tìm $v_C$, rồi $v_E=\\dfrac{DE}{DC}v_C=\\dfrac{v_C}{3}$. Từ e kẻ vuông góc EF, từ p kẻ ngang.", `v_B=5\\pi\\cdot150\\approx 2\\,356,\\quad v_C${eq(d(b6.vC), 0)},\\quad v_F${eq(d(b6.vF), 0)}\\ \\mathrm{mm/s}`), c("$\\omega_{CD}$", "rad/s", a(b6.w3), 2, "Khâu CD quay quanh D, bán kính CD = 450 mm.", `\\omega_{CD}=\\frac{${s(d(b6.vC), 0)}}{450}${eq(a(b6.w3), 2)}\\ \\mathrm{rad/s}`, [], [[3.5, "Đúng. Giáo trình đo trên hình vẽ được 3,5; tính chính xác là 3,39."]])], ket: "Đáp số giáo trình là số đo bằng thước nên lệch vài phần trăm." },
        { ten: "Bài làm thêm. Máy bào ngang", loai: "Từ phần trắc nghiệm", hinh: "bao", de: "AB = 110 mm, AC = 290 mm, CD = 600 mm, DE = 200 mm, a = 610 mm, $\\omega=2$ rad/s, AB nghiêng 22°. Tính vận tốc đầu bào E.",
          cau: [c("$v_{B2}$", "mm/s", 220, 0, "B quay quanh A.", "v_B=2\\cdot110=220\\ \\mathrm{mm/s}"), c("$v_{B3}$", "mm/s", d(bao.v3), 1, "Từ $b_2$ kẻ song song CD, từ p kẻ vuông góc CD.", `v_{B3}${eq(d(bao.v3), 1)}\\ \\mathrm{mm/s}`), c("$v_D$", "mm/s", d(bao.vD), 1, "B₃ và D cùng thuộc thanh lắc nên tỉ lệ với khoảng cách tới C.", `v_D=v_{B3}\\frac{CD}{CB}${eq(d(bao.v3), 1)}\\cdot\\frac{600}{${s(bao.l, 1)}}${eq(d(bao.vD), 1)}\\ \\mathrm{mm/s}`), c("$v_E$", "mm/s", d(bao.vE), 1, "Từ d kẻ vuông góc DE, từ p kẻ ngang.", `v_E${eq(d(bao.vE), 1)}\\ \\mathrm{mm/s}`)], ket: "Ở vị trí này, đầu bào chạy nhanh hơn tay quay vì thanh lắc phóng đại chuyển động." },
      ];
    })(),
    tn: String.raw`? {tq} Chuyển động của khâu 1, 2 và 3 lần lượt là gì?
- Song phẳng, quay và tịnh tiến | Khâu 1 nối giá bằng khớp quay nên nó quay.
+ Quay, song phẳng và tịnh tiến | Tay quay quay, thanh truyền vừa đi vừa quay, con trượt chạy thẳng.
- Tịnh tiến, song phẳng và quay | Đảo ngược khâu 1 và 3.
- Tất cả các đáp án đều sai | Có một đáp án đúng.
? {tq} Quỹ đạo của điểm B là gì?
+ Đường tròn | B cách A một đoạn không đổi.
- Đường thẳng | Đó là điểm C.
- Đường elip | Điểm giữa thanh truyền vẽ hình gần giống trứng, không phải B.
- Tất cả các đáp án đều sai | Có một đáp án đúng.
? {bk} Chuyển động của khâu 2 và khâu 3 lần lượt là gì?
+ Song phẳng – quay | Khâu 3 nối giá tại D nên quay quanh D.
- Quay – tịnh tiến | Khâu 2 không nối với giá nên không quay quanh điểm cố định.
- Song phẳng – tịnh tiến | Không có khớp trượt nào.
- Tất cả các đáp án đều sai | Có một đáp án đúng.
? {bk} Điểm C chuyển động trên đường nào?
+ Đường tròn tâm D | C cách D một đoạn không đổi. Khâu 3 chỉ lắc nên C đi trên một cung của đường tròn này.
- Đường thẳng | Không có khớp trượt tại C.
- Đường elip | Khoảng cách tới D không đổi nên là đường tròn.
- Tất cả các đáp án đều sai | Có một đáp án đúng.
? {cu} Tính chất chuyển động của khâu 1, 2 và 3 lần lượt là gì?
- Song phẳng, quay và tịnh tiến | Khâu 1 nối giá tại A nên quay.
- Quay, song phẳng và tịnh tiến | Khâu 3 nối giá bằng khớp quay C.
+ Quay, song phẳng và quay | Khâu 1 quay quanh A, khâu 3 lắc quanh C.
- Tất cả các đáp án đều sai | Có một đáp án đúng.
? {cu} Quỹ đạo của điểm B trên khâu 1 là gì?
+ Đường tròn | Khâu 1 quay quanh A.
- Đường thẳng | So với thanh 3 thì con trượt đi thẳng, nhưng so với giá thì B đi tròn.
- Đường elip | Khoảng cách AB không đổi.
- Tất cả các đáp án đều sai | Có một đáp án đúng.
? {bao} Máy bào ngang có mấy khớp quay?
- 4 | Đếm lại: A, B, C, D, E.
+ 5 | A, B, C, D, E.
- 6 | Dư một khớp.
- 7 | Đó là tổng số khớp loại 5.
? {bao} Máy bào ngang có mấy khớp trượt?
- 0 | Có con trượt B và đầu bào E.
- 1 | Còn một khớp nữa.
+ 2 | Con trượt B trên thanh CD và đầu bào E trên giá.
- 3 | Dư một.
? {bao} Máy bào ngang có mấy khớp loại 5?
- 4 | Cộng cả khớp quay và khớp trượt.
- 5 | Đó mới là số khớp quay.
- 6 | Thiếu một.
+ 7 | 5 khớp quay và 2 khớp trượt.
? {bao} Bậc tự do của máy bào ngang?
- 0 | Máy vẫn chạy được.
+ 1 | 3·5 − 2·7 = 1.
- 2 | Tính lại.
- 3 | Tính lại.
? {bao} Quỹ đạo của điểm D nằm trên đường nào?
- Đường tròn tâm A | Đó là điểm B.
- Đoạn thẳng ngang | Đó là điểm E.
- Đoạn thẳng đứng | Không có khớp trượt đứng.
+ Đường tròn tâm C | Thanh CD quay quanh C.
? {bao} Quỹ đạo của điểm E?
- Hình tròn | E không quay quanh điểm cố định nào.
+ Đoạn thẳng | E nằm trên đầu bào chạy ngang.
- Hình elip | E bị giữ trên đường ngang.
- Tất cả đều sai | Có một đáp án đúng.
? {bao} Khâu DE chuyển động thế nào?
- Quay | Không đầu nào của DE nối với giá.
+ Song phẳng | Vừa đi vừa quay.
- Tịnh tiến | Góc nghiêng của DE thay đổi.
- Tất cả đều sai | Có một đáp án đúng.
? {bao} Khâu gắn dao bào chuyển động thế nào?
- Quay | Dao không quay.
- Song phẳng | Dao không đổi hướng.
+ Tịnh tiến | Chạy thẳng qua lại.
- Tất cả đều sai | Có một đáp án đúng.
? {bao} AB = 110 mm, ω = 2 rad/s. Vẽ $pb_1$ dài 110 mm thì tỉ lệ xích họa đồ là bao nhiêu?
- 1 | Đó là khi chọn $pb_1=220$ mm.
+ 2 | v = 2·110 = 220 mm/s, chia cho 110 được 2.
- 3 | Tính lại 220 : 110.
- 4 | Tính lại 220 : 110.
? {bao} Trên họa đồ, vectơ vận tốc của điểm B trên khâu 1 có phương nào?
- Song song với AB | Quay thì vuông góc bán kính.
+ Vuông góc với AB | B quay quanh A.
- Song song với CD | Đó là vận tốc trượt của con trượt trên thanh.
- Vuông góc với CD | Đó là vận tốc của B₃.
? {bao} Máy bào ngang xếp loại mấy và tách được những nhóm nào?
+ Loại 2, hai nhóm Atxua loại 2 | Nhóm (DE, đầu bào) và nhóm (con trượt, thanh CD).
- Loại 2, một nhóm Atxua loại 2 | Có 4 khâu ngoài khâu dẫn nên phải có hai nhóm.
- Loại 3, hai nhóm loại 3 | Mỗi nhóm loại 3 có tới 4 khâu.
- Loại 3, một nhóm loại 2 và một nhóm loại 3 | Không đủ số khâu.
? {hdbao} Họa đồ vận tốc của máy bào ngang (tay quay quay ngược chiều kim đồng hồ) vẽ thế này đúng hay sai?
+ Đúng | $pb_1\perp AB$, $b_2b_3\parallel CD$, $pb_3$ và $pd\perp CD$, $de\perp DE$, $pe$ nằm ngang.
- Sai | Em kiểm tra lại phương của từng vectơ theo lời giải.
? {dap} Cơ cấu dập đứng có mấy khớp quay?
- 4 | Tại C có ba khâu.
- 5 | Tại C có ba khâu 2, 3, 4 nên đếm 2 khớp.
+ 6 | A, B, D, E và 2 khớp tại C.
- 7 | Đó là tổng cả khớp trượt.
? {dap} Quỹ đạo của điểm C nằm trên đường nào?
- Đường tròn tâm A | Đó là điểm B.
+ Đường tròn tâm D | Khâu 3 quay quanh D.
- Đường thẳng đứng | Đó là điểm E.
- Tất cả đều sai | Có một đáp án đúng.
? {dap} Khâu 4 chuyển động thế nào?
- Quay | Không nối với giá.
+ Song phẳng | Hai đầu C và E đi hai đường khác nhau.
- Tịnh tiến | Góc nghiêng thay đổi.
- Tất cả đều sai | Có một đáp án đúng.
? {dap} AB = 100 mm, ω = 4 rad/s. Vẽ $pb$ dài 50 mm thì tỉ lệ xích là bao nhiêu?
- 2 | Tính lại 400 : 50.
- 4 | Đó là ω.
- 6 | Tính lại 400 : 50.
+ 8 | v = 4·100 = 400 mm/s; 400 : 50 = 8.
? {hddap} Họa đồ vận tốc của cơ cấu dập đứng (tay quay quay ngược chiều kim đồng hồ) vẽ thế này đúng hay sai?
+ Đúng | $pb\perp AB$, $bc\perp BC$, $pc\perp CD$, $ce\perp CE$, $pe$ thẳng đứng.
- Sai | Em kiểm tra lại phương của từng vectơ theo lời giải.`,
    tra: {
      ct: String.raw`Vận tốc điểm quay | v=\omega\cdot R | mm/s
Đổi vòng/phút sang rad/s | \omega=\frac{\pi n}{30} | rad/s
Khâu song phẳng | \vec v_C=\vec v_B+\vec v_{CB},\;\vec v_{CB}\perp BC | mm/s
Hai khâu trượt nhau | \vec v_{B3}=\vec v_{B2}+\vec v_{B3B2},\;\vec v_{B3B2}\parallel\text{phương trượt} | mm/s
Tỉ lệ xích họa đồ vận tốc | \mu_v=\frac{v}{\text{độ dài vẽ}} | (mm/s)/mm
Gia tốc pháp | a^{n}=\omega^2R=\frac{v^2}{R} | mm/s², hướng về tâm
Gia tốc tiếp | a^{t}=\varepsilon R | mm/s², vuông góc bán kính
Gia tốc Côriôlit | a^{K}=2\,\omega_{\text{thanh}}\,v_{\text{trượt}} | mm/s²; $\omega$ của thanh mà con trượt chạy trên đó`,
      them: String.raw`## Phương của từng vectơ

| Trường hợp | Phương |
| Điểm quay quanh gối cố định | vuông góc bán kính |
| Vận tốc tương đối trên một thanh | vuông góc thanh |
| Vận tốc trượt của con trượt | song song thanh |
| Điểm trên con trượt gắn giá | theo rãnh trượt |

## Thứ tự làm bài

1. Tính vận tốc điểm nối với khâu dẫn: $v=\omega R$.
2. Chọn độ dài $pb$, tính $\mu_v$.
3. Viết phương trình vectơ, gạch chân vectơ đã biết phương.
4. Kẻ hai đường, lấy giao điểm.
5. Đo, nhân $\mu_v$.
6. Cần gia tốc thì tính các gia tốc pháp từ họa đồ vận tốc rồi vẽ tiếp.`,
      loi: `Vẽ vận tốc dọc theo tay quay | Điểm quay thì vận tốc luôn vuông góc bán kính.
Quên đổi vòng/phút | Công thức v = ωR cần rad/s.
Nhầm chỗ quay với chỗ trượt | Quay quanh nhau thì vuông góc, trượt lên nhau thì song song.
Quên nhân tỉ lệ xích | Số đo bằng thước là mm, chưa phải vận tốc.
Vẽ gia tốc trước vận tốc | Gia tốc pháp cần có vận tốc trước.
Quên gia tốc Côriôlit | Có con trượt chạy trên thanh đang quay thì phải có.`,
    },
  });
}
