/* Chương 11. Truyền động xích. Hình 3D: mo-hinh-3d/f11.py. */
"use strict";
(() => {
  const goc = x => String(x).replace(".", ","), PI = Math.PI, D = PI / 180, A = "hinh/c11/";
  const d2 = (x, k = 2) => Web.so(x, k).replace("−", "-").replace(",", "{,}"), Dc = (p, z) => p / Math.sin(PI / z);
  // Dấu "=" chỉ khi số hiển thị đúng bằng giá trị; làm tròn thì "≈"
  const kq = (x, k = 2) => (Math.abs(x - Math.round(x * 10 ** k) / 10 ** k) < 1e-9 * Math.max(1, Math.abs(x)) ? "=" : "\\approx ") + d2(x, k);
  // Khoảng cách trục tính lại từ số mắt X đã chọn (nghiệm của (11.6))
  const aTu = (X, p, z1, z2) => { const a = X - (z1 + z2) / 2, c = ((z2 - z1) / (2 * PI)) ** 2; return p / 4 * (a + Math.sqrt(a * a - 8 * c)); };
  // Đường kính vòng đỉnh (11.2), k = 0,5; khoảng cách trục nhỏ nhất (11.3) lấy thêm 30 mm, (11.4)
  const Da = (p, z) => p * (1 / Math.tan(PI / z) + .5), aMin = (p, z1, z2) => { const s = (Da(p, z1) + Da(p, z2)) / 2, i = z2 / z1; return i <= 3 ? s + 30 : s * (9 + i) / 10; };
  // Màu: đĩa dẫn theo màu khâu dẫn (cam), đĩa bị dẫn theo màu khâu bị dẫn (xanh), xích là khâu trung gian (xám kim loại)
  const F1 = "#fbe2c0", F2 = "#d5e3fb", S1 = "#b45309", S2 = "#1d4ed8";
  // Đĩa xích đúng hình học: tâm con lăn trên vòng chia, pha = góc của một rãnh
  function dia(V, x, y, p, z, pha, o = {}) {
    const R = Dc(p, z) / 2, rr = .32 * p, ra = R + .32 * p, q = [];
    for (let i = 0; i < z; i++) { const a = pha + i * 2 * PI / z, c = V.P(x, y, R, a), e = s => [c[0] + rr * (-Math.cos(1.15) * Math.cos(a) - s * Math.sin(1.15) * Math.sin(a)), c[1] + rr * (-Math.cos(1.15) * Math.sin(a) + s * Math.sin(1.15) * Math.cos(a))], t = s => V.P(x, y, ra, a + PI / z + s * .12 * p / R); q.push(`${i ? "L" : "M"}${V.S(e(-1))}A${V.f(rr)} ${V.f(rr)} 0 0 0 ${V.S(e(1))}L${V.S(t(-1))}L${V.S(t(1))}`); }
    return V.L(q.join("") + "Z", { f: o.f || F1, s: o.s || "#46566e", w: o.w || 1.3 }) + (o.truc === 0 ? "" : V.C(x, y, Math.max(4, R * .17), { f: "#fff", w: 1.4 }));
  }
  // Vòng xích N mắt quanh hai đĩa; tự tìm khoảng cách trục C để số mắt chẵn khít
  function vong(p, z1, z2, N) {
    const R1 = Dc(p, z1) / 2, R2 = Dc(p, z2) / 2, g = C => { const b = Math.asin((R2 - R1) / C), T = C * Math.cos(b) / p; return { C, b, T, S2: z2 * (PI + 2 * b) / (2 * PI), S1: z1 * (PI - 2 * b) / (2 * PI) }; };
    let lo = Math.abs(R2 - R1) + .01, hi = N * p; for (let i = 0; i < 60; i++) { const C = (lo + hi) / 2, h = g(C); (2 * h.T + h.S1 + h.S2 < N) ? lo = C : hi = C; }
    const h = g(lo), u = [-Math.sin(h.b), -Math.cos(h.b)], v = [u[0], -u[1]], P1 = [R1 * u[0], R1 * u[1]], P2 = [lo + R2 * u[0], R2 * u[1]], P3 = [lo + R2 * v[0], R2 * v[1]], P4 = [R1 * v[0], R1 * v[1]], tr = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    const a2 = -PI / 2 - h.b, a1 = PI / 2 + h.b;
    return { ...h, R1, R2, at(s) { s = ((s % N) + N) % N; if (s < h.T) return tr(P1, P2, s / h.T); s -= h.T; if (s < h.S2) { const a = a2 + s * 2 * PI / z2; return [lo + R2 * Math.cos(a), R2 * Math.sin(a)]; } s -= h.S2; if (s < h.T) return tr(P3, P4, s / h.T); s -= h.T; const a = a1 + s * 2 * PI / z1; return [R1 * Math.cos(a), R1 * Math.sin(a)]; }, p2: s => a2 + (s - h.T) * 2 * PI / z2, p1: s => a1 + (s - 2 * h.T - h.S2) * 2 * PI / z1 };
  }
  const mat = (V, a, b, p, chan) => V.L(`M${V.S(a)}L${V.S(b)}`, { s: "#46566e", w: .74 * p }) + V.L(`M${V.S(a)}L${V.S(b)}`, { s: chan ? "#e3e9f2" : "#b4c1d4", w: .74 * p - 2 });
  function xich(V, pts, p, kin = 1) {
    const n = pts.length, k = kin ? n : n - 1; let s = "";
    for (const c of [1, 0]) for (let i = 0; i < k; i++) if (i % 2 === c) s += mat(V, pts[i], pts[(i + 1) % n], p, !c);
    return s + pts.map(q => V.C(...q, .19 * p, { f: "#6d7c93", s: "#2b3442", w: .9 })).join("");
  }
  function bo(V, x, y, p, z1, z2, N, off) {
    const g = vong(p, z1, z2, N), P = Array.from({ length: N }, (_, i) => { const q = g.at(i + off); return [x + q[0], y + q[1]]; });
    return { ...g, s: dia(V, x, y, p, z1, g.p1(off), { f: F1, s: S1 }) + dia(V, x + g.C, y, p, z2, g.p2(off), { f: F2, s: S2 }) + xich(V, P, p) };
  }
  const h11 = V => V.khung(560, 380, "Bộ truyền xích", () => V.anh(A + "bo.webp", 0, 10, 560, 364) + V.nhan(272, 92, 200, 34, "dây xích", "middle") + V.nhan(118, 268, 60, 358, "đĩa xích nhỏ", "middle") + V.nhan(462, 232, 500, 368, "đĩa xích lớn", "end"));
  const h2a = V => V.khung(760, 660, "Cấu tạo xích ống con lăn", m => {
    const k = .95, so = (x, y, X, Y, s) => V.L(`M${V.f(x * k)} ${V.f(y * k)}L${X} ${Y}`, { w: 1.2 }) + V.C(x * k, y * k, 2.6, { f: V.M.ink }) + V.C(X, Y, 14, { f: "#fff", s: V.M.blue, w: 2 }) + V.T(X, Y + 6, s, { b: 1, c: V.M.blue });
    // nửa dưới: hình chiếu đứng và mặt cắt
    const p = 92, x0 = 90, y = 440, pl = (x, f) => V.L(`M${x - 6} ${y - 34}a34 34 0 1 0 0 68q${p / 2 + 6} -22 ${p + 12} 0a34 34 0 1 0 0 -68q${-p / 2 - 6} 22 ${-p - 12} 0Z`, { f, w: 1.6 });
    const X = 560, Y = 480, w = 62;
    return V.anh(A + "cau.webp", 0, 0, 760, 494) + so(46, 190, 60, 262, "1") + so(275, 144, 300, 60, "3") + so(404, 130, 420, 50, "2") + so(506, 122, 530, 50, "4") + so(604, 128, 640, 60, "5") + so(665, 184, 710, 120, "2") + so(716, 316, 610, 352, "1")
      + V.R(0, 408, 760, 252, { f: "#fff", s: "none" }) + '<g transform="translate(0 20)">' + pl(x0 + p, "#b4c1d4") + pl(x0, "#e3e9f2") + pl(x0 + 2 * p, "#e3e9f2") + [0, 1, 2, 3].map(i => V.C(x0 + i * p, y, 11, { f: m.thep }) + V.L(`M${x0 + i * p - 44} ${y}h88M${x0 + i * p} ${y - 44}v${i === 1 || i === 2 ? 118 : 88}`, { w: .9, d: "8 3 2 3" })).join("") + V.do(x0 + p, y + 66, x0 + 2 * p, y + 66, V.sub("p", "t"), m, { i: 1, b: 1, dy: 22 }) + V.T(x0 + 1.5 * p, 556, "hình chiếu đứng")
      // mặt cắt qua một chốt
      + V.R(X - 20, 420, 40, 150, { f: m.thep, w: 1.6 }) + [[-1, 1], [1, 1]].map(([s]) => V.R(X + (s < 0 ? -30 : 20), 448, 10, 94, { f: m.gacho }) + V.R(X + (s < 0 ? -44 : 30), 462, 14, 66, { f: m.gach })).join("") + [-1, 1].map(s => { const y1 = 495 + s * 41 - 6, y2 = 495 + s * 58 - 6; return V.R(X - 62, y1, 32, 12, { f: m.gachx }) + V.R(X + 30, y1, 32, 12, { f: m.gachx }) + V.R(X - 62, y2, 42, 12, { f: m.gach }) + V.R(X + 20, y2, 42, 12, { f: m.gach }); }).join("") + V.L(`M${X} 408V590M${X - 90} 495H${X + 90}`, { w: .9, d: "8 3 2 3" })
      + V.nhan(X + 58, 554, X + 112, 590, "1  má ngoài") + V.nhan(X + 58, 537, X + 112, 556, "2  má trong") + V.nhan(X + 8, 428, X + 112, 424, "3  chốt") + V.nhan(X + 25, 470, X + 112, 458, "4  ống lót") + V.nhan(X + 38, 490, X + 112, 492, "5  con lăn") + V.L(`M${X - 64} 448H${X - 112}M${X - 64} 542H${X - 112}M${X - 64} 460H${X - 86}M${X - 64} 530H${X - 86}`, { w: .8 }) + V.do(X - 106, 448, X - 106, 542, "l", m, { dx: -12, dy: 5, i: 1, b: 1 }) + V.do(X - 80, 460, X - 80, 530, "c", m, { dx: -12, dy: -8, i: 1, b: 1 }) + V.do(X - 20, 604, X + 20, 604, "d", m, { dy: 22, i: 1, b: 1 }) + V.L(`M${X - 20} 572V608M${X + 20} 572V608`, { w: .8 }) + V.T(X - 20, 402, "mặt cắt qua một chốt") + "</g>";
  });
  const h2b = V => V.khung(640, 400, "Thông số hình học bộ truyền xích ống con lăn", m => {
    const g = bo(V, 130, 150, 25, 11, 25, 42, .3), Y = 150, x2 = 130 + g.C;
    return g.s + V.C(130, Y, g.R1, { s: V.M.phu, w: 1.4, d: "12 3 2 3" }) + V.C(x2, Y, g.R2, { s: V.M.phu, w: 1.4, d: "12 3 2 3" }) + V.L(`M40 ${Y}H${x2 + 130}M130 ${Y}V318M${x2} ${Y}V318`, { w: 1, d: "12 3 2 3" }) + V.do(130, 306, x2, 306, "A", m, { b: 1, i: 1 }) + V.nhan(...V.P(130, Y, g.R1, 2.5), 50, 250, V.sub("D", 1), "middle", { c: V.M.phu, b: 1 }) + V.nhan(...V.P(x2, Y, g.R2, .5), x2 + 112, 262, V.sub("D", 2), "middle", { c: V.M.phu, b: 1 })
      + (() => { const a = g.at(6.3 + 0), b = g.at(7.3), o = -26; return V.do(130 + a[0], Y + a[1] + o, 130 + b[0], Y + b[1] + o, "", m) + V.T(130 + (a[0] + b[0]) / 2, Y + b[1] + o - 14, V.sub("p", "t"), { b: 1, i: 1 }) + V.L([a, b].map(q => `M${V.f(130 + q[0])} ${V.f(Y + q[1])}v${o - 6}`).join(""), { w: .8 }); })()
      + V.T(320, 372, "bước xích đo giữa hai tâm chốt liền nhau", {}) ;
  });
  const h2b2 = V => V.khung(480, 340, "Đường kính đĩa xích", m => {
    const p = 74, z = 16, x = 235, y = 268, R = Dc(p, z) / 2, ra = R + .32 * p, cl = "x" + m.id, P = [-1, 0, 1, 2].map(i => V.P(x, y, R, -PI / 2 + (i - .5) * 2 * PI / z));
    return `<clipPath id="${cl}"><path d="M20 10H460V262H20Z"/></clipPath><g clip-path="url(#${cl})">` + dia(V, x, y, p, z, -PI / 2 - PI / z, { truc: 0 }) + V.C(x, y, R, { s: V.M.phu, w: 1.5, d: "12 3 2 3" }) + V.C(x, y, ra, { s: V.M.gia, w: 1.2, d: "5 3" }) + P.map(q => V.C(...q, .3 * p, { f: "#e3e9f2", w: 1.6 }) + V.C(...q, 3, { f: V.M.ink })).join("") + "</g>" + V.L(`M${V.S(P[1])}L${V.S(P[2])}`, { s: V.M.tg, w: 2.6 }) + V.T(x, P[1][1] + 24, V.sub("p", "t"), { b: 1, i: 1, c: V.M.tg }) + V.L(`M${x} ${y}L${V.S(P[1])}M${x} ${y}L${V.S(P[2])}`, { w: 1.2, d: "6 3" }) + V.cung(x, y, 70, -PI / 2 - PI / z, -PI / 2 + PI / z, { s: V.M.phu, w: 2 }) + V.T(x + 24, y - 92, "2π/Z", { a: "start", b: 1, c: V.M.phu }) + V.C(x, y, 4, { f: V.M.ink })
      + (() => { const a = V.P(x, y, R, -PI / 2 - 1.05), b = V.P(x, y, ra, -PI / 2 + 1.0); return V.L(`M${x} ${y}L${V.S(a)}`, { s: V.M.phu, w: 1.6, m: m.phu }) + V.T(x - 104, y - 40, "D/2", { b: 1, i: 1, c: V.M.phu }) + V.L(`M${x} ${y}L${V.S(b)}`, { s: V.M.gia, w: 1.6, m: m.gia }) + V.T(x + 108, y - 40, V.sub("D", "a") + "/2", { b: 1, i: 1, c: V.M.gia }); })() + V.T(x, 322, "xích nằm theo cạnh đa giác, không nằm theo vòng tròn");
  });
  const h2c = V => V.khung(560, 400, "Vận tốc xích trên đĩa dẫn", m => {
    const p = 82, z = 9, x = 250, y = 240, R = Dc(p, z) / 2, q = 2 * PI / z, aA = -PI / 2 - .24, at = i => V.P(x, y, R, aA + i * q), P = [0, -1, -2, -3, -4].map(at), N = [0, 1, 2, 3].map(i => [at(0)[0] + i * p, at(0)[1]]), v = 110, a = aA - PI / 2, Ap = N[0], Bp = N[1], G = at(1), aB = a + q;   // đĩa quay ngược chiều kim đồng hồ, xích đi từ phải vào đĩa; G: rãnh răng sắp đón bản lề B
    const ch = P.slice().reverse().concat(N.slice(1));
    const vtc = (X0, Y0, a, d, o = {}) => V.L(`M${V.f(X0)} ${V.f(Y0)}L${V.S(V.P(X0, Y0, d, a))}`, { s: V.M.vt, w: o.w || 2.8, d: o.d, m: m.vt });
    return dia(V, x, y, p, z, aA, { f: F1, s: S1 }) + xich(V, ch, p * .62, 0) + V.C(x, y, R, { s: V.M.phu, w: 1.3, d: "12 3 2 3" }) + V.L(`M${x} ${y}L${V.S(Ap)}M${x} ${y}L${V.S(G)}M${x} ${y}V${y - R - 70}`, { w: 1.2, d: "7 4" }) + V.cung(x, y, 66, -PI / 2, aA, { s: V.M.phu, w: 2.2 }) + V.T(x - 34, y - 46, V.sub("θ", 1), { b: 1, i: 1, c: V.M.phu }) + V.cung(x, y, 44, aA, aA + q, { s: V.M.gia, w: 2 }) + V.T(x + 44, y - 34, V.sub("φ", 1), { b: 1, i: 1, c: V.M.gia })
      + vtc(...Ap, a, v) + vtc(...Ap, PI, -v * Math.cos(a), { w: 2, d: "6 3" }) + vtc(...Ap, PI / 2, v * Math.sin(a), { w: 2, d: "6 3" }) + V.T(Ap[0] + v * Math.cos(a) - 8, Ap[1] - 4, V.sub("V", "x"), { a: "end", b: 1, i: 1, c: V.M.vt }) + V.T(Ap[0] + v * Math.cos(a) - 8, Ap[1] + v * Math.sin(a) + 14, V.sub("V", "A"), { a: "end", b: 1, i: 1, c: V.M.vt }) + V.T(Ap[0] - 8, Ap[1] + v * Math.sin(a) + 17, V.sub("V", "y"), { a: "end", b: 1, i: 1, c: V.M.vt })
      + vtc(...G, aB, v) + vtc(...G, -PI / 2, -v * Math.sin(aB), { w: 2, d: "6 3" }) + V.T(G[0] + v * Math.cos(aB) - 6, G[1] + v * Math.sin(aB) - 6, V.sub("V", "B"), { a: "end", b: 1, i: 1, c: V.M.vt }) + V.T(G[0] + 34, G[1] - 38, "V′" + '<tspan dy="4" font-size="75%">y</tspan>', { a: "end", b: 1, i: 1, c: V.M.vt }) + V.T(Ap[0] - 30, Ap[1] - 10, "A", { b: 1 }) + V.T(Bp[0] + 30, Bp[1] + 44, "B", { b: 1 }) + V.quay(x, y, 24, 3.5, .9, m, { s: V.M.dan, m: m.dan }) + V.T(x + 36, y + 24, V.sub("ω", 1), { a: "start", i: 1, b: 1, c: V.M.dan });
  });
  const loai = V => V.khung(720, 190, "Bốn loại xích", () => [["f", "1"], ["g", "2"], ["d", "3"], ["a", "4"]].map(([k, t], i) => V.anh(A + k + ".webp", i * 180 + 4, 0, 172, 140) + V.T(i * 180 + 90, 176, t, { b: 1, z: 17 })).join(""));
  const h3 = V => V.khung(720, 230, "Các cách bôi trơn xích", () => [["dinhky", "a) định kỳ"], ["giot", "b) nhỏ giọt"], ["ngam", "c) liên tục, ngâm dầu"]].map(([k, t], i) => V.anh(A + k + ".webp", i * 240, 0, 240, 196) + V.T(i * 240 + 120, 220, t)).join(""));
  const BUOC = [[12.7, 21.2, [.2, .7, 1.3, 1.75, 2.15, 2.5, 2.8, 3.3]], [12.7, 39.6, [.35, 1.3, 2.4, 3.3, 4, 4.7, 5.3, 6.2]], [12.7, 50.3, [.45, 1.7, 3, 4.1, 5.1, 6, 6.7, 7.9]], [15.875, 51.3, [.6, 2.1, 3.9, 5.3, 6.5, 7.6, 8.5, 10]], [15.875, 67.5, [.8, 2.8, 5.1, 7, 8.6, 10, 11.2, 13.2]], [19.05, 105.8, [1.45, 5, 8.7, 11.8, 14.1, 16, 17.6, 20.1]], [25.4, 179.7, [3.3, 11.4, 19.8, 26.8, 32, 36.1, 39.9, 45.6]], [31.75, 262.2, [6.1, 20.1, 33.3, 43.7, 51.3, 0, 62.4, 0]], [38.1, 394.3, [11, 36.3, 60.1, 78.8, 92.6, 103.3, 112.7, 0]], [44.45, 473, [15.3, 45.5, 73.6, 92, 105.1, 0, 0, 0]], [50.8, 646, [23.9, 71.1, 114.8, 143.6, 164.1, 0, 0, 0]]];
  const NC = [50, 200, 400, 600, 800, 1000, 1200, 1600], PT = [12.7, 15.875, 19.05, 25.4, 31.75, 38.1];
  const leNt = r => Web.leKhac(r.Nt, BUOC.map(b => b[2][r.j]), 2);   // công suất tính toán không in trùng [N] khi thật ra khác nhau

  Chuong({
    so: 11, ten: "Truyền động xích", hoi: "Xe máy chạy lâu ngày xích bị giãn, tăng xích rồi vẫn kêu. Cái gì đã mòn?",
    hinh: {
      "11.1": h11, "11.1a": [A + "a.webp", 480, 480, 300, "Xích mắt tròn và móc cẩu"], "11.1b": [A + "b.webp", 600, 380, 460, "Xích bản nhiều lá thép"], "11.1c": [A + "c.webp", 640, 500, 400, "Xích băng tải gắn các tấm phẳng"], "11.1d": [A + "d.webp", 640, 440, 420, "Xích kéo gắn tấm gạt"], "11.1e": [A + "e.webp", 640, 380, 440, "Xích cưa trên lam cưa"], "11.1f": [A + "f.webp", 640, 440, 420, "Xích ống con lăn hai dãy"], "11.1g": [A + "g.webp", 640, 500, 400, "Xích răng quấn trên đĩa"],
      "11.2a": h2a, "11.2b": h2b, "11.2b*": h2b2, "11.2c": h2c, "11.2d": [A + "mon.webp", 680, 380, 520, "Đĩa xích mới và đĩa xích mòn, răng nhọn"], "11.2e": [A + "vo.webp", 640, 420, 440, "Con lăn xích bị vỡ"], "11.2f": [A + "dut.webp", 680, 360, 460, "Xích bị đứt má"],
      "11.3": h3, loai,
    },
    hoc: {
      ten: "Xích thu nhỏ", dong: true,
      so: { z1: ["$Z_1$ (đĩa dẫn)", "răng", 9, 30, 1, 18], z2: ["$Z_2$ (đĩa bị dẫn)", "răng", 18, 60, 1, 36], n: ["$n_1$", "vòng/phút", 100, 1200, 20, 400], p: ["Bước xích $p_t$", "mm", 0, 5, 1, 2, PT.map(goc)], N: ["Công suất $N$", "kW", 1, 20, .5, 4], a: ["Khoảng cách trục $A$", "mm", 400, 1500, 10, 800], k: ["Điều kiện làm việc $K$", "", 8, 30, 1, 13, Object.fromEntries(Array.from({ length: 23 }, (_, i) => [i + 8, Web.so((i + 8) / 10, 1)]))] },
      // Hai đĩa không được chạm nhau: A không nhỏ hơn A_min theo (11.3), (11.4)
      chan(v) { const m = Math.ceil(aMin(PT[v.p], v.z1, v.z2) / 10) * 10; if (v.a < m) v.a = Math.min(1500, m); },
      tinh(v) { const p = PT[v.p], V = v.z1 * v.n * p / 60000, X = (v.z1 + v.z2) / 2 + 2 * v.a / p + ((v.z2 - v.z1) / (2 * PI)) ** 2 * p / v.a; const n0 = NC.reduce((a, b) => Math.abs(b - v.n) < Math.abs(a - v.n) ? b : a), j = NC.indexOf(n0), Kz = 25 / v.z1, Kn = n0 / v.n, Nt = v.N * v.k / 10 * Kz * Kn, h = BUOC.find(b => b[2][j] >= Nt - 1e-9); const Xc = 2 * Math.round(X / 2), D1 = Dc(p, v.z1), Vmax = PI * D1 * v.n / 60000; return { p, V, X, Xc, Ac: aTu(Xc, p, v.z1, v.z2), Am: aMin(p, v.z1, v.z2), D1, D2: Dc(p, v.z2), i: v.z2 / v.z1, P: 1000 * v.N / V, n0, j, Kz, Kn, Nt, h, dl: 1 - Math.cos(PI / v.z1), Vmax, Vmin: Vmax * Math.cos(PI / v.z1) }; },
      ve(v, r, b, t, V) {
        const { T, M } = V, vs = (x, k = 1) => Web.so(x, k);
        return V.khung(360, 270, "Mô phỏng truyền động xích", m => {
          if (b === 0 || b === 2 || b === 3) {
            // chọn bước vẽ vừa khung
            // số mắt vẽ: đủ để hai đĩa cách nhau ít nhất 1,2 bước giữa hai vòng đỉnh (không chồng răng); bước 4 dài thêm theo A
            const R1u = Dc(1, v.z1) / 2, R2u = Dc(1, v.z2) / 2, Cm = R1u + R2u + 1.9, bm = Math.asin((R2u - R1u) / Cm), Nmin = 2 * Math.ceil((2 * Cm * Math.cos(bm) + v.z1 * (PI - 2 * bm) / (2 * PI) + v.z2 * (PI + 2 * bm) / (2 * PI)) / 2);
            const cy = 122, Nm = b === 3 ? Nmin + 2 * Math.round(Math.max(0, Math.min(1, (v.a - r.Am) / (1500 - r.Am))) * 8) : Math.max(Nmin, 2 * Math.round(((v.z1 + v.z2) / 2 + 26 + ((v.z2 - v.z1) / 2 / PI) ** 2 / 14) / 2));
            const g = vong(1, v.z1, v.z2, Nm), p = Math.min(330 / (g.C + g.R1 + g.R2 + 1), 208 / (2 * Math.max(g.R1, g.R2) + 1)), W = (g.C + g.R1 + g.R2) * p, x = 180 - W / 2 + g.R1 * p, k = bo(V, x, cy, p, v.z1, v.z2, Nm, t * v.n / 400 * 3);
            // mũi tên chiều quay: cả hai đĩa quay cùng chiều kim đồng hồ
            // giữ nhãn số vòng quay nằm trọn trong khung rộng 360 (ước 4,3 đơn vị cho nửa bề rộng mỗi chữ cỡ 14 đậm)
            const kep = (x0, s) => Math.min(Math.max(x0, s.length * 4.3 + 4), 356 - s.length * 4.3);
            const q1 = g.R1 * p * .45, q2 = g.R2 * p * .45, chieu = (cx, q, c, mm) => V.cung(cx, cy, q, -2.4, -.7, { s: c, w: 2.4, m: mm });
            return k.s + chieu(x, Math.max(10, q1), S1, m.dan) + chieu(x + k.C, Math.max(10, q2), S2, m.bd) + (b === 0 ? T(kep(x, `${v.n} vòng/phút`), 262, `${v.n} vòng/phút`, { b: 1, c: S1, z: 14 }) + T(kep(x + k.C, `${vs(v.n / r.i, 0)} vòng/phút`), 262, `${vs(v.n / r.i, 0)} vòng/phút`, { b: 1, c: S2, z: 14 }) : b === 2 ? T(180, 262, `V = ${vs(r.V, 2)} m/s; lực kéo P = ${vs(r.P, 0)} N`, { b: 1, c: r.V > 15 ? M.luc : M.ink }) : V.L(`M${x} ${cy}V246M${V.f(x + k.C)} ${cy}V246`, { w: .9, s: M.phu }) + V.do(x, 240, x + k.C, 240, `A = ${v.a} mm`, m, { b: 1, z: 14 }) + T(180, 264, `cần ${vs(r.X)} mắt, lấy ${r.Xc} mắt (hình vẽ ít mắt hơn)`, { z: 14 }));
          }
          if (b === 1) {
            const z = v.z1, R = 92, p = 2 * R * Math.sin(PI / z), x = 180, y = 116, a0 = t * .35;
            return dia(V, x, y, p, z, a0, { f: F1, s: S1 }) + V.C(x, y, R, { s: M.phu, w: 1.6, d: "12 3 2 3" }) + V.L("M" + Array.from({ length: z }, (_, i) => V.S(V.P(x, y, R, a0 + i * 2 * PI / z))).join("L") + "Z", { s: M.tg, w: 2.2 }) + Array.from({ length: z }, (_, i) => V.C(...V.P(x, y, R, a0 + i * 2 * PI / z), Math.min(6, p * .28), { f: "#e3e9f2", w: 1.2 })).join("") + T(180, 254, `D₁ ${Math.abs(r.D1 - Math.round(r.D1 * 10) / 10) < 1e-9 ? "=" : "≈"} ${vs(r.D1)} mm`, { b: 1, c: M.gia });
          }
          if (b === 4) {
            const z = v.z1, x = 90, y = 128, R = 66, p = 2 * R * Math.sin(PI / z), q = 2 * PI / z, om = 1.0, a = (t * om) % q, top = -PI / 2 + a - q / 2, Yc = y + R * Math.sin(top), pts = [];
            for (let i = 7; i >= 0; i--) pts.push(V.P(x, y, R, top - i * q)); const X0 = x + R * Math.cos(top); for (let i = 1; X0 + (i - 1) * p < 350; i++) pts.push([X0 + i * p, Yc]);
            const gx = 30, gw = 300, gy = 266, gh = 34, cl = "z" + m.id, S = 4 * q, f = u => { const c = ((u % q) + q) % q - q / 2; return (Math.cos(c) - .72) / .28; };
            return `<clipPath id="${cl}"><rect x="0" y="0" width="360" height="206"/></clipPath><g clip-path="url(#${cl})">` + dia(V, x, y, p, z, top, { f: F1, s: S1 }) + xich(V, pts.filter(P => P[0] < 380), Math.min(p, 34) * .8, 0) + "</g>" + V.cung(x, y, 22, -2.4, -.7, { s: S1, w: 2.4, m: m.dan }) + V.L(`M200 ${V.f(y - R)}H350M200 ${V.f(y - R * Math.cos(q / 2))}H350`, { s: M.phu, w: 1.2, d: "5 3" }) + T(340, y - R - 24 < 14 ? 20 : y - R - 24, "nhánh xích nhấp nhô", { a: "end", c: M.phu, z: 14 }) + V.L(`M${gx} ${gy}H${gx + gw}`, { w: 1.2 }) + V.L("M" + Array.from({ length: 121 }, (_, i) => V.S([gx + gw * i / 120, gy - gh * f(t * om - S * (1 - i / 120))])).join("L"), { s: M.vt, w: 2.4 }) + T(gx, 220, `vận tốc xích dao động ${vs(r.dl * 100, 1)}%`, { a: "start", b: 1, c: M.vt, z: 14 });
          }
          const c = NC[r.j], ds = [[0, "12,7"], [3, "15,875"], [5, "19,05"], [6, "25,4"], [7, "31,75"], [8, "38,1"], [9, "44,45"], [10, "50,8"]].map(([i, s]) => [s, Math.max(...BUOC.filter(b => b[0] === BUOC[i][0]).map(b => b[2][r.j])), BUOC[i][0]]), mx = Math.max(...ds.map(d => d[1]), r.Nt), trong = ([, N, p]) => !N && p === 31.75 && r.j === 5, // ô 31,75 ở 1 000 vòng/phút: bản in sai số (5,2), web để trống, không phải "không dùng"
            phai = ds.some(trong) ? 236 : ds.some(d => !d[1]) ? 256 : 289, k = Math.min(215 / mx, (phai - 74) / r.Nt);   // phai: đường N_t luôn dừng bên trái dòng chữ "chưa có số liệu", "không dùng"
          return T(180, 20, `Công suất cho phép [N] khi quay ${String(c).replace(/\B(?=(\d{3})+$)/g, "\u202f")} vòng/phút`, { b: 1, z: 14 }) + ds.map(([s, N, p], i) => { const y = 32 + i * 24.5, ok = N >= r.Nt - 1e-9, ch = r.h && r.h[0] === p, tr = trong([s, N, p]);
            return T(66, y + 14, s, { a: "end", b: ch ? 1 : 0, z: 14 }) + V.R(74, y, Math.max(2, N * k), 18, tr ? { f: "#eef1f5", s: M.phu, w: 1.2, r: 3, d: "3 2" } : { f: ch ? "#8fd0ab" : ok ? "#dcefe4" : "#f3d9d6", s: ok ? M.green : M.red, w: 1.2, r: 3 }) + T(352, y + 14, N ? goc(N) : tr ? "chưa có số liệu" : "không dùng", { a: "end", z: 14, c: tr ? M.phu : undefined }); }).join("") + V.L(`M${V.f(74 + r.Nt * k)} 28V228`, { s: M.gia, w: 2.4, d: "7 4" }) + T(Math.min(290, Math.max(80, 74 + r.Nt * k)), 246, `${V.sub("N", "t")}\u00a0= ${vs(r.Nt, leNt(r))} kW`, { b: 1, c: M.gia }) + T(180, 266, r.h ? `chọn ${V.sub("p", "t")}\u00a0= ${goc(r.h[0])} mm` : "phải dùng xích nhiều dãy", { b: 1, c: r.h ? M.green : M.red });
        }, { tuDo: 1 });
      },
      buoc: [
        { ten: "Ăn khớp", keo: ["z1", "z2", "n"], bai: String.raw`Xích lai giữa **đai** và **bánh răng**: truyền đi xa như đai, nhưng răng đĩa móc vào mắt xích nên **không trượt**.

Mỗi răng đi qua kéo đúng một mắt xích. Hai đĩa trong cùng thời gian phải ăn cùng số mắt:

$$Z_1n_1=Z_2n_2\qquad i=\frac{n_1}{n_2}=\frac{Z_2}{Z_1}$$

Đây là tỉ số truyền **trung bình**. Hai đĩa quay **cùng chiều** (mũi tên trên hình), giống bộ truyền đai thường.`, hoi: ["Nhông trước xe máy 14 răng, đĩa sau 42 răng. Nhông quay 3 vòng thì bánh sau quay mấy vòng?", ["1 vòng", 1, "Đúng. $i=42/14=3$."], ["9 vòng", 0, "Đĩa lớn nhiều răng hơn nên quay chậm hơn."]], so: (v, r) => [`i=\\frac{${v.z2}}{${v.z1}}${kq(r.i)}`, `n_2=\\frac{n_1 Z_1}{Z_2}=\\frac{${v.n}\\cdot ${v.z1}}{${v.z2}}${kq(v.n / r.i, 0)}\\;\\text{vòng/phút}`] },
        { ten: "Đường kính đĩa", keo: ["p", "z1"], bai: String.raw`**Bước xích** $p_t$ là khoảng cách giữa hai tâm chốt liền nhau. Mắt xích cứng nên không uốn cong theo vòng tròn được, nó nằm thành **đa giác** (đường màu tím), tâm các chốt nằm trên vòng chia (nét đứt).

Vì vậy đường kính đĩa tính bằng sin, không phải $p_tZ/\pi$:

$$D=\frac{p_t}{\sin\dfrac{\pi}{Z}}$$

Bấm máy: đổi $\pi/Z$ thành $180^\circ/Z$ rồi để máy ở chế độ độ.`, hoi: ["Đĩa 20 răng: bấm sin của góc bao nhiêu độ?", ["18°", 0, "Đó là $360^\\circ/20$. Công thức dùng nửa góc."], ["9°", 1, "Đúng. $180^\\circ/20=9^\\circ$."]], so: (v, r) => [`D_1=\\frac{${goc(r.p).replace(",", "{,}")}}{\\sin\\left(180^\\circ/${v.z1}\\right)}${kq(r.D1)}\\;\\text{mm}`] },
        { ten: "Vận tốc và lực", keo: ["n", "z1", "p", "N"], bai: String.raw`Mỗi phút đĩa ăn $Z\,n$ mắt, mỗi mắt dài $p_t$. Đó là vận tốc **trung bình** của xích:

$$V=\frac{Z\,n\,p_t}{60\cdot1\,000}\;\text{(m/s)}$$

Biết công suất thì suy ra lực vòng (lực kéo trên nhánh xích chủ động):

$$N=\frac{PV}{1\,000}\;\Rightarrow\;P=\frac{1\,000N}{V}$$

Thường $V\le15$ m/s. Nhanh hơn thì ồn và mau mòn.`, hoi: ["Cùng công suất, xích chạy chậm hơn thì lực kéo thế nào?", ["Lớn hơn", 1, "Đúng. $V$ nằm dưới mẫu."], ["Nhỏ hơn", 0, "$P=1\\,000N/V$: $V$ giảm thì $P$ tăng."]], so: (v, r) => { const k = Web.duSo({ V: [r.V, 2], P: [r.P, 0] }, [["P", q => 1000 * v.N / q.V]]); return { ct: [`V=\\frac{${v.z1}\\cdot ${v.n}\\cdot ${goc(r.p).replace(",", "{,}")}}{60\\,000}${kq(r.V, k.V)}\\;\\text{m/s}`, `P=\\frac{1\\,000\\cdot ${d2(v.N, 1)}}{V}${kq(r.P, k.P)}\\;\\text{N}`], xau: r.V > 15, loi: r.V > 15 ? "V > 15 m/s: vượt vận tốc thường dùng, cần bôi trơn tốt (giáo trình: có thể tới 30 ÷ 35 m/s)." : "" }; } },
        { ten: "Số mắt xích", keo: ["a", "z1", "z2", "p"], bai: String.raw`Mua xích phải biết **số mắt**:

$$X=\frac{Z_1+Z_2}{2}+\frac{2A}{p_t}+\left(\frac{Z_2-Z_1}{2\pi}\right)^2\frac{p_t}{A}$$

- Số hạng đầu: phần xích ôm hai đĩa.
- Số hạng giữa: hai nhánh thẳng.
- Số hạng cuối: bù phần nhánh bị nghiêng, thường rất nhỏ.

Làm tròn về số **chẵn** gần nhất, vì mắt trong và mắt ngoài xen kẽ nhau. Số lẻ thì phải dùng má xích chuyển tiếp (mắt nối cong), chỗ đó dễ gãy. Số mắt đã đổi nên **tính lại khoảng cách trục** $A$ theo $X$ đã chọn (giải ngược công thức trên).`, hoi: ["Tính ra $X=110{,}5$. Lấy bao nhiêu mắt?", ["111", 0, "111 là số lẻ, phải dùng má xích chuyển tiếp dễ gãy."], ["110", 1, "Đúng. Số chẵn gần nhất."]], so: (v, r) => ({ ct: [`X=\\frac{${v.z1}+${v.z2}}{2}+\\frac{2\\cdot ${v.a}}{${goc(r.p).replace(",", "{,}")}}+\\left(\\frac{${v.z2}-${v.z1}}{2\\pi}\\right)^2\\frac{${goc(r.p).replace(",", "{,}")}}{${v.a}}${kq(r.X, 1)}`, `\\text{Chọn } X=${r.Xc}\\;\\text{mắt (số chẵn gần nhất)}`, `a=X-\\frac{Z_1+Z_2}{2}${kq(r.Xc - (v.z1 + v.z2) / 2, 1)}`, `A=\\frac{p_t}{4}\\left[a+\\sqrt{a^2-8\\left(\\frac{Z_2-Z_1}{2\\pi}\\right)^2}\\right]${kq(r.Ac, 1)}\\;\\text{mm}`], xau: v.a > 80 * r.p, loi: v.a > 80 * r.p ? `$A>80p_t=${d2(80 * r.p, 0)}$ mm: xích dễ chùng và va đập (giáo trình: $A$ không quá $80p_t$).` : "" }) },
        { ten: "Xích chạy giật", keo: ["z1"], bai: String.raw`Đĩa xích là đa giác nên khi quay **đều**, nhánh xích vẫn lúc nhanh lúc chậm và nhấp nhô lên xuống:

$$V_x=\frac{\omega_1D_1}{2}\cos\theta_1$$

$\theta_1$ thay đổi từ $-\dfrac{\pi}{Z_1}$ đến $\dfrac{\pi}{Z_1}$, nên $V_x$ dao động giữa $\dfrac{\omega_1D_1}{2}\cos\dfrac{180^\circ}{Z_1}$ và $\dfrac{\omega_1D_1}{2}$. Đĩa càng **ít răng**, góc càng lớn, xích càng giật và ồn.

Kéo $Z_1$ xuống 9 để thấy rõ. Vì vậy đĩa nhỏ thường lấy 15 ÷ 30 răng theo bảng 11.1 (tỉ số truyền càng nhỏ thì lấy càng nhiều răng).`, hoi: ["Muốn xích chạy êm hơn thì nên chọn thế nào?", ["Bước nhỏ, nhiều răng", 1, "Đúng. Cần chịu tải lớn thì tăng số dãy xích."], ["Bước lớn, ít răng", 0, "Như vậy giật và va đập mạnh hơn."]], so: (v, r) => { const k = Web.duSo({ mx: [r.Vmax, 2], mn: [r.Vmin, 2] }, [["mn", q => q.mx * Math.cos(PI / v.z1)]]); return [`V_{max}=\\frac{\\omega_1D_1}{2}=\\frac{\\pi D_1n_1}{60\\,000}${kq(r.Vmax, k.mx)}\\;\\text{m/s}`, `V_{min}=V_{max}\\cos\\frac{180^\\circ}{${v.z1}}${kq(r.Vmin, k.mn)}\\;\\text{m/s}`, `\\frac{V_{max}-V_{min}}{V_{max}}=1-\\cos\\frac{180^\\circ}{${v.z1}}${kq(r.dl * 100, 1)}\\%`, `V_{tb}=\\frac{Z_1n_1p_t}{60\\,000}${kq(r.V)}\\;\\text{m/s (vận tốc trung bình)}`]; } },
        { ten: "Chọn bước xích", keo: ["N", "n", "z1", "k"], bai: String.raw`Bảng 11.2 cho công suất mà mỗi cỡ xích chịu được, nhưng đo với đĩa **25 răng** và vài tốc độ định sẵn. Phải quy đổi:

$$N_t=N\,K\,K_Z\,K_n\le[N]$$

$$K_Z=\frac{25}{Z_1}\qquad K_n=\frac{n_{01}}{n_1}$$

$K$ gom các điều kiện: va đập, bôi trơn, số ca làm việc… Lấy cỡ xích **nhỏ nhất** còn chịu được (thanh xanh đậm). Với số ban đầu ($N=4$ kW), $N_t\approx7{,}22\le8{,}7$ kW nên chọn xích 19,05 mm, đúng cỡ đã dùng ở các bước trước.`, hoi: ["Làm việc 3 ca thay vì 1 ca thì $N_t$ thế nào?", ["Tăng", 1, "Đúng. $K_c=1{,}45$ làm $N_t$ tăng; nếu $N_t$ vượt $[N]$ của cỡ đang dùng thì phải lên cỡ xích lớn hơn."], ["Như cũ", 0, "Chạy nhiều giờ hơn thì bản lề mòn nhanh hơn, nên $K$ và $N_t$ tăng."]], so: (v, r) => ({ ct: [`K_Z=\\frac{25}{${v.z1}}${kq(r.Kz)}\\qquad K_n=\\frac{${r.n0}}{${v.n}}${kq(r.Kn)}`, `N_t=${d2(v.N, 1)}\\cdot ${d2(v.k / 10, 1)}\\cdot\\frac{25}{${v.z1}}\\cdot\\frac{${r.n0}}{${v.n}}${kq(r.Nt, leNt(r))}\\;\\text{kW}`], xau: !r.h, loi: r.h ? "" : "Không cỡ xích một dãy nào trong bảng đủ khả năng tải: dùng xích nhiều dãy theo (11.16)." }) },
      ],
    },
    gt: String.raw`## 11.1. Khái niệm chung

### 11.1.1. Cấu tạo và nguyên lý làm việc

**Xích** là chuỗi các mắt xích được nối với nhau bằng các bản lề. Bộ truyền xích đơn giản nhất gồm có 3 bộ phận chính: **dây xích và 2 đĩa xích**. Khi truyền động, nhờ ăn khớp giữa răng đĩa xích và các mắt xích mà cơ năng được truyền từ bánh này sang bánh kia.

Ngoài ra, tùy từng trường hợp, bộ truyền xích còn có các thiết bị phụ như thiết bị căng xích và thiết bị bôi trơn.

[11.1] Bộ truyền xích

### 11.1.2. Ưu, nhược điểm và phạm vi sử dụng

#### a. Ưu điểm

- Có thể truyền động với khoảng cách lớn mà vẫn đảm bảo tỉ số truyền chính xác, thông thường khoảng cách giữa hai trục nên dùng là ≤ 8 m.
- So với bộ truyền đai thì hiệu suất của bộ truyền xích cao hơn, có thể đạt tới 97%.
- Lực tác dụng lên trục nhỏ vì lực căng ban đầu không cần lớn.

#### b. Khuyết điểm

- Chế tạo tương đối phức tạp, đòi hỏi chăm sóc và bôi trơn cẩn thận, giá thành cao.
- Làm việc có nhiều tiếng ồn, nhất là những bộ truyền làm việc với vận tốc cao, bôi trơn không tốt.
- Vận tốc tức thời của đĩa xích thay đổi, nhất là khi số răng của đĩa xích ít, làm cho đĩa xích quay không đều.

### 11.1.3. Phân loại xích

Theo công dụng chung, xích được phân loại như sau.

**Xích trục mắt tròn**: được cấu tạo bởi các đoạn sắt uốn vòng rồi hàn lại hoặc các tấm nối lại với nhau, được dùng ở các bộ phận tời, puli…

[11.1a] Xích trục mắt tròn

**Xích kéo dạng bản**: dùng vận chuyển các vật nặng như trong thang máy, băng tải và máy vận chuyển…

[11.1b] Xích kéo dạng bản, dùng trong thang máy, thiết bị nâng
[11.1c] Xích kéo dùng trong băng chuyền
[11.1d] Xích kéo dùng trong máy vận chuyển
[11.1e] Xích dùng trong máy cưa gỗ

**Xích truyền động**: dùng để truyền cơ năng từ trục này sang trục kia. Xích truyền động thường làm việc với vận tốc cao, bước xích nhỏ $p_t=8\div50$ mm, chia làm nhiều loại: xích ống con lăn (hình 11.1f), xích răng (hình 11.1g). Xích truyền động được dùng nhiều trong xe đạp, xe máy và các thiết bị cơ khí.

[11.1f] Xích ống con lăn (loại hai dãy)
[11.1g] Xích răng

Trong phạm vi chương trình chỉ nghiên cứu **xích ống con lăn** là loại thông dụng nhất, còn các loại xích khác được trình bày trong giáo trình chuyên môn về máy trục và máy vận chuyển.

## 11.2. Những thông số cơ bản của bộ truyền xích ống con lăn

**Cấu tạo xích ống con lăn.** Quan sát hình 11.2a ta thấy xích ống con lăn có các má xích được dập từ thép tấm. **Má xích trong (2)** ghép với **ống lót (4)** tạo thành mắt xích trong. Các **má xích ngoài (1)** được ghép với **chốt (3)** tạo thành mắt xích ngoài. Chốt và ống lót tạo thành khớp bản lề để xích có thể quay gập. **Con lăn (5)** lắp lỏng với ống lót, để giảm mòn cho răng đĩa xích và ống lót.

[11.2a] Cấu tạo xích ống con lăn

### 11.2.1. Bước xích

**Bước xích** $p_t$ là thông số cơ bản của bộ truyền, là khoảng cách giữa tâm 2 chốt (bản lề) liền kề nhau trên một mắt xích. Xích có bước càng lớn thì càng tăng khả năng tải, nhưng đi kèm với nó là tải trọng động, va đập và tiếng ồn càng cao, nhất là khi vận tốc lớn. Do đó khi bộ truyền làm việc với vận tốc lớn thì không nên lấy bước xích lớn; nếu cần đảm bảo khả năng tải thì **tăng số dãy xích** lên.

Các giá trị bước xích tiêu chuẩn: 12,7; 15,875; 19,05; 25,4; 31,75; 38,1; 44,45; 50,8 (mm).

[11.2b] Thông số hình học bộ truyền xích ống con lăn

### 11.2.2. Đường kính và số răng đĩa xích

Cấu tạo răng đĩa xích gần giống như cấu tạo bánh răng.

Đường kính vòng chia:

$$D=\frac{p_t}{\sin\dfrac{\pi}{Z}}\tag{11.1}$$

Đường kính vòng đỉnh:

$$D_a=p_t\left(\operatorname{cotg}\frac{\pi}{Z}+k\right)\tag{11.2}$$

trong đó $k=0{,}5\div0{,}6$.

[11.2b*] Bước xích là dây cung của vòng chia, chắn góc $2\pi/Z$

Số răng đĩa xích càng ít thì độ mòn của chốt và ống càng lớn. Do đó số răng nhỏ nhất thường được lấy theo tỉ số truyền. Số răng lớn nhất không được lấy lớn hơn **120 răng**: khi đó chỉ cần mắt xích dãn đi một lượng rất bé thì xích sẽ bị chùng, dẫn đến xích và răng đĩa xích ăn khớp không chính xác nữa.

**Bảng 11.1. Hướng dẫn chọn số răng đĩa xích nhỏ**

| Tỉ số truyền $i$ | 1 ÷ 2 | 2 ÷ 3 | 3 ÷ 4 | 4 ÷ 5 | 5 ÷ 6 | > 6 |
| Xích ống con lăn | 30 ÷ 27 | 27 ÷ 25 | 25 ÷ 23 | 23 ÷ 21 | 21 ÷ 17 | 17 ÷ 15 |

### 11.2.3. Khoảng cách trục

Khoảng cách trục $A$ của hai đĩa xích có ảnh hưởng tới góc ôm của xích và hiện tượng va đập. Bởi vậy phải căn cứ vào điều kiện góc ôm nhỏ nhất không được nhỏ hơn **120°**.

Khi $i\le3$:

$$A_\text{min}=\frac{D_{a1}+D_{a2}}{2}+(30\div50)\;\text{mm}\tag{11.3}$$

Khi $i>3$:

$$A_\text{min}=\frac{D_{a1}+D_{a2}}{2}\cdot\frac{9+i}{10}\tag{11.4}$$

Khoảng cách trục thường lấy:

$$A=(30\div50)\,p_t\tag{11.5}$$

Chú ý: $A_\text{max}$ không được lấy quá $80p_t$ để tránh va đập.

### 11.2.4. Số mắt xích

Số mắt xích $X$ nên lấy **số chẵn** để dễ dàng nối với nhau. Nếu số mắt xích là số lẻ, phải dùng má xích chuyển tiếp để nối, tuy nhiên má chuyển tiếp rất dễ bị gãy.

$$X=\frac{L}{p_t}=\frac{Z_1+Z_2}{2}+\frac{2A}{p_t}+\left(\frac{Z_2-Z_1}{2\pi}\right)^2\frac{p_t}{A}\tag{11.6}$$

**Ghi chú của web:** sau khi lấy $X$ chẵn, tính lại khoảng cách trục bằng cách giải ngược (11.6), với $a=X-\dfrac{Z_1+Z_2}{2}$:

$$A=\frac{p_t}{4}\left[a+\sqrt{a^2-8\left(\frac{Z_2-Z_1}{2\pi}\right)^2}\right]$$

Chiều dài xích $L$ được đo theo vòng đi qua tâm của các chốt. Quan hệ giữa chiều dài xích và khoảng cách trục:

$$L=2A+\frac\pi2(D_1+D_2)+\frac{(D_2-D_1)^2}{4A}\tag{11.7}$$

### 11.2.5. Công suất

Bộ truyền xích truyền động được công suất tới khoảng 3 500 kW, nhưng thường sử dụng dưới 100 kW, ít sử dụng trên 100 kW vì giá thành đắt.

$$N=\frac{PV}{1\,000}\;\text{(kW)}\tag{11.8}$$

Trong đó $P$ là lực vòng (N), $V$ là vận tốc vòng (m/s).

### 11.2.6. Vận tốc và tỉ số truyền trung bình

Vận tốc của xích càng tăng, xích mòn càng nhanh, tiếng ồn càng tăng, do đó nên hạn chế vận tốc của bộ truyền xích. Thường dùng $V\le15$ m/s, nếu điều kiện bôi trơn tốt có thể đạt tới 30 ÷ 35 m/s. Vận tốc trung bình:

$$V_\text{tb}=\frac{Z\,n\,p_t}{60\cdot1\,000}\;\text{(m/s)}\tag{11.9}$$

Trong đó $Z$ là số răng đĩa xích, $n$ là tốc độ quay của đĩa xích, $p_t$ là bước xích. Căn cứ vào vận tốc trung bình của hai đĩa xích:

$$i=\frac{n_1}{n_2}=\frac{Z_2}{Z_1}\tag{11.10}$$

Thông thường nên chọn $i\le8$ để đảm bảo khuôn khổ kích thước và góc ôm hợp lý. Nếu bộ truyền có vận tốc thấp và không hạn chế khuôn khổ có thể chọn $i$ tới 15.

### 11.2.7. Tỉ số truyền tức thời

Khảo sát vận tốc tức thời của đĩa xích dẫn 1 (hình 11.2c): bản lề A đang ăn khớp, B sắp vào khớp. Vận tốc tức thời $V_A$ của bản lề được phân thành: $V_x$ hướng **dọc** nhánh xích (vận tốc xích) và $V_y$ hướng **vuông góc** với nhánh xích.

[11.2c] Vận tốc xích trên đĩa dẫn

Trên hình, đĩa quay ngược chiều kim đồng hồ, nhánh xích đi từ phải vào đĩa. $V_B$ là vận tốc của rãnh răng sắp đón bản lề B: rãnh đang đi lên ($V'_y$) trong khi B cùng nhánh xích đi xuống ($V_y$).

$$V_x=0{,}5\,\omega_1D_1\cos\theta_1;\qquad V_y=0{,}5\,\omega_1D_1\sin\theta_1$$

với $-\dfrac{\varphi_1}{2}\le\theta_1\le\dfrac{\varphi_1}{2}$ và $\varphi_1=\dfrac{2\pi}{Z_1}$. Tương tự cho đĩa xích bị dẫn:

$$V_x=0{,}5\,\omega_2D_2\cos\theta_2;\qquad V_y=0{,}5\,\omega_2D_2\sin\theta_2$$

với $-\dfrac{\varphi_2}{2}\le\theta_2\le\dfrac{\varphi_2}{2}$ và $\varphi_2=\dfrac{2\pi}{Z_2}$. Vậy tỉ số truyền tức thời:

$$i=\frac{\omega_1}{\omega_2}=\frac{D_2\cos\theta_2}{D_1\cos\theta_1}\tag{11.11}$$

Do $\theta_1$, $\theta_2$ thay đổi theo thời gian nên tỉ số truyền tức thời $i$ và vận tốc xích $V_x$ cũng thay đổi theo thời gian.

### 11.2.8. Tải trọng động, va đập của bản lề xích và răng đĩa

Do vận tốc xích thay đổi nên xích chuyển động có gia tốc, gây **tải trọng động**. Ngoài ra, khi bản lề B vào ăn khớp với răng đĩa xích, thành phần vận tốc theo phương thẳng đứng của B và của răng ngược chiều nhau, gây nên **va đập** bản lề xích với răng đĩa xích. Tải trọng động và va đập tăng lên khi số răng đĩa xích $Z$ càng nhỏ.

## 11.3. Các dạng hỏng – bôi trơn – hiệu suất

### 11.3.1. Các dạng hỏng và biện pháp khắc phục

**Mòn bản lề, mòn răng đĩa xích** làm cho bước xích tăng lên, khi ăn khớp dây xích và răng đĩa xích không còn chính xác.

[11.2d] Đĩa xích mới (trái) và đĩa xích đã mòn (phải): răng nhọn, rãnh rộng ra

**Con lăn, ống, chốt bị vỡ** thường xảy ra trong quá trình làm việc hoặc trong các bộ truyền có sự va đập.

**Xích bị đứt vì mỏi**, hiện tượng này tương đối ít xảy ra, chỉ xảy ra với những bộ truyền làm việc với tốc độ cao, tải trọng lớn.

[11.2e] Con lăn bị vỡ (đã tháo má ngoài)
[11.2f] Dây xích bị đứt

Trong bộ truyền xích, dạng hỏng **chủ yếu là mòn bản lề**. Khi bản lề bị mòn, bước xích tăng lên, xích ăn khớp với răng đĩa xích không còn chính xác nữa. Do đó tính toán về mòn là tính toán cơ bản để thiết kế bộ truyền.

### 11.3.2. Bôi trơn xích và hiệu suất

#### a. Bôi trơn

- **Bôi trơn định kỳ**: sử dụng khi xích làm việc với tốc độ thấp $V\le3\div4$ m/s. Nếu dùng dầu thì khoảng 6 ÷ 8 giờ làm việc bôi trơn lại 1 lần. Nếu dùng mỡ thì nấu mỡ chảy lỏng rồi nhúng toàn bộ xích vào ngâm 2 ÷ 3 giờ, để mỡ ngấm vào khe hở của ống, chốt và con lăn; bôi trơn theo cách này khoảng 160 ÷ 180 giờ làm lại 1 lần.
- **Bôi trơn nhỏ giọt**: sử dụng khi xích làm việc với vận tốc trung bình $V=5\div8$ m/s, cần có thiết bị chứa dầu để nhỏ từng giọt lên xích.
- **Bôi trơn liên tục**: sử dụng khi xích làm việc với vận tốc cao $V\ge8$ m/s, xích được bơm dầu liên tục bằng bơm phun dầu hoặc nhúng ngập trong dầu. Cách này cần có thiết bị che kín.

[11.3] Các cách bôi trơn xích

Độ nhớt của dầu bôi trơn được chọn tùy theo vận tốc và áp suất sinh ra trong bản lề.

#### b. Hiệu suất

Tương tự như bộ truyền bánh răng, bộ truyền xích cũng có những mất mát công suất do khuấy dầu, nhưng mất mát chủ yếu là do **ma sát trong bản lề** khi ăn khớp với răng đĩa xích. Đối với xích chế tạo chất lượng tốt, bôi trơn đầy đủ thì hiệu suất đạt được $\eta=0{,}96\div0{,}98$.

## 11.4. Tính toán bộ truyền xích ống con lăn

### 11.4.1. Tính theo áp suất cho phép

Xích có thể làm việc được một thời gian tương đối lâu nếu áp suất $p$ sinh ra trong bản lề nhỏ hơn áp suất cho phép. Vì không thể xác định được áp suất cho phép thực tế của bộ truyền nên phải chuyển áp suất thực tế sang điều kiện thí nghiệm bằng cách dùng **hệ số điều chỉnh** $K$:

$$p=K\,\frac PF\le[p_0]\tag{11.12}$$

- $P$: lực vòng.
- $F$: diện tích hình chiếu bề mặt tiếp xúc của ống và chốt lên mặt phẳng vuông góc với phương của lực. Đối với xích ống con lăn $F=d\,l$; $d$ là đường kính chốt; $l=c+2s$ là chiều dài ống; $c$ là khoảng cách giữa 2 má trong; $s$ là chiều dày má.
- $[p_0]$: áp suất cho phép trong điều kiện thí nghiệm, bảng 11.3.
- $K=K_t\,K_A\,K_\alpha\,K_b\,K_c\,K_\text{dc}$: hệ số điều chỉnh.

| Hệ số | Xét đến | Giá trị |
| $K_t$ | tính chất tải trọng | 1: tải êm; 1,2 ÷ 1,5: tải va đập |
| $K_A$ | khoảng cách trục | 1: $A=(30\div50)p_t$; 1,25: $A<25p_t$; 0,8: $A>50p_t$ |
| $K_\alpha$ | góc nghiêng bộ truyền | 1: 0° ÷ 60°; 1,25: 60° ÷ 90° |
| $K_b$ | bôi trơn | 1: nhỏ giọt; 1,25: định kỳ; 0,8: liên tục |
| $K_c$ | số ca làm việc | 1: một ca; 1,25: hai ca; 1,45: ba ca |
| $K_\text{dc}$ | điều chỉnh lực căng | 1: trục điều chỉnh được; 1,1: có đĩa hoặc con lăn căng; 1,25: không điều chỉnh được |

**Ghi chú của web:** web chép đúng bản in (trang 148): bôi trơn định kỳ $K_b=1{,}25$. Một số tài liệu khác ghi $K_b=1{,}5$ cho bôi trơn định kỳ; nên kiểm lại theo sổ tay trước khi dùng.

Từ công thức trên suy ra lực vòng hoặc công suất của bộ truyền:

$$P=\frac{[p_0]\,F}{K}\tag{11.13}$$

$$N=\frac{PV}{1\,000}=\frac{[p_0]\,F}{1\,000\,K}\cdot\frac{n\,Z\,p_t}{60\cdot1\,000}\tag{11.14}$$

**Ghi chú của web:** bản in ghi vế đầu là $\dfrac{PV}{1\,000\,K}$ và ký hiệu $[P]_0$; web viết $\dfrac{PV}{1\,000}$ vì lực vòng $P$ ở (11.13) đã chia cho $K$, và dùng $[p_0]$ cho thống nhất với (11.12).

Gọi $[N]$ là công suất cho phép của bộ truyền cơ sở, $N_t=N\,K\,K_Z\,K_n$ là **công suất tính toán**, thì:

$$N_t=N\,K\,K_Z\,K_n\le[N]\tag{11.15}$$

- $K_Z=\dfrac{Z_{01}}{Z_1}$: hệ số phụ thuộc số răng đĩa dẫn; $Z_{01}=25$ là số răng đĩa dẫn cơ sở.
- $K_n=\dfrac{n_{01}}{n_1}$: hệ số phụ thuộc vào số vòng quay đĩa dẫn; $n_{01}$ là số vòng quay đĩa dẫn cơ sở, **Ghi chú của web:** chọn trong bảng 11.2 giá trị **gần** $n_1$ nhất, như lời giải ví dụ 11.2 của bản in.

Sau khi tính được $N_t$, tra bảng 11.2 sẽ tìm được bước xích $p_t$. Với bước xích này, xác định số vòng quay giới hạn $n_\text{gh}$ và kiểm nghiệm điều kiện $n_1\le n_\text{gh}$.

**Ghi chú của web:** bản in ghi "tra bảng 8.3 để xác định số vòng quay giới hạn cho phép", nhưng bảng 8.3 (bảng 11.3 trên web) là bảng áp suất $[p_0]$; giáo trình không có bảng $n_\text{gh}$. Khi thiết kế nên tra $n_\text{gh}$ trong sổ tay thiết kế chi tiết máy; các ô "–" ở bảng 11.2, 11.3 cũng cho thấy xích bước lớn không dùng ở tốc độ cao.

Nếu dùng xích ống con lăn 1 dãy không thỏa thì dùng xích nhiều dãy. Gọi $x$ là số dãy xích:

$$N_t\le x\,[N]\tag{11.16}$$

**Bảng 11.2. Công suất cho phép $[N]$ (kW) của bộ truyền xích 1 dãy, $Z_{01}=25$**

| $p_t$ (mm) | $F$ (mm²) | $n_{01}=50$ | 200 | 400 | 600 | 800 | 1 000 | 1 200 | 1 600 |
${BUOC.map(b => `| ${goc(b[0])} | ${goc(b[1])} | ${b[2].map((n, i) => n ? goc(n) : "–").join(" | ")} |`).join("\n")}

**Ghi chú của web:** ô $p_t=31{,}75$ mm, $n_{01}=1\,000$ vòng/phút bản in ghi 5,2; số này nằm giữa 51,3 và 62,4 nên chắc chắn in sai. Bản in không cho giá trị đúng nên web để trống (–). Giá trị đúng nhiều khả năng là 57,2 (sót chữ số 7), vì dãy 43,7 → 51,3 → 57,2 → 62,4 tăng đều; đây là suy luận, chưa có nguồn, nên kiểm lại theo sổ tay trước khi dùng.

**Bảng 11.3. Áp suất cho phép $[p_0]$ của bản lề xích (N/mm²)**

| $p_t$ (mm) | $n_1<50$ | 200 | 400 | 600 | 800 | 1 000 | 1 200 | 1 600 |
| 12 ÷ 15,875 | 35 | 31,5 | 28,5 | 26 | 24 | 22,5 | 21 | 18,5 |
| 19,05 ÷ 25,4 | 35 | 30 | 26 | 23,5 | 22 | 19 | 17,5 | 15 |
| 30 ÷ 38,1 | 35 | 29 | 24 | 21 | 18,5 | 16,5 | 15 | – |
| 40 ÷ 50,8 | 35 | 26 | 21 | 17,5 | 15 | – | – | – |

**Ghi chú của web:** ô hàng 40 ÷ 50,8, cột 800 bản in ghi 5; web ghi 15 vì hàng giảm dần 35, 26, 21, 17,5 nên số 5 có thể in nhầm. Số 15 không có trong bản in, nên kiểm lại khi dùng. Ô hàng 19,05 ÷ 25,4, cột 800 web chép đúng bản in (22, trang 150); một số tài liệu khác ghi 21, nên kiểm lại theo sổ tay trước khi dùng.

### 11.4.2. Kiểm nghiệm số lần va đập trong 1 giây

Để đảm bảo tuổi thọ của xích cần phải hạn chế số lần va đập $u$ trong 1 giây. Từ $u=4\dfrac VL\le[u]$ với $V=\dfrac{Z\,n\,p_t}{60\cdot1\,000}$ và $L=Xp_t$:

$$u=\frac{n\,Z}{15X}\le[u]\tag{11.17}$$

**Bảng 11.4. Số lần va đập cho phép $[u]$ trong 1 giây**

| $p_t$ (mm) | 12 hoặc 12,7 | 15 hoặc 15,87 | 19,05 hoặc 20 | 25 hoặc 25,4 | 30 hoặc 31,75 | 35 hoặc 40 | 44,45 hoặc 45 | 50 hoặc 50,8 |
| $[u]$ | 60 | 45 | 35 | 30 | 25 | 20 | 15 | 12 |

**Ghi chú của web:** bước 38,1 mm không có trong bảng; vì nằm giữa 35 và 40 nên lấy theo cột đó, $[u]=20$.

## 11.5. Trình tự thiết kế bộ truyền xích

Các số liệu cho trước giống như thiết kế bộ truyền bánh răng. Yêu cầu tính toán, chọn loại xích, định bước xích, số dãy xích, bước răng đĩa xích, khoảng cách giữa 2 trục, số mắt xích $X$ và lực tác dụng lên bộ truyền. Trình tự gồm 6 bước:

1. Chọn loại xích.
2. Chọn số răng đĩa xích nhỏ theo bảng 11.1, sau đó tính $Z_2=iZ_1$.
3. Tính công suất tính toán theo (11.15), tra bảng 11.2 để tìm bước xích $p_t$. Đối chiếu điều kiện $n_1\le n_\text{gh}$, nếu không thỏa thì dùng xích nhiều dãy.
4. Chọn khoảng cách trục $A$, tính số mắt xích $X$, kiểm nghiệm số lần va đập $u$ trong 1 giây.
5. Tính đường kính đĩa xích.
6. Tính lực tác dụng lên trục:

$$R=K_t\,P=\frac{6\cdot10^7\,K_t\,N}{Z\,p_t\,n}\tag{11.18}$$

- $R$: lực tác dụng lên trục, N.
- $K_t$: hệ số xét đến tác dụng của trọng lượng xích lên trục. Bộ truyền nằm ngang hoặc nghiêng dưới 40°: $K_t=1{,}15$. Thẳng đứng hoặc nghiêng trên 40°: $K_t=1{,}05$. (Ghi chú của web: không nhầm với hệ số tải trọng $K_t$ ở mục 11.4.)
- $N$: công suất, kW; $p_t$: bước xích, mm; $n$: số vòng quay đĩa xích, vòng/phút.

::vd Ví dụ 11.1. Số mắt xích và đường kính đĩa
Bộ truyền xích ống con lăn có $p_t=12{,}7$ mm, $A=500$ mm, $Z_1=21$, $n_1=1\,000$ vòng/phút, $n_2=500$ vòng/phút. Xác định số mắt xích và đường kính vòng chia đĩa bị dẫn.

$$i=\frac{n_1}{n_2}=\frac{Z_2}{Z_1}=2\;\Rightarrow\;Z_2=\frac{21\cdot1\,000}{500}=42\;\text{răng}$$

$$X=\frac{21+42}{2}+\frac{2\cdot500}{12{,}7}+\left(\frac{42-21}{2\pi}\right)^2\frac{12{,}7}{500}\approx 110{,}5$$

Chọn số chẵn gần nhất để thuận tiện nối xích: $X=110$.

$$D_2=\frac{p_t}{\sin\dfrac{\pi}{Z_2}}=\frac{12{,}7}{\sin\dfrac{180^\circ}{42}}\approx170\;\text{mm}$$
::

::vd Ví dụ 11.2. Chọn bước xích
Bộ truyền xích con lăn một dãy truyền $N=4{,}2$ kW, $n_1=200$ vòng/phút, $n_2=50$ vòng/phút, $Z_1=25$. Tải trọng tĩnh, $A=40p_t$, đặt nằm ngang, bôi trơn nhỏ giọt, làm việc 1 ca, trục điều chỉnh được. Xác định $p_t$ và $X$.

**Bước xích.** Các hệ số $K_t=K_A=K_\alpha=1$, $K_b=K_c=K_\text{dc}=1$; $K_Z=\dfrac{25}{25}=1$; $K_n=\dfrac{200}{200}=1$ nên $N_t=N=4{,}2$ kW.

Tra bảng 11.2, cột 200 vòng/phút: 15,875 mm chỉ chịu được 2,8 kW, 19,05 mm chịu được 5 kW. Chọn $p_t=19{,}05$ mm.

**Số mắt xích.** $Z_2=\dfrac{200}{50}\cdot25=100$ răng; $A=40\cdot19{,}05=762$ mm.

$$X=\frac{25+100}{2}+\frac{2\cdot762}{19{,}05}+\left(\frac{100-25}{2\pi}\right)^2\frac{19{,}05}{762}\approx 146{,}06$$

Chọn $X=146$.
::

## 11.6. Câu hỏi ôn tập

1. Trình bày ưu nhược điểm của bộ truyền xích.
2. Trình bày cấu tạo của xích ống con lăn.
3. Trình bày các thông số hình học của bộ truyền xích.
4. Các phương pháp bôi trơn, hiệu suất của bộ truyền xích?
5. Trình bày các bước tính toán thiết kế bộ truyền xích.

::note Ghi chú của web: chỗ web sửa so với bản in
- Hình 11.1: bản in đánh hai hình cùng số "8.1d" (máy vận chuyển, máy cưa gỗ), xích ống con lăn là "8.1e", xích răng là "8.1f" → web đánh lại 11.1d, 11.1e, 11.1f, 11.1g.
- Mục 11.3.2a, bôi trơn định kỳ bằng mỡ: bản in "nhúng toàn bộ xích vào trong dầu ngâm từ (2 ÷ 3) giờ" → web bỏ chữ "trong dầu" vì đang nói ngâm trong mỡ nấu chảy.
- Mục 11.4.1, $[p_0]$: bản in "cho trong bảng 8-5" → bảng 11.3.
- Mục 11.4.1: bản in "Từ công thức (8-13) trên suy ra" → "Từ công thức trên suy ra" (công thức ngay trên là (11.12)).
- Bảng 11.3, hàng đầu: bản in "12 ÷ 15,78" → "12 ÷ 15,875" (bước xích tiêu chuẩn).
- Mục 11.5, bước 3: bản in "tra bảng (8.3) để tìm bước xích" → tra bảng 11.2 (bảng $[N]$).
- Ví dụ 11.2: bản in "$[N]$ cho trong bảng 8.3", "chọn $n_{01}$ … ở bảng 8-4" → bảng 11.2.
- Bài 11.3 (bài tập 3 bản in): "sử dụng bảng tra 8-3 chọn số răng $Z_1$" → bảng 11.1.
::`,
    bai: [
      { ten: "Bài 11.1", loai: "Số mắt xích, đường kính đĩa", de: String.raw`Bộ truyền xích ống con lăn có $p_t=12{,}7$ mm, $A=500$ mm, $Z_1=21$ răng, $n_1=1\,000$ vòng/phút, $n_2=500$ vòng/phút. Xác định số mắt xích $X$ và đường kính vòng chia đĩa bị dẫn.`,
        cau: [["$Z_2$", "răng", 42, 0, "Tỉ số tốc độ bằng tỉ số răng.", "Z_2=\\frac{21\\cdot1\\,000}{500}=42", [[10.5, "Em chia ngược. Đĩa bị dẫn quay chậm hơn nên nhiều răng hơn."]]], ["$X$ (số chẵn)", "mắt", 110, 0, "Tính theo (11.6) rồi lấy số chẵn gần nhất.", "X\\approx 31{,}5+78{,}74+0{,}28\\approx 110{,}5\\;\\Rightarrow\\;\\text{chọn }110", [[110.52, "Số mắt xích phải là số nguyên chẵn: 110,5 làm tròn về số chẵn gần nhất là 110."], [111, "111 là số lẻ, khó nối xích."]], [], 1e-4], ["$D_2$", "mm", 169.94, 1, "Đa giác nội tiếp vòng chia nên dùng sin.", "D_2=\\frac{12{,}7}{\\sin(180^\\circ/42)}\\approx 169{,}9", [[9.73e3, "Máy tính đang ở chế độ độ mà em nhập $\\pi/42$. Đổi thành $180^\\circ/42$."], [85.2, "Đó là $D_1$."]]]] },
      { ten: "Bài 11.2", loai: "Chọn bước xích", de: String.raw`Bộ truyền xích con lăn một dãy truyền $N=4{,}2$ kW; $n_1=200$ vòng/phút; $n_2=50$ vòng/phút; $Z_1=25$. Tải trọng tĩnh; $A=40p_t$; nằm ngang; bôi trơn nhỏ giọt; làm việc 1 ca; trục điều chỉnh được. Xác định $p_t$ và $X$.`,
        cau: [["$K$", "", 1, 0, "Cả sáu hệ số đều bằng 1 theo điều kiện của đề.", "K=1\\cdot1\\cdot1\\cdot1\\cdot1\\cdot1=1", []], ["$N_t$", "kW", 4.2, 1, "$K_Z=25/25=1$, $K_n=200/200=1$.", "N_t=4{,}2\\cdot1\\cdot1\\cdot1=4{,}2", []], ["$p_t$", "mm", 19.05, 2, "Tra bảng 11.2, cột 200 vòng/phút, lấy cỡ nhỏ nhất có $[N]\\ge4{,}2$.", "[N]=5\\ge4{,}2\\;\\Rightarrow\\;p_t=19{,}05", [[15.875, "Cỡ này chỉ chịu được 2,8 kW ở 200 vòng/phút."], [25.4, "Chịu được nhưng thừa. Lấy cỡ nhỏ nhất đủ bền."]]], ["$X$ (số chẵn)", "mắt", 146, 0, "$Z_2=100$, $A=762$ mm.", "X\\approx 62{,}5+80+3{,}56\\approx 146{,}06\\;\\Rightarrow\\;\\text{chọn }146", [[146.06, "Số mắt xích phải là số nguyên chẵn: chọn 146."], [147, "147 là số lẻ, khó nối xích."]], [], 1e-4]] },
      { ten: "Bài 11.3", loai: "Chọn số răng và bước xích", de: String.raw`Bộ truyền xích ống con lăn truyền $N=5{,}2$ kW; $n_1=420$ vòng/phút; $n_2=210$ vòng/phút. Tải trọng va đập nhẹ (lấy $K_t=1{,}2$); $A=40p_t$; bộ truyền thẳng đứng; bôi trơn liên tục; làm việc 2 ca; trục đĩa xích điều chỉnh được (không dùng đĩa căng). Chọn $Z_1$ theo bảng 11.1 (lấy $Z_1=27$), tính $Z_2$ và tìm $p_t$.<br>**Ghi chú của web:** đề trên web khác bản in: bản in để tự chọn $Z_1$ và không cho trị số $K_t$; web lấy $Z_1=27$, $K_t=1{,}2$ để có đáp số chấm tự động.`,
        cau: [["$Z_2$", "răng", 54, 0, "$i=420/210=2$.", "Z_2=2\\cdot27=54", []], ["$K$", "", 1.5, 2, "Nhân sáu hệ số: va đập 1,2; $A=40p_t$: 1; thẳng đứng 1,25; liên tục 0,8; hai ca 1,25; điều chỉnh được 1.", "K=1{,}2\\cdot1\\cdot1{,}25\\cdot0{,}8\\cdot1{,}25\\cdot1=1{,}5", [[1.2, "Em quên hệ số nghiêng 1,25 của bộ truyền thẳng đứng."], [1.875, "Bôi trơn liên tục thì $K_b=0{,}8$."]]], ["$N_t$", "kW", 6.88, 2, "$n_{01}=400$ là giá trị trong bảng gần 420 nhất.", "N_t=5{,}2\\cdot1{,}5\\cdot\\frac{25}{27}\\cdot\\frac{400}{420}\\approx 6{,}88", [[7.8, "Em quên $K_Z$ và $K_n$."]]], ["$p_t$", "mm", 19.05, 2, "Cột 400 vòng/phút.", "[N]=8{,}7\\ge6{,}88\\;\\Rightarrow\\;p_t=19{,}05", [[15.875, "Cỡ này chỉ chịu được 5,1 kW ở 400 vòng/phút."]]]] },
      { ten: "Bài 11.4", loai: "Từ số mắt tìm khoảng cách trục", de: String.raw`Bộ truyền xích ống con lăn truyền $N=6{,}3$ kW; $n_1=480$ vòng/phút; $i=3$; $p_t=25{,}4$ mm; dây xích có 140 mắt. Bảng 11.1 cho $Z_1=25\div27$, ở đây lấy $Z_1=25$. Tính $Z_2$, vận tốc xích, các đường kính, chiều dài xích và khoảng cách trục.<br>**Ghi chú của web:** đề trên web khác bản in: bản in để tự chọn $Z_1$; web lấy $Z_1=25$ để có đáp số chấm tự động.`,
        cau: [["$Z_2$", "răng", 75, 0, "$Z_2=iZ_1$.", "Z_2=3\\cdot25=75", []], ["$V$", "m/s", 5.08, 2, "Mỗi phút đĩa ăn $Z_1n_1$ mắt.", "V=\\frac{25\\cdot480\\cdot25{,}4}{60\\,000}=5{,}08", [[5080, "Em quên chia 1 000 để đổi mm ra m."]]], ["$D_1$", "mm", 202.66, 1, "Dùng sin.", "D_1=\\frac{25{,}4}{\\sin7{,}2^\\circ}\\approx 202{,}7", []], ["$D_2$", "mm", 606.56, 1, "Dùng sin.", "D_2=\\frac{25{,}4}{\\sin2{,}4^\\circ}\\approx 606{,}6", []], ["$L$", "mm", 3556, 0, "Số mắt nhân bước.", "L=140\\cdot25{,}4=3\\,556", []],
          ["$A$", "mm", 1124.8, 0, "Rút $A$ từ (11.6). Nhân hai vế với $A$ được phương trình bậc hai, lấy nghiệm lớn.", "A=\\frac{p_t}{4}\\left[90+\\sqrt{90^2-8\\left(\\frac{50}{2\\pi}\\right)^2}\\right]\\approx 1\\,125", [], [[1143, "Em bỏ qua số hạng cuối, kết quả gần đúng, chấp nhận được. Tính đủ là 1 125 mm."]]]], ket: "Đường kính đỉnh với $k=0{,}5$: $D_{a1}=213{,}8$ mm, $D_{a2}=618{,}7$ mm." },
      { ten: "Bài 11.5", loai: "Lực tác dụng lên trục", de: String.raw`Bộ truyền xích ống con lăn truyền 6,3 kW; đĩa dẫn 26 răng quay 480 vòng/phút; tỉ số truyền 3; $p_t=25{,}4$ mm. Hai trục cách nhau 1 m, xích nghiêng 60°. Tính $Z_2$, $n_2$, $V$, các đường kính chia, số mắt, chiều dài xích và lực tác dụng lên trục.`,
        cau: [["$Z_2$", "răng", 78, 0, "$Z_2=iZ_1$.", "Z_2=3\\cdot26=78", []], ["$n_2$", "vòng/phút", 160, 0, "Chia cho $i$.", "n_2=\\frac{480}{3}=160", [[1440, "Đĩa bị dẫn nhiều răng hơn nên quay chậm hơn."]]], ["$V$", "m/s", 5.28, 2, "Dùng đĩa nào cũng ra một kết quả.", "V=\\frac{26\\cdot480\\cdot25{,}4}{60\\,000}\\approx 5{,}28", []], ["$D_1$", "mm", 210.72, 1, "Dùng sin.", "D_1=\\frac{25{,}4}{\\sin(180^\\circ/26)}\\approx 210{,}7", []], ["$D_2$", "mm", 630.81, 1, "Dùng sin.", "D_2=\\frac{25{,}4}{\\sin(180^\\circ/78)}\\approx 630{,}8", []], ["$X$ (số chẵn)", "mắt", 132, 0, "Đổi 1 m = 1 000 mm.", "X\\approx 52+78{,}74+1{,}74\\approx 132{,}5\\;\\Rightarrow\\;\\text{chọn }132", [[132.48, "Số mắt xích phải là số nguyên chẵn: 132,5 làm tròn về số chẵn gần nhất là 132."], [133, "133 là số lẻ."]], [[134, "134 cũng là số chẵn, dư ra thì tăng khoảng cách trục một chút. Gần nhất là 132."]], 1e-4], ["$L$", "mm", 3352.8, 0, "Số mắt nhân bước.", "L=132\\cdot25{,}4=3\\,352{,}8", [], [[3403.6, "Đúng theo $X=134$. Với $X=132$ thì $L=3\\,352{,}8$ mm."]]], ["$R$", "N", 1252, 0, "Nghiêng 60° lớn hơn 40° nên $K_t=1{,}05$.", "R=\\frac{6\\cdot10^7\\cdot1{,}05\\cdot6{,}3}{26\\cdot25{,}4\\cdot480}\\approx 1\\,252", [[1371.3, "$K_t=1{,}15$ chỉ dùng khi nghiêng dưới 40°."], [1192.5, "Đó là lực vòng $P$, chưa nhân $K_t$."]]]] },
    ],
    tn: String.raw`? Nguyên lý hoạt động của bộ truyền xích là:
+ Ăn khớp gián tiếp | Đúng. Hai đĩa ăn khớp với nhau qua dây xích trung gian.
- Ma sát gián tiếp | Đó là bộ truyền đai.
- Ăn khớp trực tiếp | Đó là bánh răng, trục vít.
- Ma sát trực tiếp | Đó là bánh ma sát.
? Bộ truyền xích đơn giản nhất bao gồm:
- Động cơ, dây xích, hai đĩa xích | Động cơ không thuộc bộ truyền.
- Dây xích, hai đĩa xích, dầu bôi trơn | Bôi trơn là thiết bị phụ.
+ Dây xích, hai đĩa xích | Đúng.
- Dây xích, hai đĩa xích, dụng cụ căng dây xích | Thiết bị căng xích là phụ, không bắt buộc.
? Bộ truyền xích có ưu điểm:
- Tỉ số truyền trung bình không đổi (không trượt) | Đúng nhưng chưa đủ. Ghi chú của web: bản in ghi "Tỉ số truyền ổn định"; web sửa vì tỉ số truyền tức thời của xích thay đổi (mục 11.2.7).
- Lực tác dụng lên ổ nhỏ | Đúng nhưng chưa đủ.
- Có thể truyền đến nhiều đĩa xích | Đúng nhưng chưa đủ.
+ Cả ba ý trên đều đúng | Đúng.
? Số răng đĩa xích tối đa trong bộ truyền xích là:
- $Z_\text{max}=100$ | Có thể lấy tới 120.
+ $Z_\text{max}=120$ | Đúng. Nhiều hơn nữa thì xích dãn một chút là trật khớp.
- $Z_\text{max}=110$ | Có thể lấy tới 120.
- $Z_\text{max}=130$ | Vượt giới hạn 120.
? Xích truyền động thường làm việc với:
+ Vận tốc cao, bước xích nhỏ | Đúng. Bước nhỏ thì va đập nhỏ.
- Vận tốc nhỏ, bước xích nhỏ | Xích truyền động chạy nhanh.
- Vận tốc cao, bước xích lớn | Bước lớn chạy nhanh thì va đập mạnh.
- Vận tốc nhỏ, bước xích lớn | Đó là xích kéo, xích tải.
? Khoảng cách trục lớn nhất thường dùng cho bộ truyền xích:
- 15 m | Quá xa, xích chùng và va đập.
- 13 m | Quá xa.
- 10 m | Vượt giá trị khuyên dùng.
+ 8 m | Đúng.
? {loai} Hình nào là xích ống con lăn?
+ Hình 1 | Đúng. Có con lăn tròn giữa hai má xích.
- Hình 2 | Đó là xích răng, má xích có hai răng nhọn.
- Hình 3 | Đó là xích kéo, có gắn tấm gạt để đẩy hàng.
- Hình 4 | Đó là xích trục mắt tròn.
? {loai} Hình nào là xích răng?
- Hình 1 | Đó là xích ống con lăn.
+ Hình 2 | Đúng. Răng nằm ngay trên má xích, chạy rất êm.
- Hình 3 | Đó là xích kéo.
- Hình 4 | Đó là xích trục mắt tròn.
? {loai} Hình nào là xích kéo?
- Hình 1 | Đó là xích truyền động.
- Hình 2 | Đó là xích truyền động.
+ Hình 3 | Đúng. Tấm gạt gắn trên xích để đẩy vật liệu. Ghi chú của web: bốn hình của câu này trong bản in không có hình xích kéo nên web dùng bộ hình riêng.
- Hình 4 | Xích mắt tròn dùng để nâng, treo.
? {loai} Hình nào là xích trục?
- Hình 1 | Đó là xích ống con lăn.
- Hình 2 | Đó là xích răng.
- Hình 3 | Đó là xích kéo.
+ Hình 4 | Đúng. Xích trục mắt tròn, dùng ở tời, pa lăng.
? Bộ truyền xích nằm ngang có $Z_2=18$; $i=0{,}5$; $n_2=1\,000$ vòng/phút; $p_t=19{,}05$ mm; $A=700$ mm. Số răng đĩa dẫn là:
- 9 | $Z_1=Z_2/i$. Em đã nhân.
+ 36 | Đúng. $18/0{,}5=36$. Tỉ số nhỏ hơn 1 là bộ truyền tăng tốc.
- 18 | Đó là $Z_2$.
- 42 | Tính lại $Z_2/i$.
? Cùng bộ truyền trên ($i=0{,}5$, $n_2=1\,000$). Tốc độ đĩa dẫn là:
- 100 vòng/phút | $n_1=i\,n_2$.
- 200 vòng/phút | $n_1=i\,n_2$.
+ 500 vòng/phút | Đúng. $0{,}5\cdot1\,000=500$.
- 1 000 vòng/phút | Đó là $n_2$.
? Cùng bộ truyền trên ($Z_2=18$, $n_2=1\,000$, $p_t=19{,}05$). Vận tốc xích là:
- 1,5 m/s | Tính lại $Znp_t/60\,000$.
- 3 m/s | Tính lại $Znp_t/60\,000$.
+ 5,7 m/s | Đúng. $18\cdot1\,000\cdot19{,}05/60\,000\approx5{,}715$, làm tròn 5,7. Ghi chú của web: bản in cho phương án c là 5 m/s, không đúng với kết quả 5,7 m/s.
- 7 m/s | Tính lại $Znp_t/60\,000$.
? Cùng bộ truyền trên ($Z_1=36$, $Z_2=18$, $p_t=19{,}05$, $A=700$). Số mắt xích là:
- 150 | $27+73{,}5+0{,}2$ bằng bao nhiêu?
- 120 | $27+73{,}5+0{,}2$ bằng bao nhiêu?
+ 100 | Đúng. $X=100{,}7$, số chẵn gần nhất là 100. Ghi chú của web: bản in cho 150, 120, 105, 96, không có phương án đúng; web thay 105 bằng 100.
- 96 | $27+73{,}5+0{,}2$ bằng bao nhiêu?
? Cùng bộ truyền trên ($X=100$ mắt, $p_t=19{,}05$). Chiều dài xích là:
- 1 829,6 mm | Khoảng 96 mắt.
+ 1 905 mm | Đúng. $100\cdot19{,}05=1\,905$. Ghi chú của web: bản in cho 1 829,6; 2 398,3; 3 395,2; 4 487,2 mm, không có phương án đúng; web thay 4 487,2 bằng 1 905.
- 2 398,3 mm | Khoảng 126 mắt.
- 3 395,2 mm | Khoảng 178 mắt.
? Dạng hỏng chủ yếu dùng để tính toán bộ truyền xích là:
- Đứt xích vì mỏi | Ít xảy ra.
+ Mòn bản lề | Đúng. Bản lề mòn làm bước xích dài ra, xích trật khớp với răng. (Câu web thêm.)
- Gãy răng đĩa xích | Răng đĩa thường mòn nhọn chứ ít khi gãy.
- Dính răng | Đó là dạng hỏng của bánh răng và trục vít.
? Xích chạy ở $V=10$ m/s nên bôi trơn bằng cách:
- Định kỳ | Dùng khi $V\le3\div4$ m/s.
- Nhỏ giọt | Dùng khi $V=5\div8$ m/s.
+ Liên tục, ngâm hoặc phun dầu | Đúng. Dùng khi $V\ge8$ m/s. (Câu web thêm.)
- Không cần bôi trơn | Bản lề sẽ mòn rất nhanh.`,
    tra: {
      ct: String.raw`Tỉ số truyền | i=\frac{n_1}{n_2}=\frac{Z_2}{Z_1} | không đơn vị
Đường kính vòng chia | D=\frac{p_t}{\sin(180^\circ/Z)} | mm
Đường kính vòng đỉnh | D_a=p_t\left(\operatorname{cotg}\frac{180^\circ}{Z}+k\right) | mm, $k=0{,}5\div0{,}6$
Khoảng cách trục | A=(30\div50)\,p_t | mm, không quá $80p_t$
Số mắt xích | X=\frac{Z_1+Z_2}{2}+\frac{2A}{p_t}+\left(\frac{Z_2-Z_1}{2\pi}\right)^2\frac{p_t}{A} | mắt, lấy số chẵn
Chiều dài xích | L=X\,p_t | mm
Khoảng cách trục tính lại | A=\frac{p_t}{4}\left[a+\sqrt{a^2-8\left(\frac{Z_2-Z_1}{2\pi}\right)^2}\right] | mm, $a=X-\frac{Z_1+Z_2}{2}$
Vận tốc xích | V=\frac{Z\,n\,p_t}{60\,000} | m/s
Công suất và lực vòng | N=\frac{PV}{1\,000} | kW, $P$: N
Công suất tính toán | N_t=N\,K\,\frac{25}{Z_1}\,\frac{n_{01}}{n_1}\le[N] | kW
Số lần va đập | u=\frac{nZ}{15X}\le[u] | lần/giây
Lực lên trục | R=\frac{6\cdot10^7K_tN}{Z\,p_t\,n} | N, $K_t=1{,}15$ hoặc 1,05`,
      them: String.raw`## Bước xích tiêu chuẩn (mm)

12,7; 15,875; 19,05; 25,4; 31,75; 38,1; 44,45; 50,8

## Số răng đĩa nhỏ

| $i$ | 1 ÷ 2 | 2 ÷ 3 | 3 ÷ 4 | 4 ÷ 5 | 5 ÷ 6 | > 6 |
| $Z_1$ | 30 ÷ 27 | 27 ÷ 25 | 25 ÷ 23 | 23 ÷ 21 | 21 ÷ 17 | 17 ÷ 15 |

## Hệ số điều chỉnh $K=K_tK_AK_\alpha K_bK_cK_\text{dc}$

| Hệ số | Bằng 1 khi | Khác |
| $K_t$ tải trọng | êm | va đập 1,2 ÷ 1,5 |
| $K_A$ khoảng cách | $A=(30\div50)p_t$ | $A<25p_t$: 1,25; $A>50p_t$: 0,8 |
| $K_\alpha$ góc nghiêng | 0° ÷ 60° | 60° ÷ 90°: 1,25 |
| $K_b$ bôi trơn | nhỏ giọt | định kỳ 1,25; liên tục 0,8 |
| $K_c$ số ca | 1 ca | 2 ca: 1,25; 3 ca: 1,45 |
| $K_\text{dc}$ căng xích | trục điều chỉnh được | có đĩa căng 1,1; không chỉnh được 1,25 |

**Ghi chú của web:** $K_b=1{,}25$ (bôi trơn định kỳ) chép đúng bản in; một số tài liệu khác ghi 1,5, nên kiểm lại theo sổ tay trước khi dùng.`,
      loi: String.raw`Bấm máy tính ở chế độ radian | $\sin(\pi/Z)$ đổi thành $\sin(180^\circ/Z)$ rồi để máy ở chế độ độ (D).
Tính $D=p_tZ/\pi$ | Xích nằm theo đa giác, phải dùng $D=p_t/\sin(180^\circ/Z)$.
Lấy số mắt lẻ | Làm tròn về số chẵn gần nhất; số lẻ phải dùng má xích chuyển tiếp, dễ gãy.
Để $A$ bằng m trong công thức số mắt | $A$ và $p_t$ phải cùng đơn vị mm.
Lộn ngược $K_Z$ và $K_n$ | Giá trị trong bảng ở trên tử: $25/Z_1$ và $n_{01}/n_1$.
Dùng $K_t$ của tải trọng khi tính lực lên trục | Hai hệ số trùng ký hiệu. Lực lên trục dùng 1,15 hoặc 1,05 theo góc nghiêng.
Nghĩ xích chạy êm như đai | Nhánh xích luôn giật nhẹ theo từng răng, càng ít răng càng giật.`,
    },
  });
})();
