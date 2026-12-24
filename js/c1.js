/* Chương 1. Cấu tạo cơ cấu */
"use strict";
{
  const { soTex: s } = Web, PI = Math.PI, D = PI / 180;
  const an = (f, w, h, r, x) => ["hinh/c1/" + f + ".webp", w, h, r, x];
  const so = (V, x, y, n, o) => V.T(x, y, n, { c: V.M.gia, b: 1, ...o });
  const ten = (V, ...a) => a.map(([x, y, n]) => V.T(x, y, n, { i: 1 })).join("");
  const kh = (V, ...p) => p.map(q => V.kq(...q)).join("");
  // mũi tên chiều quay: màu vận tốc
  const quay = (V, x, y, r, a, b, m, o = {}) => V.quay(x, y, r, a, b, m, { s: V.M.vt, m: m.vt, ...o });
  // Các lược đồ dùng nhiều lần; trả về chuỗi vẽ trong hệ trục của khung
  const bonkhau = (V, m, x = 0, y = 0) => { const A = [x + 50, y + 130], B = [x + 95, y + 40], Cc = [x + 210, y + 62], E = [x + 200, y + 130]; return V.th([A, B, Cc, E]) + V.gd(...A) + V.gd(...E) + V.L(`M${A[0] + 12} ${y + 130}H${E[0] - 12}`, { w: 1.6 }) + V.G(x + 125, y + 131, 0, V.gachgia(34)) + kh(V, B, Cc) + quay(V, ...A, 30, -2.0, -.35, m) + ten(V, [x + 34, y + 126, "A"], [x + 88, y + 28, "B"], [x + 222, y + 54, "C"], [x + 220, y + 126, "D"]) + so(V, x + 58, y + 84, 1) + so(V, x + 152, y + 42, 2) + so(V, x + 217, y + 100, 3) + so(V, x + 125, y + 122, 4); };
  const conTruot = (V, m, x = 0, y = 0) => { const A = [x + 45, y + 130], B = [x + 90, y + 40], Cc = [x + 215, y + 130]; return V.th([A, B, Cc]) + V.ct(...Cc, 0, { g: 1, k: 1, d: 88 }) + V.gd(...A) + kh(V, B) + quay(V, ...A, 30, -2.0, -.35, m) + ten(V, [x + 28, y + 126, "A"], [x + 84, y + 28, "B"], [x + 240, y + 104, "C"]) + so(V, x + 54, y + 84, 1) + so(V, x + 160, y + 76, 2) + so(V, x + 190, y + 164, 3) + so(V, x + 246, y + 164, 4); };
  /* Máy bào xọc. Hình học tính đúng ở mọi góc (tọa độ màn hình, y hướng xuống, gốc tại O):
     tay quay 1: OA = r quay quanh O · con trượt 2 ở chốt A trượt dọc culit 3 · culit 3 quay quanh gối B, đầu kia là C (BC = L3c)
     thanh 4: CD = L4 không đổi · đầu bào 5 thẳng đứng trên đường x = X5, trượt trong dẫn hướng cố định E (tâm Ey, nửa dài Eh).
     Kích thước chọn để: CD luôn với tới đường trượt (h > 0), thanh 5 luôn nằm trong dẫn hướng E, con trượt 2 không chạm gối B. */
  const XO = { r: 42, B: [-64, 0], L3a: 124, L3c: 42, X5: -160, L4: 70, tren: 10, Lr: 128, Ey: 34, Eh: 17, sw: 12, sh: 8 };
  const xocVT = th => {
    const A = [XO.r * Math.cos(th), XO.r * Math.sin(th)], d = [A[0] - XO.B[0], A[1] - XO.B[1]], l = Math.hypot(d[0], d[1]), u = [d[0] / l, d[1] / l];
    const C = [XO.B[0] - XO.L3c * u[0], XO.B[1] - XO.L3c * u[1]], h = XO.L4 ** 2 - (C[0] - XO.X5) ** 2;
    return { O: [0, 0], A, B: XO.B, C, D: [XO.X5, C[1] - Math.sqrt(h)], u, l, h, R3: [XO.B[0] + XO.L3a * u[0], XO.B[1] + XO.L3a * u[1]] };
  };
  // Khoảng hở giữa hộp chữ và các nét (đoạn [p, q, nửa bề dày], hình tròn [tâm, r], chữ nhật xoay [tâm, nửa dài, nửa rộng, góc]); âm là chạm
  const ho = (x, y, n, ne) => {
    const w = n * 4.8 + .5, h = [x - w, y - 10.4, x + w, y + 2.8]; let m = 1e9;
    for (let i = 0; i <= 6; i++) for (let j = 0; j <= 4; j++) {
      const p = [h[0] + (h[2] - h[0]) * i / 6, h[1] + (h[3] - h[1]) * j / 4];
      for (const [a, b, k] of ne.d) { const v = [b[0] - a[0], b[1] - a[1]], z = [p[0] - a[0], p[1] - a[1]], t = Math.max(0, Math.min(1, (v[0] * z[0] + v[1] * z[1]) / (v[0] ** 2 + v[1] ** 2 || 1))); m = Math.min(m, Math.hypot(z[0] - t * v[0], z[1] - t * v[1]) - k); }
      for (const [c, r] of ne.c) m = Math.min(m, Math.hypot(p[0] - c[0], p[1] - c[1]) - r);
      for (const [c, a, b, g] of ne.r) { const dx = p[0] - c[0], dy = p[1] - c[1], lx = Math.abs(dx * Math.cos(g) + dy * Math.sin(g)) - a, ly = Math.abs(-dx * Math.sin(g) + dy * Math.cos(g)) - b; m = Math.min(m, lx > 0 || ly > 0 ? Math.hypot(Math.max(lx, 0), Math.max(ly, 0)) : Math.max(lx, ly)); }
    }
    return m;
  };
  /* Nhãn số 1 của tay quay OA: theo góc φ = góc OA (độ, chiều như tọa độ màn hình), nhãn đặt cách O một đoạn ρ, lệch góc δ so với hướng OA.
     Các điểm [φ, δ, ρ] tìm bằng quét 0–360° (bước 0,25°) để nhãn không chạm tay quay, culit, con trượt, giá, khớp và các nhãn khác.
     Hai đoạn N1a, N1b nối nhau ở 183–187° và 333–337°: nhãn chuyển chỗ ở giữa đoạn nối (185°, 335°), luôn chỉ có một nhãn. Trả về [[δ, ρ, độ đậm]]. */
  const N1a = [[345, 35, 26], [337, 30, 26], [305, 35, 22], [273, 50, 18], [233, 90, 18], [209, 70, 18], [201, 70, 18], [193, 110, 20], [181, 200, 28]];
  const N1b = [[187, 70, 28], [179, 75, 18], [171, 85, 18], [163, 85, 20], [155, 60, 18], [123, 85, 18], [99, 110, 18], [91, 150, 20], [83, 220, 20], [75, 260, 18], [27, 295, 18], [19, 265, 18], [3, 265, 18], [-13, 285, 20], [-33, 290, 28]];
  const noi = (K, f) => { for (let i = 0; i < K.length - 1; i++) { const a = K[i], b = K[i + 1]; if (f <= a[0] && f >= b[0]) { const t = (a[0] - f) / (a[0] - b[0]); return [a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; } } return null; };
  const nhan1 = th => {
    const f = ((th / D) % 360 + 360) % 360, a = noi(N1a, f), b = noi(N1b, f) || noi(N1b, f - 360), kq = [];
    const wa = !a ? 0 : !b ? 1 : Math.max(0, Math.min(1, f > 300 ? (337 - f) / 4 : (f - 183) / 4));
    if (a && (wa >= .5 || !b)) kq.push([...a, 1]); else if (b) kq.push([...b, 1]); return kq;
  };
  /* o.th góc tay quay (rad) · o.tach: 0 cơ cấu nguyên, 1 tách nhóm (4, 5), 2 tách tiếp nhóm (2, 3) · o.mo: nhãn mờ dần khi có khâu chạy qua
     o.x, o.y: vị trí O trên khung · o.kchu: không ghi chữ */
  const xoc = (V, m, o = {}) => {
    const { M, T } = V, th0 = o.th ?? -PI / 4, q = xocVT(th0), t = o.tach || 0, X = o.x ?? 250, Y = o.y ?? 100;
    const d1 = t > 1 ? [22, 30] : [0, 0], d23 = t > 1 ? [0, -26] : [0, 0], d45 = t ? [-24, 20] : [0, 0];
    const P = (p, d) => [X + p[0] + d[0], Y + p[1] + d[1]], g = Math.atan2(q.u[1], q.u[0]), m1 = M.dan, m3 = M.tg, m5 = M.bd;
    const A1 = P(q.A, d1), A2 = P(q.A, d23), B2 = P(q.B, d23), C3 = P(q.C, d23), R3 = P(q.R3, d23), C4 = P(q.C, d45), D = P(q.D, d45), O = P(q.O, d1);
    const r5 = [P([XO.X5, q.D[1] - XO.tren], d45), P([XO.X5, q.D[1] + XO.Lr], d45)], E = P([XO.X5, XO.Ey], t ? d45 : [0, 0]);
    let s = V.th([C3, R3], { s: m3 }) + V.th([C4, D], { s: m5 }) + V.th(r5, { s: m5 });
    // dẫn hướng E: hai đường dẫn hai bên thanh 5; khi đã tách thì không gạch giá (khớp chờ nối với giá)
    s += V.L(`M${V.f(E[0] - 7)} ${V.f(E[1] - XO.Eh)}V${V.f(E[1] + XO.Eh)}M${V.f(E[0] + 7)} ${V.f(E[1] - XO.Eh)}V${V.f(E[1] + XO.Eh)}`, { w: 2 }) + (t ? "" : V.G(E[0] - 7, E[1], 90, V.gachgia(34)) + V.G(E[0] + 7, E[1], -90, V.gachgia(34)));
    s += (t > 1 ? V.kq(...B2) : V.gd(...B2)) + V.gd(...O) + V.th([O, A1], { s: m1 }) + (t > 1 ? V.kq(...A1) : "");
    s += V.G(...A2, g / D, V.R(-XO.sw, -XO.sh, 2 * XO.sw, 2 * XO.sh, { f: "#fff", s: m3, w: 2 }) + V.C(0, 0, 5, { f: "#fff", w: 2 }));
    s += V.kq(...C3) + (t ? V.kq(...C4) : "") + V.kq(...D) + (o.mo ? "" : quay(V, ...O, 24, -2.5, -4.1, m, { s: M.vt, m: m.vt }));
    if (o.kchu) return s;
    // vật cản để xét nhãn có bị khâu chạy qua không (chỉ dùng khi cơ cấu đang chạy)
    const ne = { d: [[O, A1, 1.7], [C3, R3, 1.7], [C4, D, 1.7], [...r5, 1.7]], c: [O, A1, B2, C3, D].map(c => [c, 6]), r: [[A2, XO.sw + 1, XO.sh + 1, g], [[O[0] - 3, O[1] + 16], 18, 12, 0], [[B2[0] - 3, B2[1] + 16], 18, 12, 0], [E, 17, XO.Eh + 1, 0]] };
    const xoay = (c, e, a, b) => [c[0] + a * e[0] - b * e[1], c[1] + a * e[1] + b * e[0]], e1 = [q.A[0] / XO.r, q.A[1] / XO.r], e4 = [(q.D[0] - q.C[0]) / XO.L4, (q.D[1] - q.C[1]) / XO.L4];
    // p là tâm nhãn; chữ đặt chân dòng thấp hơn tâm 5 đơn vị
    const nh = (p, chu, c, so, kem = "") => { const n = String(chu).length, op = o.mo ? Math.max(0, Math.min(1, (ho(p[0], p[1] + 5, n, ne) - .8) / 1.5)) : 1; if (op < .02) return ""; ne.r.push([[p[0], p[1] + 1.2], n * 4.8 + .5, 6.6, 0]); return `<g${op < 1 ? ` opacity="${op.toFixed(2)}"` : ""}>${kem}${so ? T(p[0], p[1] + 5, chu, { c, b: 1 }) : T(p[0], p[1] + 5, chu, { i: 1 })}</g>`; };
    const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    s += nh([B2[0], B2[1] - 18], "B") + nh([E[0] - 26, E[1]], "E") + nh([D[0] - 14, D[1]], "D") + nh(xoay(C3, q.u, 0, 16), "C") + (t ? nh(xoay(C4, e4, 0, -16), "C") : "");
    s += nh(xoay(B2, q.u, -30, -14), 3, m3, 1) + nh(xoay(mid(C4, D), e4, -4, -12), 4, m5, 1) + nh([D[0] - 14, D[1] + 120], 5, m5, 1);
    // số 1 đặt cạnh tay quay, không đè lên nét (vị trí theo góc quay, xem nhan1); khi xa tay quay thì có đường dẫn chú thích.
    // Các nhãn gần tay quay: khi cơ cấu chạy, culit 3 quét qua vùng quanh O nên các nhãn này mờ đi lúc có khâu đi ngang, không đè lên nét
    s += nhan1(th0).map(([dl, rh, w]) => {
      const g = th0 + dl * PI / 180, p = [O[0] + rh * Math.cos(g), O[1] + rh * Math.sin(g)], z = [p[0] - O[0], p[1] - O[1]], a = z[0] * e1[0] + z[1] * e1[1], ng = Math.abs(z[0] * e1[1] - z[1] * e1[0]);
      let dan = "", P0, P1;
      if (a > 9 && a < 33 && ng > 18) { P0 = [O[0] + a * e1[0], O[1] + a * e1[1]]; const k = (ng - 8) / ng; P1 = [P0[0] + (p[0] - P0[0]) * k, P0[1] + (p[1] + 1.2 - P0[1]) * k]; dan = V.L(`M${V.S(P0)}L${V.S(P1)}`, { s: M.ink, w: 1 }); }
      const x = nh(p, 1, m1, 1, dan); if (x && P0) ne.d.push([P0, P1, .6]);   // đường dẫn là vật cản cho các nhãn ghi sau
      return x && w < 1 ? `<g opacity="${w.toFixed(2)}">${x}</g>` : x;
    }).join("");
    s += nh(xoay(A2, q.u, 22, -14), 2, m3, 1) + nh(xoay(A2, q.u, 22, 14), "A") + nh([O[0] + 26, O[1] + 18], "O") + (t > 1 ? nh(xoay(A1, e1, 16, 0), "A") : "");
    return s;
  };
  // Cơ cấu năm khâu hai khâu dẫn (bước 4): α là góc khâu 1 tại A, β là góc khâu 4 tại E; Cc = null khi hai khâu 2, 3 không nối được
  const nam = v => { const A = [80, 190], E = [270, 190], a = -v.a * D, B = [A[0] + 66 * Math.cos(a), A[1] + 66 * Math.sin(a)], Dd = [E[0] - 66 * Math.cos(v.b * D), E[1] - 66 * Math.sin(v.b * D)]; return { A, B, Dd, E, Cc: Ve.giao(B, 126, Dd, 126, -1) }; };
  // Khung máy bào xọc cho mô phỏng và giáo trình: u = 0 cơ cấu nguyên vẹn, 1 tách nhóm (4, 5), 2 tách tiếp nhóm (2, 3)
  const xocHinh = (V, m, u, th, mo) => xoc(V, m, { th, tach: u, mo }) + (u ? V.T(10, 18, "Sơ đồ tách nhóm (phân tích cấu trúc)", { a: "start", c: V.M.phu }) + V.T(110, 244, "nhóm (4, 5)", { c: V.M.bd, b: 1 }) + (u > 1 ? V.T(140, 40, "nhóm (2, 3)", { c: V.M.tg, b: 1 }) + V.T(272, 180, "khâu dẫn 1", { c: V.M.dan, b: 1 }) : V.T(250, 200, "phần còn lại vẫn là cơ cấu", { c: V.M.phu })) : "");
  // Bàn ép: B gối tay đòn, A, C, D gối, E, F
  const ep = (V, m, x = 0) => { const p = (a, b) => [x + a, b], B = p(210, 214), A = p(236, 134), Cc = p(70, 134), Dd = p(104, 214), E = p(112, 74), T2 = p(270, 34); return V.th([B, A, T2]) + V.R(T2[0] - 7, 10, 14, 30, { f: m.cam, r: 5 }).replace("<rect", `<rect transform="rotate(20 ${T2[0]} 34)"`) + V.th([A, Cc]) + V.th([Cc, Dd]) + V.th([Cc, E]) + V.th([E, p(112, 8)]) + V.ct(...p(112, 34), 90, { g: 1, w: 30, h: 14, d: 30 }) + V.gd(...B) + V.gd(...Dd) + kh(V, A, Cc, E) + ten(V, [x + 192, 212, "B"], [x + 252, 142, "A"], [x + 54, 138, "C"], [x + 86, 212, "D"], [x + 128, 80, "E"], [x + 140, 38, "F"]) + so(V, x + 236, 182, 1) + so(V, x + 160, 126, 2) + so(V, x + 100, 176, 3) + so(V, x + 80, 100, 4) + so(V, x + 126, 60, 5); };
  // Máy nén hai pittông; số của con trượt C ghi bên trái con trượt (thanh CB đã mang số 2)
  const nen = (V, m, x = 0, y = 0, dan = 3) => { const p = (a, b) => [x + a, y + b], O = p(280, 40), A = p(236, 92), B = p(172, 76), Cc = p(50, 50), Dd = p(140, 150); return V.th([Cc, B, A]) + V.th([A, O]) + V.th([B, Dd]) + V.th([Dd, p(140, 205)]) + V.ct(...Cc, 0, { g: 1, k: 1 }) + V.ct(...Dd, 90, { g: 1, k: 1 }) + V.gd(...O, -90) + kh(V, A, B) + ten(V, [x + 50, y + 26, "C"], [x + 178, y + 64, "B"], [x + 246, y + 110, "A"], [x + 276, y + 24, "O"], [x + 100, y + 154, "D"]) + so(V, x + 21, y + 55, dan === 1 ? 3 : 1) + so(V, x + 112, y + 54, 2) + so(V, x + 272, y + 86, dan === 1 ? 1 : 3) + so(V, x + 146, y + 112, 4) + so(V, x + 178, y + 154, 5) + (dan === 1 ? quay(V, ...O, 30, 2.9, 1.6, m) : V.L(`M${x + 34} ${y + 92}h34`, { s: V.M.vt, w: 2.4, m: m.vt })); };
  // Máy bào ngang; o.thay: đã thay khớp loại 4
  const ngang = (V, m, x = 0, o = {}) => {
    const p = (a, b) => [x + a, b], A = p(56, 178), B = p(150, 128), F = p(224, 38), Dd = p(182, 226), g = V.goc(F, Dd), Cc = [F[0] + 108 * Math.cos(g), F[1] + 108 * Math.sin(g)], E = p(232, 238), O = [A[0] + 40 * Math.cos(V.goc(A, B)), A[1] + 40 * Math.sin(V.goc(A, B))], dt = o.thay ? { d: "5 4", w: 1.2, s: "#7a869a" } : { f: "#eef3fb", w: 2 };
    let r = V.C(...A, 40, dt) + V.C(...B, Math.hypot(B[0] - A[0], B[1] - A[1]) - 40, dt);
    /* Thay khớp cao (răng thân khai, góc ăn khớp 20°): khâu 2 nằm trên đường ăn khớp, qua tâm ăn khớp O (tiếp điểm hai vòng lăn),
       hai khớp quay của khâu 2 ở tâm cong của hai mặt răng, tức hai tiếp điểm N₁, N₂ của đường ăn khớp với hai vòng cơ sở.
       Bánh 1 quay cùng chiều kim đồng hồ (mũi tên) nên lực từ bánh 1 sang bánh 2 có hướng nn; AN₁ ⊥ N₁N₂, BN₂ ⊥ N₁N₂. */
    const al = 20 * D, u = [(B[0] - A[0]) / Math.hypot(B[0] - A[0], B[1] - A[1]), (B[1] - A[1]) / Math.hypot(B[0] - A[0], B[1] - A[1])], r2 = Math.hypot(B[0] - A[0], B[1] - A[1]) - 40;
    const nn = [Math.cos(al) * -u[1] + Math.sin(al) * u[0], Math.cos(al) * u[0] + Math.sin(al) * u[1]], dO = t => [O[0] + t * nn[0], O[1] + t * nn[1]];
    const P = dO(-40 * Math.sin(al)), Q = dO(r2 * Math.sin(al)), n = o.thay ? [1, 2, 3, 4, 5, 6, 7] : [1, "", 2, 3, 4, 5, 6];
    if (o.thay) r += V.C(...A, 40 * Math.cos(al), { s: V.M.phu, w: .8 }) + V.C(...B, r2 * Math.cos(al), { s: V.M.phu, w: .8 }) + V.th([A, P, Q]) + V.th([Q, B, Cc], { kin: 1, f: m.gachx });
    // sau khi thay, gối B vẽ chân hướng lên để không nằm trong tam giác của khâu 3
    r += V.th([F, Dd, E]) + V.ct(...Cc, g / D, { w: 32, h: 18, k: 1 }) + V.ct(...F, 0, { g: 2, k: 1, d: 100 }) + V.gd(...A) + V.gd(...B, o.thay ? 180 : 0) + V.gd(...E) + kh(V, Dd) + (o.thay ? kh(V, P, Q) + V.C(...O, 2.6, { f: V.M.luc, s: V.M.luc }) + V.T(O[0] - 8, O[1] + 16, "O", { i: 1, z: 12.5 }) : V.T(O[0] - 4, O[1] + 20, "O", { i: 1 }) + V.C(...O, 3.5, { f: V.M.luc, s: V.M.luc })) + quay(V, ...A, 22, -2.9, o.thay ? -1.25 : -.6, m);   // sau khi thay, mũi tên ngắn lại để không đè khâu 1
    const M2 = [(P[0] + Q[0]) / 2 + 13 * nn[1], (P[1] + Q[1]) / 2 - 13 * nn[0] + 5];
    return r + ten(V, [x + 38, 196, "A"], o.thay ? [x + 128, 124, "B"] : [x + 150, 116, "B"], [Cc[0] + 24, Cc[1] + 6, "C"], [x + 166, 234, "D"], [x + 250, 242, "E"], [x + 240, 72, "F"]) + so(V, x + 28, 228, n[0]) + (o.thay ? so(V, ...M2, 2) : "") + so(V, x + (o.thay ? 152 : 126), o.thay ? 182 : 86, n[2]) + so(V, Cc[0] - (o.thay ? 20 : 24), Cc[1] + (o.thay ? 34 : 14), n[3]) + so(V, x + 226, 98, n[4]) + so(V, x + 206, 222, n[5]) + so(V, x + 196, 26, n[6]);
  };
  // Gàu xúc
  const gau = (V, m) => { const xy = (x, y, x2, y2, t, n) => { const a = V.goc([x, y], [x2, y2]), l = Math.hypot(x2 - x, y2 - y); return V.G(x, y, a / D, V.R(8, -11, l * .52, 22, { f: "#dfe5ee" }) + V.L(`M${l * .42} 0H${l}`, { w: 3.4 }) + V.R(l * .42 - 4, -10, 7, 20, { f: V.M.ink })) + V.gd(x, y, 90, 5); }, Cc = [214, 42], Dd = [186, 130], E = [272, 152], F = [340, 172], g = [398, 64]; return xy(50, 104, ...Cc) + xy(50, 246, ...E) + V.th([Cc, Dd]) + V.th([Dd, E, F]) + V.th([Cc, g]) + V.L(`M${g[0]} ${g[1]}L${F[0]} ${F[1]}L${F[0] + 8} 196L500 200C450 170 418 120 ${g[0]} ${g[1]}Z`, { f: m.cam, w: 2 }) + V.gd(...Dd, 90) + kh(V, Cc, E, F, g) + ten(V, [58, 84, "A"], [128, 54, "B"], [214, 28, "C"], [192, 154, "D"], [286, 146, "E"], [322, 182, "F"], [398, 50, "G"], [58, 226, "I"], [153, 181, "H"]) + so(V, 90, 118, 1) + so(V, 160, 84, 2) + so(V, 212, 92, 3) + so(V, 232, 132, 4) + so(V, 304, 44, 5) + so(V, 216, 192, 6) + so(V, 86, 264, 7) + so(V, 378, 126, 8) + V.T(462, 226, "gàu xúc"); };
  // Lưỡi cày
  const cay = (V, m) => { const A = [130, 42], B = [96, 96], Cc = [140, 116], Dd = [196, 138], E = [168, 186], F = [50, 160], g = [240, 204], H = [266, 118], I = [236, 42]; return V.th([A, B]) + V.th([B, Cc, Dd], { f: "none" }) + V.th([Dd, E]) + V.th([F, E, g, [330, 226]]) + V.L("M330 226L352 230L300 262C306 246 318 234 330 226Z", { f: m.cam }) + V.th([g, H]) + V.th([H, I]) + V.th([A, [130, 8]]) + V.ct(...A, 90, { g: 1, k: 1, w: 32, h: 18 }) + V.gd(...Cc) + V.gd(...F, 180) + V.gd(...I, 180) + kh(V, B, Dd, E, g, H) + V.L("M168 26v30", { s: V.M.vt, w: 2.4, m: m.vt }) + ten(V, [98, 48, "A"], [82, 92, "B"], [142, 104, "C"], [210, 134, "D"], [160, 206, "E"], [32, 164, "F"], [240, 224, "G"], [282, 122, "H"], [254, 46, "I"]) + V.T(354, 214, "lưỡi cày"); };
  // Bơm ôxy
  const bom = (V, m) => { const A = [96, 196], B2 = [96, 84], B = [118, 52], Cc = [236, 66], Dd = [280, 118], F = [236, 162], g = [286, 204]; return V.C(...A, 64, { f: "#eef3fb", w: 2 }) + V.C(...B2, 48, { f: "#eef3fb", w: 2 }) + V.th([B2, B, Cc]) + V.th([Cc, Dd, F], { kin: 1, f: m.gachx }) + V.th([F, g]) + V.th([Dd, [386, 118]]) + V.ct(346, 118, 0, { g: 1, w: 30, h: 14, d: 40 }) + V.gd(...A) + V.gd(...B2) + V.gd(...g) + kh(V, B, Cc, Dd, F) + V.C(96, 132, 3.5, { f: V.M.luc, s: V.M.luc }) + quay(V, ...A, 32, -2.8, -.4, m) + ten(V, [80, 150, "A"], [120, 40, "B"], [236, 54, "C"], [294, 106, "D"], [220, 172, "F"], [346, 100, "G"]) + V.T(96, 292, ""); };
  const mang = V => V.L("M8 0H22", { s: V.M.bd, w: 3 });

  Chuong({
    kiemTra: { xocVT, XO },
    so: 1, ten: "Cấu tạo cơ cấu", hoi: "Vì sao có máy chạy được, có máy đứng im?",
    hinh: {
      "1.1": V => V.khung(440, 440, "Thanh truyền tháo rời: thân, nắp đầu to, đai ốc, bu lông, bạc lót", m => V.anh("hinh/c1/tranh.webp", 0, 0, 440, 440) + V.nhan(232, 142, 310, 160, "1. Thân") + V.nhan(252, 382, 310, 366, "2. Nắp đầu to") + V.nhan(276, 392, 310, 408, "3. Đai ốc") + V.nhan(276, 186, 310, 200, "4. Bu lông") + V.nhan(248, 330, 310, 316, "5. Bạc lót đầu to") + V.nhan(272, 58, 310, 50, "6. Bạc đầu nhỏ")),
      "1.2": V => V.khung(620, 330, "Bản lề: hai khâu nối bằng khớp quay và thành phần khớp động", m => V.anh("hinh/c1/banle.webp", 0, 14, 620, 303) + V.nhan(125, 100, 160, 40, "khớp động", "middle") + V.nhan(44, 220, 60, 300, "khâu 1", "middle") + V.nhan(218, 226, 218, 300, "khâu 2", "middle") + V.L("M400 96L432 34M478 86L440 34", { w: 1.2 }) + V.C(400, 96, 2.2, { f: V.M.ink }) + V.C(478, 86, 2.2, { f: V.M.ink }) + V.T(436, 26, "thành phần khớp động")),
      "1.3": V => V.khung(380, 290, "Sáu bậc tự do: ba tịnh tiến và ba quay", m => { const { L, T, M } = V; return L("M170 180V24", { m: m.ink, w: 2 }) + L("M170 180H350", { m: m.ink, w: 2 }) + L("M170 180L62 268", { m: m.ink, w: 2 }) + T(156, 32, "y", { i: 1 }) + T(352, 200, "x", { i: 1 }) + T(50, 262, "z", { i: 1 }) + T(182, 200, "O", { i: 1 }) + L("M192 116V66", { s: M.bd, w: 3, m: m.bd }) + L("M232 158H290", { s: M.bd, w: 3, m: m.bd }) + L("M112 210L74 241", { s: M.bd, w: 3, m: m.bd }) + T(212, 88, "Tᵧ", { c: M.bd, b: 1 }).replace("Tᵧ", V.sub("T", "y")) + T(262, 146, V.sub("T", "x"), { c: M.bd, b: 1 }) + T(76, 216, V.sub("T", "z"), { c: M.bd, b: 1 }) + L("M148 100A24 9 0 1 0 186 96", { s: M.vt, w: 2.6, m: m.vt }) + L("M252 198A9 24 0 1 0 248 162", { s: M.vt, w: 2.6, m: m.vt }).replace("M252 198", "M254 200") + L("M128 234A18 18 0 1 0 104 214", { s: M.vt, w: 2.6, m: m.vt }) + T(128, 106, V.sub("Q", "y"), { c: M.vt, b: 1 }) + T(270, 220, V.sub("Q", "x"), { c: M.vt, b: 1 }) + T(146, 250, V.sub("Q", "z"), { c: M.vt, b: 1 }); }),
      ...Object.fromEntries([["cau trên mặt phẳng", 260], ["trụ trên mặt phẳng", 260], ["khối hộp trên mặt phẳng", 260], ["khớp cầu", 320], ["khớp cầu có chốt", 320], ["khớp trụ", 260], ["khớp quay", 260], ["khớp tịnh tiến", 260], ["khớp vít", 260]].map(([t, h], i) => ["k" + (i + 1), an("k" + (i + 1), 380, h, 300, t)])),
      "1.4": V => V.khung(430, 250, "Cơ cấu tay quay con trượt", m => { const { R, L, C, T, M } = V, O = [350, 170], B = [312, 78], A = [130, 170]; return L("M30 104H196V120H46V220H196V236H30Z", { f: m.gach }) + R(108, 122, 74, 96, { f: m.vang, r: 3 }) + R(108, 128, 74, 6, { f: "#8a5a12", w: .5 }) + V.truc("M20 170H420") + V.L("M" + [A, B].map(V.S).join("L"), { s: "#fff", w: 0.1 }) + L(`M${V.S(A)}L${V.S(B)}`, { s: M.ink, w: 19 }) + L(`M${V.S(A)}L${V.S(B)}`, { s: "#e9b193", w: 15 }) + L(`M${V.S(O)}L${V.S(B)}`, { s: M.ink, w: 23 }) + L(`M${V.S(O)}L${V.S(B)}`, { s: "#d98a66", w: 19 }) + V.gd(...O, 0, 7) + V.kq(...A, 7) + V.kq(...B, 7) + quay(V, ...O, 46, -.9, .5, m) + T(404, 154, "ω", { c: M.vt, b: 1 }) + ten(V, [130, 152, "A"], [312, 58, "B"], [322, 160, "O"]) + L("M186 196h40", { s: M.vt, w: 2.8, m: m.vt }) + T(212, 216, V.sub("v", "A"), { c: M.bd, b: 1 }); }),
      "1.5": V => V.khung(440, 420, "Cơ cấu cam và cần đẩy có con lăn", m => V.anh("hinh/c1/cam.webp", 20, 0, 420, 420) + V.nhan(186, 354, 96, 372, "cam", "end") + V.nhan(209, 230, 96, 232, "con lăn", "end") + V.nhan(231, 251, 96, 300, "khớp cao", "end", { c: V.M.luc, b: 1 }) + V.nhan(224, 166, 96, 156, "cần đẩy", "end")),
      "1.6": V => V.khung(620, 330, "Khớp quay và lược đồ động", m => V.anh("hinh/c1/quay.webp", 0, 0, 370, 317) + V.nhan(240, 60, 300, 40, "khâu động") + V.nhan(214, 224, 300, 190, "khớp quay") + V.nhan(284, 250, 330, 280, "khâu cố định") + V.th([[500, 190], [535, 80]]) + V.gd(500, 190) + quay(V, 500, 190, 46, -1.7, -.6, m) + V.T(190, 324, "a)") + V.T(500, 250, "b) lược đồ")),
      "1.7": V => V.khung(620, 330, "Khớp tịnh tiến và lược đồ động", m => V.anh("hinh/c1/truot.webp", 0, 20, 370, 290) + V.nhan(190, 100, 300, 30, "khâu động") + V.nhan(318, 176, 380, 226, "khâu cố định") + V.th([[430, 140], [590, 140]], { w: 2.4 }) + V.ct(510, 140, 0, { w: 48, h: 26 }) + V.G(444, 141, 0, V.gachgia(28)) + V.G(576, 141, 0, V.gachgia(28)) + V.L("M490 112H530", { s: V.M.vt, w: 2.4, m: m.vt }) + V.L("M530 112H490", { s: V.M.vt, w: 2.4, m: m.vt }) + V.T(170, 324, "a)") + V.T(510, 324, "b) lược đồ")),
      "1.8": V => V.khung(620, 330, "Trục khuỷu, thanh truyền, pittông và lược đồ động", m => { const A = [430, 176], B = [456, 124], Cc = [588, 124]; const a = [430, 190], b = [452, 132], c = [570, 190]; return V.anh("hinh/chuong/c2.webp", 0, 10, 390, 292) + V.th([a, b, c]) + V.ct(...c, 0, { g: 1, k: 1, w: 34, d: 70 }) + V.gd(...a) + V.kq(...b) + ten(V, [412, 188, "A"], [450, 118, "B"], [572, 164, "C"]) + V.nhan(106, 158, 60, 40, "trục khuỷu") + V.nhan(230, 126, 206, 60, "thanh truyền", "middle") + V.nhan(326, 96, 330, 46, "pittông", "middle") + V.T(190, 322, "a)") + V.T(500, 270, "b) lược đồ"); }),
      "1.9": V => V.khung(640, 260, "Các loại chuỗi động: phẳng kín, phẳng hở, không gian hở", m => { const a = [[30, 90], [90, 30], [170, 62], [146, 132]], z = [[300, 36], [300, 92], [346, 128], [306, 176], [306, 226]]; return V.th(a, { kin: 1 }) + kh(V, ...a) + V.T(96, 200, "a) phẳng, kín") + V.th(z) + V.gd(...z[0], 180) + kh(V, z[1], z[2], z[3]) + so(V, 286, 70, 1) + so(V, 334, 104, 2) + so(V, 340, 162, 3) + so(V, 320, 214, 4) + V.T(306, 252, "b) phẳng, hở") + `<ellipse cx="500" cy="132" rx="82" ry="22" fill="${m.thep}" stroke="#2b3442" stroke-width="1.6"/>` + V.L("M500 132V206", { w: 5 }) + V.L("M492 166V196M508 166V196", { w: 1.6 }) + V.G(486, 181, 90, V.gachgia(28)) + V.G(514, 181, -90, V.gachgia(28)) + `<ellipse cx="560" cy="94" rx="11" ry="38" fill="${m.xanh}" stroke="#2b3442" stroke-width="1.6"/>` + V.L("M560 94H628", { w: 5 }) + V.G(604, 86, 180, V.gachgia(28)) + V.G(604, 102, 0, V.gachgia(28)) + V.L("M440 118A66 16 0 0 0 440 148", { s: V.M.vt, w: 2.4, m: m.vt }) + V.T(536, 252, "c) không gian, hở"); }),
      "1.10a": V => V.khung(280, 180, "Cơ cấu bốn khâu bản lề", m => bonkhau(V, m, 10)), "1.10b": V => V.khung(290, 180, "Cơ cấu tay quay con trượt", m => conTruot(V, m)),
      "1.11": V => V.khung(660, 200, "Phân tích cấu tạo cơ cấu tay quay con trượt", m => { const { T, L } = V; return `<g transform="scale(.82)">${conTruot(V, m, -10, 10)}</g>` + L("M222 84h36", { w: 2.4, m: m.ink }) + V.th([[290, 116], [322, 46]]) + V.gd(290, 116) + quay(V, 290, 116, 26, -2, -.4, m) + so(V, 296, 80, 1) + T(352, 90, "+", { b: 1 }) + V.th([[386, 46], [480, 112]]) + V.ct(480, 112, 0, { k: 1 }) + V.kq(386, 46) + ten(V, [378, 34, "B"], [484, 90, "C"], [272, 112, "A"]) + so(V, 440, 68, 2) + so(V, 480, 140, 3) + T(530, 90, "+", { b: 1 }) + L("M560 112H640", { w: 2 }) + V.G(600, 113, 0, V.gachgia(44)) + so(V, 600, 102, 4) + T(98, 184, "Cơ cấu") + T(300, 184, "Khâu dẫn") + T(434, 184, "Chuỗi động") + T(600, 184, "Khâu cố định"); }),
      "1.12": V => V.khung(660, 200, "Phân tích cấu tạo cơ cấu bốn khâu bản lề", m => { const { T, L } = V; return `<g transform="scale(.82)">${bonkhau(V, m, -10, 10)}</g>` + L("M222 84h36", { w: 2.4, m: m.ink }) + V.th([[290, 116], [322, 46]]) + V.gd(290, 116) + quay(V, 290, 116, 26, -2, -.4, m) + so(V, 296, 80, 1) + T(352, 90, "+", { b: 1 }) + V.th([[384, 46], [478, 62], [470, 122]]) + kh(V, [384, 46], [478, 62], [470, 122]) + ten(V, [376, 34, "B"], [492, 58, "C"], [488, 128, "D"], [272, 112, "A"]) + so(V, 432, 44, 2) + so(V, 460, 94, 3) + T(530, 90, "+", { b: 1 }) + L("M560 112H640", { w: 2 }) + V.G(600, 113, 0, V.gachgia(44)) + so(V, 600, 102, 4) + T(98, 184, "Cơ cấu") + T(300, 184, "Khâu dẫn") + T(434, 184, "Chuỗi động") + T(600, 184, "Khâu cố định"); }),
      "1.13": V => V.khung(290, 180, "Cơ cấu tay quay con trượt", m => conTruot(V, m)), "1.14": V => V.khung(280, 180, "Cơ cấu bốn khâu bản lề", m => bonkhau(V, m, 10)),
      "1.15": V => V.khung(360, 250, "Cơ cấu máy bào xọc", m => xocHinh(V, m, 0, -PI / 4)),
      "1.16": V => V.khung(640, 260, "Cơ cấu ép vật và lược đồ", m => {
        const { R, L, C, T, M } = V, B = [30, 0]; const tay = (p, q, w, c) => L(`M${V.S(p)}L${V.S(q)}`, { s: M.ink, w: w + 3 }) + L(`M${V.S(p)}L${V.S(q)}`, { s: c, w });
        return R(26, 234, 290, 12, { f: m.gachx }) + R(40, 34, 16, 200, { f: m.thepd }) + R(176, 34, 16, 200, { f: m.thepd }) + R(30, 22, 172, 14, { f: m.gang }) + L("M88 40C82 60 80 74 92 86H140C150 70 146 52 142 40Z", { f: m.vang }) + R(68, 88, 98, 12, { f: m.xanh }) + R(108, 100, 18, 24, { f: m.xanh }) + tay([117, 128], [84, 172], 9, "#7fa8f5") + tay([84, 172], [118, 220], 9, "#7fa8f5") + tay([84, 172], [262, 172], 9, "#9aa7ba") + tay([232, 220], [262, 172], 10, "#e88b3a") + tay([262, 172], [296, 92], 10, "#e88b3a") + kh(V, [117, 128], [84, 172], [118, 220], [232, 220], [262, 172]) + L("M262 70L290 90", { s: M.luc, w: 2.8, m: m.luc }) + T(254, 66, "P", { c: M.luc, b: 1 }) + ep(V, m, 336);
      }),
      "1.17a": V => V.khung(420, 240, "Máy nén hai pittông", m => { const { L, R, C } = V, t = (p, q, w, c) => L(`M${V.S(p)}L${V.S(q)}`, { s: V.M.ink, w: w + 3 }) + L(`M${V.S(p)}L${V.S(q)}`, { s: c, w }); return L("M10 40H170L250 8H352L404 60V120L330 146V130L250 150V236H150V130H10V116H164V222H236V138L330 116L390 108V66L346 22H254L176 54H24V116H10Z", { f: m.gach }) + R(26, 56, 74, 58, { f: m.vang, r: 3 }) + R(166, 178, 68, 42, { f: m.vang, r: 3 }) + t([78, 85], [288, 112], 11, "#9aa7ba") + t([288, 112], [346, 66], 11, "#e88b3a") + t([206, 101], [200, 196], 9, "#7fa8f5") + kh(V, [78, 85], [288, 112], [346, 66], [206, 101], [200, 196]) ; }),
      "1.17b": V => V.khung(330, 226, "Lược đồ máy nén", m => nen(V, m)),
      "1.18": V => V.khung(300, 280, "Lược đồ cơ cấu máy bào ngang", m => ngang(V, m)),
      "1.19": V => V.khung(300, 320, "Cơ cấu cam cần đẩy có con lăn", m => { const { L, C, T } = V, O = [130, 230]; return L("M130 176C100 176 74 204 78 238C82 268 110 284 136 280C168 276 184 262 202 238C214 218 206 198 184 192C164 186 150 176 130 176Z", { f: m.cam, w: 2 }) + V.G(0, 0, 0, L("M136 40V152", { w: 14 }) + L("M136 41V151", { s: "#c9d1dd", w: 10 })) + L("M96 62H126V92H96Z", { f: m.gach }) + L("M146 62H176V92H146Z", { f: m.gach }) + C(136, 152, 24, { f: m.thep, w: 2 }) + V.kq(136, 152, 5) + V.gd(...O) + quay(V, ...O, 34, -2.7, -.6, m) + L("M160 34V8", { s: V.M.vt, w: 2.4, m: m.vt }) + L("M160 8V34", { s: V.M.vt, w: 2.4, m: m.vt }) + ten(V, [112, 222, "A"], [104, 158, "B"], [136, 110, ""], [190, 82, "C"]) + V.nhan(140, 122, 220, 122, "3 cần đẩy") + V.nhan(154, 162, 220, 156, "2 con lăn") + V.nhan(190, 226, 226, 226, "1 cam"); }),
      "1.20": V => V.khung(320, 280, "Cơ cấu vẽ elip có ràng buộc thừa", m => { const A = [90, 210], Cc = [90, 62], Dd = [238, 210], B = [164, 136], k = Math.hypot(74, 74); return V.cung(...A, k, -PI / 2 - .2, .1, { s: "#7a869a", w: 1.4, d: "6 4" }) + V.th([Cc, Dd]) + V.th([A, B], { s: V.M.dan }) + V.ct(...Cc, 90, { g: 1, k: 1 }) + V.ct(...Dd, 0, { g: 1, k: 1 }) + V.gd(...A) + V.kq(...B) + quay(V, ...A, 32, -.3, -1.3, m) + ten(V, [72, 208, "A"], [178, 130, "B"], [128, 56, "C"], [238, 184, "D"]) + so(V, 132, 188, 1) + so(V, 136, 92, 2) + so(V, 52, 66, 3) + so(V, 276, 246, 4) + V.T(160, 270, "AB = BC = BD, góc CAD = 90°"); }),
      "1.21a": V => V.khung(290, 190, "Cơ cấu bốn khâu", m => bonkhau(V, m, 10, 6) + V.T(98, 116, "α", { c: V.M.dan, b: 1 })),
      "1.21b": V => V.khung(310, 200, "Cơ cấu năm khâu", m => { const A = [50, 144], B = [92, 60], Cc = [190, 26], Dd = [262, 70], E = [240, 144]; return V.th([A, B, Cc, Dd, E]) + V.L("M62 144H228", { w: 1.6 }) + V.gd(...A) + V.gd(...E) + V.G(145, 145, 0, V.gachgia(34)) + kh(V, B, Cc, Dd) + quay(V, ...A, 32, -2, -.1, m) + quay(V, ...E, 32, -.9, -3, m) + ten(V, [34, 140, "A"], [80, 50, "B"], [192, 14, "C"], [278, 66, "D"], [260, 142, "E"]) + V.T(96, 124, "α", { c: V.M.dan, b: 1 }) + V.T(204, 110, "β", { c: V.M.dan, b: 1 }) + so(V, 58, 98, 1) + so(V, 138, 34, 2) + so(V, 232, 38, 3) + so(V, 268, 110, 4) + so(V, 145, 136, 5); }),
      "1.22": V => V.khung(640, 190, "Cấu tạo của cơ cấu: khâu dẫn và nhóm Atxua", m => bonkhau(V, m, -20) + V.T(105, 184, "a) cơ cấu") + V.th([[290, 130], [326, 56]]) + V.gd(290, 130) + quay(V, 290, 130, 28, -2, -.4, m) + so(V, 296, 90, 1) + V.T(300, 184, "b) khâu dẫn") + V.th([[430, 40], [560, 62], [540, 134]]) + kh(V, [430, 40], [560, 62], [540, 134]) + so(V, 494, 40, 2) + so(V, 564, 102, 3) + ten(V, [272, 128, "A"], [420, 30, "B"], [574, 56, "C"], [558, 140, "D"]) + V.T(490, 184, "c) nhóm Atxua BCD")),
      "1.23": V => V.khung(640, 330, "Các nhóm Atxua thường gặp", m => { const k = (x, y, ...p) => p.map(q => [x + q[0], y + q[1]]), { T } = V; let g = ""; const q = (p, o) => V.th(p, { w: 2.6, ...o });
        let p = k(20, 20, [10, 90], [60, 14], [110, 96]); g += q(p) + kh(V, ...p) + T(80, 146, "a");
        p = k(180, 20, [20, 20], [66, 62], [100, 96]); g += q(p) + V.ct(...p[1], 43, { w: 40, k: 1 }) + kh(V, p[0]) + q(k(180, 20, [94, 60], [70, 86]), { w: 0.1 }) + T(230, 146, "b");
        p = k(330, 20, [30, 60], [86, 30]); g += q(p) + q(k(330, 20, [16, 26], [44, 96])) + V.ct(...p[0], 68, { w: 30, h: 18 }) + q(k(330, 20, [66, 66], [106, -4])) + V.ct(...p[1], -60, { w: 30, h: 18, k: 1 }) + T(390, 146, "c");
        p = k(490, 20, [14, 46], [70, 40], [112, 78]); g += q(p) + q(k(490, 20, [84, 104], [134, 58])) + V.ct(...k(490, 20, [106, 84])[0], -43, { w: 34, h: 20 }) + kh(V, p[0], p[1]) + T(550, 146, "d");
        p = k(20, 180, [40, 10], [40, 60]); g += q(k(20, 180, [40, 10], [40, 43])) + q(k(20, 180, [40, 77], [40, 104])) + V.ct(...p[1], 90, { w: 34, h: 20 }) + kh(V, p[0]) + q(k(20, 180, [40, 104], [94, 104])) + V.G(74, 290, 0, V.L("M-14 -3H26M-14 3H26", { w: 1.4 })) + T(80, 322, "e");
        p = k(180, 180, [56, 6], [44, 50], [20, 96], [84, 56], [122, 86], [54, 74]); g += V.th([p[1], p[3], p[5]], { kin: 1, w: 2.6, f: m.gach }) + q([p[0], p[1]]) + q([p[5], p[2]]) + q([p[3], p[4]]) + kh(V, ...p) + T(230, 322, "f");
        p = k(330, 180, [10, 60], [34, 32], [36, 86], [90, 30], [90, 88], [118, 58]); g += V.th([p[0], p[1], p[2]], { kin: 1, w: 2.6, f: m.gach }) + V.th([p[3], p[4], p[5]], { kin: 1, w: 2.6, f: m.gach }) + q([p[1], p[3]]) + q([p[2], p[4]]) + kh(V, ...p) + T(394, 322, "g");
        p = k(490, 180, [8, 24], [38, 36], [40, 84], [12, 96], [70, 60], [104, 34], [102, 86], [134, 22], [134, 98]); g += V.th([p[1], p[2], p[4]], { kin: 1, w: 2.6, f: m.gach }) + V.th([p[4], p[5], p[6]], { kin: 1, w: 2.6, f: m.gach }) + q([p[0], p[1]]) + q([p[3], p[2]]) + q([p[5], p[7]]) + q([p[6], p[8]]) + kh(V, ...p) + T(560, 322, "h");
        return g; }),
      "1.24": V => V.khung(600, 372, "Tách nhóm Atxua của cơ cấu loại 3", m => { const A = [130, 40], B = [96, 96], Cc = [116, 140], E = [170, 88], Dd = [196, 152], F = [154, 204], g = [154, 272], K = [84, 208], v = (x, tach) => { const q = (p, a = 0, b = 0) => [p[0] + x + a, p[1] + b], z = tach ? 1 : 0; return V.th([q(A, 0, -14 * z), q(B, 0, -14 * z)]) + V.gd(...q(A, 0, -14 * z), 180) + V.th([q(B, 20 * z, 10 * z), q(Cc, 20 * z, 10 * z)]) + V.th([q(Cc, 20 * z, 10 * z), q(Dd, 20 * z, 10 * z), q(F, 20 * z, 10 * z)], { kin: 1, f: m.gach }) + V.th([q(E, 20 * z, 10 * z), q(Dd, 20 * z, 10 * z)]) + V.th([q(F, 20 * z, 10 * z), q(g, 20 * z, 10 * z)]) + V.th([q(Cc, -14 * z, 22 * z), q([68, 241], -14 * z, 22 * z)]) + V.ct(...q(K, -14 * z, 22 * z), 115, { k: 1, g: z ? 0 : 2, w: 32, h: 18, d: 34 }) + (z ? "" : V.gd(...q(E), 180) + V.gd(...q(g))) + kh(V, q(B, 20 * z, 10 * z), q(Cc, 20 * z, 10 * z), q(Dd, 20 * z, 10 * z), q(F, 20 * z, 10 * z)) + (z ? kh(V, q(Cc, -14, 22), q(E, 20, 10), q(g, 20, 10), q(B, 0, -14)) : "") + quay(V, ...q(A, 0, -14 * z), 24, 2.6, 1.2, m) + ten(V, q(A, 18, -14 * z + 6).concat("A"), q(B, -14 + 0 * z, z ? 2 : 0).concat("B"), q(Cc, z ? 30 : 20, z ? -2 : -8).concat("C"), q(E, 20 + 20 * z, 4 + 10 * z).concat("E"), q(Dd, 16 + 20 * z, 6 + 10 * z).concat("D"), q(F, 14 + 20 * z, 12 + 10 * z).concat("F"), q(g, -16 + 20 * z, 4 + 10 * z).concat("G"), q(K, -30 - 14 * z, 22 * z + 4).concat("K")) + so(V, ...q([104, 66], -4, -14 * z), 1) + so(V, ...q([94, 128], 10 * z, 6 * z), 2) + so(V, ...q([154, 170], 20 * z, 10 * z), 3) + so(V, ...q([88, 168], -14 * z, 22 * z), 4) + so(V, ...q([194, 118], 20 * z, 10 * z), 5) + so(V, ...q([166, 246], 20 * z, 10 * z), 6) + so(V, ...q([106, 220], -14 * z, 22 * z), 7); }; return `<g transform="translate(0 14)">${v(0, 0) + V.L("M246 160h44", { w: 2.4, m: m.ink }) + v(310, 1)}</g>` + V.T(140, 344, "cơ cấu") + V.T(450, 344, "khâu dẫn 1, nhóm (4, 7)") + V.T(450, 364, "và nhóm (2, 3, 5, 6)"); }),
      "1.25": V => V.khung(680, 390, "Đổi khâu dẫn thì loại cơ cấu đổi", m => { const P = { A: [40, 150], B: [76, 72], C: [120, 46], D: [104, 112], E: [196, 58], F: [192, 118], G: [232, 90] }, v = (x, y, kd, t) => { const q = (n, a = 0, b = 0) => [P[n][0] + x + a, P[n][1] + y + b], d1 = t && kd === 1 ? -24 : 0, d5 = t && kd === 5 ? 34 : 0; return V.th([q("A", d1), q("B", d1)]) + V.th([q("B"), q("C"), q("D")], { kin: 1, f: m.gach }) + V.th([q("C"), q("E")]) + V.th([q("D"), q("F")]) + V.th([q("E", d5), q("F", d5), q("G", d5)], { kin: 1, f: m.gach }) + (t && kd === 5 ? V.kq(...q("A")) : V.gd(...q("A", d1))) + (t && kd === 1 ? V.kq(...q("G")) : V.gd(...q("G", d5))) + kh(V, q("B"), q("C"), q("D"), q("E"), q("F")) + (d1 ? V.kq(...q("B", d1)) : "") + (d5 ? kh(V, q("E", d5), q("F", d5)) : "") + (kd !== 5 ? quay(V, ...q("A", d1), 24, -2.2, -.6, m) : "") + (kd !== 1 ? quay(V, ...q("G", d5), 18, 3.9, 5.3, m) : "") + ten(V, q("A", -18 + d1, 2).concat("A"), q("B", -12, -8).concat("B"), q("C", 0, -12).concat("C"), q("D", -4, 22).concat("D"), q("E", 4, -12).concat("E"), q("F", -2, 22).concat("F"), q("G", 22 + d5, 6).concat("G")) + so(V, ...q("A", 10 + d1, -44), 1) + so(V, ...q("B", 26, 12), 2) + so(V, ...q("C", 40, -4), 3) + so(V, ...q("D", 44, 22), 4) + so(V, ...q("E", 12 + d5, 38), 5); }; return v(0, 90, 0, 0) + V.L("M286 160L346 122", { w: 2.4, m: m.ink }) + V.L("M286 210L346 252", { w: 2.4, m: m.ink }) + v(384, 0, 1, 1) + v(372, 196, 5, 1) + V.T(140, 300, "cơ cấu") + V.T(520, 194, "a) khâu 1 dẫn: nhóm loại 4") + V.T(520, 384, "b) khâu 5 dẫn: nhóm loại 3"); }),
      "1.26": V => V.khung(460, 430, "Thay khớp loại 4 bằng khớp loại 5", m => { const { L, R, T, C } = V, c = (x, y, r, a, b) => V.cung(x, y, r, a, b, { w: 3, s: V.M.dan }); let g = R(1, 1, 458, 428, { w: 1 }) + L("M1 34H459M230 1V429M1 134H459M1 232H459M1 330H459", { w: 1 }) + T(115, 23, "Khớp loại 4", { b: 1 }) + T(345, 23, "Chuỗi động thay thế", { b: 1 });
        g += c(76, 56, 40, -.5, 2.2) + c(160, 120, 58, 2.6, 5.2) + V.kq(76, 56, 4) + V.kq(160, 120, 4) + L("M76 56L160 120", { d: "6 4", w: 1.2 }) + ten(V, [58, 60, "A"], [178, 124, "B"]) + V.th([[290, 60], [384, 114]]) + kh(V, [290, 60], [384, 114]) + ten(V, [276, 58, "A"], [400, 120, "B"]);
        g += c(76, 184, 40, -1.2, 1.2) + V.th([[117, 144], [117, 224]], { s: V.M.bd }) + V.kq(76, 184, 4) + L("M76 184H117", { d: "6 4", w: 1.2 }) + ten(V, [58, 188, "A"], [134, 188, "B"]) + V.th([[290, 184], [376, 184]]) + V.th([[376, 144], [376, 224]], { s: V.M.bd }) + V.ct(376, 184, 90, { w: 34, h: 20 }) + V.kq(290, 184) + ten(V, [274, 188, "A"], [404, 188, "B"]);
        g += c(80, 282, 40, -1.3, 1.2) + V.th([[114, 260], [172, 302]], { s: V.M.bd }) + V.kq(80, 282, 4) + L("M80 282L114 260", { d: "6 4", w: 1.2 }) + ten(V, [62, 286, "A"], [120, 250, "B"]) + V.th([[290, 304], [360, 260]]) + kh(V, [290, 304], [360, 260]) + ten(V, [274, 308, "A"], [376, 258, "B"]);
        return g + V.th([[60, 410], [170, 350]], { s: V.M.dan }) + V.th([[116, 380], [160, 408]], { s: V.M.bd }) + ten(V, [112, 366, "A"]) + V.th([[290, 414], [400, 346]], { s: V.M.dan }) + V.ct(345, 380, -32, { w: 34, h: 20, k: 1 }) + V.th([[352, 385], [390, 412]], { s: V.M.bd }) + ten(V, [340, 358, "A"]); }),
      "1.27": V => V.khung(520, 270, "Cơ cấu cam cần đầu bằng và cơ cấu thay thế", m => { const { T } = V; return V.C(110, 160, 70, { f: "#fdf0e2", w: 3 }) + V.gd(140, 170) + V.kq(110, 160, 3.5) + V.th([[40, 90], [186, 90]], { s: V.M.bd }) + V.th([[160, 90], [160, 14]], { s: V.M.bd }) + V.ct(160, 44, 90, { g: 1, w: 30, h: 12, d: 30, f: V.M.soft }) + quay(V, 140, 170, 26, .9, -.7, m) + ten(V, [96, 158, "B"], [110, 80, "C"], [122, 178, "A"]) + so(V, 70, 196, 1) + so(V, 178, 76, 2) + T(120, 262, "a) cam tròn, cần đầu bằng") + V.th([[404, 170], [370, 160]]) + V.th([[370, 160], [370, 90]]) + V.th([[310, 90], [446, 90]], { s: V.M.bd }) + V.th([[424, 90], [424, 14]], { s: V.M.bd }) + V.ct(424, 44, 90, { g: 1, w: 30, h: 12, d: 30, f: V.M.soft }) + V.ct(370, 90, 0, { w: 34, h: 20 }) + V.gd(404, 170) + V.kq(370, 160) + ten(V, [352, 166, "B"], [346, 74, "C"], [426, 176, "A"]) + so(V, 390, 156, 1) + so(V, 442, 76, 2) + so(V, 384, 130, 3) + T(390, 262, "b) cơ cấu thay thế"); }),
      "1.28": V => V.khung(360, 250, "Máy bào xọc tách thành khâu dẫn và hai nhóm Atxua", m => xocHinh(V, m, 2, -PI / 4)),
      "1.29": V => V.khung(400, 260, "Tách cơ cấu ép vật", m => { const g = V.th; return g([[40, 120], [170, 120]], { s: V.M.tg }) + g([[40, 120], [76, 200]], { s: V.M.tg }) + kh(V, [40, 120], [170, 120], [76, 200]) + so(V, 108, 110, 2) + so(V, 46, 170, 3) + g([[224, 146], [264, 86], [264, 14]], { s: V.M.bd }) + V.ct(264, 42, 90, { w: 32, h: 16, g: 1, d: 30 }) + kh(V, [224, 146], [264, 86]) + so(V, 230, 110, 4) + so(V, 280, 74, 5) + g([[330, 200], [350, 128]], { s: V.M.dan }) + V.gd(330, 200) + V.kq(350, 128) + quay(V, 330, 200, 30, -1.9, -.6, m) + so(V, 326, 162, 1) + ten(V, [24, 118, "C"], [180, 108, "A"], [94, 206, "D"], [210, 160, "C"], [248, 82, "E"], [300, 46, "F"], [312, 198, "B"], [366, 134, "A"]) + V.T(90, 246, "nhóm (2, 3)", { c: V.M.tg, b: 1 }) + V.T(240, 246, "nhóm (4, 5)", { c: V.M.bd, b: 1 }) + V.T(346, 246, "khâu dẫn", { c: V.M.dan, b: 1 }); }),
      "1.30a": V => V.khung(330, 226, "Máy nén, con trượt C dẫn", m => nen(V, m)), "1.30b": V => V.khung(330, 226, "Máy nén, tay quay OA dẫn", m => nen(V, m, 0, 0, 1)),
      "1.31a": V => V.khung(300, 280, "Máy bào ngang ban đầu", m => ngang(V, m)), "1.31b": V => V.khung(300, 280, "Máy bào ngang sau khi thay khớp loại 4", m => ngang(V, m, 0, { thay: 1 })),
      "1.32": V => V.khung(520, 290, "Cơ cấu nâng gàu xúc", m => gau(V, m)),
      // hình cho trắc nghiệm và bài tập
      vit: an("k9", 380, 260, 300, "Trục ren trong đai ốc"), tru: an("k2", 380, 260, 300, "Khối trụ lăn trên mặt phẳng"),
      gau: V => V.khung(520, 290, "Cơ cấu nâng gàu xúc", m => gau(V, m)), cay: V => V.khung(400, 270, "Cơ cấu nâng hạ lưỡi cày", m => cay(V, m)), bom: V => V.khung(400, 280, "Cơ cấu bơm ôxy", m => bom(V, m)),
      lat: V => V.khung(400, 270, "Cơ cấu lật thùng", m => { const O1 = [262, 236], B = [206, 104], O2 = [300, 76], Cc = [136, 128], Dd = [96, 86], O3 = [296, 20], a = V.goc(O1, B), l = Math.hypot(B[0] - O1[0], B[1] - O1[1]); return V.L(`M${Dd[0] - 42} ${Dd[1] - 20}l36 -34l96 100l-36 34Z`, { f: "#dff0e8", w: 2.4 }) + V.th([O2, Cc]) + V.th([O3, Dd]) + V.G(...O1, a / D, V.R(8, -11, l * .55, 22, { f: "#dfe5ee" }) + V.L(`M${l * .45} 0H${l}`, { w: 3.4 }) + V.R(l * .45 - 4, -10, 7, 20, { f: V.M.ink })) + V.gd(...O1) + V.gd(...O2, -90) + V.gd(...O3, -90) + kh(V, B, Cc, Dd) + ten(V, [240, 240, "O₁"], [306, 104, "O₂"], [300, 48, "O₃"], [206, 88, "B"], [140, 112, "C"], [100, 72, "D"], [212, 162, "A"]) + so(V, 262, 196, 1) + so(V, 230, 130, 2) + so(V, 258, 104, 3) + so(V, 200, 42, 4) + so(V, 78, 128, 5); }),
      kem: V => V.khung(420, 198, "Kìm bấm", m => { const { L, M } = V; return L("M20 60H190C230 14 300 10 344 44L336 60L300 66V72H250C240 100 200 84 176 80H20Z", { f: m.thep, w: 2 }) + L("M30 132C70 146 130 138 200 116L262 112C290 142 332 120 346 88L300 78C288 104 262 96 250 96L196 102C140 116 80 124 30 118Z", { f: m.gang, w: 2 }) + L("M150 70L206 116", { s: M.ink, w: 15 }) + L("M150 70L206 116", { s: "#7fa8f5", w: 11 }) + kh(V, [150, 70], [206, 116], [262, 112], [270, 66]) + ten(V, [136, 62, ""]) + V.nhan(110, 66, 96, 24, "tay trên (cố định)", "middle") + V.nhan(82, 130, 90, 172, "tay dưới", "middle") + V.nhan(176, 92, 230, 172, "thanh chống", "middle") + V.nhan(316, 102, 350, 160, "má dưới", "middle"); }),
      eptay: V => V.khung(380, 300, "Máy ép tay kiểu khuỷu", m => { const { L, R, M } = V, t = (p, q, w, c) => L(`M${V.S(p)}L${V.S(q)}`, { s: M.ink, w: w + 3 }) + L(`M${V.S(p)}L${V.S(q)}`, { s: c, w }), a = [226, 56], k = [292, 142], r = [216, 222], z = [190, 140], e = [152, 84]; return L("M160 20H254C262 44 256 72 236 84H182V256H254V282H120C124 262 140 262 160 258Z", { f: m.gang, w: 2 }) + R(184, 194, 58, 46, { f: "#dfe5ee" }) + V.C(222, 250, 0.1) + t(z, [40, 96], 8, "#9aa7ba") + t([40, 96], [16, 88], 13, "#2b3442") + t(z, e, 16, "#7fa8f5") + t(e, k, 13, "#a9c4f8") + t(a, k, 16, "#7fa8f5") + t(k, r, 16, "#5f8ee8") + kh(V, a, k, r, z, e) + ten(V, [226, 38, "D"], [310, 148, "C"], [210, 144, "B"], [146, 68, "A"], [256, 226, "E"]); }),
      baocan: V => V.khung(320, 300, "Máy bào ngang có con trượt D", m => { const A = [56, 178], B = [150, 128], F = [224, 38], g = V.goc(F, [178, 240]), at = d => [F[0] + d * Math.cos(g), F[1] + d * Math.sin(g)]; return V.C(...A, 40, { f: "#eef3fb", w: 2 }) + V.C(...B, 66.5, { f: "#eef3fb", w: 2 }) + V.th([F, at(250)]) + V.ct(...at(108), g / D, { w: 32, h: 18, k: 1 }) + V.ct(...F, 0, { g: 1, k: 1, d: 110 }) + V.gd(...A) + V.gd(...B) + V.gd(...at(200), -90) + V.ct(...at(200), g / D, { w: 32, h: 18, k: 1 }) + V.C(91, 159, 3.5, { f: V.M.luc, s: V.M.luc }) + quay(V, ...A, 22, -2.9, -.6, m) + ten(V, [38, 196, "A"], [150, 116, "B"], [at(108)[0] + 26, at(108)[1] + 6, "C"], [at(200)[0] - 28, at(200)[1] + 4, "D"], [258, 76, "E"], [88, 184, "O"]); }),
      gat: V => V.khung(420, 260, "Cần gạt nước", m => { const { L, M } = V, t = (p, q, w, c) => L(`M${V.S(p)}L${V.S(q)}`, { s: M.ink, w: w + 3 }) + L(`M${V.S(p)}L${V.S(q)}`, { s: c, w }), O = [70, 176], A = [96, 140], B = [236, 222], Dd = [250, 176]; return V.C(...O, 44, { f: m.thep, w: 2 }) + t(Dd, [330, 40], 9, "#9aa7ba") + t([272, 116], [396, 14], 5, "#3b4454") + t([330, 40], [334, 66], 4, "#9aa7ba") + t(O, A, 13, "#e88b3a") + t(A, [200, 160], 9, "#a9c4f8") + t([200, 160], B, 9, "#a9c4f8") + t(B, Dd, 13, "#5f8ee8") + V.gd(...O) + V.gd(...Dd, -90) + kh(V, A, B) + quay(V, ...O, 56, 2.6, 4, m) + ten(V, [52, 172, "O"], [98, 124, "A"], [236, 246, "B"], [232, 170, "D"]); }),
      ban: V => V.khung(420, 270, "Bàn nâng chữ X", m => { const { L, R, M } = V, t = (p, q, w, c) => L(`M${V.S(p)}L${V.S(q)}`, { s: M.ink, w: w + 3 }) + L(`M${V.S(p)}L${V.S(q)}`, { s: c, w }), A = [168, 206], E = [330, 206], Cc = [330, 42], B = [168, 42]; let r = ""; for (let i = 0; i < 26; i++) r += L(`M${98 + i * 7} 194l4 24`, { w: 1 }); return R(70, 232, 300, 14, { f: m.gang }) + R(70, 246, 330, 10, { f: m.gachx }) + R(76, 184, 14, 48, { f: m.gang }) + R(280, 184, 14, 48, { f: m.gang }) + R(90, 195, 190, 22, { f: m.thep }) + r + R(28, 198, 48, 16, { f: m.thep }) + R(20, 180, 12, 60, { f: m.gang }) + R(148, 190, 40, 32, { f: m.vang, r: 3 }) + L("M312 232L322 206H338L348 232Z", { f: m.gang }) + R(140, 22, 210, 38, { f: m.xanh, r: 3 }) + R(152, 31, 66, 22, { f: "#fff", r: 11 }) + t(E, B, 12, "#9aa7ba") + t(A, Cc, 12, "#a9c4f8") + kh(V, A, E, Cc, B, [249, 124]) + ten(V, [156, 220, "A"], [352, 206, "D"], [368, 46, "C"], [128, 46, "E"], [278, 129, "B"]); }),
      nhao: V => V.khung(420, 310, "Máy nhào bột", m => { const { L } = V, O1 = [250, 84], O2 = [218, 168]; return L("M170 60C186 20 290 14 316 70L346 280H236V236C230 210 190 206 184 172C178 130 160 110 170 60Z", { f: "#eef1f6", w: 2 }) + V.R(60, 280, 300, 14, { f: m.gang }) + V.G(...O1, 5, L(V.rang(26, 4), { f: m.thep, w: 1.2 }) + "</g>") + V.G(...O2, 8, L(V.rang(16, 4), { f: m.vang, w: 1.2 }) + "</g>") + V.th([[110, 24], [54, 224]], { w: 7, s: V.M.dan }) + V.th([[110, 24], [272, 56]]) + V.th([[74, 154], [320, 204]]) + V.ct(212, 182, 11.5, { w: 34, h: 16, k: 1, f: V.M.soft }) + V.gd(...O1) + V.kq(...O2) + V.gd(320, 204) + kh(V, [110, 24], [272, 56], [74, 154]) + quay(V, ...O1, 34, 2.6, .9, m) + ten(V, [272, 98, "O₁"], [266, 182, "O₂"], [262, 70, "A"], [98, 18, "B"], [60, 152, "C"], [252, 214, "D"], [304, 194, "E"]); }),
      hit: V => V.khung(420, 280, "Cơ cấu hút sản phẩm", m => { const O = [336, 128], A = [280, 104], B = [204, 172], g = [262, 236], Cc = [110, 90]; return V.th([O, A]) + V.th([A, B]) + V.th([g, B, Cc]) + V.th([[110, 10], [110, 140]], { s: V.M.bd }) + V.R(74, 140, 72, 12, { f: m.cam, r: 3 }) + V.G(110, 42, 0, V.gd(0, 0, 90, 5)) + V.ct(110, 42, 90, { w: 34, h: 20, k: 1 }) + V.gd(...O, -90) + V.gd(...g) + kh(V, A, B, Cc) + quay(V, ...O, 34, 3.9, 2.6, m) + ten(V, [330, 108, "O"], [278, 90, "A"], [208, 196, "B"], [244, 238, "D"], [128, 88, "C"], [136, 44, "E"]) + V.T(110, 174, "đĩa hút"); }),
    },
    hoc: {
      ten: "Đếm khâu, đếm khớp", dong: true,
      so: { k: ["Loại khớp", "", 0, 8, 1, 6, ["cầu trên phẳng", "trụ trên phẳng", "hộp trên phẳng", "cầu", "cầu có chốt", "trụ", "quay", "tịnh tiến", "vít"]], c: ["Cơ cấu", "", 0, 3, 1, 0, ["bốn khâu", "tay quay con trượt", "ba thanh", "năm khâu"]], a: ["$\\alpha$, khâu dẫn 1", "°", 20, 160, 2, 70], b: ["$\\beta$, khâu dẫn thứ hai (khâu 4)", "°", 40, 120, 2, 80], x: ["Đầu cần đẩy", "", 0, 1, 1, 1, ["đầu nhọn", "có con lăn"]], t: ["Tách nhóm", "", 0, 2, 1, 0, ["chưa tách (cơ cấu nguyên vẹn)", "tách nhóm (4, 5)", "tách tiếp nhóm (2, 3)"]] },
      tinh: v => { const LK = [1, 2, 3, 3, 4, 4, 5, 5, 5], n = [3, 3, 2, 4][v.c], p5 = [4, 4, 3, 5][v.c]; return { lk: LK[v.k], n, p5, W: 3 * n - 2 * p5 }; },
      ve(v, r, b, t, V) {
        const { T, M } = V;
        return V.khung(360, 250, "Mô phỏng cấu tạo cơ cấu", m => {
          // ne: vật cản để nhãn của khớp chuyển động mờ đi khi có khâu chạy ngang qua (không đè chữ lên nét)
          const ne = { d: [], c: [], r: [] }, net = (ps, k = 1.7) => { for (let i = 1; i < ps.length; i++) ne.d.push([ps[i - 1], ps[i], k]); }, tron = (...ps) => ps.forEach(p => ne.c.push([p, 6])), gia = p => ne.r.push([[p[0] - 3, p[1] + 16], 18, 12, 0]);
          const nh = (p, chu, o = {}) => { const n = String(chu).length, g = o.dung ? 9 : ho(p[0], p[1] + 5, n, ne), op = Math.max(0, Math.min(1, (g - .8) / 1.5)); if (op < .02) return ""; ne.r.push([[p[0], p[1] + 1.2], n * 4.8 + .5, 6.6, 0]); return `<g${op < 1 ? ` opacity="${op.toFixed(2)}"` : ""}>${T(p[0], p[1] + 5, chu, o.c ? { c: o.c, b: 1, a: o.a } : { i: 1 })}</g>`; };
          // the: số khâu ghi ngay trên khâu (nền trắng); pg: nhãn khớp nằm trên phân giác góc ngoài của hai khâu gặp nhau tại khớp,
          // mờ dần khi hai khâu gần thẳng hàng (lúc phân giác đổi phía) để nhãn không nhảy chỗ
          const the = (p, chu, c) => { ne.r.push([p, 6.5, 7.5, 0]); return `<g class="the"><rect x="${V.f(p[0] - 6.5)}" y="${V.f(p[1] - 7.5)}" width="13" height="15" rx="3" fill="#fff"/>${T(p[0], p[1] + 5, chu, { c, b: 1 })}</g>`; }, giua = (a, c) => [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2];
          const pg = (K, P1, P2, k, chu) => { const e = (P) => { const l = Math.hypot(P[0] - K[0], P[1] - K[1]); return [(P[0] - K[0]) / l, (P[1] - K[1]) / l]; }, a = e(P1), c = e(P2), u = [a[0] + c[0], a[1] + c[1]], l = Math.hypot(u[0], u[1]), w = Math.max(0, Math.min(1, (l - .3) / .3)); if (w < .02) return ""; const s0 = nh([K[0] - k * u[0] / l, K[1] - k * u[1] / l], chu); return w < 1 && s0 ? `<g opacity="${w.toFixed(2)}">${s0}</g>` : s0; };
          const q1 = (x, y, r0, a, b0) => { for (let k = 0; k < 8; k++) ne.d.push([V.P(x, y, r0, a + (b0 - a) * k / 8), V.P(x, y, r0, a + (b0 - a) * (k + 1) / 8), 2]); return quay(V, x, y, r0, a, b0, m, { s: M.vt, m: m.vt }); }, rad = (c, p, k) => { const l = Math.hypot(p[0] - c[0], p[1] - c[1]); return [p[0] + k * (p[0] - c[0]) / l, p[1] + k * (p[1] - c[1]) / l]; };
          if (b === 1) return V.anh(`hinh/c1/k${v.k + 1}.webp`, 40, 0, 280, v.k === 3 || v.k === 4 ? 236 : 192) + T(180, 246, `Khớp loại ${r.lk}: khóa ${r.lk}, còn ${6 - r.lk}`, { b: 1 });
          if (b === 3) { const g = nam(v), { A, B, Dd, E, Cc } = g, ra = Math.max(38, 10 / Math.sin(v.a * D / 2)), rb = Math.max(38, 10 / Math.sin(v.b * D / 2));
            net([A, B]); net([E, Dd]); tron(A, B, Dd, E); gia(A); gia(E); if (Cc) { net([B, Cc, Dd]); tron(Cc); }
            const s1 = (Cc ? V.th([B, Cc, Dd], { s: M.tg }) + V.kq(...Cc) : "") + V.th([A, B], { s: M.dan }) + V.th([E, Dd], { s: M.dan }) + V.L("M92 190H258", { w: 1.4 }) + V.G(175, 191, 0, V.gachgia(34)) + V.gd(...A) + V.gd(...E) + kh(V, B, Dd)
              + V.cung(...A, 26, 0, -v.a * D, { s: M.dan, w: 2 }) + V.cung(...E, 26, PI, PI + v.b * D, { s: M.dan, w: 2 }) + V.T(A[0] + ra * Math.cos(-v.a * D / 2), A[1] + ra * Math.sin(-v.a * D / 2) + 5, "α", { c: M.dan, b: 1, nen: 1 }) + V.T(E[0] - rb * Math.cos(v.b * D / 2), E[1] - rb * Math.sin(v.b * D / 2) + 5, "β", { c: M.dan, b: 1, nen: 1 });
            const kep = p => [Math.min(350, Math.max(10, p[0])), Math.min(238, Math.max(14, p[1]))];   // nhãn không ra ngoài khung ở góc cực trị
            return s1 + nh([62, 194], "A", { dung: 1 }) + nh([290, 194], "E", { dung: 1 }) + nh(kep([B[0] - 17, B[1] - 13]), "B") + nh(kep([Dd[0] + 17, Dd[1] - 13]), "D") + (Cc ? nh(kep([Cc[0] + 20, Cc[1] - 6]), "C") : T(180, 30, "Khâu 2 và 3 không nối được với nhau", { c: M.luc, b: 1 })); }
          if (b === 4) { // cam tròn lệch tâm e quay quanh O; cần đẩy thẳng đứng trên đường x = 150, luôn nằm trong rãnh dẫn hướng
            const O = [150, 170], e = 16, R = 46, q = t * 1.6, K = [O[0] + e * Math.cos(q), O[1] + e * Math.sin(q)], rl = v.x ? 18 : 0, y = K[1] - Math.sqrt((R + rl) ** 2 - (150 - K[0]) ** 2), L = v.x ? 86 : 105, a = q * -2.4;
            return V.C(...K, R, { f: "#fdf0e2", s: M.dan, w: 3 }) + V.gd(...O) + V.kq(...K, 3.5) + V.L(`M${V.S(O)}L${V.S(K)}`, { s: M.dan, w: 2 })
              + (v.x ? V.th([[150, y], [150, y - L]], { s: M.bd }) + V.C(150, y, rl, { f: m.thep, s: M.tg, w: 2 }) + V.L(`M150 ${V.f(y)}L${V.S(V.P(150, y, rl, a))}`, { s: M.luc, w: 3 }) + V.kq(150, y) : V.L(`M150 ${V.f(y)}l-7 -16V${V.f(y - L)}h14V${V.f(y - 16)}Z`, { f: "#dbe7fd", s: M.bd, w: 2 }))
              + V.L("M141 40V68M159 40V68", { w: 2 }) + V.G(141, 54, 90, V.gachgia(28)) + V.G(159, 54, -90, V.gachgia(28)) + q1(...O, 30, .5, 2)
              + T(226, 196, "1 cam", { a: "start", c: M.dan, b: 1 }) + (v.x ? T(184, y + 6, "2 con lăn", { a: "start", c: M.tg, b: 1 }) : "") + T(184, 32, v.x ? "3 cần đẩy" : "2 cần đẩy", { a: "start", c: M.bd, b: 1 }); }
          if (b === 5) return (v.t ? "" : T(10, 18, "Cơ cấu nguyên vẹn: W = 1", { a: "start", c: M.phu })) + xocHinh(V, m, v.t, v.t ? -PI / 4 : -PI / 4 - t * 1.2, !v.t);
          const c = b === 0 ? 0 : v.c, A = [70, 180], q = -t * 1.3 - .9;  // q giảm dần: tay quay quay ngược chiều kim đồng hồ trên màn hình
          if (c === 2) { const p = [[80, 180], [170, 60], [280, 180]]; return V.th(p.slice(0, 2), { s: M.tg }) + V.th(p.slice(1), { s: M.bd }) + V.gd(...p[0]) + V.gd(...p[2]) + V.kq(...p[1]) + so(V, 110, 116, 1, { c: M.tg }) + so(V, 240, 116, 2, { c: M.bd }) + T(180, 30, "Đứng im", { c: M.luc, b: 1 }); }
          if (c === 1) { const B = [A[0] + 44 * Math.cos(q), A[1] + 44 * Math.sin(q)], Cc = [B[0] + Math.sqrt(150 ** 2 - (B[1] - 180) ** 2), 180];
            net([A, B]); net([B, Cc]); tron(A, B, Cc); gia(A); ne.r.push([Cc, 19, 11, 0], [[220, 197], 92, 4, 0]);
            return q1(...A, 58, -1.4, -2.4) + V.G(220, 193, 0, V.gachgia(180)) + V.gd(...A) + V.th([A, B], { s: M.dan }) + V.th([B, Cc], { s: M.tg }) + V.ct(...Cc, 0, { k: 1, f: m.vang }) + the(giua(A, B), 1, M.dan) + the(giua(B, Cc), 2, M.tg) + V.kq(...A) + V.kq(...B)
              + nh([Cc[0], 154], 3, { c: M.bd }) + nh([52, 180], "A") + pg(B, A, Cc, 15, "B") + nh([Cc[0] + 28, 166], "C"); }
          if (c === 3) { const E = [270, 200], A3 = [70, 200], B = [A3[0] + 40 * Math.cos(q), A3[1] + 40 * Math.sin(q)], w = -PI / 2 + .5 * Math.sin(t * 2.1), Dd = [E[0] + 50 * Math.cos(w), E[1] + 50 * Math.sin(w)], Cc = V.giao(B, 150, Dd, 150, -1);
            return V.th([A3, B], { s: M.dan }) + V.th([E, Dd], { s: M.dan }) + (Cc ? V.th([B, Cc, Dd], { s: M.tg }) + V.kq(...Cc) : "") + V.gd(...A3) + V.gd(...E) + kh(V, B, Dd) + T(180, 244, "hai khâu dẫn: 1 và 4", { c: M.dan, b: 1 }); }
          const E = [262, 180], B = [A[0] + 46 * Math.cos(q), A[1] + 46 * Math.sin(q)], Cc = V.giao(B, 170, E, 104, -1), mm = b === 0;
          net([A, B]); net([B, Cc]); net([Cc, E]); net([[82, 180], [250, 180]], .7); tron(A, B, Cc, E); gia(A); gia(E); ne.r.push([[166, 185], 18, 5, 0]);
          return q1(...A, 60, -1.4, -2.4) + V.L("M82 180H250", { w: 1.4 }) + V.G(166, 181, 0, V.gachgia(34)) + V.gd(...A) + V.gd(...E) + V.th([A, B], { s: M.dan }) + V.th([B, Cc], { s: M.tg }) + V.th([Cc, E], { s: M.bd }) + the(giua(A, B), 1, M.dan) + the(giua(B, Cc), 2, M.tg) + the(giua(Cc, E), 3, M.bd) + V.kq(...A) + V.kq(...E) + kh(V, B, Cc)
            + nh([52, 180], "A") + nh([282, 180], "D", { dung: 1 }) + nh([166, 164], mm ? "4 (giá)" : 4, { c: M.gia }) + pg(B, A, Cc, 16, "B") + pg(Cc, B, E, 21, "C");
            + nh([(Cc[0] + E[0]) / 2 + 14, (Cc[1] + E[1]) / 2], 3, { c: M.bd }) + nh([(B[0] + Cc[0]) / 2 - 10 * (Cc[1] - B[1]) / 170, (B[1] + Cc[1]) / 2 + 10 * (Cc[0] - B[0]) / 170 - 4], 2, { c: M.tg }) + nh([(A[0] + B[0]) / 2 - 11 * (B[1] - A[1]) / 46, (A[1] + B[1]) / 2 + 11 * (B[0] - A[0]) / 46], 1, { c: M.dan });
        }, { tuDo: 1 });
      },
      buoc: [
        { ten: "Khâu và khớp", keo: [], bai: String.raw`Muốn đọc cấu tạo một cái máy, trước hết em nhìn hai thứ:

- **Khâu**: một khối cứng chuyển động như một vật. Một khâu có thể gồm nhiều chi tiết bắt chặt với nhau.
- **Khớp**: chỗ hai khâu nối với nhau mà vẫn cử động được.

Khâu đứng yên gọi là **giá**. Khâu nhận chuyển động từ bên ngoài (từ động cơ) gọi là **khâu dẫn**, thường đánh số 1.

Hình bên có khâu dẫn **1**, thanh **2**, thanh **3** và giá **4**.`, hoi: ["Thanh truyền có thân, nắp, bu lông, đai ốc, bạc lót. Nó là mấy khâu?", ["5 khâu", 0, "Đó là 5 loại chi tiết. Chúng bắt chặt vào nhau nên không cử động tương đối."], ["1 khâu", 1, "Đúng. Cả cụm chuyển động như một khối cứng."]], so: () => ["\\text{3 khâu động}+\\text{1 giá}"] },
        { ten: "Khớp khóa chuyển động", keo: ["k"], bai: String.raw`Một vật thả tự do trong không gian có **6** cách chuyển động: trượt theo 3 trục và quay quanh 3 trục. Mỗi cách là một **bậc tự do**.

Khớp nối khóa bớt một số cách. Khóa bao nhiêu thì gọi là **khớp loại** bấy nhiêu:

$$\text{còn lại}=6-\text{loại khớp}$$

Kéo thanh trượt để xem từng khớp. Hai khớp gặp nhiều nhất là **quay** và **tịnh tiến**, đều là loại 5.`, hoi: ["Khớp quay (bản lề) khóa mấy bậc tự do?", ["1", 0, "1 là số còn lại: chỉ còn quay."], ["5", 1, "Đúng. Khóa 5, chỉ còn quay quanh chốt, nên gọi là khớp loại 5."]], so: (v, r) => [`\\text{còn lại}=6-${r.lk}=${6 - r.lk}`] },
        { ten: "Đếm bậc tự do", keo: ["c"], bai: String.raw`Trong mặt phẳng, mỗi khâu chỉ có **3** bậc tự do. Khớp loại 5 (quay, tịnh tiến) lấy đi **2**. Khớp loại 4 (hai răng ăn khớp, cam) lấy đi **1**.

$$W=3n-(2p_5+p_4)$$

- $n$: số khâu **động**, không đếm giá.
- $p_5$, $p_4$: số khớp loại 5, loại 4.

$W=1$: cần **một** khâu dẫn thì cơ cấu chuyển động xác định. $W=0$: nếu không có ràng buộc thừa (xem bước 5) thì hệ không chuyển động được, đó là giàn.`, hoi: ["Quên trừ giá, đếm $n=4$ cho cơ cấu bốn khâu thì ra bao nhiêu?", ["$W=1$", 0, "Đó là kết quả đúng, với $n=3$."], ["$W=4$", 1, "Đúng, 3·4 − 2·4 = 4 và đáp số này sai. Giá đứng yên nên không đếm."]], so: (v, r) => ({ ct: [`W=3\\cdot ${r.n}-(2\\cdot ${r.p5}+0)=${r.W}`], xau: r.W < 1, loi: r.W < 1 ? "W = 0: hệ này không có ràng buộc thừa nên không chuyển động được, đó là giàn chứ không phải cơ cấu." : r.W === 1 ? "Cho một khâu dẫn chuyển động là vị trí mọi khâu khác được xác định." : "Cần hai khâu dẫn thì chuyển động mới xác định." }) },
        { ten: "Cần mấy khâu dẫn?", keo: ["a", "b"], bai: String.raw`Cơ cấu **năm khâu** có $n=4$, $p_5=5$:

$$W=3\cdot4-2\cdot5=2$$

Chỉ biết góc $\alpha$ thì chưa biết điểm C ở đâu. Phải biết thêm $\beta$. Em kéo riêng từng góc: khâu kia đứng yên mà cơ cấu vẫn chạy.

Muốn chuyển động xác định: **số khâu dẫn = số bậc tự do $W$**.`, hoi: ["Cơ cấu có $W=2$ mà chỉ lắp một động cơ thì sao?", ["Vẫn chạy đúng", 0, "Còn một bậc tự do chưa ai điều khiển."], ["Chuyển động không xác định", 1, "Đúng. Phải có hai khâu dẫn."]], so: v => ({ ct: ["W=3\\cdot4-2\\cdot5=2\\;\\Rightarrow\\;\\text{2 khâu dẫn}"], xau: !nam(v).Cc, loi: nam(v).Cc ? "" : "Với hai góc này, khâu 2 và 3 không nối được với nhau: không lắp được cơ cấu. Em kéo lại α hoặc β." }) },
        { ten: "Bậc tự do thừa", keo: ["x"], bai: String.raw`Cam đẩy cần có **con lăn**: $n=3$, $p_5=3$, $p_4=1$, tính ra $W=2$. Nhưng quay cam một vòng thì cần chỉ có một cách đi.

Số dư ra là việc **con lăn tự xoay** quanh tâm nó (vạch đỏ). Xoay hay không thì cần vẫn đi như cũ. Đó là **bậc tự do thừa** $s$, phải trừ đi.

Ngược lại, có khi một khâu và các khớp của nó chỉ lặp lại ràng buộc mà các khâu khác đã tạo ra (cơ cấu vẽ elip, hình 1.20). Công thức đã trừ cả ràng buộc lặp lại nên tính ra $W$ nhỏ hơn thực tế. Số ràng buộc lặp lại đó là **ràng buộc thừa** $r$, phải cộng lại:

$$W=3n-(2p_5+p_4)+r-s$$`, hoi: ["Con lăn tự xoay không làm đổi chuyển động của cần, vậy lắp con lăn để làm gì?", ["Để giảm mòn: lăn thay cho trượt", 1, "Đúng. Đầu nhọn trượt trên mặt cam nên mòn nhanh hơn."], ["Để tăng bậc tự do của cần", 0, "Bậc tự do thêm vào là thừa: nó không làm đổi quy luật chuyển động của cần."]], so: v => v.x ? ["W=3\\cdot3-(2\\cdot3+1)-1=1"] : ["W=3\\cdot2-(2\\cdot2+1)=1"] },
        { ten: "Tách nhóm Atxua", keo: ["t"], tinh: v => v.t > 0, goiTinh: "Sơ đồ tĩnh: kéo thanh về 0 để xem cơ cấu chuyển động", bai: String.raw`Để **xếp loại** cơ cấu, em cắt nó thành khâu dẫn và các **nhóm Atxua**: nhóm khâu có bậc tự do bằng 0, không cắt nhỏ hơn được nữa.

- 2 khâu, 3 khớp: nhóm **loại 2**.
- 4 khâu, 6 khớp, có khâu cơ sở nối 3 khớp và không có chuỗi kín: nhóm **loại 3**. (Nếu 4 khâu tạo thành chuỗi kín 4 cạnh thì là nhóm loại 4.)

Cắt từ chỗ **xa khâu dẫn nhất** cắt vào. Loại của cơ cấu là loại của nhóm **cao nhất**.

Khi làm việc, cơ cấu nguyên vẹn: các khâu nối liền nhau. Tách nhóm chỉ là **sơ đồ** để phân tích cấu trúc, vẽ cơ cấu ở một vị trí cố định, không phải tháo máy ra. Kéo thanh trượt: tách nhóm (4, 5) màu xanh dương trước, rồi nhóm (2, 3) màu tím. Còn lại khâu dẫn 1 (màu cam) nối với giá.`, hoi: ["Cơ cấu có một nhóm loại 2 và một nhóm loại 3 thì xếp loại mấy?", ["Loại 2", 0, "Lấy nhóm cao nhất, không lấy nhóm thấp."], ["Loại 3", 1, "Đúng. Theo nhóm cao nhất."]], so: () => ["3\\cdot2-2\\cdot3=0\\;\\;\\text{(mỗi nhóm)}"] },
      ],
    },
    gt: String.raw`## 1.1. Những khái niệm cơ bản

### 1.1.1. Cơ cấu

**Cơ cấu** là những thành phần cơ bản của máy có chuyển động xác định. Đó là những hệ thống cơ học dùng để biến đổi chuyển động của một hay một số vật thể thành chuyển động cần thiết của các vật thể khác.

Nhiệm vụ của cơ cấu là thực hiện các yêu cầu kỹ thuật nhờ chuyển động của các phần tử của nó. Các phần tử của cơ cấu gồm các **khâu** và **khớp**.

### 1.1.2. Chi tiết máy

**Chi tiết máy** là bộ phận không thể tháo rời nhỏ hơn được nữa của cơ cấu hay của máy. Ví dụ: bu lông, đai ốc, trục, bánh răng.

### 1.1.3. Khâu

Một hay một số chi tiết máy liên kết với nhau tạo thành một bộ phận có chuyển động tương đối so với bộ phận khác trong cơ cấu hoặc máy được gọi là **khâu**.

[1.1] Thanh truyền

Thanh truyền (hình 1.1) gồm nhiều chi tiết máy nối cứng với nhau. Các chi tiết này không chuyển động tương đối với nhau khi thanh truyền chuyển động, nên thanh truyền được coi là **1 khâu**.

Khi xét cấu tạo của cơ cấu chỉ xét đến khâu, coi khâu là thành phần cơ bản trong cơ cấu và máy, đồng thời xem khâu như vật rắn tuyệt đối.

Tên gọi: khâu dẫn, khâu bị động, khâu cố định (giá).

### 1.1.4. Khớp

Vị trí nối động giữa hai khâu liền nhau để hạn chế một phần chuyển động tương đối giữa chúng được gọi là **khớp động** (gọi tắt là khớp). Toàn bộ chỗ tiếp xúc giữa hai khâu trong khớp động được gọi là **thành phần khớp động**.

[1.2] Khớp động và thành phần khớp động

Thông số xác định vị trí tương đối giữa các thành phần khớp động trên cùng một khâu gọi là **kích thước động**. Nó ảnh hưởng đến các thông số động học, động lực học của cơ cấu.

Khớp động được phân loại theo nhiều cách.

#### a) Theo số bậc tự do bị hạn chế (số ràng buộc)

Nếu để rời 2 khâu trong không gian, sẽ có 6 khả năng chuyển động tương đối độc lập với nhau: 3 khả năng tịnh tiến theo 3 trục, ký hiệu $T_x$, $T_y$, $T_z$ và 3 khả năng quay quanh 3 trục, ký hiệu $Q_x$, $Q_y$, $Q_z$ (hình 1.3). Mỗi khả năng chuyển động như vậy được gọi là một **bậc tự do**. Nói cách khác, hai khâu để rời trong không gian có 6 bậc tự do tương đối với nhau.

[1.3] Các bậc tự do

Nếu cho hai khâu tiếp xúc với nhau tạo thành khớp động thì giữa chúng xuất hiện những ràng buộc về mặt hình học, hạn chế bớt bậc tự do tương đối của nhau. Số bậc tự do bị khớp hạn chế bớt được gọi là **số ràng buộc**. Khớp có $k$ ràng buộc được gọi là **khớp loại k** ($0&lt;k&lt;6$, bảng 1.1).

Ví dụ: khớp hạn chế 1 bậc tự do giữa 2 khâu gọi là khớp loại 1, số bậc tự do còn lại là 5.

#### Bảng 1.1. Các loại khớp động

[k1] Loại 1: cầu trên mặt phẳng. Hạn chế 1, còn 5
[k2] Loại 2: trụ trên mặt phẳng. Hạn chế 2, còn 4
[k3] Loại 3: khối hộp trên mặt phẳng. Hạn chế 3, còn 3

[k4] Loại 3: khớp cầu. Hạn chế 3, còn 3
[k5] Loại 4: khớp cầu có chốt. Hạn chế 4, còn 2
[k6] Loại 4: khớp trụ. Hạn chế 4, còn 2

[k7] Loại 5: khớp quay (bản lề). Hạn chế 5, còn 1
[k8] Loại 5: khớp tịnh tiến. Hạn chế 5, còn 1
[k9] Loại 5: khớp vít. Hạn chế 5, còn 1

#### b) Theo tính chất tiếp xúc

**Khớp loại thấp** là khớp động có các khâu tiếp xúc nhau theo **mặt**. Ưu điểm: khả năng truyền tải lớn, lâu mòn hơn so với khớp loại cao. Ví dụ: khớp quay (bản lề), khớp cầu, khớp trượt.

Cơ cấu tay quay con trượt (hình 1.4) có khớp quay tại O, A, B và khớp trượt tại A là các khớp loại thấp.

[1.4] Cơ cấu tay quay con trượt

**Khớp loại cao** là khớp động có các khâu tiếp xúc nhau theo **đường** hoặc **điểm**. Khớp loại cao thực hiện được những chuyển động phức tạp hơn so với khớp loại thấp.

Ví dụ: cơ cấu cam, truyền động giữa 2 bánh răng, bánh ma sát. Cơ cấu cam – cần đẩy (hình 1.5) có 1 khớp cao tại vị trí tiếp xúc giữa con lăn và cam.

[1.5] Cơ cấu cam – cần đẩy

#### c) Theo tính chất của chuyển động tương đối giữa các khâu

Có khớp tịnh tiến, khớp quay, khớp phẳng và khớp không gian. **Khớp phẳng** dùng để nối động các khâu trong cùng một mặt phẳng hay trên những mặt phẳng song song với nhau. **Khớp không gian** nối động các khâu nằm trên những mặt phẳng không song song với nhau.

Đối với những khâu chuyển động trong một mặt phẳng, khi chưa nối động bậc tự do bằng 3. Sau khi nối động, bậc tự do có thể bằng 2 hoặc 1. Nói cách khác, khâu bị hạn chế 4 hoặc 5 bậc tự do, do vậy trong mặt phẳng chỉ có khớp loại 4 và loại 5.

### 1.1.5. Lược đồ động

Để thuận tiện khi giải bài toán cấu tạo cơ cấu, các khâu được biểu diễn bằng các sơ đồ đơn giản gọi là **lược đồ** của khâu và khớp. Lược đồ khâu phải thể hiện đầy đủ thành phần khớp động và các kích thước ảnh hưởng đến tính chất động học của cơ cấu. Tương tự, các khớp được biểu diễn bằng các hình vẽ quy ước gọi là lược đồ động của khớp.

::vd Ví dụ 1.1. Khớp quay

Khâu động và khâu cố định được nối động với nhau như hình 1.6a. Chuyển động tương đối giữa 2 khâu là chuyển động quay, do đó khớp động là **khớp quay**. Khớp quay hạn chế 5 bậc tự do, khâu động chỉ còn quay quanh trục z, nên là khớp **loại 5**. Thành phần khớp động tiếp xúc mặt nên khớp quay là khớp **loại thấp**.

Trong lược đồ động (hình 1.6b), khớp quay được vẽ bằng một hình tròn, các khâu là những đoạn thẳng nối với hình tròn đó.

[1.6] Khớp quay và lược đồ động khớp quay

::

::vd Ví dụ 1.2. Khớp tịnh tiến

Khâu động và khâu cố định được nối động với nhau như hình 1.7a. Khâu động có thể trượt tương đối với khâu cố định nên khớp động là **khớp trượt** (khớp tịnh tiến). Sau khi nối động, khâu động chỉ còn một bậc tự do duy nhất là tịnh tiến theo trục x. Khớp này hạn chế 5 bậc tự do nên là khớp **loại 5**, tiếp xúc mặt nên là khớp **loại thấp**.

[1.7] Khớp tịnh tiến và lược đồ động khớp tịnh tiến

::

::vd Ví dụ 1.3. Trục khuỷu – thanh truyền – pittông

Cụm cơ cấu gồm trục khuỷu, thanh truyền và xilanh – pittông trong động cơ đốt trong của ô tô nối động như hình 1.8a.

- Trục khuỷu quay, đặt tại khớp quay A (gối đỡ cố định).
- Thanh truyền quay so với trục khuỷu: khớp quay tại B.
- Pittông tịnh tiến trong xilanh nên được thay bằng con trượt tại C. Thanh truyền quay tương đối với pittông: khớp quay tại C.

Nối các khớp quay và con trượt bằng các khâu thẳng thay cho các chi tiết máy, ta được lược đồ động như hình 1.8b.

[1.8] Cơ cấu trục khuỷu – thanh truyền – pittông và lược đồ động

::

### 1.1.6. Chuỗi động và cơ cấu

#### a) Chuỗi động

**Chuỗi động** là tập hợp các khâu liên kết với nhau bằng các khớp động trong một hệ thống.

- **Chuỗi động phẳng** (hình 1.9a, b): các khâu chuyển động trong một mặt phẳng hoặc nhiều mặt phẳng song song với nhau.
- **Chuỗi động không gian** (hình 1.9c): các khâu chuyển động trong những mặt phẳng không song song với nhau.
- **Chuỗi động kín** (hình 1.9a): các khâu tạo thành một hay nhiều chu vi khép kín, mỗi khâu phải tham gia ít nhất 2 khớp động.
- **Chuỗi động hở** (hình 1.9b, c): các khâu không tạo thành chu vi khép kín, có những khâu chỉ tham gia 1 khớp động.

[1.9] Các loại chuỗi động

**Ghi chú của web:** nếu kể cả giá là một khâu thì hai đĩa ở hình 1.9c cùng giá tạo thành một chu vi khép kín, tức là chuỗi kín; hình chỉ hở khi không tính giá.

#### b) Cấu tạo cơ cấu

Quan sát cơ cấu bốn khâu bản lề và cơ cấu tay quay con trượt trong hình 1.10.

[1.10a] Cơ cấu bốn khâu bản lề
[1.10b] Cơ cấu tay quay con trượt

Cơ cấu **bốn khâu bản lề** (hình 1.10a): khâu 1 là khâu dẫn, khâu 4 là khâu cố định. Khâu 1 nối với khâu 2 bởi khớp quay B, khâu 2 nối với khâu 3 bởi khớp quay C, khâu 3 nối với khâu 4 bởi khớp quay D.

Cơ cấu **tay quay con trượt** (hình 1.10b): khâu 1 là khâu dẫn, khâu 4 là khâu cố định. Khâu 1 nối với khâu 2 bởi khớp quay B, khâu 2 nối với khâu 3 bởi khớp quay C, khâu 3 nối với khâu 4 bởi khớp trượt C.

Như vậy, cơ cấu có cấu tạo gồm **chuỗi động, khâu dẫn và khâu cố định**.

Trong cơ cấu, khâu dẫn là khâu thể hiện quy luật chuyển động và được đánh số 1. Chuỗi động gồm nhiều khâu nối với nhau bằng khớp. Khớp nối chuỗi động với khâu dẫn và với khâu cố định được gọi là **khớp chờ** (hình 1.11: khớp quay B và khớp trượt C; hình 1.12: khớp quay B và D). Khâu cố định được gọi là **giá**, vẽ kèm những đường gạch xiên để chứng tỏ khâu không thể chuyển động (khâu 4).

[1.11] Phân tích cấu tạo cơ cấu tay quay con trượt

[1.12] Phân tích cấu tạo cơ cấu bốn khâu bản lề

## 1.2. Bậc tự do cơ cấu

**Bậc tự do (BTD) cơ cấu** là số khả năng chuyển động độc lập, cũng là số thông số độc lập cần để xác định vị trí của cơ cấu.

### 1.2.1. Cơ cấu phẳng

Giả sử có cơ cấu gồm $n$ khâu chuyển động, trong đó có $p_5$ khớp loại 5 và $p_4$ khớp loại 4.

Số bậc tự do của $n$ khâu khi chưa nối động là $3n$, vì mỗi khâu chuyển động tự do trong mặt phẳng có 3 BTD. Khi nối động, mỗi khớp loại 4 hạn chế 1 BTD và mỗi khớp loại 5 hạn chế 2 BTD. Số BTD giảm đi là $2p_5+p_4$. Như vậy:

$$W=3n-(2p_5+p_4)\tag{1.1}$$

Công thức (1.1) do nhà bác học Nga P. L. Tsebưsep (1821 – 1894) tìm ra năm 1869.

### 1.2.2. Cơ cấu không gian

Mỗi khâu chuyển động tự do có 6 bậc tự do. Vì vậy:

$$W=6n-(5p_5+4p_4+3p_3+2p_2+p_1)\tag{1.2}$$

Trong đó $p_5$, $p_4$, $p_3$, $p_2$, $p_1$ lần lượt là số khớp loại 5, 4, 3, 2, 1 có trong cơ cấu.

::note Vì sao khớp loại 5 lúc trừ 5, lúc trừ 2?

Khớp loại 5 luôn chỉ để lại **1** chuyển động. Trong không gian: 6 − 5 = 1. Trong mặt phẳng, mỗi khâu vốn chỉ có 3 bậc tự do nên phải trừ 2: 3 − 2 = 1. Khớp loại 4 để lại 2: 6 − 4 = 2 và 3 − 1 = 2.

::

### 1.2.3. Các ví dụ tính bậc tự do cơ cấu phẳng

::vd Ví dụ 1.4. Cơ cấu tay quay con trượt (hình 1.13)

[1.13] Cơ cấu tay quay con trượt

Số khâu động $n=3$. Số khớp loại 5: $p_5=4$ (3 khớp quay A, B, C và 1 khớp tịnh tiến C). Không có khớp loại 4: $p_4=0$.

$$W=3\cdot3-(2\cdot4+0)=1$$

$W=1$ chứng tỏ cơ cấu có 1 khả năng chuyển động độc lập: chỉ cần 1 thông số độc lập là xác định được toàn bộ vị trí của cơ cấu.

::

::vd Ví dụ 1.5. Cơ cấu bốn khâu bản lề (hình 1.14)

[1.14] Cơ cấu bốn khâu bản lề

Số khâu động $n=3$. Số khớp loại 5: $p_5=4$ (4 khớp quay A, B, C, D). $p_4=0$.

$$W=3\cdot3-(2\cdot4+0)=1$$

::

::vd Ví dụ 1.6. Cơ cấu máy bào xọc (hình 1.15)

Đánh số khâu theo nguyên tắc: khâu 1 là khâu dẫn, các khâu càng xa khâu dẫn được đánh số tăng dần.

[1.15] Cơ cấu máy bào xọc

- Số khâu động: $n=5$.
- Số khớp loại 5: $p_5=7$ (5 khớp quay O, A, B, C, D và 2 khớp tịnh tiến A, E).
- Số khớp loại 4: $p_4=0$.

$$W=3\cdot5-(2\cdot7+0)=1$$

::

::vd Ví dụ 1.7. Cơ cấu ép vật (hình 1.16)

[1.16] Cơ cấu ép vật và lược đồ

- Số khâu động: $n=5$.
- Số khớp loại 5: $p_5=7$ (6 khớp quay: 1A, 1B, 2C, 1D, 1E và 1 khớp tịnh tiến F). Tại C có ba khâu 2, 3, 4 gặp nhau nên phải đếm **2** khớp.
- Số khớp loại 4: $p_4=0$.

$$W=3\cdot5-(2\cdot7+0)=1$$

::

::note Nhiều khâu chung một chốt

$k$ khâu gặp nhau tại một chốt thì đếm $k-1$ khớp quay, không phải một khớp.

::

::vd Ví dụ 1.8. Cơ cấu máy nén (hình 1.17)

[1.17a] Máy nén hai pittông
[1.17b] Lược đồ

- Số khâu động: $n=5$.
- Số khớp loại 5: $p_5=7$ (5 khớp quay: 1O, 1A, 1B, 1C, 1D và 2 khớp tịnh tiến: 1C, 1D).
- Số khớp loại 4: $p_4=0$.

$$W=3\cdot5-(2\cdot7+0)=1$$

::

::vd Ví dụ 1.9. Cơ cấu máy bào ngang (hình 1.18)

[1.18] Lược đồ cơ cấu máy bào ngang

- Số khâu động: $n=6$.
- Số khớp loại 5: $p_5=8$ (6 khớp quay: 1A, 1B, 1C, 1D, 1E, 1F và 2 khớp tịnh tiến: 1C, 1F).
- Số khớp loại 4: $p_4=1$ (vị trí O ăn khớp của 2 bánh răng).

$$W=3\cdot6-(2\cdot8+1)=1$$

::

### 1.2.4. Bậc tự do thừa – ràng buộc thừa

Một số cấu trúc đặc biệt ảnh hưởng đến BTD của cơ cấu. Với những cơ cấu này phải chú ý khi áp dụng công thức (1.1), (1.2).

::vd Ví dụ 1.10. Cơ cấu cam có con lăn (hình 1.19)

[1.19] Cơ cấu cam – cần đẩy

Số khâu động $n=3$, $p_5=3$, 1 khớp loại 4 (giữa khâu 1 và 2):

$$W=3\cdot3-(2\cdot3+1)=2$$

Khâu 2 là con lăn tròn và khớp quay B đặt đúng vào tâm vòng tròn, nên bậc tự do thực tế của cơ cấu là 1. Bậc tự do thừa là chuyển động quay của con lăn quanh trục của nó: chuyển động này không ảnh hưởng đến các khâu còn lại. Do đó phải bỏ bớt 1 BTD thừa:

$$W=3\cdot3-(2\cdot3+1)-1=1$$

::

::vd Ví dụ 1.11. Cơ cấu vẽ elip (hình 1.20)

[1.20] Cơ cấu có ràng buộc thừa

Cơ cấu có 4 khâu động nối với nhau bằng 6 khớp loại 5:

$$W=3\cdot4-(2\cdot6+0)=0$$

Theo công thức thì cơ cấu không chuyển động. Nhưng nếu kích thước động các khâu thỏa mãn $AB=BC=BD$ và $\widehat{CAD}=90^\circ$ thì cơ cấu chuyển động được với $W=1$.

Trong tam giác vuông, đường trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền. Nên dù có khâu 1 hay không, trung điểm B vẫn cách A một đoạn bằng nửa CD. Khâu 1 và hai khớp quay A, B chỉ ràng buộc B chuyển động trên vòng tròn tâm A, bán kính $AB=CD/2$, điều B vốn đã làm. Đây là 1 **ràng buộc thừa**.

::

Vì vậy, công thức tính BTD của cơ cấu phẳng cuối cùng là:

$$W=3n-(2p_5+p_4)+r-s\tag{1.3}$$

Trong đó $r$ là số ràng buộc thừa, $s$ là số bậc tự do thừa. Muốn xác định $r$ phải phân tích đặc điểm hình học của cơ cấu. Muốn xác định $s$ phải phân tích đặc điểm chuyển động của các khâu.

### 1.2.5. Khâu dẫn, ý nghĩa của bậc tự do cơ cấu

BTD cơ cấu là số thông số độc lập cần để xác định vị trí của cơ cấu. Khi cho thông số xác định vị trí của một khâu biến thiên theo thời gian, tức là cho cơ cấu một quy luật chuyển động từ bên ngoài, khâu nhận quy luật đó được gọi là **khâu dẫn**. Nhờ sự nối động, chuyển động được truyền từ khâu dẫn tới toàn bộ cơ cấu. Thông thường, khâu dẫn nối với khâu cố định bằng khớp quay. Muốn chuyển động xác định, cơ cấu có bao nhiêu bậc tự do thì cần bấy nhiêu khâu dẫn.

Trong tính toán, thường lấy khâu dẫn là khâu có vận tốc góc không đổi hoặc thay đổi theo quy luật xác định. Ngoài khâu dẫn và khâu cố định, các khâu còn lại là khâu bị dẫn.

[1.21a] Cơ cấu bốn khâu
[1.21b] Cơ cấu năm khâu

Cơ cấu **bốn khâu** (hình 1.21a) có 1 bậc tự do nên chỉ cần 1 thông số độc lập (góc $\alpha$) là xác định hoàn toàn vị trí. Dừng khâu 1 thì các khâu còn lại cũng dừng.

Cơ cấu **năm khâu** (hình 1.21b) có 2 BTD ($n=4$, $p_5=5$, $p_4=0$) nên biết một góc $\alpha$ thì chưa thể xác định vị trí toàn bộ cơ cấu. Phải có 2 thông số độc lập là góc $\alpha$ và $\beta$. Nếu chỉ dừng một khâu thì các khâu còn lại vẫn chuyển động được. Phải dừng 2 khâu thì cả cơ cấu mới dừng.

Như vậy, cơ cấu có bao nhiêu bậc tự do thì cần bấy nhiêu khâu dẫn để xác định quy luật chuyển động của toàn bộ cơ cấu.

## 1.3. Xếp loại cơ cấu phẳng

### 1.3.1. Nguyên lý tạo thành cơ cấu

Mọi cơ cấu được tạo thành bằng cách nối khâu dẫn, hoặc một khâu nào đó của cơ cấu gốc, với khâu cố định bằng những chuỗi động có bậc tự do bằng không.

Xét cơ cấu phẳng chỉ chứa khớp loại 5. Một nhóm gồm $n$ khâu và $p_5$ khớp loại 5 phải thỏa điều kiện cần:

$$W=3n-2p_5=0\tag{1.4}$$

Những nhóm này phải không thể tách thành nhóm đơn giản hơn thỏa điều kiện (1.4), và được gọi là **nhóm tĩnh định** (nhóm Atxua). Vì số khâu và khớp là số nguyên nên có:

| Số khâu $n$ | Số khớp $p_5$ | Tên nhóm |
| 2 | 3 | nhóm 2 khâu 3 khớp |
| 4 | 6 | nhóm 4 khâu 6 khớp |
| 6 | 9 | nhóm 6 khâu 9 khớp |

::vd Ví dụ 1.12. Cơ cấu bốn khâu bản lề (hình 1.22)

[1.22] Cấu tạo của cơ cấu

Cơ cấu có $W=1$, gồm khâu dẫn 1 và nhóm Atxua BCD. Nhóm này có 2 khâu động và 3 khớp loại 5, thỏa điều kiện cần:

$$W=3n-2p_5=3\cdot2-2\cdot3=0$$

::

Ngoài ra, nhóm tĩnh định còn phải thỏa điều kiện đủ: không thể tách thành nhóm đơn giản hơn có bậc tự do bằng không.

### 1.3.2. Xếp loại nhóm Atxua

Những nhóm tĩnh định **không chứa chuỗi động kín** được xếp thành 2 loại:

- **Loại 2**: các nhóm có 2 khâu 3 khớp (hình 1.23a, b, c, d, e).
- **Loại 3**: các nhóm 4 khâu 6 khớp, hoặc nhiều hơn, có **khâu cơ sở** nối với các khâu khác của nhóm bằng 3 khớp động (hình 1.23f, h). Nhóm trên hình 1.23f có một khâu cơ sở, nhóm trên hình 1.23h có hai khâu cơ sở. Khâu cơ sở được gạch sọc để phân biệt.

[1.23] Nhóm Atxua – nhóm tĩnh định

Nhóm tĩnh định **có chuỗi động kín** được xếp loại theo số cạnh của chuỗi động kín đơn có nhiều cạnh nhất của nhóm. Hình 1.23g là nhóm Atxua loại 4, có một chuỗi động đơn khép kín 4 cạnh.

### 1.3.3. Xếp loại cơ cấu

Khâu dẫn là **cơ cấu loại 1**: khâu dẫn nối với khâu cố định bằng một khớp loại 5 (máy điện, tua bin, động cơ điện). Cơ cấu này không chứa nhóm tĩnh định.

**Loại cơ cấu** là loại của nhóm Atxua cao nhất có trong cơ cấu.

::vd Ví dụ 1.13. Xếp loại cơ cấu hình 1.24

[1.24] Tách nhóm Atxua

Cơ cấu được tách thành 2 nhóm Atxua:

- Nhóm loại 2 có 2 khâu (4, 7) và 3 khớp (2 khớp quay C, K và 1 khớp trượt K).
- Nhóm loại 3 có 4 khâu (2, 3, 5, 6) và 6 khớp quay (B, C, D, E, F, G).

Cơ cấu xếp theo nhóm có loại cao hơn, do đó đây là **cơ cấu loại 3**.

::

### 1.3.4. Những lưu ý khi tách nhóm Atxua

- Phải biết trước khâu dẫn. Cùng một cơ cấu, nếu thay đổi khâu dẫn, loại của cơ cấu có thể thay đổi. Cơ cấu hình 1.25: nếu khâu 1 là khâu dẫn, ta được cơ cấu loại 4 (hình 1.25a); nếu khâu 5 là khâu dẫn, ta được cơ cấu loại 3 (hình 1.25b).
- Tách từ những nhóm xa khâu dẫn đến gần khâu dẫn. Nhóm được tách là nhóm tĩnh định 2 khâu 3 khớp, 4 khâu 6 khớp, 6 khâu 9 khớp.
- Sau khi tách nhóm ra khỏi cơ cấu, phần còn lại phải là một cơ cấu hoàn chỉnh.
- Tách nhóm loại thấp trước. Nếu không được mới tách nhóm có loại cao hơn.
- Nếu trong cơ cấu có khớp loại 4 thì phải thay chúng bằng khớp loại 5.

[1.25] Tách nhóm Atxua khi đổi khâu dẫn

### 1.3.5. Thay khớp loại 4 bằng khớp loại 5

Phải thỏa mãn hai điều kiện.

**a) Bảo đảm bậc tự do không đổi.** Khớp loại 4 trong mặt phẳng hạn chế một bậc tự do, nên chuỗi động thay thế nó phải có BTD bằng −1:

$$3n-2p_5=-1$$

Chuỗi động đơn giản nhất thỏa điều kiện này gồm **1 khâu và 2 khớp loại 5**.

**b) Bảo đảm chuyển động tương đối giữa hai khâu không đổi.** Chuyển động tương đối của khâu này đối với khâu kia có thể xem là quay quanh tâm cong của hai thành phần khớp cao. Cho nên các khớp loại 5 thay thế phải đặt tại **tâm cong** đó (hình 1.26).

- Thành phần khớp loại 4 là **đường thẳng**: tâm cong ở vô cực, chuyển động tương đối là tịnh tiến, nên thay bằng khớp **tịnh tiến**.
- Thành phần khớp loại 4 là **điểm nhọn**: bán kính cong bằng không, nên thay bằng khớp **quay** đặt ngay tại điểm tiếp xúc.

[1.26] Thay thế khớp loại 4

Hình 1.27a là cơ cấu cam cần đầu bằng với cam là vòng tròn. Hình 1.27b là cơ cấu thay thế: khớp loại 4 được thay bằng khâu 3 và hai khớp loại 5, đó là khớp tịnh tiến C và khớp quay B.

[1.27] Cơ cấu cam và cơ cấu thay thế

## 1.4. Bài tập tham khảo

::vd Bài 1. Xếp loại cơ cấu máy bào xọc

[1.28] Tách nhóm Atxua máy bào xọc

Để xếp loại, trước tiên tách nhóm Atxua. Bắt đầu từ chỗ xa khâu dẫn nhất: nhóm **(4, 5)** gồm khớp C, D quay và E tịnh tiến. Phần còn lại tách tiếp nhóm **(2, 3)** gồm khớp A quay, A tịnh tiến và B quay. Cả hai đều là nhóm 2 khâu 3 khớp, loại 2.

Loại của cơ cấu xếp theo nhóm cao nhất: **cơ cấu loại 2**.

::

::vd Bài 2. Xếp loại cơ cấu ép vật hình 1.16

[1.29] Tách nhóm Atxua cơ cấu ép vật

Cơ cấu được tách thành 2 nhóm Atxua loại 2: nhóm (2, 3) và nhóm (4, 5). Vậy đây là **cơ cấu loại 2**.

::

::vd Bài 3. Xếp loại cơ cấu máy nén cho hai trường hợp

[1.30a] Con trượt C là khâu dẫn
[1.30b] Tay quay OA là khâu dẫn

**a) Con trượt C là khâu dẫn (khâu 1).** Tách nhóm (4, 5) với khớp B, D quay, D tịnh tiến; rồi nhóm (2, 3) với khớp C, A, O. Hai nhóm loại 2: **cơ cấu loại 2**.

**b) Tay quay OA là khâu dẫn (khâu 1).** Tách nhóm (4, 5) với khớp B, D quay, D tịnh tiến; rồi nhóm (2, 3) với khớp A, C quay, C tịnh tiến. Hai nhóm loại 2: **cơ cấu loại 2**.

::

::vd Bài 4. Xếp loại cơ cấu máy bào ngang

[1.31a] Cơ cấu ban đầu
[1.31b] Cơ cấu chỉ chứa khớp loại 5

Vị trí ăn khớp của hai bánh răng là khớp loại 4, nên trước khi tách nhóm phải đưa về khớp loại 5: thêm khâu 2 nối tâm cong của hai mặt răng. Số khâu và khớp thay đổi nhưng bậc tự do không đổi:

$$n=7,\;p_5=10,\;p_4=0\;\Rightarrow\;W=3\cdot7-2\cdot10=1$$

Tách được nhóm **(4, 5, 6, 7)** loại 3, có khâu cơ sở 5 nối ba khớp C, D, F; và nhóm **(2, 3)** loại 2. Xếp theo nhóm cao hơn: **cơ cấu loại 3**.

::

::vd Bài 5. Xếp loại cơ cấu nâng gàu xúc đất

[1.32] Cơ cấu nâng gàu xúc

- Số khâu động: $n=8$.
- Số khớp loại 5: $p_5=11$ (9 khớp quay: 1A, 2C, 2D, 1E, 1F, 1G, 1I và 2 khớp tịnh tiến: 1B, 1H).
- Số khớp loại 4: $p_4=0$.

$$W=3\cdot8-(2\cdot11+0)=2$$

Cơ cấu có 2 bậc tự do, nghĩa là có 2 khâu dẫn. Chọn khâu 1 và khâu 7. Tách được ba nhóm loại 2: nhóm (5, 8) với khớp C, G, F; nhóm (4, 6) với khớp D, E quay, H tịnh tiến; nhóm (2, 3) với khớp C, D quay, B tịnh tiến. Vậy đây là **cơ cấu loại 2**.

::

## 1.5. Câu hỏi ôn tập

1. Trình bày khái niệm, ý nghĩa bậc tự do của vật và bậc tự do của cơ cấu.
2. Trình bày các khái niệm: khâu, khớp động, thành phần khớp động, chuỗi động.
3. Trình bày cấu tạo, nguyên lý tạo thành cơ cấu. Ý nghĩa của khâu dẫn và khâu cố định trong cơ cấu.
4. Viết công thức tính bậc tự do của cơ cấu, ý nghĩa của các đại lượng trong công thức.
5. Trình bày những lưu ý khi tách nhóm tĩnh định (nhóm Atxua) trong cơ cấu.
6. Khi thay khớp loại 4 thành khớp loại 5 cần chú ý những nguyên tắc nào?
7. Nguyên tắc xếp loại nhóm Atxua, xếp loại cơ cấu?`.replace(/&lt;/g, "<"),
    bai: (() => {
      const N = (n, vi) => ["Số khâu động $n$", "khâu", n, 0, vi, `n=${n}`, [[n + 1, "Hình như em đếm luôn cả giá. Giá đứng yên nên không tính."]]];
      const P5 = (p, vi, nham, l) => ["Số khớp loại 5, $p_5$", "khớp", p, 0, vi, `p_5=${p}`, nham ? [[nham, l]] : []];
      const P4 = (p, vi) => ["Số khớp loại 4, $p_4$", "khớp", p, 0, vi, `p_4=${p}`, []];
      const W = (n, p5, p4 = 0) => { const w = 3 * n - 2 * p5 - p4; return ["Bậc tự do $W$", "", w, 0, "Cơ cấu phẳng nên mỗi khâu có 3 bậc tự do; khớp loại 5 lấy đi 2, khớp loại 4 lấy đi 1.", `W=3\\cdot ${n}-(2\\cdot ${p5}+${p4})=${w}`, [[3 * (n + 1) - 2 * p5 - p4, "Em đã đếm cả giá vào số khâu động."]]]; };
      const Lo = (k, vi, x = []) => ["Loại cơ cấu", "", k, 0, vi, `\\text{loại }${k}`, x];
      const cao = [[2, "Còn một nhóm cao hơn. Em tìm khâu nối với ba khớp khác."]];
      return [
        { ten: "Bài 1.1. Cơ cấu lật thùng", loai: "Đếm khâu, khớp", hinh: "lat", de: "Tính bậc tự do và xếp loại cơ cấu nâng hạ thùng. Xilanh 1 đẩy cần pittông 2; thùng 5 treo trên hai thanh 3 và 4.",
          cau: [N(5, "Xilanh 1, cần pittông 2, thanh 3, thanh 4, thùng 5."), P5(7, "6 khớp quay O₁, B, O₂, C, D, O₃ và 1 khớp tịnh tiến A (pittông trong xilanh).", 6, "Em quên khớp tịnh tiến giữa pittông và xilanh."), W(5, 7), Lo(2, "Khâu dẫn 1. Tách nhóm (4, 5) với khớp O₃, D, C rồi nhóm (2, 3) với khớp A, B, O₂. Cả hai có 2 khâu 3 khớp.")], ket: "Xilanh đẩy một hướng, thùng lật theo một đường xác định: W = 1." },
        { ten: "Bài 1.2a. Kìm bấm", loai: "Tự vẽ lược đồ", hinh: "kem", de: "Coi tay trên là khâu cố định; má dưới quay quanh chốt trên tay trên. Vẽ lược đồ ra giấy, tính bậc tự do và xếp loại cơ cấu.",
          cau: [N(3, "Tay dưới, thanh chống, má dưới. Tay trên đứng yên nên là giá."), P5(4, "4 khớp quay, một ở mỗi chốt."), W(3, 4), Lo(2, "Chọn thanh chống (nối với giá) làm khâu dẫn. Còn lại tay dưới và má dưới: 2 khâu 3 khớp. Tay dưới không nối với giá nên không phải khâu dẫn, dù là chỗ tay bóp.")], ket: "Kìm bấm thật ra là cơ cấu bốn khâu bản lề." },
        { ten: "Bài 1.2b. Máy ép tay", loai: "Tự vẽ lược đồ", hinh: "eptay", de: "Kéo tay đòn quanh gối B, thanh AC đẩy khuỷu C, đầu ép E trượt xuống. Tính bậc tự do và xếp loại.",
          cau: [N(5, "Tay đòn, thanh AC, thanh CD, thanh CE, đầu ép E."), P5(7, "6 khớp quay: B, A, D, E và 2 khớp tại C; 1 khớp tịnh tiến của đầu ép.", 6, "Tại C có 3 khâu gặp nhau nên phải đếm 2 khớp, không phải 1."), W(5, 7), Lo(2, "Tách nhóm (thanh CE, đầu ép) rồi nhóm (AC, CD). Hai nhóm loại 2.")], ket: "Giống hệt lược đồ hình 1.16. Lúc C gần thẳng hàng D và E, lực ép rất lớn." },
        { ten: "Bài 1.3a. Máy bào ngang", loai: "Có khớp loại 4", hinh: "baocan", de: "Thanh lắc DCE có rãnh. Con trượt C gắn trên bánh răng B, con trượt D quay quanh gối cố định. Đầu E nối với đầu bào. Tính bậc tự do và xếp loại.",
          cau: [N(6, "Bánh răng A, bánh răng B, con trượt C, con trượt D, thanh lắc, đầu bào E."), P5(8, "5 khớp quay A, B, C, D, E và 3 khớp tịnh tiến C, D, E.", 7, "Mỗi con trượt trong rãnh có hai khớp: một quay, một tịnh tiến."), P4(1, "Chỗ hai răng ăn khớp O."), W(6, 8, 1), Lo(3, "Thay khớp răng bằng một khâu hai khớp quay. Thanh lắc nối với ba khớp C, D, E nên là khâu cơ sở của nhóm 4 khâu 6 khớp.", cao)], ket: "Khâu cơ sở là dấu hiệu nhận ra nhóm loại 3." },
        { ten: "Bài 1.3b. Cần gạt nước", loai: "Tự vẽ lược đồ", hinh: "gat", de: "Động cơ quay tay quay OA, thanh AB kéo cần lắc quanh chốt D. Tính bậc tự do và xếp loại.",
          cau: [N(3, "Tay quay OA, thanh truyền AB, cần gạt BD. Cần và lưỡi gạt bắt chặt nên là một khâu."), P5(4, "4 khớp quay O, A, B, D."), W(3, 4), Lo(2, "Khâu dẫn OA và một nhóm 2 khâu 3 khớp.")], ket: "Tay quay quay tròn, cần gạt lắc qua lại: cơ cấu bốn khâu bản lề." },
        { ten: "Bài 1.4a. Bàn nâng chữ X", loai: "Đếm khâu, khớp", hinh: "ban", de: "Quay vít, đai ốc A trượt ngang làm hai thanh chéo nâng bàn lên. Đầu E là con lăn chạy trong rãnh của bàn, coi như con trượt. Coi đai ốc là khâu dẫn, tính bậc tự do và xếp loại.",
          cau: [N(5, "Đai ốc A, thanh AC, thanh DE, con trượt E, mặt bàn."), P5(7, "5 khớp quay A, B, C, D, E và 2 khớp tịnh tiến: đai ốc A trượt, con trượt E trong rãnh.", 6, "Em quên khớp tịnh tiến của con trượt E trong rãnh bàn."), W(5, 7), Lo(2, "Tách nhóm (con trượt E, mặt bàn) rồi nhóm (AC, DE).")], ket: "W = 1: chỉ cần quay một tay quay là bàn lên xuống." },
        { ten: "Bài 1.4b. Bơm ôxy", loai: "Có khớp loại 4", hinh: "bom", de: "Bánh răng dưới dẫn bánh răng trên, chốt B kéo khâu tam giác CDF, pittông trượt ngang tại G. Tính bậc tự do và xếp loại.",
          cau: [N(6, "2 bánh răng, thanh BC, khâu tam giác CDF, thanh dưới F, pittông."), P5(8, "7 khớp quay: tâm 2 bánh răng, B, C, D, F, gối dưới; 1 khớp tịnh tiến G."), P4(1, "Chỗ ăn khớp A."), W(6, 8, 1), Lo(3, "Khâu tam giác CDF nối ba khớp C, D, F: khâu cơ sở của nhóm 4 khâu 6 khớp.", cao)], ket: "Khâu tam giác gạch sọc là khâu cơ sở." },
        { ten: "Bài 1.5a. Máy nhào bột", loai: "Có khớp loại 4", hinh: "nhao", de: "Bánh răng O₁ dẫn. Chốt A trên bánh răng lớn kéo thanh AB. Chốt D trên bánh răng nhỏ có con trượt chạy trong rãnh của thanh CE. Tính bậc tự do và xếp loại.",
          cau: [N(6, "2 bánh răng, thanh AB, cần nhào BC, thanh CE, con trượt D."), P5(8, "7 khớp quay O₁, O₂, A, B, C, D, E và 1 khớp tịnh tiến D."), P4(1, "Chỗ hai bánh răng ăn khớp."), W(6, 8, 1), Lo(2, "Thay khớp răng xong, tách lần lượt nhóm (AB, BC) với khớp A, B, C; nhóm (con trượt D, CE); nhóm (khâu thay thế, bánh răng nhỏ). Cả ba là nhóm 2 khâu 3 khớp.", [[3, "Giáo trình ghi loại 3. Tách theo hình thì mọi nhóm đều là 2 khâu 3 khớp nên ra loại 2. Em hỏi lại thầy cô chỗ này."]])], ket: "Hai bánh răng cho hai chuyển động khác nhau, cộng lại tại cần nhào." },
        { ten: "Bài 1.5b. Cơ cấu hút sản phẩm", loai: "Đếm khâu, khớp", hinh: "hit", de: "Tay quay OA dẫn cần lắc BCD. Cần hút nối tại C, trượt trong con trượt E quay quanh gối cố định. Tính bậc tự do và xếp loại.",
          cau: [N(5, "Tay quay OA, thanh AB, cần lắc DBC, cần hút, con trượt E."), P5(7, "6 khớp quay O, A, B, D, C, E và 1 khớp tịnh tiến E."), W(5, 7), Lo(2, "Tách nhóm (cần hút, con trượt E) rồi nhóm (AB, DBC).")], ket: "B nằm giữa cần lắc: D, B, C cùng một khâu." },
        { ten: "Bài làm thêm. Gàu xúc", loai: "Hai khâu dẫn", hinh: "gau", de: "Cơ cấu nâng gàu có hai xilanh thủy lực. Đếm lại và tính bậc tự do.",
          cau: [N(8, "Hai xilanh (1, 7), hai cần pittông (2, 6), thanh 3, thanh 4, thanh 5, gàu 8."), P5(11, "9 khớp quay: A, I, E, F, G, 2 khớp tại C, 2 khớp tại D; 2 khớp tịnh tiến B, H.", 9, "Tại C và D đều có ba khâu gặp nhau: mỗi chỗ phải đếm 2 khớp."), W(8, 11), Lo(2, "Ba nhóm loại 2: (5, 8), (4, 6), (2, 3).")], ket: "W = 2 nên cần hai xilanh: một nâng cần, một gập gàu." },
      ];
    })(),
    tn: String.raw`? Cấu tạo của cơ cấu gồm những gì?
+ Khâu dẫn, chuỗi động, khâu cố định | Khâu dẫn nhận chuyển động, chuỗi động truyền đi, giá đứng yên làm chỗ dựa.
- Chuỗi động, khâu cố định | Thiếu khâu dẫn thì không có gì đưa chuyển động vào.
- Khâu dẫn, chuỗi động | Thiếu giá: không có gì để so chuyển động.
- Khâu dẫn, khâu cố định | Đó mới là cơ cấu loại 1, chưa đủ cho cơ cấu nói chung.
? Vật rắn chuyển động tự do trong không gian có bao nhiêu bậc tự do?
- 2 | Còn thiếu.
- 3 | 3 là trong mặt phẳng.
- 4 | Không có trường hợp này cho vật tự do.
+ 6 | 3 tịnh tiến và 3 quay.
? {tru} Khối trụ tròn đặt trên mặt phẳng có bao nhiêu bậc tự do?
+ 4 | Tiếp xúc theo đường khóa 2: không nhấc khỏi mặt, không nghiêng đầu. Còn 6 − 2 = 4.
- 5 | Đó là khối cầu, chạm tại một điểm.
- 6 | 6 là khi chưa chạm mặt phẳng.
- 3 | Đó là khối hộp, chạm theo mặt.
? Khớp loại thấp là khớp tiếp xúc theo gì?
- Đường | Đó là khớp loại cao.
+ Mặt | Diện tích lớn, áp suất nhỏ, lâu mòn.
- Điểm và đường | Đó là khớp loại cao.
- Điểm | Đó là khớp loại cao.
? {vit} Trục ren chuyển động so với đai ốc có mấy bậc tự do?
+ 1 | Quay bao nhiêu thì tiến bấy nhiêu, hai chuyển động dính nhau nên chỉ là một.
- 2 | Có quay và có tiến, nhưng không độc lập với nhau.
- 3 | Ren khóa 5 bậc tự do.
- 4 | Ren khóa 5 bậc tự do.
? Phát biểu nào đúng?
- Khớp trượt là khớp thấp | Đúng, nhưng các câu khác cũng đúng.
- Khớp tịnh tiến là khớp trượt | Đúng, nhưng các câu khác cũng đúng.
- Khớp trượt là khớp loại 5 | Đúng, nhưng các câu khác cũng đúng.
+ Tất cả đều đúng | Khớp trượt tiếp xúc mặt, chỉ còn 1 chuyển động tịnh tiến.
? {gau} Cơ cấu nâng gàu xúc có bao nhiêu khâu động và khớp quay?
- 8 và 10 | Đếm lại C và D: mỗi chỗ 2 khớp.
+ 8 và 9 | A, I, E, F, G và 2 khớp tại C, 2 khớp tại D.
- 8 và 12 | Nhiều hơn thực tế.
- 8 và 11 | 11 là tổng cả 2 khớp tịnh tiến B, H.
? {cay} Cơ cấu nâng hạ lưỡi cày có bao nhiêu khâu động và khớp động?
- 9 và 10 | F–E–G–lưỡi cày là một khâu, đừng tách ra.
+ 7 và 10 | Con trượt, AB, BCD, DE, FEG, GH, HI. Khớp: 9 quay và 1 tịnh tiến.
- 6 và 10 | Thiếu một khâu, có thể em quên con trượt A.
- 5 và 7 | Thiếu nhánh G–H–I.
? {cay} Bậc tự do của cơ cấu nâng hạ lưỡi cày là bao nhiêu?
- 3 | Tính lại 3n − 2p₅.
- 4 | Hình như em đếm cả giá.
- 2 | Tính lại với n = 7, p₅ = 10.
+ 1 | 3·7 − 2·10 = 1.
? {cay} Cơ cấu nâng hạ lưỡi cày là cơ cấu loại mấy? (Con trượt A là khâu dẫn)
- 1 | Loại 1 chỉ có một khâu dẫn và giá.
+ 2 | Ba nhóm (GH, HI), (DE, FEG), (AB, BCD) đều có 2 khâu 3 khớp.
- 3 | Không có khâu cơ sở nào nối ba khớp trong cùng một nhóm.
- 4 | Không có nhóm nào chứa chuỗi kín 4 cạnh.
? {bom} Cơ cấu bơm ôxy có bao nhiêu khâu động và khớp loại 5? (Tam giác gạch sọc CDF là một khâu)
+ 6 và 8 | 2 bánh răng, BC, tam giác CDF, thanh F, pittông. Khớp ăn răng tại A là loại 4 nên không tính vào 8.
- 8 và 11 | Đó là khi coi ba cạnh CD, DF, FC là ba khâu rời.
- 8 và 10 | Đếm lại: tam giác chỉ là một khâu.
- 7 và 8 | Thừa một khâu.
? {bom} Bậc tự do của cơ cấu bơm ôxy là bao nhiêu?
+ 1 | 3·6 − (2·8 + 1) = 1.
- 2 | Em quên trừ khớp loại 4 ở chỗ ăn răng.
- 3 | Tính lại.
- 4 | Hình như em đếm cả giá.
? {bom} Cơ cấu bơm ôxy tách được bao nhiêu nhóm tĩnh định?
- 1 | Còn nhóm chứa bánh răng trên.
+ 2 | Nhóm 4 khâu (BC, CDF, thanh F, pittông) và nhóm (khâu thay thế, bánh răng trên).
- 3 | Nhóm 4 khâu không tách nhỏ hơn được.
- 4 | Quá nhiều.
? {bom} Cơ cấu bơm ôxy xếp loại mấy?
- 1 | Loại 1 không có nhóm Atxua.
- 2 | Có nhóm cao hơn.
+ 3 | Khâu tam giác CDF là khâu cơ sở nối ba khớp.
- 4 | Không có chuỗi kín 4 cạnh trong nhóm.
? {bom} Khớp loại cao giữa hai răng của bơm ôxy được thay bằng gì?
+ Một khâu có hai khớp quay ở hai đầu | Hai mặt răng đều cong nên khớp quay đặt tại hai tâm cong.
- Một khâu có một khớp quay và một khớp tịnh tiến | Đó là khi một mặt là đường thẳng.
- Một khớp quay đặt ngay tại chỗ hai răng chạm nhau | Thay một khớp loại 4 phải dùng một khâu và hai khớp loại 5 thì bậc tự do mới giữ nguyên.
- Tất cả đều sai | Có một phương án đúng.`,
    tra: {
      ct: String.raw`Bậc tự do, cơ cấu phẳng | W=3n-(2p_5+p_4) | không đơn vị
Có ràng buộc thừa và bậc tự do thừa | W=3n-(2p_5+p_4)+r-s | không đơn vị
Bậc tự do, cơ cấu không gian | W=6n-(5p_5+4p_4+3p_3+2p_2+p_1) | không đơn vị
Điều kiện nhóm Atxua | 3n-2p_5=0 | 2–3, 4–6, 6–9
Nhiều khâu chung một chốt | \text{số khớp}=k-1 | k khâu`,
      them: String.raw`## Nhận ra loại khớp

| Khớp | Còn lại | Loại |
| Cầu trên phẳng | 5 | 1 |
| Trụ trên phẳng | 4 | 2 |
| Hộp trên phẳng, khớp cầu | 3 | 3 |
| Cầu có chốt, khớp trụ | 2 | 4 |
| Quay, tịnh tiến, vít | 1 | 5 |

## Thứ tự làm bài

1. Tìm giá, đánh số khâu động từ khâu dẫn.
2. Đếm khớp tại từng điểm. Con trượt trong rãnh có hai khớp: quay và tịnh tiến.
3. Tính $W$. Ra 1 thì cần một khâu dẫn.
4. Có khớp loại 4 thì thay bằng một khâu hai khớp loại 5.
5. Tách nhóm từ xa khâu dẫn về, tách nhóm loại 2 trước.
6. Loại cơ cấu bằng loại nhóm cao nhất.`,
      loi: `Đếm cả giá vào số khâu động | Giá đứng yên, không tính vào n. Đếm nhầm thì W dư ra 3.
Chỗ ba khâu gặp nhau chỉ đếm một khớp | Phải đếm hai. Ví dụ điểm C của máy ép.
Con trượt chỉ đếm một khớp | Con trượt vừa quay với thanh, vừa trượt trên giá: hai khớp.
Coi mỗi chi tiết là một khâu | Bắt chặt vào nhau thì cả cụm là một khâu.
Quên con lăn của cam | Con lăn tự xoay là bậc tự do thừa, phải trừ 1.
Xếp loại theo nhóm thấp nhất | Lấy nhóm cao nhất.`,
    },
  });
}
