/* Chương 3. Động học hệ bánh răng. Hình 3D: thư mục mo-hinh-3d, tệp f3.py. */
"use strict";
(() => {
  const PI = Math.PI, D = PI / 180;
  /* Màu kỹ thuật thống nhất (js/ve.js): khâu dẫn cam, khâu bị dẫn xanh dương, khâu trung gian chàm, giá xám đậm.
     Cần C có màu riêng (hồng đậm) để không lẫn với khâu dẫn. Mũi tên chiều quay dùng màu vận tốc (xanh lục). */
  const X = { d: "#D97706", v: "#6366F1", r: "#2563EB", t: "#6366F1", n: "#6366F1", c: "#BE185D", k: "#334155" };
  const Z = (V, s) => { const [, a, b] = s.match(/^(.)('?)/) && s.match(/^([^']+)('?)$/); return V.sub("Z" + (b ? "′" : ""), a); };
  // Nền trắng dưới chữ (viền trắng vẽ trước chữ) cho nhãn nằm trên nét vẽ
  const nen = t => t.replace(/<text /g, '<text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" ');
  const chuZ = (V, x, y, s, o = {}) => V.T(x, y, Z(V, s), { i: 1, b: 1, ...o });

  /* ---- Bút vẽ lược đồ ---- */
  const lu = (V, m) => {
    const N = (d, c, w = 3) => V.L(d, { s: c, w }), F = V.f;
    const hop = (x, y, w, h) => V.R(x, y, w, h, { f: m.gach, w: 0 });
    return {
      N,
      t: (x1, x2, y, c) => N(`M${F(x1)} ${F(y)}H${F(x2)}`, c),
      // bánh răng ngoài tâm (x, y), bán kính r; h: nửa lỗ khi lồng ngoài trục
      g: (x, y, r, c, h = 0) => { const q = r - 2; return N(`M${F(x)} ${F(y - q)}V${F(y - h)}M${F(x)} ${F(y + h)}V${F(y + q)}M${F(x - 8)} ${F(y - q)}h16M${F(x - 8)} ${F(y + q)}h16`, c); },
      // vành răng trong: răng ở mặt x, đĩa ở mặt xd
      v: (x, xd, y, r, c, h = 0, R = r + 16) => { const q = r + 2, s = Math.sign(xd - x), a = Math.abs(xd - x) / 2, nua = u => `M${F(x - 8)} ${F(y + u * q)}h16M${F(x)} ${F(y + u * q)}V${F(y + u * (R - a))}A${F(a)} ${F(a)} 0 0 ${(u > 0) === (s > 0) ? 0 : 1} ${F(xd)} ${F(y + u * (R - a))}V${F(y + u * h)}`; return N(nua(-1) + nua(1), c); },
      // ổ gắn với giá; h: nửa khe
      o: (x, y, h = 5, w = 30) => hop(x - w / 2, y - h - 8, w, 8) + hop(x - w / 2, y + h, w, 8) + V.L(`M${F(x - w / 2)} ${F(y - h)}h${w}M${F(x - w / 2)} ${F(y + h)}h${w}`, { w: 2 }),
      od: (x, y, h = 5, w = 30) => hop(x - h - 8, y - w / 2, 8, w) + hop(x + h, y - w / 2, 8, w) + V.L(`M${F(x - h)} ${F(y - w / 2)}v${w}M${F(x + h)} ${F(y - w / 2)}v${w}`, { w: 2 }),
      // ổ của trục hành tinh trên cần C
      k: (x, y, c, h = 6, w = 28) => N(`M${F(x - w / 2)} ${F(y - h)}h${w}M${F(x - w / 2)} ${F(y + h)}h${w}`, c, 2.6),
      ong: (x1, x2, y, c, h = 6) => N(`M${F(x1)} ${F(y - h)}H${F(x2)}M${F(x1)} ${F(y + h)}H${F(x2)}`, c, 2.6),
      gan: (x, y, w = 30) => V.G(x, y - 1.5, 180, V.gachgia(w)),
      // bánh răng côn, trục ngang (bx) hoặc trục đứng (by); đỉnh nón ở ax / ay
      bx: (x, y, r, ax, c, h = 0) => { const q = r - 3, l = Math.hypot(ax - x, r), ux = (ax - x) / l * 9, uy = r / l * 9; return N(`M${F(x)} ${F(y - q)}V${F(y - h)}M${F(x)} ${F(y + h)}V${F(y + q)}` + [-1, 1].map(s => `M${F(x - ux)} ${F(y + s * (q + uy))}L${F(x + ux)} ${F(y + s * (q - uy))}`).join(""), c); },
      by: (x, y, r, ay, c, h = 0) => { const q = r - 3, l = Math.hypot(ay - y, r), uy = (ay - y) / l * 9, ux = r / l * 9; return N(`M${F(x - q)} ${F(y)}H${F(x - h)}M${F(x + h)} ${F(y)}H${F(x + q)}` + [-1, 1].map(s => `M${F(x + s * (q + ux))} ${F(y - uy)}L${F(x + s * (q - ux))} ${F(y + uy)}`).join(""), c); },
      z: (x, y, s, o) => chuZ(V, x, y, s, o), l: (x, y, s, o) => V.T(x, y, s, { b: 1, ...o }),
    };
  };
  /* Hệ thường: cap = [{x, a, b, d: 1 xuống / -1 lên, tr: ăn khớp trong}], tên bánh trong n.
     Màu theo vai trò: trục đầu vào là khâu dẫn, trục cuối là khâu bị dẫn, các trục giữa là khâu trung gian; o.cr ghi đè */
  function he(V, m, y0, x0, x1, cap, o = {}) {
    const g = lu(V, m), CR = o.cr || cap.map((_, i) => i ? X.v : X.d).concat(X.r); let y = y0, xs = x0, s = "", nh = "";
    const LM = ["I", "II", "III", "IV", "V", "VI"];
    cap.forEach((c, i) => {
      const c1 = CR[i], c2 = CR[i + 1], y2 = c.tr ? y + c.d * (c.a - c.b) : y + c.d * (c.a + c.b), xd = c.x + 26;
      s += g.t(xs, c.x, y, c1) + (c.x - xs > 30 ? g.o((xs + c.x) / 2 - (i ? 0 : 6), y) : "") + g.g(c.x, y, c.a, c1) + (c.tr ? g.v(c.x, xd, y2, c.b, c2) : g.g(c.x, y2, c.b, c2));
      const den = (yy, r, u) => yy + u * r + (u > 0 ? 17 : -9);
      nh += g.z(c.x + (c.dx1 || 0), den(y, c.a, -c.d), c.n[0], { c: c1 }) + (c.tr ? g.z(c.x - 14, y2 - c.d * c.b + 5, c.n[1], { c: c2, a: "end" }) : g.z(c.x + (c.dx2 || 0), den(y2, c.b, c.d), c.n[1], { c: c2 }));
      nh += g.l((xs + c.x) / 2 - (i ? 0 : 6), y - 19, LM[i], { c: c1 });
      xs = c.tr ? xd : c.x; y = y2;
    });
    return s + g.t(xs, x1, y, CR[cap.length]) + g.o((xs + x1) / 2 + 6, y) + nh + g.l((xs + x1) / 2 + 6, y - 19, LM[cap.length], { c: CR[cap.length] });
  }

  /* ---- Bánh răng nhìn chính diện ---- */
  // góc của bánh B để răng khớp với bánh A (góc pa); s: hướng từ tâm A sang tâm B
  const kn = (pa, za, s, zb) => { const f = (s - pa) * za / (2 * PI); return s + PI - (.5 - f) * 2 * PI / zb; };
  const knt = (pa, za, s, zb) => { const f = (s - pa) * za / (2 * PI); return s - f * 2 * PI / zb; };   // bánh nhỏ pa trong vành zb
  const br = (V, x, y, z, mo, a, f, o = {}) => V.G(x, y, a / D, V.L(V.rang(z, mo) + (o.lo ? "" : ""), { f, w: 1.1, s: "#2b3442" }) + (o.r === 0 ? "" : V.C(0, 0, Math.max(5, z * mo * .16), { f: "#fff", w: 1.4 })) + (o.v === 0 ? "" : V.L(`M${V.f(z * mo * .2)} 0H${V.f(z * mo / 2 - mo * 1.6)}`, { s: "#fff", w: 3 })));
  const vanh = (V, x, y, z, mo, a, f, o = {}) => { const r = z * mo / 2, R = r + mo * 2 + (o.day || 9); return V.G(x, y, a / D, `<path d="M${-R} 0A${R} ${R} 0 1 0 ${R} 0A${R} ${R} 0 1 0 ${-R} 0Z${V.rang(z, mo, { ha: 1.25, hf: 1 })}" fill="${f}" fill-rule="evenodd" stroke="#2b3442" stroke-width="1.1"/>` + (o.v === 0 ? "" : V.L(`M${V.f(r + mo * 1.6)} 0H${V.f(R - 2)}`, { s: "#fff", w: 3 }))); };
  const tamC = (V, x, y) => V.C(x, y, 3, { f: X.k, w: 1 });
  const F = { d: "#FCD9A8", v: "#CDD0FB", v2: "#A9ADF7", r: "#BCD1FA", c: "#F5C2D9", k: "#CBD3DE" };
  // Mũi tên chiều quay: màu vận tốc
  const qv = (V, x, y, r, a, b, m, o = {}) => V.quay(x, y, r, a, b, m, { s: V.M.vt, m: m.vt, ...o });
  const can = (V, p, q, w = 9) => { const a = V.goc(p, q), n = [Math.sin(a) * w, -Math.cos(a) * w]; return V.L(`M${V.S([p[0] + n[0], p[1] + n[1]])}L${V.S([q[0] + n[0], q[1] + n[1]])}A${w} ${w} 0 0 1 ${V.S([q[0] - n[0], q[1] - n[1]])}L${V.S([p[0] - n[0], p[1] - n[1]])}A${w} ${w} 0 0 1 ${V.S([p[0] + n[0], p[1] + n[1]])}Z`, { f: X.c, w: 1.4 }) + V.C(...p, 4, { f: "#fff" }) + V.C(...q, 4, { f: "#fff" }); };

  /* ---- Hình giáo trình ---- */
  const A3 = "hinh/c3/";
  const h31 = V => V.khung(720, 590, "Mười hai loại cơ cấu bánh răng", () => ["a", "b", "c", "d", "e", "f", "g", "h", "i", "k", "m", "n"].map((k, i) => { const x = i % 4 * 180, y = (i / 4 | 0) * 194; return V.anh(A3 + k + ".webp", x + 8, y, 164, 164) + V.T(x + 90, y + 182, k + ") " + ["răng thẳng", "răng nghiêng", "răng chữ V", "ăn khớp trong", "thanh răng", "côn răng thẳng", "côn răng nghiêng", "côn răng cong", "trụ chéo", "trục vít", "không tròn", "không tròn"][i], { z: 15 }); }).join(""));
  const nhan3 = (V, ds) => ds.map(([x0, y0, x1, y1, s, c, a]) => V.L(`M${x0} ${y0}L${x1} ${y1}`, { w: 1.2 }) + V.C(x0, y0, 2.4, { f: V.M.ink, w: 1 }) + (/^Z\d/.test(s) ? chuZ(V, x1 + (a === "end" ? -5 : 5), y1 + 5, s.slice(1), { a: a || "start", c: X[c] }) : V.T(x1 + (a === "end" ? -5 : a === "middle" ? 0 : 5), y1 + (a === "middle" ? (y1 < y0 ? -6 : 16) : 5), s, { a: a || "start", b: 1, c: X[c] }))).join("");
  const h32 = V => V.khung(520, 560, "Hệ thống bánh răng nhiều cặp", m => V.anh(A3 + "hesobr.webp", 20, 0, 470, 328) + `<g transform="translate(10 318)">${he(V, m, 168, 30, 490, [{ x: 110, a: 18, b: 38, d: -1, n: ["1", "2"] }, { x: 215, a: 18, b: 38, d: -1, n: ["2'", "3"] }, { x: 320, a: 18, b: 38, d: 1, n: ["3'", "4"] }, { x: 415, a: 18, b: 34, d: 1, n: ["4'", "5"] }])}</g>`);
  const h33a = V => V.khung(460, 330, "Hộp số có khối bánh răng trượt", () => V.anh(A3 + "hopso.webp", 0, 0, 460, 321) + nhan3(V, [[78, 88, 40, 60, "I", "d", "end"], [80, 194, 36, 196, "II", "k", "end"], [256, 250, 330, 300, "khối trượt", "k"]]));
  function h33b(V) {
    return V.khung(460, 300, "Cơ cấu đổi chiều quay", m => [[120, 0, "b)"], [340, 1, "c)"]].map(([cx, u, ten]) => {
      const mo = 3.2, k = mo / 3, O = [cx, 170], I = [cx, 170 - 80 * k], P = (d, a) => [O[0] + d * k * Math.sin(a * D), O[1] - d * k * Math.cos(a * D)];
      const t = u ? 0 : 22, a2 = 27.3 + t, ap = -55.8 + t, a3 = -92.5 + t, B2 = P(45, a2), Bp = P(60, ap), B3 = P(45, a3), tay = P(-88, a2 - 62);
      const p1 = .1, z = 18, zz = 12; let q2, qp, q3, qO;
      if (u) { q2 = kn(p1, z, V.goc(I, B2), zz); qO = kn(q2, zz, V.goc(B2, O), z); q3 = kn(qO, z, V.goc(O, B3), zz); qp = kn(q3, zz, V.goc(B3, Bp), zz); }
      else { qp = kn(p1, z, V.goc(I, Bp), zz); q3 = kn(qp, zz, V.goc(Bp, B3), zz); qO = kn(q3, zz, V.goc(B3, O), z); q2 = kn(qO, z, V.goc(O, B2), zz); }
      return V.L("M" + [B2, Bp, B3, tay].map(V.S).join("L") + "Z", { f: "#e4e9f1", s: "#aab4c3", w: 26 }) + V.L("M" + [B2, Bp, B3, tay].map(V.S).join("L") + "Z", { f: "#e4e9f1", s: "#e4e9f1", w: 23 })
        + br(V, ...I, z, mo, p1, F.d, { v: 0 }) + br(V, ...O, z, mo, qO, F.r, { v: 0 }) + br(V, ...B2, zz, mo, q2, F.v, { v: 0 }) + br(V, ...Bp, zz, mo, qp, F.v, { v: 0 }) + br(V, ...B3, zz, mo, q3, F.v, { v: 0 })
        + qv(V, ...I, 15, -2.6, -.5, m) + (u ? qv(V, ...O, 15, -2.6, -.5, m) : qv(V, ...O, 15, -.5, -2.6, m))
        + V.T(I[0], I[1] - 36, "1 (trục I)", { b: 1, c: X.d }) + V.T(O[0] + 34, O[1] + 26, "trục II", { b: 1, c: X.r, a: "start" }) + V.T(B2[0] + 24, B2[1] + 5, "2", { b: 1, c: X.v, a: "start" }) + V.T(Bp[0] - 24, Bp[1] - 8, "2′", { b: 1, c: X.v, a: "end" }) + V.T(tay[0] + 20, tay[1] + 4, "A", { b: 1, a: "start" }) + V.T(cx, 292, ten + (u ? " II quay cùng chiều I" : " II quay ngược chiều I"));
    }).join(""));
  }
  const h34a = V => V.khung(500, 300, "Hệ bánh răng thường, có cặp bánh côn", m => {
    const g = lu(V, m);
    return g.by(60, 205, 45, 160, X.d) + g.N("M60 205V275", X.d) + g.od(60, 248) + g.bx(105, 160, 45, 60, X.v) + g.t(105, 180, 160, X.v) + g.o(142, 160) + g.g(180, 160, 20, X.v) + g.g(180, 102, 38, X.v) + g.t(180, 260, 102, X.v) + g.o(220, 102) + g.g(260, 102, 20, X.v)
      + g.v(260, 286, 160, 78, X.v) + g.t(286, 380, 160, X.v) + g.o(320, 160) + g.g(380, 160, 28, X.v) + g.g(380, 104, 28, X.r) + g.t(380, 450, 104, X.r) + g.o(418, 104) + g.g(380, 206, 18, X.r) + g.t(380, 450, 206, X.r) + g.o(418, 206) + g.g(380, 244, 20, X.r) + g.t(380, 450, 244, X.r) + g.o(418, 244)
      + g.z(10, 184, "1", { c: X.d }) + g.z(92, 106, "2", { c: X.v }) + g.z(180, 198, "2'", { c: X.v }) + g.z(180, 55, "3", { c: X.v }) + g.z(260, 140, "3'", { c: X.v }) + g.z(248, 246, "4", { c: X.v, a: "end" }) + g.z(368, 146, "4'", { c: X.v, a: "end" }) + g.z(380, 66, "7", { c: X.r }) + g.z(366, 210, "5", { c: X.r, a: "end" }) + g.z(380, 282, "6", { c: X.r })
      + g.l(82, 280, "I", { c: X.d }) + g.l(142, 140, "II", { c: X.v }) + g.l(220, 82, "III", { c: X.v }) + g.l(320, 140, "IV", { c: X.v }) + g.l(466, 109, "VII", { c: X.r }) + g.l(466, 211, "V", { c: X.r }) + g.l(466, 249, "VI", { c: X.r });
  }, { x: -4 });
  function chinhvisai(V, m, O1, mo, z1, z2, o = {}) {   // hai bánh ngoài và cần C, nhìn chính diện
    const A = mo * (z1 + z2) / 2, O2 = [O1[0], O1[1] - A], p2 = kn(0, z1, -PI / 2, z2);
    return br(V, ...O1, z1, mo, 0, F.d, { v: 0 }) + br(V, ...O2, z2, mo, p2, F.v, { v: 0 }) + can(V, O1, O2, 8) + V.gd(...O1)
      + qv(V, ...O1, z1 * mo / 2 + 11, 2.7, 3.5, m) + qv(V, ...O2, z2 * mo / 2 + 11, -2.1, -1.05, m) + qv(V, ...O1, z1 * mo * .33, -1.2, -.2, m);
  }
  const benvisai = (V, m, x, y, r1, r2) => { const g = lu(V, m), A = r1 + r2; return g.t(x, x + 62, y, X.d) + g.o(x + 36, y) + g.g(x, y, r1, X.d) + g.g(x, y - A, r2, X.v) + g.t(x - 26, x, y - A, X.v) + g.k(x - 20, y - A, X.c, 6, 16) + g.N(`M${x - 20} ${y - A + 6}V${y}H${x - 78}`, X.c) + g.o(x - 52, y); };
  const h34b = V => V.khung(430, 270, "Hệ bánh răng vi sai phẳng", m => chinhvisai(V, m, [100, 180], 5, 24, 15) + V.T(165, 40, "ω₂", { c: V.M.vt, b: 1, i: 1 }) + V.T(12, 190, "ω₁", { c: V.M.vt, b: 1, i: 1 }) + V.T(176, 158, "ω<tspan dy='4' font-size='75%'>C</tspan>", { c: V.M.vt, b: 1, i: 1 }) + benvisai(V, m, 330, 180, 60, 37) + chuZ(V, 330, 260, "1", { c: X.d }) + chuZ(V, 330, 36, "2", { c: X.v }) + V.T(296, 130, "C", { c: X.c, b: 1, a: "end" }), { x: -8 });
  const h34c = V => V.khung(330, 238, "Hệ bánh răng vi sai không gian", m => {
    const g = lu(V, m), y = 150;
    return g.t(30, 98, y, X.d) + g.o(62, y) + g.bx(98, y, 78, 150, X.d) + g.by(150, y - 78, 52, y, X.v, 6) + g.by(150, y - 30, 30, y, X.v, 6) + g.N(`M144 ${y - 78}V${y - 30}M156 ${y - 78}V${y - 30}`, X.v, 2.6) + g.N(`M150 ${y - 96}V${y}H300`, X.c) + g.bx(180, y, 30, 150, X.r, 6) + g.ong(180, 225, y, X.r) + g.o(212, y, 7) + g.o(276, y)
      + g.z(84, 226, "1", { c: X.d }) + g.z(150, 46, "2", { c: X.v }) + g.z(112, 124, "2'", { c: X.v }) + g.z(196, 194, "3", { c: X.r }) + g.l(240, 140, "C", { c: X.c });
  });
  const h35 = V => V.khung(390, 290, "Hệ vi sai kín", m => {
    const g = lu(V, m), y = 140, p = y - 58, b = y + 66;
    return g.t(70, 150, y, X.d) + g.o(110, y) + g.g(70, y, 16, X.d) + g.g(150, y, 34, X.d) + g.g(150, p, 24, X.v) + g.t(150, 215, p, X.v) + g.g(215, p, 18, X.v) + g.k(182, p, X.c) + g.N(`M182 ${p + 6}V${y}H350`, X.c) + g.o(318, y) + g.g(215, y, 40, X.r, 6) + g.ong(215, 262, y, X.r) + g.g(262, y, 16, X.r, 6) + g.g(70, b, 50, X.t) + g.g(262, b, 50, X.t) + g.t(70, 262, b, X.t) + g.o(205, b)
      + g.z(70, y - 24, "1'", { c: X.d }) + g.z(150, y + 52, "1", { c: X.d }) + g.z(150, p - 32, "2", { c: X.v }) + g.z(215, p - 26, "2'", { c: X.v }) + g.z(227, y + 46, "3", { c: X.r, a: "start" }) + g.z(262, y - 24, "3'", { c: X.r }) + g.z(70, b + 66, "4'", { c: X.t }) + g.z(262, b + 66, "4", { c: X.t }) + g.l(172, y - 14, "C", { c: X.c, a: "end" });
  }, { x: 10 });
  const h36 = V => V.khung(510, 290, "Hệ thống bánh răng hỗn hợp", m => {
    const g = lu(V, m), y = 170;
    return g.by(50, 215, 45, 170, X.k) + g.N("M50 215V280", X.k) + g.od(50, 254) + g.bx(95, y, 45, 50, X.d) + g.t(95, 165, y, X.d) + g.o(130, y) + g.g(165, y, 30, X.d) + g.g(165, 118, 22, X.v) + g.t(165, 225, 118, X.v) + g.g(225, 118, 16, X.v) + g.k(195, 118, X.c) + g.N(`M195 124V${y}H470`, X.c) + g.v(225, 252, y, 68, X.r, 6) + g.ong(252, 312, y, X.r) + g.o(282, y, 7) + g.g(312, y, 20, X.r, 6)
      + g.g(312, 214, 24, X.t) + g.t(312, 372, 214, X.t) + g.o(345, 214) + g.g(312, 256, 18, X.n) + g.t(312, 372, 256, X.n) + g.o(345, 256) + g.g(400, y, 30, X.c) + g.o(440, y) + g.g(400, 114, 26, X.k) + g.t(400, 470, 114, X.k) + g.o(438, 114)
      + g.z(8, 194, "a", { c: X.k }) + g.z(84, 116, "b", { c: X.d }) + g.z(165, y + 48, "1", { c: X.d }) + g.z(165, 86, "2", { c: X.v }) + g.z(226, 152, "2'", { c: X.v }) + g.z(214, y + 80, "3", { c: X.r, a: "end" }) + g.z(312, y - 28, "3'", { c: X.r }) + g.z(300, 220, "4", { c: X.t, a: "end" }) + g.z(300, 264, "5", { c: X.n, a: "end" }) + g.z(400, y + 48, "m", { c: X.c }) + g.z(400, 80, "n", { c: X.k }) + g.l(186, 160, "C", { c: X.c, a: "end" });
  }, { x: -6 });
  const h37 = V => V.khung(520, 300, "Hệ bánh răng thường phẳng", m => {
    const g = lu(V, m);
    return he(V, m, 80, 26, 330, [{ x: 100, a: 24, b: 42, d: 1, n: ["1", "2"] }, { x: 175, a: 18, b: 60, d: 1, tr: 1, n: ["2'", "3"] }, { x: 285, a: 24, b: 40, d: 1, n: ["3'", "4"] }], { cr: [X.d, X.v, X.v, X.v] }).replace(/$/, "") + V.L("M332 168H362", { d: "3 5", w: 3, s: X.v }) + V.L("M372 236H402", { d: "3 5", w: 3, s: X.v }) + g.t(402, 440, 236, X.v) + g.g(440, 236, 20, X.v) + g.g(440, 180, 36, X.r) + g.t(440, 505, 180, X.r) + g.o(476, 180) + V.T(440, 276, V.sub("Z", "n−1"), { i: 1, b: 1, c: X.v }) + V.T(440, 136, V.sub("Z", "n"), { i: 1, b: 1, c: X.r }) + g.l(476, 160, "N", { c: X.r });
  });
  const cham = (V, x, y, ra) => V.C(x, y, 7, { f: "#fff", s: V.M.vt, w: 2 }) + (ra ? V.C(x, y, 2.4, { f: V.M.vt, s: V.M.vt }) : V.L(`M${x - 4} ${y - 4}l8 8M${x + 4} ${y - 4}l-8 8`, { s: V.M.vt, w: 2 }));
  const h38 = V => V.khung(400, 270, "Hệ bánh răng thường không gian", m => {
    const g = lu(V, m);
    return g.by(80, 165, 60, 105, X.d) + g.N("M80 165V245", X.d) + g.od(80, 210) + g.bx(140, 105, 60, 80, X.v) + g.t(140, 225, 105, X.v) + g.o(182, 105) + g.g(225, 105, 50, X.v) + g.g(225, 193, 38, X.r) + g.t(225, 320, 193, X.r) + g.o(276, 193)
      + g.z(12, 150, "1", { c: X.d }) + g.z(124, 42, "2", { c: X.v }) + g.z(248, 60, "2'", { c: X.v }) + g.z(225, 252, "3", { c: X.r })
      + cham(V, 32, 184, 1) + cham(V, 124, 184, 0) + cham(V, 158, 146, 0) + cham(V, 158, 60, 1) + cham(V, 243, 86, 1) + cham(V, 243, 138, 0) + cham(V, 207, 172, 0) + cham(V, 207, 224, 1)
      + V.T(300, 70, "⊙ ra phía em", { a: "start", c: V.M.vt }) + V.T(300, 92, "⊗ vào trong", { a: "start", c: V.M.vt });
  }, { x: 0 });
  const h39 = V => V.khung(380, 206, "Hệ hai cặp bánh răng", m => he(V, m, 60, 30, 340, [{ x: 130, a: 16, b: 46, d: 1, n: ["1", "2"] }, { x: 230, a: 16, b: 32, d: -1, n: ["2'", "3"] }]) + qv(V, 36, 60, 15, -.9, .9, m) + V.T(24, 34, "n<tspan dy='4' font-size='75%'>I</tspan>", { i: 1, b: 1, c: V.M.vt }), { y: -6 });
  const h310 = V => V.khung(520, 268, "Hệ bốn cặp bánh răng", m => he(V, m, 70, 26, 490, [{ x: 110, a: 18, b: 46, d: 1, n: ["1", "2"] }, { x: 205, a: 18, b: 32, d: -1, n: ["2'", "3"] }, { x: 285, a: 17, b: 64, d: -1, tr: 1, n: ["3'", "4"] }, { x: 400, a: 26, b: 38, d: 1, n: ["4'", "5"] }]), { y: -6 });
  const h311 = V => V.khung(430, 270, "Hệ vi sai bánh răng 1, 2 và cần C", m => chinhvisai(V, m, [100, 180], 5, 24, 15) + V.T(165, 40, "ω₂", { c: V.M.vt, b: 1, i: 1 }) + V.T(12, 190, "ω₁", { c: V.M.vt, b: 1, i: 1 }) + V.T(176, 158, "ω<tspan dy='4' font-size='75%'>C</tspan>", { c: V.M.vt, b: 1, i: 1 }) + V.T(146, 88, "O₂", { i: 1, a: "start" }) + V.T(168, 190, "O₁", { i: 1, a: "start" }) + benvisai(V, m, 330, 180, 60, 37) + V.T(330, 258, "1", { c: X.d, b: 1 }) + V.T(330, 36, "2", { c: X.v, b: 1 }) + V.T(296, 130, "C", { c: X.c, b: 1, a: "end" }) + V.T(400, 186, "O₁", { i: 1, a: "start" }) + V.T(246, 186, "O<tspan dy='4' font-size='75%'>C</tspan>", { i: 1, a: "end" }), { x: -8 });
  const h312 = V => V.khung(620, 300, "Hệ vi sai có khối hai bánh vệ tinh", m => {
    const g = lu(V, m), y = 190, p = y - 86;
    return g.t(20, 100, y, X.d) + g.o(56, y) + g.g(100, y, 52, X.d) + g.g(100, p, 34, X.v) + g.t(100, 190, p, X.v) + g.g(190, p, 45, X.v) + g.k(140, p, X.c) + g.N(`M140 ${p + 6}V${y}H290`, X.c) + g.g(190, y, 41, X.r, 6) + g.ong(190, 240, y, X.r) + g.o(222, y, 7) + g.o(272, y)
      + g.z(100, 260, "1", { c: X.d }) + g.z(100, 60, "2", { c: X.v }) + g.z(190, 50, "2'", { c: X.v }) + g.z(190, 250, "3", { c: X.r }) + g.l(130, 160, "C", { c: X.c, a: "end" }) + g.l(20, 180, "I", { c: X.d }) + g.l(300, 195, "III", { c: X.k }) + g.l(146, p - 14, "II", { c: X.v })
      + V.anh(A3 + "visai.webp", 300, 26, 320, 261) + nhan3(V, [[440, 230, 390, 276, "Z1", "d", "end"], [440, 74, 392, 46, "Z2", "v", "end"], [540, 90, 590, 60, "Z2'", "v"], [546, 210, 596, 240, "Z3", "r"], [484, 130, 484, 24, "C", "c", "middle"]]);
  });
  const h313 = V => V.khung(470, 330, "Ba bánh răng trên cần C, bánh 1 cố định", m => {
    const mo = 4, O = [[105, 230], [105, 230 - 72], [105, 230 - 132]], z = [24, 12, 18], p1 = 0, p2 = kn(p1, 24, -PI / 2, 12), p3 = kn(p2, 12, -PI / 2, 18);
    return br(V, ...O[0], 24, mo, p1, F.k, { v: 0 }) + br(V, ...O[1], 12, mo, p2, F.v, { v: 0 }) + br(V, ...O[2], 18, mo, p3, F.r, { v: 0 }) + can(V, O[0], O[2], 8) + V.C(...O[1], 4, { f: "#fff" }) + V.gd(...O[0]) + V.G(105, 284, 0, V.gachgia(46)) + V.T(170, 236, "1", { b: 1, a: "start" }) + V.T(140, 162, "2", { b: 1, c: X.v, a: "start" }) + V.T(152, 100, "3", { b: 1, c: X.r, a: "start" }) + V.nhan(103, 206, 38, 194, "C", "end", { b: 1, c: X.c })   /* chữ C ngoài bánh răng, đường dóng vào cần C */
      + V.anh(A3 + "babanh.webp", 170, 10, 320, 320) + nhan3(V, [[372, 262, 388, 280, "1 đứng yên", "k"], [366, 146, 388, 140, "2", "v"], [376, 46, 388, 34, "3", "r"], [346, 196, 388, 208, "C", "c"]]);
  });
  const vsoto = (V, m, x, y) => { const g = lu(V, m), Q = x + 0; return g.bx(Q - 40, y, 52, Q, X.r) + g.t(Q - 130, Q - 40, y, X.r) + g.o(Q - 78, y) + V.R(Q - 142, y - 20, 12, 40, { r: 4, f: F.r, s: X.r, w: 2 }) + g.bx(Q + 40, y, 52, Q, X.r) + g.t(Q + 40, Q + 130, y, X.r) + g.o(Q + 100, y) + V.R(Q + 130, y - 20, 12, 40, { r: 4, f: F.r, s: X.r, w: 2 }) + g.by(Q, y - 52, 40, y, X.v, 0) + g.N(`M${Q} ${y - 52}v-10`, X.v) + g.N(`M${Q - 6} ${y - 76}v18M${Q + 6} ${y - 76}v18`, X.c, 2.6) + g.N(`M${Q + 6} ${y - 72}H${Q + 68}`, X.c) + g.bx(Q + 68, y, 92, Q + 34, X.c, 5) + g.by(Q + 34, y + 92, 34, y, X.d) + g.N(`M${Q + 34} ${y + 92}v52`, X.d) + g.od(Q + 34, y + 124, 5, 26); };
  const h314 = V => V.khung(660, 300, "Bộ vi sai ô tô", m => vsoto(V, m, 150, 122) + V.T(96, 184, "1", { b: 1, c: X.r }) + V.T(190, 184, "3", { b: 1, c: X.r, a: "end" }) + V.T(86, 58, "2", { b: 1, c: X.v }) + V.T(170, 40, "C", { b: 1, c: X.c }) + V.T(234, 60, "4", { b: 1, c: X.c }) + V.T(140, 226, "5", { b: 1, c: X.d }) + V.anh(A3 + "visaioto.webp", 290, 20, 370, 267) + nhan3(V, [[440, 150, 400, 220, "1", "r", "end"], [528, 124, 560, 28, "3", "r"], [480, 122, 420, 86, "2", "v", "end"], [470, 72, 420, 40, "C", "c", "end"], [590, 100, 620, 70, "4", "k"], [600, 230, 630, 270, "5", "d"]]));
  const h315 = V => V.khung(430, 220, "Hệ bánh răng bài 3.1", m => he(V, m, 60, 26, 400, [{ x: 105, a: 20, b: 38, d: 1, n: ["1", "2"] }, { x: 185, a: 16, b: 54, d: 1, tr: 1, n: ["2'", "3"] }, { x: 300, a: 24, b: 38, d: 1, n: ["3'", "4"] }]));
  const h316 = V => V.khung(430, 250, "Hệ bánh răng bài 3.2", m => { const g = lu(V, m); return he(V, m, 90, 26, 212, [{ x: 105, a: 38, b: 20, d: 1, n: ["1", "2"] }], { cr: [X.d, X.v] }).replace(/$/, "") + `<rect x="180" y="124" width="60" height="50" fill="#fff"/>` + g.t(105, 185, 148, X.v) + g.g(185, 148, 18, X.v) + g.v(185, 211, 104, 62, X.v) + g.t(211, 300, 104, X.v) + g.o(255, 104) + g.g(300, 104, 26, X.v) + g.g(300, 60, 18, X.r) + g.t(300, 390, 60, X.r) + g.o(350, 60) + g.g(300, 16, 26, X.r) + g.t(300, 390, 16, X.r) + g.o(350, 16) + g.z(187, 122, "2'", { c: X.v }) + g.z(173, 48, "3", { c: X.v, a: "end" }) + g.z(300, 148, "3'", { c: X.v }) + g.z(286, 66, "4", { c: X.r, a: "end" }) + g.z(286, 14, "5", { c: X.r, a: "end" }) + g.l(255, 85, "III", { c: X.v }) + g.l(400, 65, "IV", { c: X.r, a: "start" }) + g.l(400, 21, "V", { c: X.r, a: "start" }); }, { y: -20 });
  const h317 = V => V.khung(380, 260, "Hệ bánh răng bài 3.3", m => {
    const g = lu(V, m), y = 175, p = y - 78;
    return g.t(36, 85, y, X.k) + g.gan(58, y) + g.g(85, y, 39, X.k) + g.g(85, p, 39, X.v) + g.t(85, 310, p, X.v) + g.g(150, p, 45, X.t, 6) + g.ong(142, 158, p, X.t) + g.g(150, y, 33, X.r) + g.g(210, p, 31, X.v) + g.g(210, y, 47, X.r) + g.t(150, 256, y, X.r) + g.o(238, y) + g.k(285, p, X.c) + g.N(`M285 ${p + 6}V${y}H355`, X.c) + g.o(328, y)
      + g.z(85, y + 58, "1", { c: X.k }) + g.z(85, p - 47, "2", { c: X.v }) + g.z(150, p - 52, "4", { c: X.t }) + g.z(210, p - 39, "2'", { c: X.v }) + g.z(150, y + 52, "3'", { c: X.r }) + g.z(210, y + 66, "3", { c: X.r }) + g.l(296, 146, "C", { c: X.c, a: "start" });
  });
  const h318 = V => V.khung(380, 280, "Hệ bánh răng bài 3.4", m => {
    const g = lu(V, m), y = 150, p = 110;
    return g.t(30, 100, y, X.d) + g.o(62, y) + g.g(100, y, 14, X.d) + g.g(100, p, 26, X.v) + g.t(36, 100, p, X.v) + g.o(62, p) + g.v(100, 128, y, 66, X.v) + g.t(128, 215, y, X.v) + g.o(158, y) + g.g(215, y, 16, X.v) + g.g(215, p, 24, X.v) + g.t(140, 215, p, X.v) + g.o(158, p) + g.v(215, 243, y, 64, X.r) + g.t(243, 330, y, X.r) + g.o(290, y) + V.L("M330 132q12 9 0 18t0 18", { s: X.r, w: 2.4 })
      + g.z(100, y + 32, "1", { c: X.d }) + g.z(94, p - 9, "2", { c: X.v, a: "end" }) + g.z(88, y + 74, "3", { c: X.v, a: "end" }) + g.z(215, y + 34, "3'", { c: X.v }) + g.z(209, p - 9, "4", { c: X.v, a: "end" }) + g.z(203, y + 72, "5", { c: X.r, a: "end" }) + g.l(346, 155, "Tải", { a: "start", c: X.r }) + V.T(24, 186, "n₁", { i: 1, b: 1, c: V.M.vt });
  }, { y: 50 });
  const h319 = V => V.khung(370, 270, "Hệ bánh răng bài 3.5", m => {
    const g = lu(V, m), y = 150, p = y - 66;
    return g.t(30, 100, y, X.d) + g.o(62, y) + g.g(100, y, 22, X.d) + g.g(100, p, 44, X.v) + g.t(100, 200, p, X.v) + g.g(200, p, 28, X.v) + g.k(150, p, X.c) + g.N(`M150 ${p + 6}V${y}H270`, X.c) + g.g(200, y, 38, X.r, 6) + g.ong(200, 244, y, X.r) + g.o(226, y, 7, 26) + g.g(270, y, 20, X.c) + g.g(270, y + 60, 40, X.r) + g.t(270, 345, y + 60, X.r) + g.o(312, y + 60)
      + g.z(100, y + 40, "1", { c: X.d }) + g.z(100, p - 52, "2", { c: X.v }) + g.z(200, p - 36, "2'", { c: X.v }) + g.z(200, y + 56, "3", { c: X.r }) + g.z(270, y - 28, "4", { c: X.c }) + g.z(254, y + 88, "5", { c: X.r, a: "end" }) + g.l(142, 128, "C", { c: X.c, a: "end" });
  });
  const h320 = V => V.khung(390, 290, "Hệ bánh răng bài 3.6", m => {
    const g = lu(V, m), y = 116, p = y - 48;
    return g.t(80, 215, y, X.c) + g.g(80, y, 32, X.c) + g.t(30, 80, y + 46, X.v) + g.o(52, y + 46) + g.g(80, y + 46, 14, X.v) + g.t(30, 80, y + 76, X.d) + g.o(52, y + 76 + 6 - 6) + g.g(80, y + 76, 16, X.d) + g.o(116, y) + g.N(`M215 ${y}V${p + 6}`, X.c) + g.k(215, p, X.c) + g.t(180, 250, p, X.t) + g.g(180, p, 16, X.t) + g.g(250, p, 24, X.t) + g.v(180, 152, y, 64, X.k, 7) + V.R(136, y - 22, 14, 14, { f: m.gach, w: 1.2 }) + V.R(136, y + 8, 14, 14, { f: m.gach, w: 1.2 }) + g.v(250, 278, y, 72, X.r) + g.t(278, 360, y, X.r) + g.o(322, y)
      + g.z(80, y - 40, "3", { c: X.c }) + g.z(94, y + 50, "2", { c: X.v, a: "start" }) + g.z(94, y + 86, "1", { c: X.d, a: "start" }) + g.z(192, y + 70, "4", { c: X.k, a: "start" }) + g.z(180, p + 34, "5", { c: X.t }) + g.z(240, p + 28, "5'", { c: X.t, a: "end" }) + g.z(238, y + 80, "6", { c: X.r, a: "end" }) + g.l(209, y - 4, "C", { c: X.c, a: "end" });
  }, { y: 6 });
  const h321 = V => V.khung(390, 280, "Hệ bánh răng bài 3.7", m => {
    const g = lu(V, m), y = 130, p = y - 62;
    return g.t(80, 212, y, X.c) + g.g(80, y, 44, X.c) + g.g(80, y + 56, 12, X.d) + g.t(30, 80, y + 56, X.d) + g.o(52, y + 56) + g.N(`M212 ${y}V${p + 6}`, X.c) + g.k(212, p, X.c) + g.t(176, 248, p, X.t) + g.g(176, p, 17.6, X.t) + g.g(248, p, 15.4, X.t) + g.v(176, 148, y, 79.6, X.k, 7) + V.R(110, y - 26, 36, 18, { f: m.gach, w: 1.2 }) + V.R(110, y + 8, 36, 18, { f: m.gach, w: 1.2 }) + g.v(248, 276, y, 77.4, X.r) + g.t(276, 360, y, X.r) + g.o(322, y)
      + g.z(80, y - 52, "2", { c: X.c }) + g.z(94, y + 66, "1", { c: X.d, a: "start" }) + g.z(190, y + 86, "3", { c: X.k, a: "start" }) + g.z(168, p + 36, "4", { c: X.t }) + g.z(243, p + 24, "4'", { c: X.t, a: "end" }) + g.z(236, y + 84, "5", { c: X.r, a: "end" }) + g.l(206, y - 8, "C", { c: X.c, a: "end" });
  });
  const h322a = V => V.khung(300, 238, "Hệ vi sai bánh côn, hai cặp ở cùng phía", m => {
    const g = lu(V, m), y = 145;
    return g.t(24, 98, y, X.d) + g.o(58, y) + g.bx(98, y, 78, 150, X.d) + g.by(150, y - 78, 52, y, X.v, 6) + g.by(150, y - 30, 30, y, X.v, 6) + g.N(`M144 ${y - 78}V${y - 30}M156 ${y - 78}V${y - 30}`, X.v, 2.6) + g.N(`M150 ${y - 92}V${y}H280`, X.c) + g.bx(180, y, 30, 150, X.k, 7) + V.R(182, y - 21, 44, 14, { f: m.gach, w: 1.2 }) + V.R(182, y + 7, 44, 14, { f: m.gach, w: 1.2 })
      + g.z(84, 214, "1", { c: X.d }) + g.z(214, 62, "2", { c: X.v }) + g.z(112, 120, "2'", { c: X.v }) + g.z(200, 190, "3", { c: X.k }) + g.l(140, 140, "C", { c: X.c, a: "end" }) + V.T(150, 228, "a)");
  });
  const h322b = V => V.khung(300, 230, "Hệ vi sai bánh côn, hai cặp ở hai phía", m => {
    const g = lu(V, m), y = 115;
    return g.t(24, 98, y, X.d) + g.o(58, y) + g.bx(98, y, 78, 150, X.d) + g.by(150, y - 78, 52, y, X.v) + g.by(150, y + 30, 30, y, X.v) + g.N(`M150 ${y - 78}V${y + 30}`, X.v) + g.N(`M144 ${y - 14}v28M156 ${y - 14}v28`, X.c, 2.6) + g.N(`M156 ${y}H280`, X.c) + g.bx(180, y, 30, 150, X.k, 7) + V.R(182, y - 21, 44, 14, { f: m.gach, w: 1.2 }) + V.R(182, y + 7, 44, 14, { f: m.gach, w: 1.2 })
      + g.z(84, 26, "1", { c: X.d }) + g.z(214, 32, "2", { c: X.v }) + g.z(112, 164, "2'", { c: X.v }) + g.z(200, 160, "3", { c: X.k }) + g.l(136, y - 14, "C", { c: X.c, a: "end" }) + V.T(150, 220, "b)");
  });
  const h323 = V => V.khung(330, 300, "Hệ bánh răng bài 3.9", m => {
    const g = lu(V, m), y = 126, p = y - 58;
    return g.t(26, 95, y, X.d) + g.o(58, y) + g.g(95, y, 32, X.d) + g.g(95, p, 26, X.v) + g.t(95, 215, p, X.v) + g.g(215, p, 32, X.v) + g.N(`M155 ${y - 90}V${p - 6}M155 ${p + 6}V${y + 90}M147 ${y - 90}h16M147 ${y + 90}h16`, X.c) + g.k(155, p, X.c, 6, 22) + g.t(155, 300, y, X.c) + g.g(215, y, 26, X.k, 7) + V.R(217, y - 21, 36, 14, { f: m.gach, w: 1.2 }) + V.R(217, y + 7, 36, 14, { f: m.gach, w: 1.2 }) + g.g(155, y + 112, 20, X.r) + g.t(80, 155, y + 112, X.r) + g.o(116, y + 112)
      + g.z(95, y + 50, "1", { c: X.d }) + g.z(95, p - 34, "2", { c: X.v }) + g.z(155, y - 98, "C", { c: X.c }) + g.z(215, p - 40, "2'", { c: X.v }) + g.z(215, y + 44, "3", { c: X.k }) + g.z(172, y + 128, "4", { c: X.r, a: "start" });
  });

  const n1 = (x, k = 2) => (Math.abs(x) < 5e-10 ? "0" : x.toFixed(k).replace(/\.?0+$/, "").replace("-", "-")).replace(".", "{,}");
  // "=" khi số hiển thị đúng bằng giá trị thật, "≈" khi đã làm tròn
  const bang = (x, k = 2) => Math.abs(x - +x.toFixed(k)) < 1e-9 ? "=" : "\\approx";
  const nb = (x, k = 2) => bang(x, k) + n1(x, k);
  const ng = x => x < 0 ? `(${x})` : `${x}`;   // số âm thay vào công thức thì để trong ngoặc
  const chieu = x => Math.abs(x) < 1e-9 ? "đứng yên" : x > 0 ? "cùng chiều kim đồng hồ" : "ngược chiều kim đồng hồ";

  Chuong({
    so: 3, ten: "Động học hệ bánh răng", hoi: "Động cơ quay 1 000 vòng/phút, bánh xe quay bao nhiêu, và quay chiều nào?",
    hinh: { "3.1": h31, "3.2": h32, "3.3a": h33a, "3.3b,c": h33b, "3.4a": h34a, "3.4b": h34b, "3.4c": h34c, "3.5": h35, "3.6": h36, "3.7": h37, "3.8": h38, "3.9": h39, "3.10": h310, "3.11": h311, "3.12": h312, "3.13": h313, "3.14": h314, "3.15": h315, "3.16": h316, "3.17": h317, "3.18": h318, "3.19": h319, "3.20": h320, "3.21": h321, "3.22a": h322a, "3.22b": h322b, "3.23": h323, k: [A3 + "k.webp", 440, 440, 240, "Bánh răng ăn khớp với trục có ren"], n: [A3 + "n.webp", 440, 440, 240, "Cặp bánh răng hình elip"] },
    hoc: {
      ten: "Quay thử bánh răng", dong: true,
      so: { z1: ["$Z_1$", "răng", 12, 30, 1, 16], z2: ["$Z_2$", "răng", 16, 40, 1, 32], zp: ["$Z'_2$", "răng", 12, 24, 1, 14], z3: ["$Z_3$", "răng", 16, 40, 1, 28], n: ["$n_1$", "vòng/phút", -60, 60, 5, 40], k: ["Kiểu ăn khớp", "", 0, 1, 1, 0, ["ngoài", "trong"]], c: ["$n_C$ của cần", "vòng/phút", -30, 30, 5, 15], o: ["Em đứng ở đâu", "", 0, 1, 1, 0, ["dưới đất", "trên cần C"]], g: ["Giữ chặt", "", 0, 2, 1, 0, ["vành răng", "bánh trung tâm", "cần C"]], x: ["Bánh trái $n_1$", "vòng/phút", 200, 600, 20, 400] },
      tinh: v => ({ i: v.z2 / v.z1 * (v.k ? 1 : -1), i3: v.z2 * v.z3 / (v.z1 * v.zp), nv: v.c - (v.n - v.c) * v.z1 / v.z2 }),
      /* Ăn khớp trong, bánh răng tiêu chuẩn alpha = 20°, h_a = m: vành phải nhiều hơn bánh nhỏ ít nhất 9 răng và đỉnh răng vành không lấn vào
         chân răng bánh nhỏ (giao thoa thân khai): sin²α·Z1(2Z2 − Z1)/4 ≥ Z2 − 1. Thanh trượt tự chọn cặp số răng hợp lệ gần nhất, giữ số em vừa kéo. */
      chan(v, k, b) {
        if (b !== 1) return;   // chỉ bước "ngoài hay trong" vẽ vành răng trong
        const s2 = Math.sin(20 * D) ** 2, ok = (a, b) => b - a >= 9 && s2 * a * (2 * b - a) / 4 >= b - 1;
        if (!v.k || ok(v.z1, v.z2)) return;
        let tot = null, gia = 1e9;
        for (let a = 12; a <= 30; a++) for (let b = 16; b <= 40; b++) if (ok(a, b)) { const g = (k === "z1" ? 1000 * Math.abs(a - v.z1) : k === "z2" ? 1000 * Math.abs(b - v.z2) : 0) + Math.abs(a - v.z1) + Math.abs(b - v.z2); if (g < gia) gia = g, tot = [a, b]; }
        [v.z1, v.z2] = tot;
      },
      ve(v, r, b, t, V) {
        const { T } = V, w = n => n * t * .05 + .001;   // góc quay (rad), chậm lại để dễ nhìn
        return V.khung(360, 270, "Mô phỏng hệ bánh răng", m => {
          const tn = (x, y, s, n, c) => T(x, y, `${s} ${Math.abs(n - +n.toFixed(1)) < 1e-9 ? "=" : "≈"} ${String(+n.toFixed(1) || 0).replace(".", ",").replace("-", "−")}`, { b: 1, c });
          if (b === 2) {
            const mo = Math.min(4.6, 640 / (v.z1 + v.z2 + v.zp + v.z3 + 4)), a1 = mo * (v.z1 + v.z2) / 2, a2 = mo * (v.zp + v.z3) / 2, tong = mo * (v.z1 + v.z3) / 2 + a1 + a2, sc = Math.min(1, 344 / tong), mm = mo * sc, x1 = 180 - tong * sc / 2 + mm * v.z1 / 2, x2 = x1 + a1 * sc, x3 = x2 + a2 * sc, y = 128, w1 = w(v.n), p2 = kn(w1, v.z1, 0, v.z2), p3 = kn(p2, v.zp, 0, v.z3);
            return br(V, x1, y, v.z1, mm, w1, F.d) + br(V, x2, y, v.z2, mm, p2, F.v) + br(V, x3, y, v.z3, mm, p3, F.r) + br(V, x2, y, v.zp, mm, p2, F.v2) + tamC(V, x1, y) + tamC(V, x2, y) + tamC(V, x3, y) + tn(60, 262, "n₁", v.n, X.d) + tn(180, 262, "n₂", -v.n * v.z1 / v.z2, X.v) + tn(300, 262, "n₃", v.n / r.i3, X.r) + T(Math.min(Math.max(x2, 80), 280), 22, "2 và 2′ liền trục", { c: X.v });
          }
          if (b === 3) {
            const mo = Math.min(4.4, 104 / (v.z1 / 2 + v.z2)), O = [180, 128], A = mo * (v.z1 + v.z2) / 2, wc = w(v.c) - PI / 2, w1 = w(v.n), q = v.o ? -w(v.c) : 0, P = V.P(...O, A, wc), p2 = kn(w1, v.z1, wc, v.z2);
            return V.G(...O, q / D, `<g transform="translate(-180 -128)">${br(V, ...O, v.z1, mo, w1, F.d)}${br(V, ...P, v.z2, mo, p2, F.v)}${can(V, O, P, 8)}</g>`) + tamC(V, ...O) + (v.o ? tn(68, 262, "n₁ − n_C", v.n - v.c, X.d) + tn(180, 262, "cần", 0, X.c) + tn(292, 262, "n₂ − n_C", r.nv - v.c, X.v) : tn(68, 262, "n₁", v.n, X.d) + tn(180, 262, "n_C", v.c, X.c) + tn(292, 262, "n₂", r.nv, X.v)).replace(/n_C/g, "n<tspan dy='4' font-size='75%'>C</tspan><tspan dy='-4' font-size='1'> </tspan>");
          }
          if (b === 4) {
            const Zs = 18, Zp = 15, Zr = 48, mo = 4.1, O = [180, 126], A = mo * 16.5, [ns, nc, nr] = [[40, 40 * 18 / 66, 0], [0, 40 * 48 / 66, 40], [40, 0, -40 * 18 / 48]][v.g], ws = w(ns), wc = w(nc) - PI / 2, bh = [0, 1, 2].map(i => { const a = wc + i * 2 * PI / 3; return [V.P(...O, A, a), kn(ws, Zs, a, Zp), a]; }), pr = knt(bh[0][1], Zp, bh[0][2], Zr), kh = i => v.g === i;
            return vanh(V, ...O, Zr, mo, pr, kh(0) ? F.k : F.r, { day: 8 }) + bh.map(q => br(V, ...q[0], Zp, mo, q[1], F.v, { v: 0 })).join("") + br(V, ...O, Zs, mo, ws, kh(1) ? F.k : F.d) + bh.map(q => can(V, O, q[0], 6)).join("") + V.C(...O, 9, { f: kh(2) ? "#5b6676" : X.c }) + tn(60, 262, "n₁", ns, kh(1) ? X.k : X.d) + tn(180, 262, "nc", nc, kh(2) ? X.k : X.c).replace(">nc", ">n<tspan dy='4' font-size='75%'>C</tspan><tspan dy='-4' font-size='1'> </tspan>") + tn(300, 262, "n₃", nr, kh(0) ? X.k : X.r);
          }
          if (b === 5) {
            const n3 = 800 - v.x, xe = (x, n, c, s) => { const h = 44, dd = (t * n * .12) % 14; return V.R(x - 15, 96 - h, 30, 2 * h, { r: 7, f: "#3b4454", w: 1.5 }) + Array.from({ length: 6 }, (_, i) => { const y = 96 - h + 6 + ((i * 14 + dd) % 80); return V.L(`M${x - 11} ${V.f(y)}h22`, { s: "#8593a8", w: 3 }); }).join("") + V.L(`M${x} ${212}V${212 - n * .085}`, { s: c, w: 7, m: "" }) + T(x, 232, `${s} = ${n}`, { b: 1, c }); }, g = lu(V, m);
            return V.L("M52 96H140M220 96H308", { s: "#9aa7ba", w: 9 }) + xe(40, v.x, X.r, "n₁") + xe(320, n3, X.r, "n₃") + V.anh(A3 + "visaioto.webp", 92, 30, 176, 127) + V.L("M180 212V178", { s: X.c, w: 7 }) + T(180, 232, "n₄ = 400", { b: 1, c: X.c }) + T(180, 258, v.x === n3 ? "Xe chạy thẳng" : v.x > n3 ? "Xe rẽ phải: bánh trái đi đường dài hơn" : "Xe rẽ trái: bánh phải đi đường dài hơn");
          }
          const tr = b === 1 && v.k, y = 128;
          if (tr) { const mo = 200 / (v.z2 + 9), e = mo * (v.z2 - v.z1) / 2, w1 = w(v.n), pr = knt(w1, v.z1, 0, v.z2), hl = v.z2 - v.z1 >= 9 && Math.sin(20 * D) ** 2 * v.z1 * (2 * v.z2 - v.z1) / 4 >= v.z2 - 1; return (hl ? "" : T(180, 16, "⚠ Cặp số răng này bị giao thoa, kéo lại Z₁ hoặc Z₂", { b: 1, c: V.M.luc })) + vanh(V, 180, y, v.z2, mo, pr, F.r) + br(V, 180 + e, y, v.z1, mo, w1, F.d) + tamC(V, 180, y) + tamC(V, 180 + e, y) + tn(90, 262, "n₁", v.n, X.d) + tn(270, 262, "n₂", v.n / r.i, X.r); }
          const mo = Math.min(5.6, 330 / (v.z1 + v.z2 + 3), 210 / (v.z2 + 3)), W = mo * (v.z1 + v.z2), x1 = 180 - W / 2 + mo * v.z1 / 2, x2 = 180 + W / 2 - mo * v.z2 / 2, w1 = w(v.n), p2 = kn(w1, v.z1, 0, v.z2);
          return br(V, x1, y, v.z1, mo, w1, F.d) + br(V, x2, y, v.z2, mo, p2, F.r) + tamC(V, x1, y) + tamC(V, x2, y) + tn(90, 262, "n₁", v.n, X.d) + tn(270, 262, "n₂", -v.n * v.z1 / v.z2, X.r);
        }, { tuDo: 1 });
      },
      buoc: [
        { ten: "Đếm răng", keo: ["z1", "z2", "n"], bai: String.raw`Hai bánh răng ăn khớp thì **răng qua răng**: bánh 1 đẩy qua 10 răng, bánh 2 cũng phải nhường 10 răng. Bánh nhiều răng hơn vì vậy quay chậm hơn.

$$i_{12}=\frac{n_1}{n_2}=\frac{Z_2}{Z_1}\;\text{(về độ lớn)}$$

$i_{12}$ là **tỉ số truyền**: trục 1 quay $i_{12}$ vòng thì trục 2 quay 1 vòng.

Nhìn vạch trắng trên hai bánh để đếm số vòng.`, hoi: ["$Z_1=20$, $Z_2=60$. Bánh 1 quay 300 vòng/phút, bánh 2 quay bao nhiêu?", ["900 vòng/phút", 0, "Bánh to phải quay chậm hơn. Em đã nhân thay vì chia."], ["100 vòng/phút", 1, "Đúng. $i=60/20=3$, nên $n_2=300/3=100$."]], so: (v, r) => ({ ct: [`i_{12}=\\frac{${v.z2}}{${v.z1}}${nb(Math.abs(r.i))}`, `|n_2|=\\frac{|n_1|}{i_{12}}=\\frac{${Math.abs(v.n)}\\cdot ${v.z1}}{${v.z2}}${nb(Math.abs(v.n) * v.z1 / v.z2)}\\;\\text{vòng/phút}`] }) },
        { ten: "Dấu cộng, dấu trừ", keo: ["k", "z1", "z2", "n"], bai: String.raw`Tỉ số truyền còn cho biết **chiều quay**:

- **Ăn khớp ngoài** (răng cả hai bánh ở ngoài): hai bánh quay **ngược** chiều, lấy dấu **trừ**.
- **Ăn khớp trong** (một bánh nằm trong vành): hai bánh quay **cùng** chiều, lấy dấu **cộng**.

Với răng tiêu chuẩn (góc áp lực 20°, không dịch chỉnh), vành phải nhiều hơn bánh nhỏ ít nhất khoảng 9 răng, **và** bánh nhỏ không được quá ít răng, nếu không đỉnh răng vành sẽ cạ vào chân răng bánh nhỏ. Vì vậy khi chọn "trong", thanh trượt tự chỉnh số răng về cặp chạy được. Bánh răng dịch chỉnh có thể dùng ít răng hơn.

$$i_{12}=\frac{n_1}{n_2}=\pm\frac{Z_2}{Z_1}$$

Đổi kiểu ăn khớp để thấy bánh 2 đổi chiều.`, hoi: ["Vành răng trong ăn khớp với bánh nhỏ. Hai bánh quay thế nào?", ["Cùng chiều", 1, "Đúng. Ăn khớp trong, dấu cộng."], ["Ngược chiều", 0, "Đó là ăn khớp ngoài."]], so: (v, r) => ({ ct: [`i_{12}=${v.k ? "+" : "-"}\\frac{${v.z2}}{${v.z1}}${nb(r.i)}`, `n_2=\\frac{n_1}{i_{12}}=${v.k || !v.n ? "" : "-"}${ng(v.n)}\\cdot\\frac{${v.z1}}{${v.z2}}${nb(v.n / r.i)}\\;\\text{vòng/phút}`], loi: v.n ? (v.k ? "Cùng dấu với $n_1$: quay cùng chiều." : "Trái dấu với $n_1$: quay ngược chiều.") : "" }) },
        { ten: "Nối nhiều cặp", keo: ["z1", "z2", "zp", "z3"], bai: String.raw`Muốn giảm tốc nhiều, em nối các cặp với nhau. Bánh 2 và bánh 2′ gắn **chung một trục** nên cùng tốc độ. Trong hình nhìn dọc trục, bánh 2′ và bánh 3 nằm ở mặt phẳng phía trước bánh 1 và bánh 2, nên trông như chồng lên nhau. Tỉ số truyền chung là **tích** của từng cặp:

$$i_{1n}=(-1)^k\,\frac{\text{tích răng các bánh bị dẫn}}{\text{tích răng các bánh dẫn}}$$

$k$ là số cặp ăn khớp **ngoài**. Mỗi cặp ngoài đổi chiều một lần.

Cách nhớ: đi từ trục vào, bánh nào **nhận** chuyển động thì nằm trên tử, bánh nào **truyền** đi thì nằm dưới mẫu.`, hoi: ["Giữ nguyên các bánh khác, tăng số răng $Z'_2$. Trục 3 quay nhanh lên hay chậm đi?", ["Chậm đi", 0, "Bánh 2′ truyền chuyển động cho bánh 3, nó là bánh dẫn nên $Z'_2$ nằm dưới mẫu của $i_{13}$. Tăng $Z'_2$ thì $i_{13}$ giảm."], ["Nhanh lên", 1, "Đúng. $Z'_2$ là bánh dẫn, nằm dưới mẫu: $i_{13}$ giảm nên $n_3=n_1/i_{13}$ tăng. Em kéo thanh $Z'_2$ để kiểm tra."]], so: (v, r) => [`i_{13}=(-1)^2\\cdot\\frac{${v.z2}\\cdot ${v.z3}}{${v.z1}\\cdot ${v.zp}}${nb(r.i3)}`, `n_3=\\frac{n_1}{i_{13}}=${ng(v.n)}\\cdot\\frac{${v.z1}\\cdot ${v.zp}}{${v.z2}\\cdot ${v.z3}}${nb(v.n / r.i3)}\\;\\text{vòng/phút}`] },
        { ten: "Đứng trên cần C", keo: ["o", "n", "c", "z1", "z2"], bai: String.raw`Bây giờ tâm bánh 2 **chạy vòng tròn** quanh bánh 1, do cần C mang đi. Đây là **hệ vi sai**. Công thức cũ không dùng thẳng được, vì nó chỉ đúng khi các tâm đứng yên.

Mẹo: em tưởng tượng mình **đứng trên cần C**. Lúc đó cần đứng yên, tâm bánh 2 cũng đứng yên. Mọi tốc độ em thấy đều bị trừ đi $n_C$:

$$\frac{n_1-n_C}{n_2-n_C}=-\frac{Z_2}{Z_1}$$

Chuyển sang "trên cần C" để thấy hệ trở lại thành cặp bánh răng thường.`, hoi: ["Đứng trên cần C, em thấy bánh 1 quay với tốc độ nào?", ["$n_1$", 0, "Đó là tốc độ thấy từ mặt đất."], ["$n_1-n_C$", 1, "Đúng. Lấy tốc độ thật trừ tốc độ của người quan sát."]], so: (v, r) => [`\\frac{${v.n}-${ng(v.c)}}{n_2-${ng(v.c)}}=-\\frac{${v.z2}}{${v.z1}}`, `n_2=n_C-(n_1-n_C)\\,\\frac{Z_1}{Z_2}=${v.c}-${ng(v.n - v.c)}\\cdot\\frac{${v.z1}}{${v.z2}}${nb(r.nv)}\\;\\text{vòng/phút}`] },
        { ten: "Hộp số hành tinh", keo: ["g"], bai: String.raw`Bánh trung tâm 1 ở giữa ($Z_1=18$), ba bánh vệ tinh 2, vành răng 3 ở ngoài ($Z_3=48$), cần C nối tâm các vệ tinh. Vẫn một công thức:

$$\frac{n_1-n_C}{n_3-n_C}=-\frac{Z_3}{Z_1}$$

Giữ chặt một khâu là có một tỉ số truyền khác. Nhiều hộp số tự động của ô tô dùng nguyên lý này: phanh khâu nào thì được tỉ số truyền tương ứng.

Vệ tinh $Z_2$ không có mặt trong công thức vì nó vừa bị dẫn vừa dẫn, triệt tiêu nhau.`, hoi: ["Giữ chặt cần C thì vành răng 3 quay thế nào?", ["Ngược chiều bánh 1", 1, "Đúng. Hộp số hành tinh có thể dùng cách này để làm số lùi."], ["Cùng chiều bánh 1", 0, "Khi cần đứng yên, 1 và 2 ngoài, 2 và 3 trong: chỉ đổi chiều một lần."]], so: v => [["\\frac{40-n_C}{0-n_C}=-\\frac{48}{18}\\;\\Rightarrow\\; n_C=\\frac{40}{1+48/18}\\approx10{,}91\\;\\text{vòng/phút}"], ["\\frac{0-n_C}{40-n_C}=-\\frac{48}{18}\\;\\Rightarrow\\; n_C=\\frac{40}{1+18/48}\\approx29{,}09\\;\\text{vòng/phút}"], ["\\frac{40-0}{n_3-0}=-\\frac{48}{18}\\;\\Rightarrow\\; n_3=-40\\cdot\\frac{18}{48}=-15\\;\\text{vòng/phút}"]][v.g] },
        { ten: "Vi sai ô tô", keo: ["x"], bai: String.raw`Khi xe rẽ, bánh ngoài phải đi đường dài hơn nên quay nhanh hơn bánh trong. Nếu hai bánh gắn cứng một trục, lốp sẽ bị trượt lết.

Bộ **vi sai** cho phép hai bánh quay khác nhau. Hai bánh 1 và 3 bằng nhau ($Z_1=Z_3$):

$$n_4=n_C=\frac{n_1+n_3}{2}$$

Khi $n_4$ giữ nguyên, bánh này nhanh thêm bao nhiêu thì bánh kia chậm đi bấy nhiêu.`, hoi: ["$n_4=400$. Một bánh xe bị nhấc khỏi mặt đường quay 800, bánh kia quay bao nhiêu?", ["400", 0, "Trung bình của 800 và 400 là 600, không phải 400."], ["0", 1, "Đúng. $(800+0)/2=400$. Vì vậy với bộ vi sai thường, khi một bánh mất bám (sa lầy), bánh đó quay nhanh còn bánh kia có thể đứng yên, xe khó thoát lầy."]], so: v => [`n_3=2n_4-n_1=2\\cdot400-${v.x}=${800 - v.x}\\;\\text{vòng/phút}`] },
      ],
    },
    gt: String.raw`## 3.1. Khái niệm và phân loại cơ cấu bánh răng

### 3.1.1. Khái niệm

**Cơ cấu bánh răng** là cơ cấu khớp loại cao dùng để truyền chuyển động giữa các trục với tỉ số truyền xác định nhờ sự ăn khớp trực tiếp giữa các khâu có răng (hình 3.1), được gọi là **bánh răng**.

[3.1] Các loại cơ cấu bánh răng

### 3.1.2. Phân loại

Cơ cấu bánh răng được phân thành hai loại lớn:

- **Cơ cấu bánh răng phẳng**: truyền chuyển động giữa các trục **song song** với nhau. Trên hình 3.1 a, b, c, d, e, m, n là các cơ cấu bánh răng phẳng.
- **Cơ cấu bánh răng không gian**: truyền chuyển động giữa các trục **không song song**, như các hình 3.1 f, g, h, i, k.

Trong mỗi loại lớn ở trên, cơ cấu bánh răng còn được chia thành nhiều loại khác nhau theo những quan điểm khác nhau.

**Theo hình dáng hình học của bánh răng:**

- Bánh răng hình **trụ**: hình 3.1 a, b, c, d, e, i, k.
- Bánh răng hình **nón** (côn): hình 3.1 f, g, h.
- Trường hợp đặc biệt, bánh răng hình trụ có bán kính lớn đến vô cùng được gọi là **thanh răng** (hình 3.1 e). Cơ cấu bánh răng – thanh răng biến chuyển động quay thành chuyển động tịnh tiến và ngược lại.

**Theo sự bố trí của răng trên vành bánh răng:**

- Răng **thẳng**: hình 3.1 a, d, e, f.
- Răng **nghiêng**: hình 3.1 b, g, i, k.
- Răng **chữ V**: hình 3.1 c.
- Răng **cong**: hình 3.1 h.

**Theo vị trí tương đối giữa hai bánh răng:**

- Cặp bánh răng **ăn khớp ngoài**: trong quá trình ăn khớp, vành răng của bánh này nằm ngoài vành răng của bánh kia, như các hình 3.1 a, b, c, e, f, g, h, i, k, m, n.
- Cặp bánh răng **ăn khớp trong**: vành răng của một bánh nằm trong vành răng của bánh kia, như hình 3.1 d.

Ngoài ra, theo hình dáng hình học bánh răng còn có thể chia thành hai loại: **bánh răng tròn**, có hình dáng tròn xoay như các hình 3.1 a đến k, có tỉ số truyền **không đổi**; và **bánh răng không tròn** như các hình 3.1 m, n, có tỉ số truyền **thay đổi**.

## 3.2. Động học cơ cấu bánh răng

Đặc trưng động học cơ bản của cơ cấu bánh răng là **tỉ số truyền**. Cơ cấu bánh răng chỉ có hai khâu, nên nếu biết chuyển động của một khâu là khâu dẫn thì chuyển động của khâu kia sẽ xác định được:

$$i_{12}=\frac{\omega_1}{\omega_2}=\frac{n_1}{n_2}=\pm\frac{Z_2}{Z_1}\tag{3.1}$$

Trong đó:

- $i_{12}$ là tỉ số truyền của bộ truyền bánh răng.
- $\omega_1$, $\omega_2$ (rad/s) là vận tốc góc của khâu 1 và khâu 2.
- $n_1$, $n_2$ (vòng/phút) là tốc độ quay của khâu 1 và khâu 2.
- $Z_1$, $Z_2$ là số răng của các bánh răng.

Dấu **−** khi cặp bánh răng ăn khớp **ngoài** (hai bánh quay ngược chiều). Dấu **+** khi cặp bánh răng ăn khớp **trong** (hai bánh quay cùng chiều).

::note Quy ước dấu
Bản in ghi dấu ngược lại ở riêng công thức này. Trang web dùng một quy ước cho cả chương, trùng với công thức (3.3) và (3.5): ăn khớp ngoài mang dấu trừ.
::

## 3.3. Hệ thống bánh răng

### 3.3.1. Khái niệm

**Hệ thống bánh răng** là một hệ thống bao gồm nhiều bánh răng lần lượt ăn khớp với nhau, tạo thành một chuỗi.

[3.2] Hệ thống bánh răng. Trên: mô hình ba cặp đầu. Dưới: lược đồ; trục dẫn màu cam, các trục trung gian màu chàm, trục bị dẫn màu xanh dương

Hệ thống bánh răng được sử dụng cho nhiều công dụng khác nhau.

#### a. Truyền chuyển động quay với tỉ số truyền lớn

Một cặp bánh răng thường chỉ truyền động với tỉ số truyền nhỏ. Nhưng trong thực tế, cần phải có những cơ cấu thực hiện được tỉ số truyền lớn, lúc đó phải dùng hệ thống gồm nhiều cặp bánh răng. Trong hình 3.2, người ta dùng nhiều cặp bánh răng kế tiếp nhau để đạt được tỉ số truyền mong muốn.

#### b. Thay đổi tỉ số truyền

Trong một số máy, cần phải thay đổi tốc độ khi làm việc (hộp số của xe máy, ô tô, máy tiện, máy phay…). Trên hình 3.3a là một hộp số. Trục I có 3 bánh răng gắn chặt lên trục. Trục II có một khối trượt gồm 3 bánh răng gắn chặt với nhau. Khối này trượt trên trục II, có thể lần lượt tiếp xúc với 3 bánh răng trên trục I. Chuyển động quay được truyền từ trục I sang trục II với 3 tỉ số truyền khác nhau tùy vào cặp bánh răng ăn khớp.

[3.3a] Hộp số ba cấp có khối bánh răng trượt trên trục then hoa

#### c. Đổi chiều quay

Hệ thống bánh răng ở hình 3.3b: khi bánh răng 1 ăn khớp với bánh răng 2 hoặc bánh răng 2′, tỉ số truyền từ trục I đến trục II sẽ đổi dấu. Vì vậy, nếu trục I có chiều quay nhất định thì trục II có thể quay 2 chiều, tùy theo vị trí tay gạt A như hình 3.3c.

[3.3b,c] Đổi chiều quay bằng tay gạt A: b) qua hai bánh trung gian, c) qua một bánh trung gian

### 3.3.2. Phân loại hệ thống bánh răng

Hệ thống bánh răng có thể được phân loại theo nhiều cách khác nhau. Theo vị trí các trục, có hệ thống bánh răng **phẳng** và hệ thống bánh răng **không gian**. Theo phương diện khác có thể phân thành các loại cơ bản sau.

#### a. Hệ thống bánh răng thường

Là hệ thống bánh răng có tâm quay của **mọi** bánh răng đều **cố định**. Các hệ thống bánh răng hình 3.2, 3.4a là hệ thống bánh răng thường.

[3.4a] Hệ thống bánh răng thường

#### b. Hệ thống bánh răng vi sai

Là hệ thống bánh răng trong đó cứ mỗi cặp bánh răng có ít nhất một bánh răng có tâm quay **di động**. Hình 3.4b là hệ thống bánh răng vi sai phẳng, hình 3.4c là hệ thống bánh răng vi sai không gian.

[3.4b] Hệ bánh răng vi sai phẳng: nhìn chính diện và lược đồ nhìn cạnh

[3.4c] Hệ bánh răng vi sai không gian

Trong hệ vi sai, bánh răng có tâm quay cố định gọi là **bánh trung tâm** (bánh răng $Z_1$ trong hình 3.4b), bánh răng có tâm quay di động gọi là **bánh vệ tinh** (bánh răng $Z_2$ hình 3.4b), khâu mang bánh vệ tinh gọi là **cần C**. Hệ vi sai có bánh răng trung tâm cố định gọi là **hệ bánh răng hành tinh**.

Cũng trong hệ vi sai, nếu có một hệ bánh răng nối từ bánh trung tâm này với bánh trung tâm kia hoặc với cần thì hệ vi sai này được gọi là **hệ vi sai kín**. Hình 3.5: bánh răng trung tâm $Z_1$ nối với bánh răng trung tâm $Z_3$ bằng hệ thống bánh răng thường $Z'_1$, $Z'_4$, $Z_4$, $Z'_3$.

[3.5] Hệ vi sai kín

#### c. Hệ thống bánh răng hỗn hợp

Có thể gồm một hay nhiều hệ vi sai nối với một hay nhiều hệ thống bánh răng thường. Hệ thống bánh răng hình 3.6 gồm một hệ vi sai phẳng (các bánh răng $Z_1$, $Z_2$, $Z'_2$, $Z_3$ và cần C), một hệ thường – không gian (các bánh răng $Z_a$, $Z_b$), hai hệ thường – phẳng ($Z'_3$, $Z_4$, $Z_5$ và $Z_m$, $Z_n$).

[3.6] Hệ thống bánh răng hỗn hợp

### 3.3.3. Bậc tự do của hệ thống bánh răng phẳng

Hệ thống vi sai như hình 3.4b gồm có 3 khâu động, 3 khớp loại 5, 1 khớp loại 4 nên có số bậc tự do:

$$W=3n-(2p_5+p_4)=3\cdot3-(2\cdot3+1)=2$$

Như vậy khi $W=2$, cơ cấu có thể nhận 2 quy luật chuyển động (2 khâu dẫn). Cơ cấu vi sai có thể **hợp hai chuyển động** thành phần.

Hệ thống vi sai kín như hình 3.5 gồm có 5 khâu động, 5 khớp loại 5, 4 khớp loại 4 nên có số bậc tự do:

$$W=3n-(2p_5+p_4)=3\cdot5-(2\cdot5+4)=1$$

Trong hệ thống vi sai kín, chuyển động của các bánh trung tâm, hoặc của bánh trung tâm với cần, phụ thuộc lẫn nhau, làm giảm bậc tự do của cơ cấu vi sai. Vì vậy, hệ vi sai kín có **1 bậc tự do**.

### 3.3.4. Động học hệ thống bánh răng

#### a. Hệ thống bánh răng thường

Xét hệ thống bánh răng thường – phẳng như hình 3.7. Chuyển động được truyền từ trục I qua một hệ thống bánh răng thường. Tỉ số truyền từng cặp bánh răng (độ lớn):

$$i_{12}=\frac{\omega_1}{\omega_2}=\frac{Z_2}{Z_1};\quad i_{23}=\frac{\omega_2}{\omega_3}=\frac{Z_3}{Z'_2};\quad i_{34}=\frac{\omega_3}{\omega_4}=\frac{Z_4}{Z'_3};\;\dots;\; i_{(n-1)n}=\frac{\omega_{n-1}}{\omega_n}=\frac{Z_n}{Z_{n-1}}$$

[3.7] Hệ bánh răng thường – phẳng

Tỉ số truyền từ trục I đến trục IV:

$$i_{14}=\frac{\omega_1}{\omega_4}=\frac{\omega_1}{\omega_2}\cdot\frac{\omega_2}{\omega_3}\cdot\frac{\omega_3}{\omega_4}=(-1)^2\,\frac{Z_2}{Z_1}\cdot\frac{Z_3}{Z'_2}\cdot\frac{Z_4}{Z'_3}\tag{3.2}$$

Nếu chuyển động quay được truyền qua một cặp bánh răng tiếp xúc ngoài thì chiều quay của hệ sẽ đổi chiều, tỉ số truyền của hệ thống đổi dấu 1 lần. Vì vậy dấu của tỉ số truyền hệ thống được xác định bằng $(-1)^k$, trong đó $k$ là số cặp bánh răng tiếp xúc ngoài. Nếu tỉ số truyền tính được có kết quả dương, chiều quay của trục đầu vào và trục đầu ra **giống nhau**.

Như vậy, tỉ số truyền của hệ bánh răng thường bằng **tích** tỉ số truyền của các cơ cấu bánh răng thành phần:

$$i_{1n}=\frac{\omega_1}{\omega_n}=i_{12}\,i_{23}\,i_{34}\cdots i_{(n-1)n}=(-1)^k\,\frac{\prod Z_\text{bị động}}{\prod Z_\text{chủ động}}\tag{3.3}$$

- $k$ là số cặp bánh răng ăn khớp ngoài (tiếp xúc ngoài).
- $\prod Z_\text{bị động}$: tích số răng các bánh răng bị động.
- $\prod Z_\text{chủ động}$: tích số răng các bánh răng chủ động.

Đối với hệ bánh răng thường – **không gian**, dấu $(-1)^k$ không còn ý nghĩa vì không có vị trí quan sát thống nhất cho toàn hệ khi xét chiều quay. Do đó, chúng ta phải tự quy ước dấu: ⊙ chỉ **đầu** mũi tên (răng đi ra phía người nhìn), ⊗ chỉ **đuôi** mũi tên (răng đi vào trong). Trên hình 3.8, giả sử chiều quay bánh $Z_1$ đã cho thì qua các bánh răng $Z_2$, $Z'_2$ ta xác định được chiều quay của bánh $Z_3$. Tại chỗ ăn khớp, hai răng đi **cùng chiều** nên hai ký hiệu phải giống nhau.

[3.8] Hệ bánh răng thường – không gian

#### b. Hệ bánh răng vi sai

Trong hệ vi sai như hình 3.4b, giả thiết bánh răng $Z_1$, $Z_2$ và cần C quay cùng chiều với nhau. Chúng ta hãy tưởng tượng có một người đứng trên cần C quan sát chuyển động của hệ này, khi đó:

- Bánh răng $Z_1$ quay với vận tốc góc $\omega_1^C=\omega_1-\omega_C$.
- Bánh răng $Z_2$ quay với vận tốc góc $\omega_2^C=\omega_2-\omega_C$.
- Cần C quay với vận tốc góc $\omega_C^C=\omega_C-\omega_C=0$, nghĩa là cần C đứng yên với người quan sát.

Như vậy người quan sát thấy một **hệ bánh răng thường** chuyển động với vận tốc góc $\omega_1^C$ và $\omega_2^C$. Do đó, theo quan hệ vận tốc góc trong hệ bánh răng thường ta có:

$$i_{12}^C=\frac{\omega_1^C}{\omega_2^C}=\frac{\omega_1-\omega_C}{\omega_2-\omega_C}=-\frac{Z_2}{Z_1}\tag{3.4}$$

Một cách tổng quát ta có:

$$i_{12}^C=\frac{\omega_1^C}{\omega_2^C}=\frac{\omega_1-\omega_C}{\omega_2-\omega_C}=\pm\frac{Z_2}{Z_1}\tag{3.5}$$

Dấu **+** khi cặp bánh răng ăn khớp trong (nội tiếp). Dấu **−** khi cặp bánh răng ăn khớp ngoài (ngoại tiếp).

## 3.4. Bài tập tham khảo

::vd Bài tập 1. Hệ hai cặp bánh răng
Cho hệ bánh răng như hình 3.9. Tốc độ quay của trục I là $n_\text{I}=600$ vòng/phút; $Z_1=Z'_2=20$; $Z_2=60$; $Z_3=40$. a) Tính bậc tự do của hệ. b) Tính tốc độ quay của trục III.

[3.9] Hệ bánh răng bài tập 1

**a. Bậc tự do.** Số khâu động $n=3$; số khớp loại 5 là $p_5=3$; số khớp loại 4 là $p_4=2$:

$$W=3n-(2p_5+p_4)=3\cdot3-(2\cdot3+2)=1$$

**b. Tốc độ trục III.** Đường tâm các trục đều cố định nên đây là hệ bánh răng thường. Số cặp ăn khớp ngoài $k=2$:

$$i_{13}=(-1)^k\,\frac{Z_2}{Z_1}\cdot\frac{Z_3}{Z'_2}=(-1)^2\cdot\frac{60}{20}\cdot\frac{40}{20}=+6$$

$$n_3=\frac{n_1}{i_{13}}=\frac{600}{6}=100\;\text{vòng/phút}$$

Dấu cộng: trục I và III quay cùng chiều.
::

::vd Bài tập 2. Tốc độ hai trục ra
Cho hệ bánh răng như hình 3.10. Tốc độ quay của trục I là $n_\text{I}=1\,200$ vòng/phút; $Z_1=Z'_2=Z'_3=20$; $Z_2=Z_5=60$; $Z_3=Z'_4=40$; $Z_4=80$. a) Tính bậc tự do. b) Tính tốc độ quay của các trục IV, V.

[3.10] Hệ bánh răng bài tập 2

**a. Bậc tự do.** $n=5$; $p_5=5$; $p_4=4$:

$$W=3\cdot5-(2\cdot5+4)=1$$

**b. Tốc độ trục IV.** Hai cặp 1–2 và 2′–3 ăn khớp ngoài, cặp 3′–4 ăn khớp trong, nên $k=2$:

$$i_{14}=(-1)^2\,\frac{Z_2}{Z_1}\cdot\frac{Z_3}{Z'_2}\cdot\frac{Z_4}{Z'_3}=\frac{60}{20}\cdot\frac{40}{20}\cdot\frac{80}{20}=24$$

$$n_4=\frac{n_1}{i_{14}}=\frac{1\,200}{24}=50\;\text{vòng/phút}$$

Trục IV cùng chiều quay với trục I.

**Tốc độ trục V.** Thêm cặp ngoài 4′–5 nên $k=3$:

$$i_{15}=(-1)^3\,\frac{60}{20}\cdot\frac{40}{20}\cdot\frac{80}{20}\cdot\frac{60}{40}=-36$$

$$n_5=\frac{n_1}{i_{15}}=\frac{1\,200}{-36}\approx-33{,}33\;\text{vòng/phút}$$

Dấu trừ: trục V ngược chiều quay với trục I.
::

::vd Bài tập 3. Hệ vi sai đơn giản
Cho hệ thống bánh răng vi sai có các bánh răng và cần C quay cùng chiều như hình 3.11. a) Tính bậc tự do. b) Thiết lập mối quan hệ giữa vận tốc góc $\omega_1$, $\omega_2$, $\omega_C$ của các khâu với số răng $Z_1$, $Z_2$.

[3.11] Hệ bánh răng vi sai bài tập 3

**a.** $n=3$; $p_5=3$; $p_4=1$ nên $W=3\cdot3-(2\cdot3+1)=2$.

**b.** Chọn cần C làm giá. Vận tốc góc của khâu 1 và khâu 2 đối với cần C là $\omega_1^C=\omega_1-\omega_C$ và $\omega_2^C=\omega_2-\omega_C$. Một cặp ăn khớp ngoài, $k=1$:

$$\frac{\omega_1-\omega_C}{\omega_2-\omega_C}=(-1)^1\,\frac{Z_2}{Z_1}=-\frac{Z_2}{Z_1}$$
::

::vd Bài tập 4. Hệ vi sai có khối hai bánh vệ tinh
Cho hệ thống bánh răng vi sai có các bánh răng và cần C quay cùng chiều như hình 3.12. a) Tính bậc tự do. b) Thiết lập mối quan hệ giữa vận tốc góc của các khâu với số răng.

[3.12] Hệ bánh răng vi sai bài tập 4: lược đồ và mô hình

**a.** $n=4$ (bánh 1, khối 2–2′, bánh 3, cần C); $p_5=4$; $p_4=2$ nên $W=3\cdot4-(2\cdot4+2)=2$.

**b.** Trong chuyển động tương đối với cần C, tỉ số truyền giữa bánh $Z_2$ và $Z_1$, giữa bánh $Z_3$ và $Z'_2$:

$$i_{21}^C=\frac{\omega_2-\omega_C}{\omega_1-\omega_C}=-\frac{Z_1}{Z_2};\qquad i_{32}^C=\frac{\omega_3-\omega_C}{\omega_2-\omega_C}=-\frac{Z'_2}{Z_3}$$

Nhân hai vế:

$$i_{31}^C=i_{32}^C\cdot i_{21}^C=\left(-\frac{Z'_2}{Z_3}\right)\left(-\frac{Z_1}{Z_2}\right)\;\Rightarrow\;\frac{\omega_3-\omega_C}{\omega_1-\omega_C}=\frac{Z'_2\,Z_1}{Z_3\,Z_2}$$

Nếu cố định khâu 1, hệ bánh răng vi sai trở thành **hệ hành tinh**. Khi đó $\omega_1=0$:

$$i_{31}^C=\frac{\omega_3-\omega_C}{0-\omega_C}=1-\frac{\omega_3}{\omega_C}=1-i_{3C}=\frac{Z'_2\,Z_1}{Z_3\,Z_2}$$
::

::vd Bài tập 5. Hệ hành tinh có bánh trung tâm cố định
Cho hệ 3 bánh răng ăn khớp được gắn với cần C như hình 3.13. Bánh răng 1 cố định. Tính bậc tự do và thiết lập mối quan hệ giữa vận tốc góc của các khâu.

[3.13] Hệ hành tinh bài tập 5: nhìn chính diện và mô hình

Số khâu động $n=3$ (bánh 2, bánh 3, cần C); $p_5=3$; $p_4=2$ nên $W=3\cdot3-(2\cdot3+2)=1$.

Xét chuyển động tương đối của các khâu đối với cần C, có hai cặp ăn khớp ngoài:

$$i_{13}^C=\frac{\omega_1-\omega_C}{\omega_3-\omega_C}=(-1)^2\,\frac{Z_2}{Z_1}\cdot\frac{Z_3}{Z_2}=\frac{Z_3}{Z_1}$$

Khâu 1 cố định nên $\omega_1=0$:

$$\frac{0-\omega_C}{\omega_3-\omega_C}=\frac{Z_3}{Z_1}\;\Rightarrow\;\frac{\omega_3-\omega_C}{-\omega_C}=\frac{Z_1}{Z_3}\;\Rightarrow\; i_{3C}=\frac{\omega_3}{\omega_C}=1-\frac{Z_1}{Z_3}$$
::

::vd Bài tập 6. Cơ cấu vi sai trong ô tô
Cơ cấu vi sai trong ô tô được thể hiện như hình 3.14. Tìm mối quan hệ vận tốc góc giữa các khâu.

[3.14] Bộ vi sai ô tô: lược đồ và mô hình. Cần C (chi tiết màu cam trong mô hình) gắn liền với bánh 4

Hệ thống bánh răng đã cho bao gồm hệ bánh răng thường 4–5 và hệ bánh răng vi sai 1–2–3–cần C. Tỉ số truyền của hệ bánh răng thường (độ lớn):

$$i_{45}=\frac{\omega_4}{\omega_5}=\frac{Z_5}{Z_4}$$

Tỉ số truyền của hệ bánh răng 1–2–3 trong chuyển động tương đối với cần C:

$$i_{13}^C=\frac{\omega_1-\omega_C}{\omega_3-\omega_C}=-\frac{Z_2}{Z_1}\cdot\frac{Z_3}{Z_2}=-\frac{Z_3}{Z_1}$$

Tỉ số truyền mang dấu âm vì khi cố định cần C, bánh răng 1 và 3 quay ngược chiều nhau. Cần C gắn cố định với bánh răng 4 nên $\omega_4=\omega_C$. Hệ thống vi sai trong ô tô có $Z_1=Z_3$ nên:

$$\frac{\omega_1-\omega_C}{\omega_3-\omega_C}=-1\;\Rightarrow\;\omega_4=\omega_C=\frac{\omega_1+\omega_3}{2}$$

- Khi xe chạy thẳng, tốc độ quay của bánh 1 và bánh 3 bằng nhau: $\omega_1=\omega_3=\omega_4=\omega_C$.
- Khi xe chạy vòng, duy trì $\omega_4$ là hằng số, nếu $\omega_1$ tăng thì $\omega_3$ sẽ giảm. Vì vậy khi xe vào khúc cua, một bánh xe sẽ quay nhanh hơn bánh xe còn lại.
::

## 3.5. Câu hỏi ôn tập

1. Trình bày các cách phân loại cơ cấu bánh răng.
2. Phân biệt hệ bánh răng thường, hệ bánh răng vi sai.
3. Phân biệt hệ bánh răng vi sai, hệ bánh răng hành tinh và hệ bánh răng vi sai kín.
4. Trình bày những ưu điểm nổi bật của hệ bánh răng.`,
    bai: [
      { ten: "Bài 3.1", loai: "Hệ thường", hinh: "3.15", de: String.raw`Cho hệ bánh răng như hình. Trục I quay $n_\text{I}=500$ vòng/phút. $Z_1=20$; $Z_2=40$; $Z'_2=20$; $Z_3=60$; $Z'_3=30$; $Z_4=50$. Tính bậc tự do và tốc độ trục IV.`,
        cau: [["Bậc tự do $W$", "", 1, 0, "Có 4 trục quay: $n=4$, mỗi trục một khớp quay $p_5=4$. Ba chỗ ăn khớp: $p_4=3$.", "W=3\\cdot4-(2\\cdot4+3)=1", [[4, "Em đếm cả giá vào số khâu. $n$ chỉ gồm khâu động."]]],
          ["Tỉ số truyền $i_{14}$ (có dấu)", "", 10, 0, "Bánh bị dẫn 2, 3, 4 ở tử; bánh dẫn 1, 2′, 3′ ở mẫu. Cặp 2′–3 ăn khớp trong nên chỉ có $k=2$ cặp ngoài.", "i_{14}=(-1)^2\\cdot\\frac{40}{20}\\cdot\\frac{60}{20}\\cdot\\frac{50}{30}=+10", [[-10, "Cặp 2′–3 ăn khớp trong, không đổi chiều. Chỉ có 2 cặp ngoài."], [.1, "Em lật ngược phân số. Bánh bị dẫn nằm trên tử."]]],
          ["$n_\\text{IV}$ (có dấu)", "vòng/phút", 50, 0, "$i=n_1/n_4$ nên $n_4=n_1/i$.", "n_\\text{IV}=\\frac{500}{10}=50\\;\\text{vòng/phút}", [[5000, "Em nhân thay vì chia. Hệ này giảm tốc."], [-50, "Kiểm tra lại số cặp ăn khớp ngoài."]]]], ket: "Trục IV quay cùng chiều trục I, chậm hơn 10 lần." },
      { ten: "Bài 3.2", loai: "Hệ thường, hai trục ra", hinh: "3.16", de: String.raw`Cho hệ bánh răng như hình. Trục I quay $n_\text{I}=1\,000$ vòng/phút. $Z_1=40$; $Z'_2=18$; $Z'_3=30$; $Z_2=Z_4=20$; $Z_3=80$; $Z_5=30$. Tính bậc tự do, tốc độ trục IV và trục V.`,
        cau: [["Bậc tự do $W$", "", 1, 0, "Năm trục quay, bốn chỗ ăn khớp.", "W=3\\cdot5-(2\\cdot5+4)=1", []],
          ["$n_\\text{IV}$ (có dấu)", "vòng/phút", 675, 0, "Cặp 1–2 và 3′–4 ăn khớp ngoài, 2′–3 ăn khớp trong: $k=2$.", "i_{14}=\\frac{20}{40}\\cdot\\frac{80}{18}\\cdot\\frac{20}{30}=\\frac{40}{27}\\approx1{,}481;\\quad n_\\text{IV}=\\frac{1\\,000}{40/27}=675", [[-675, "Đếm lại cặp ngoài: 1–2 và 3′–4 là hai cặp, dấu cộng."], [450, "Đây là độ lớn tốc độ của trục V. Em đã đi qua cả bánh 5."]]],
          ["$n_\\text{V}$ (có dấu)", "vòng/phút", -450, 0, "Bánh 4 vừa bị dẫn vừa dẫn bánh 5 nên $Z_4$ triệt tiêu. Thêm một cặp ngoài: $k=3$.", "i_{15}=-\\frac{20}{40}\\cdot\\frac{80}{18}\\cdot\\frac{20}{30}\\cdot\\frac{30}{20}=-\\frac{20}{9}\\approx-2{,}222;\\quad n_\\text{V}=\\frac{1\\,000}{-20/9}=-450", [[450, "Đúng độ lớn. Có ba cặp ăn khớp ngoài nên trục V quay ngược chiều trục I: dấu trừ."], [675, "Đây là tốc độ trục IV."]]]], ket: "Bánh $Z_5$ lớn hơn $Z_4$ nên trục V phải chậm hơn trục IV. Kiểm tra: 675·20/30 = 450." },
      { ten: "Bài 3.3", loai: "Hệ hành tinh, bánh 1 cố định", hinh: "3.17", de: String.raw`Cho hệ bánh răng như hình, trục mang bánh 1 gắn chặt vào giá. $Z_1=Z_2=30$; $Z'_2=Z'_3=20$; $Z_3=Z_4=30$. Bánh $Z_4$ quay lồng không trên trục của khối 2–2′. Tính bậc tự do, tỉ số truyền $i_{43}^C$ (nhìn từ cần C) và $i_{3C}=n_3/n_C$.`,
        cau: [["Bậc tự do $W$", "", 1, 0, "Khâu động: khối 2–2′, khối 3–3′, bánh 4, cần C, tức $n=4$, $p_5=4$. Ba chỗ ăn khớp 1–2, 2′–3, 3′–4.", "W=3\\cdot4-(2\\cdot4+3)=1", [[2, "Bánh 1 gắn chặt vào giá, không phải khâu động."]]],
          ["$i_{43}^C$ (có dấu)", "", -2 / 3, 3, "Đứng trên cần C, tâm bánh 3′ và bánh 4 đều đứng yên. Một cặp ngoài, dấu trừ.", "i_{43}^C=\\frac{n_4-n_C}{n_3-n_C}=-\\frac{Z'_3}{Z_4}=-\\frac{20}{30}\\approx-0{,}667", [[2 / 3, "Cặp 3′–4 ăn khớp ngoài: dấu trừ."], [-1.5, "Đó là $i_{34}^C$. Đề hỏi $n_4$ trên tử."]]],
          ["$i_{3C}$ (có dấu)", "", 1 / 3, 3, "Nhìn từ cần C, đi từ 1 sang 3 qua hai cặp ngoài. Thay $n_1=0$ rồi rút $n_3/n_C$.", "\\frac{n_3-n_C}{0-n_C}=\\frac{Z_1}{Z_2}\\cdot\\frac{Z'_2}{Z_3}=\\frac{30}{30}\\cdot\\frac{20}{30}=\\frac23\\;\\Rightarrow\\;\\frac{n_3}{n_C}=1-\\frac23=\\frac13", [[2 / 3, "Đây mới là $i_{31}^C$. Còn phải lấy 1 trừ đi."], [-1 / 3, "Kiểm tra lại dấu khi chia cho $-n_C$."], [3, "Đó là $n_C/n_3$."]]]] },
      { ten: "Bài 3.4", loai: "Hệ thường có bánh trung gian", hinh: "3.18", de: String.raw`Cho hệ bánh răng như hình. $Z_1=20$; $Z_2=40$; $Z_3=80$; $Z'_3=20$; $Z_4=30$; $Z_5=90$. Bánh 1 quay $n_1=1\,800$ vòng/phút. Tính bậc tự do và tốc độ quay của tải.<br>**Ghi chú của web:** số răng của đề chỉ dùng để tính tỉ số truyền. Hình vẽ bánh 1 đồng trục với vành 3, bánh 3′ đồng trục với vành 5; muốn đồng trục thật thì cần $Z_3=Z_1+2Z_2=100$ và $Z_5=Z'_3+2Z_4=80$. Web giữ nguyên số răng của đề để không đổi đáp số.`,
        cau: [["Bậc tự do $W$", "", 1, 0, "Năm khâu động: 1, 2, khối 3–3′, 4, 5. Bốn chỗ ăn khớp.", "W=3\\cdot5-(2\\cdot5+4)=1", []],
          ["Tỉ số truyền $i_{15}$ (có dấu)", "", 18, 0, "Bánh 2 và bánh 4 là bánh trung gian, vừa ở tử vừa ở mẫu nên triệt tiêu. Hai cặp ngoài 1–2, 3′–4; hai cặp trong 2–3, 4–5.", "i_{15}=(-1)^2\\cdot\\frac{40}{20}\\cdot\\frac{80}{40}\\cdot\\frac{30}{20}\\cdot\\frac{90}{30}=18", [[-18, "Hai cặp ăn khớp ngoài: $(-1)^2=+1$."]]],
          ["Tốc độ của tải", "vòng/phút", 100, 0, "Tải gắn với vành răng 5.", "n_\\text{tải}=\\frac{1\\,800}{18}=100\\;\\text{vòng/phút}", [[32400, "Em nhân thay vì chia."]]]], ket: "Bánh trung gian không đổi độ lớn tỉ số truyền, chỉ đổi chiều quay và lấp khoảng cách trục." },
      { ten: "Bài 3.5", loai: "Hệ vi sai nối hệ thường", hinh: "3.19", de: String.raw`Cho hệ bánh răng như hình. $Z_1=20$; $Z_2=40$; $Z'_2=30$; $Z_3=40$; $Z_4=20$; $Z_5=40$. Bánh 3 quay lồng trên trục của cần C, bánh 4 gắn chặt với cần C. Tính bậc tự do. Sau đó, với $n_1=300$ và $n_3=60$ vòng/phút (cùng chiều), tính $n_C$ và $n_5$.`,
        cau: [["Bậc tự do $W$", "", 2, 0, "Khâu động: 1, khối 2–2′, 3, cần C (cùng bánh 4), 5. Ba chỗ ăn khớp.", "W=3\\cdot5-(2\\cdot5+3)=2", [[1, "Đếm lại chỗ ăn khớp: 1–2, 2′–3, 4–5."]]],
          ["$i_{13}^C$ (có dấu)", "", 8 / 3, 3, "Đứng trên cần C, đi từ 1 đến 3 qua hai cặp ngoài.", "\\frac{n_1-n_C}{n_3-n_C}=(-1)^2\\cdot\\frac{Z_2}{Z_1}\\cdot\\frac{Z_3}{Z'_2}=\\frac{40}{20}\\cdot\\frac{40}{30}=\\frac83", [[-8 / 3, "Hai cặp ngoài: dấu cộng."]]],
          ["$n_C$ (có dấu)", "vòng/phút", -84, 0, "Nhân chéo rồi gom $n_C$ về một vế.", "300-n_C=\\tfrac83(60-n_C)\\;\\Rightarrow\\;\\tfrac53n_C=160-300\\;\\Rightarrow\\; n_C=-84", [[84, "Đúng độ lớn. Khi chuyển vế: $\\tfrac53 n_C=160-300$, là số âm."]]],
          ["$n_5$ (có dấu)", "vòng/phút", 42, 0, "Bánh 4 quay cùng cần C: $n_4=n_C$. Cặp 4–5 ăn khớp ngoài.", "n_5=-n_4\\cdot\\frac{Z_4}{Z_5}=-(-84)\\cdot\\frac{20}{40}=42", [[-42, "Cặp ngoài đổi dấu một lần nữa."], [168, "Bánh 5 to hơn bánh 4 nên phải quay chậm hơn."]]]], ket: "Quan hệ chung giữa các khâu: $3\\omega_1-8\\omega_3+5\\omega_C=0$ và $\\omega_5=-\\omega_C/2$. Hai bậc tự do nên phải cho hai tốc độ. Số 300 và 60 do trang web cho thêm; đề gốc chỉ hỏi quan hệ." },
      { ten: "Bài 3.6", loai: "Hệ hỗn hợp", hinh: "3.20", de: String.raw`Cho hệ bánh răng như hình, vành răng 4 gắn chặt vào giá, bánh 3 gắn với cần C. $Z_1=20$; $Z_3=40$; $Z_4=80$; $Z_5=20$; $Z'_5=30$; $Z_6=90$. Tính bậc tự do và tỉ số truyền $i_{16}$.`,
        cau: [["Bậc tự do $W$", "", 1, 0, "Khâu động: 1, 2, 3 (cùng cần C), khối 5–5′, 6, nên $n=5$, $p_5=5$. Bốn chỗ ăn khớp: 1–2, 2–3, 4–5, 5′–6.", "W=3\\cdot5-(2\\cdot5+4)=1", []],
          ["$i_{13}$ (có dấu)", "", 2, 0, "Phần hệ thường 1–2–3: bánh 2 là bánh trung gian, hai cặp ngoài.", "i_{13}=(-1)^2\\cdot\\frac{Z_3}{Z_1}=\\frac{40}{20}=2", [[-2, "Hai cặp ngoài qua bánh trung gian 2: dấu cộng."]]],
          ["$i_{C6}=n_C/n_6$ (có dấu)", "", -3, 0, "Phần hành tinh: $n_4=0$. Hai cặp đều ăn khớp trong nên dấu cộng khi nhìn từ cần C.", "\\frac{n_6-n_C}{0-n_C}=\\frac{Z_4}{Z_5}\\cdot\\frac{Z'_5}{Z_6}=\\frac{80}{20}\\cdot\\frac{30}{90}=\\frac43\\;\\Rightarrow\\;\\frac{n_6}{n_C}=1-\\frac43=-\\frac13", [[-1 / 3, "Đó là $n_6/n_C$. Đề hỏi ngược lại."], [3, "$1-4/3$ là số âm."]]],
          ["$i_{16}$ (có dấu)", "", -6, 0, "Cần C gắn với bánh 3 nên nhân hai phần lại.", "i_{16}=i_{13}\\cdot i_{C6}=2\\cdot(-3)=-6", [[6, "Một phần dương, một phần âm: tích âm."]]]], ket: "Gặp hệ hỗn hợp thì cắt ra: phần nào tâm đứng yên dùng (3.3), phần nào có cần C dùng (3.5), rồi nối bằng khâu chung." },
      { ten: "Bài 3.7", loai: "Hệ hỗn hợp", hinh: "3.21", de: String.raw`Cho hệ bánh răng như hình, vành răng 3 gắn chặt vào giá, bánh 2 gắn với cần C. Bánh 1 quay $n_1=200$ vòng/phút. $Z_1=20$; $Z_2=80$; $Z_3=144$; $Z_4=32$; $Z'_4=28$; $Z_5=140$. Đây là hệ bánh răng gì? Tính bậc tự do, $n_C$, $n_5$, $n_4$.`,
        cau: [["Bậc tự do $W$", "", 1, 0, "Khâu động: 1, 2 (cùng cần C), khối 4–4′, 5. Ba chỗ ăn khớp: 1–2, 3–4, 4′–5.", "W=3\\cdot4-(2\\cdot4+3)=1", []],
          ["$n_C$ (có dấu)", "vòng/phút", -50, 0, "Cặp 1–2 ăn khớp ngoài, tâm cố định; cần C quay cùng bánh 2.", "n_C=n_2=-n_1\\cdot\\frac{Z_1}{Z_2}=-200\\cdot\\frac{20}{80}=-50", [[50, "Ăn khớp ngoài: dấu trừ."], [-800, "Bánh 2 to hơn nên quay chậm hơn."]]],
          ["$n_5$ (có dấu)", "vòng/phút", -5, 0, "$n_3=0$. Nhìn từ cần C, hai cặp đều ăn khớp trong.", "\\frac{n_5-n_C}{0-n_C}=\\frac{Z_3}{Z_4}\\cdot\\frac{Z'_4}{Z_5}=\\frac{144}{32}\\cdot\\frac{28}{140}=0{,}9\\;\\Rightarrow\\; n_5=(1-0{,}9)\\cdot(-50)=-5", [[5, "Giữ dấu âm của $n_C$."], [-45, "Em lấy 0,9·50. Phải là $(1-0{,}9)n_C$."]]],
          ["$n_4$ (có dấu)", "vòng/phút", 175, 0, "Một cặp trong 3–4, vẫn với $n_3=0$.", "\\frac{n_4-n_C}{0-n_C}=\\frac{Z_3}{Z_4}=4{,}5\\;\\Rightarrow\\; n_4=(1-4{,}5)\\cdot(-50)=175", [[-175, "$(1-4{,}5)$ âm nhân với $-50$ âm ra dương."], [225, "Đó là tốc độ so với cần C. Còn phải cộng $n_C=-50$."]]]], ket: "Đây là hệ hỗn hợp: cặp 1–2 là hệ thường, phần 3–4–4′–5 và cần C là hệ hành tinh. Trục ra chậm hơn trục vào 40 lần chỉ với 3 cặp bánh răng." },
      { ten: "Bài 3.8a", loai: "Hành tinh bánh côn", hinh: "3.22a", de: String.raw`Tính tỉ số truyền $i_{1C}$ của hệ như hình. Bánh 3 gắn chặt vào giá. $Z_1=60$; $Z_2=40$; $Z_3=Z'_2=20$.`,
        cau: [["$i_{13}^C$ (có dấu)", "", -2 / 3, 3, "Giữ cần C. Hai chỗ ăn khớp nằm cùng phía trên trục chính nhưng ở hai bên trục vệ tinh: răng bên trái đi ra thì bên phải đi vào, nên bánh 1 và bánh 3 quay ngược chiều.", "i_{13}^C=-\\frac{Z_2}{Z_1}\\cdot\\frac{Z_3}{Z'_2}=-\\frac{40}{60}\\cdot\\frac{20}{20}=-\\frac23", [[2 / 3, "Dùng ký hiệu ⊙ ⊗ để xét: bánh 1 và 3 quay ngược chiều khi giữ cần C."]]],
          ["$i_{1C}$ (có dấu)", "", 5 / 3, 3, "Thay $n_3=0$.", "\\frac{n_1-n_C}{0-n_C}=-\\frac23\\;\\Rightarrow\\;\\frac{n_1}{n_C}=1+\\frac23=\\frac53", [[1 / 3, "Đó là kết quả khi $i_{13}^C$ dương, là hình b."]]]] },
      { ten: "Bài 3.8b", loai: "Hành tinh bánh côn", hinh: "3.22b", de: String.raw`Cùng số răng như bài 3.8a: $Z_1=60$; $Z_2=40$; $Z_3=Z'_2=20$, nhưng bánh $Z'_2$ nằm phía dưới. Tính $i_{1C}$.`,
        cau: [["$i_{13}^C$ (có dấu)", "", 2 / 3, 3, "Hai chỗ ăn khớp nằm khác bên trục vệ tinh và khác phía trục chính: đổi chiều hai lần nên bánh 1 và bánh 3 quay cùng chiều.", "i_{13}^C=+\\frac{40}{60}\\cdot\\frac{20}{20}=\\frac23", [[-2 / 3, "Đó là hình a. Ở hình b, bánh 3 ăn khớp ở phía dưới trục chính."]]],
          ["$i_{1C}$ (có dấu)", "", 1 / 3, 3, "Thay $n_3=0$.", "\\frac{n_1}{n_C}=1-\\frac23=\\frac13", [[5 / 3, "Đó là đáp số của hình a."]]]], ket: "Cùng số răng, chỉ đổi phía ăn khớp, kết quả khác nhau 5 lần. Bánh côn phải xét chiều bằng ⊙ ⊗, không dùng $(-1)^k$." },
      { ten: "Bài 3.9", loai: "Hệ hỗn hợp", hinh: "3.23", de: String.raw`Tính tỉ số truyền $i_{14}$ và tốc độ quay $n_4$ của bánh răng $Z_4$. Bánh 3 gắn chặt vào giá, cần C là bánh răng $Z_C$. Bánh 1 quay $n_1=90$ vòng/phút. $Z_1=Z'_2=25$; $Z_2=Z_3=20$; $Z_C=100$; $Z_4=20$.`,
        cau: [["$i_{1C}$ (có dấu)", "", .36, 2, "Nhìn từ cần C, đi từ 1 đến 3 qua hai cặp ngoài; $n_3=0$.", "i_{13}^C=\\frac{20}{25}\\cdot\\frac{20}{25}=0{,}64\\;\\Rightarrow\\; i_{1C}=1-0{,}64=0{,}36", [[.64, "Đây là $i_{13}^C$. Còn phải lấy 1 trừ đi."]]],
          ["$n_C$ (có dấu)", "vòng/phút", 250, 0, "$i_{1C}=n_1/n_C$.", "n_C=\\frac{90}{0{,}36}=250", [[32.4, "Em nhân thay vì chia."]]],
          ["$n_4$ (có dấu)", "vòng/phút", -1250, 0, "Cặp $Z_C$–$Z_4$ ăn khớp ngoài, tâm cố định.", "n_4=-n_C\\cdot\\frac{Z_C}{Z_4}=-250\\cdot\\frac{100}{20}=-1\\,250", [[1250, "Ăn khớp ngoài: dấu trừ."]]],
          ["$i_{14}$ (có dấu)", "", -.072, 3, "Lấy tốc độ vào chia tốc độ ra.", "i_{14}=\\frac{90}{-1\\,250}=-\\frac{9}{125}=-0{,}072", [[.072, "Hai trục quay ngược chiều: dấu trừ."], [-13.889, "Đó là $n_4/n_1$."]]]], ket: "Độ lớn $i$ nhỏ hơn 1: đây là hệ tăng tốc." },
    ],
    tn: String.raw`? Theo đặc trưng động học của trục mang bánh răng, cơ cấu bánh răng được chia thành:
+ Truyền động thường và truyền động vi sai | Đúng. Xét xem trục mang bánh răng đứng yên hay di động.
- Truyền động bánh răng nội tiếp và truyền động bánh răng ngoại tiếp | Đó là chia theo vị trí tương đối của hai bánh.
- Tất cả đều đúng | Nội tiếp, ngoại tiếp không nói gì về chuyển động của trục.
- Tất cả đều sai | Có một phương án đúng.
? Theo vị trí tương đối của hai bánh răng, cơ cấu bánh răng được chia thành:
- Truyền động thường và truyền động vi sai | Đó là chia theo trục cố định hay di động.
+ Truyền động bánh răng nội tiếp và truyền động bánh răng ngoại tiếp | Đúng. Bánh này nằm trong hay ngoài vành răng của bánh kia.
- Tất cả đều đúng | Thường và vi sai là cách chia khác.
- Tất cả đều sai | Có một phương án đúng.
? Khi cần truyền chuyển động giữa hai trục song song, người ta dùng bộ truyền:
- Bánh răng nón | Bánh răng nón dùng cho hai trục cắt nhau.
+ Bánh răng trụ | Đúng. Trục song song dùng bánh răng trụ.
- Tất cả đều đúng | Bánh răng nón không nối được hai trục song song.
- Tất cả đều sai | Có một phương án đúng.
? Hệ bánh răng vi sai có đặc điểm:
- Tất cả các trục mang bánh răng cố định | Đó là hệ bánh răng thường.
- Tất cả các trục mang bánh răng di động | Bánh trung tâm vẫn có trục cố định.
+ Trong một cặp bánh răng ăn khớp, có ít nhất một bánh răng có tâm quay di động | Đúng. Đó là bánh vệ tinh.
- Tất cả đều sai | Có một phương án đúng.
? Hệ bánh răng hỗn hợp bao gồm:
- Hệ hành tinh | Chỉ một phần.
- Hệ vi sai | Chỉ một phần.
- Hệ bánh răng thường | Chỉ một phần.
+ Có thể bao gồm hai hoặc cả ba hệ ở trên | Đúng. Hỗn hợp là ghép nhiều hệ lại.
? $Z_1=20$, $Z_2=80$, ăn khớp ngoài, $n_1=1\,000$ vòng/phút. Tốc độ bánh 2 là:
- 4 000 vòng/phút | Em nhân thay vì chia. Bánh to phải quay chậm.
- +250 vòng/phút | Đúng độ lớn nhưng sai chiều: ăn khớp ngoài quay ngược chiều.
+ −250 vòng/phút | Đúng. $i=-80/20=-4$, $n_2=1\,000/(-4)=-250$.
- −4 000 vòng/phút | Đúng chiều nhưng em nhân thay vì chia.
? Hệ thường phẳng có 4 cặp bánh răng, trong đó 1 cặp ăn khớp trong. Trục ra quay:
- cùng chiều trục vào | Có 3 cặp ngoài, đổi chiều 3 lần.
+ ngược chiều trục vào | Đúng. $k=3$, $(-1)^3=-1$.
- không xác định | Hệ phẳng thì xác định được bằng $(-1)^k$.
? Bánh trung gian (vừa ăn khớp bánh trước, vừa ăn khớp bánh sau trên cùng một vành răng) có tác dụng gì?
- Tăng độ lớn tỉ số truyền | Số răng của nó vừa ở tử vừa ở mẫu nên triệt tiêu.
+ Đổi chiều quay và lấp khoảng cách hai trục | Đúng. Độ lớn tỉ số truyền không đổi.
- Giảm độ lớn tỉ số truyền | Số răng của nó triệt tiêu trong công thức.
? {3.22a} Với hệ bánh răng côn như hình, dấu của tỉ số truyền xác định bằng cách nào?
- $(-1)^k$ với $k$ là số cặp ăn khớp ngoài | Chỉ dùng cho hệ phẳng, khi mọi trục song song.
+ Vẽ ký hiệu ⊙ ⊗ lên từng bánh | Đúng. Tại chỗ ăn khớp hai ký hiệu phải giống nhau.
- Luôn lấy dấu cộng | Hai hình a và b cùng số răng mà dấu ngược nhau.
? {3.4b} Bậc tự do của hệ vi sai trong hình là:
- 1 | Đó là khi giữ chặt thêm một khâu.
+ 2 | Đúng. $W=3\cdot3-(2\cdot3+1)=2$.
- 3 | Em quên trừ chỗ ăn khớp hoặc khớp quay.
? Hệ vi sai có một bánh trung tâm bị giữ chặt được gọi là:
+ hệ hành tinh | Đúng. Lúc đó $W=1$.
- hệ vi sai kín | Vi sai kín là khi hai khâu được nối bằng một hệ thường.
- hệ thường | Tâm bánh vệ tinh vẫn di động.
? Công thức nào đúng cho hệ vi sai có hai bánh 1 và 2 ăn khớp ngoài?
- $\dfrac{n_1}{n_2}=-\dfrac{Z_2}{Z_1}$ | Chỉ đúng khi cần C đứng yên.
+ $\dfrac{n_1-n_C}{n_2-n_C}=-\dfrac{Z_2}{Z_1}$ | Đúng. Phải trừ tốc độ cần C.
- $\dfrac{n_1-n_C}{n_2-n_C}=-\dfrac{Z_1}{Z_2}$ | Ngược phân số.
- $\dfrac{n_1+n_C}{n_2+n_C}=-\dfrac{Z_2}{Z_1}$ | Phải trừ, không cộng.
? Xe rẽ, bánh trái quay 440 vòng/phút, bánh phải 360 vòng/phút. Bánh răng lớn của bộ vi sai (bánh 4) quay:
- 800 vòng/phút | Phải chia đôi tổng.
+ 400 vòng/phút | Đúng. $(440+360)/2=400$.
- 80 vòng/phút | Đó là hiệu hai tốc độ.
? {k} Cơ cấu trong hình truyền chuyển động giữa hai trục:
- song song | Trục vít nằm ngang, trục bánh vít hướng ra trước.
- cắt nhau | Hai trục nằm ở hai mặt phẳng khác nhau, không gặp nhau.
+ chéo nhau | Đúng. Trục vít – bánh vít là cơ cấu bánh răng không gian.
? {n} Cặp bánh răng elip trong hình có tỉ số truyền:
- không đổi | Bán kính tại chỗ ăn khớp thay đổi khi quay.
+ thay đổi trong một vòng quay | Đúng. Bánh răng không tròn cho tỉ số truyền thay đổi.`,
    tra: {
      ct: String.raw`Tỉ số truyền một cặp | i_{12}=\frac{n_1}{n_2}=\pm\frac{Z_2}{Z_1} | không đơn vị
Dấu | \text{ngoài: }-\qquad\text{trong: }+ | hệ phẳng
Hệ bánh răng thường | i_{1n}=(-1)^k\,\frac{\prod Z_\text{bị động}}{\prod Z_\text{chủ động}} | $k$: số cặp ngoài
Tốc độ trục ra | n_n=\frac{n_1}{i_{1n}} | vòng/phút
Hệ vi sai (nhìn từ cần C) | i_{1n}^C=\frac{n_1-n_C}{n_n-n_C} | tính như hệ thường
Hệ hành tinh, $n_n=0$ | i_{1C}=\frac{n_1}{n_C}=1-i_{1n}^C | không đơn vị
Vi sai ô tô, $Z_1=Z_3$ | n_4=n_C=\frac{n_1+n_3}{2} | vòng/phút
Bậc tự do | W=3n-(2p_5+p_4) | chỗ ăn khớp là khớp loại 4
Đổi đơn vị | \omega=\frac{\pi n}{30} | rad/s, $n$: vòng/phút`,
      them: String.raw`## Đọc lược đồ

- Vạch đứng có hai ngạnh ngang: bánh răng nhìn cạnh. Hai ngạnh sát nhau là một chỗ **ăn khớp**.
- Nét chữ U ôm bánh nhỏ: **vành răng trong**.
- Ngạnh xiên: **bánh răng côn**.
- Hai gạch có sọc chéo: ổ gắn với **giá**. Hai gạch không sọc: ổ nằm trên **cần C**.

## Bốn bước giải

1. Tìm xem có bánh nào **tâm di động** không. Không có là hệ thường; có là hệ vi sai hoặc hành tinh.
2. Hệ hỗn hợp thì **cắt ra** tại khâu chung.
3. Phần thường dùng $(-1)^k$. Phần có cần C thì trừ $n_C$ ở mọi tốc độ rồi mới dùng.
4. Khâu gắn vào giá thì thay $n=0$. Giữ dấu đến cuối cùng.`,
      loi: String.raw`Lật ngược phân số | Bánh bị dẫn nằm trên tử. Bánh ra to hơn thì phải quay chậm hơn, dùng ý này để soát.
Đếm cả cặp ăn khớp trong vào $k$ | Chỉ cặp ngoài mới đổi chiều.
Bỏ quên dấu trừ của $n_C$ | Khi thay số âm phải để trong ngoặc: $n_1-(-50)$.
Dùng công thức hệ thường cho hệ vi sai | Chỉ được dùng sau khi đã trừ $n_C$.
Dùng $(-1)^k$ cho bánh răng côn | Phải xét chiều bằng ⊙ và ⊗.
Coi $Z_2$ và $Z'_2$ là hai khâu | Hai bánh gắn chung một trục là một khâu, cùng tốc độ.`,
    },
  });
})();
