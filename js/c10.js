/* Chương 10. Truyền động trục vít – bánh vít. Hình 3D: mo-hinh-3d/f10.py. */
"use strict";
(() => {
  const PI = Math.PI, D = PI / 180, A = "hinh/c10/";
  const F1 = "#a9c6f5", F2 = "#f2d9a6", s_ = (V, a, b) => V.sub(a, b);
  // Nền trắng dưới chữ (viền trắng vẽ trước nét chữ) để nhãn không lẫn vào nét vẽ phía sau
  const nen = s => s.replace(/<text /g, '<text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" ');
  const MQ = [[2, 13], [3, 12], [4, 11], [5, 10], [6, 9], [8, 8]];
  const d2 = (x, k = 2) => Web.so(x, k).replace(",", "{,}");
  // Dấu "=" chỉ khi số hiển thị đúng bằng giá trị thật; nếu đã làm tròn thì dùng "≈"
  const eq = (x, k = 2) => Math.abs(x - Math.round(x * 10 ** k) / 10 ** k) <= 1e-9 * Math.max(1, Math.abs(x)) ? "=" : "\\approx";
  // Ren trục vít nhìn từ trước. tay = 1 ren phải, -1 ren trái; dx: độ dời ren theo trục
  function vit(V, x, y, W, r, h, p, z1, tay, dx, o = {}) {
    const ra = r + h, rf = r - 1.2 * h, ld = p * z1, n = 14, id = o.id, c = [];
    const cg = (x0, R) => Array.from({ length: n + 1 }, (_, i) => { const a = -PI / 2 + PI * i / n; return [x0 + tay * ld * a / (2 * PI), y + R * Math.sin(a)]; });
    const da = (a, b, f, w = 1) => V.L("M" + a.concat(b.slice().reverse()).map(V.S).join("L") + "Z", { f, w, s: "#46566e" });
    const k0 = Math.floor((-W / 2 - dx - ld) / p), k1 = Math.ceil((W / 2 - dx + ld) / p);
    for (let k = k0; k <= k1; k++) { const q = x + dx + k * p; c.push(da(cg(q - .36 * p, rf), cg(q - .15 * p, ra), "#7f9cc9"), da(cg(q + .15 * p, ra), cg(q + .36 * p, rf), "#8fadd9"), da(cg(q - .15 * p, ra), cg(q + .15 * p, ra), "#dbe7fb", 1.3)); }
    const t = o.truc || r * .62, e = o.dai || 46;
    return V.R(x - W / 2 - e, y - t, W + 2 * e, 2 * t, { f: o.fm || "#d5dce7", w: 1.5 }) + `<clipPath id="${id}"><rect x="${x - W / 2}" y="${y - ra - 1}" width="${W}" height="${2 * ra + 2}"/></clipPath>` + V.R(x - W / 2, y - rf, W, 2 * rf, { f: "#a9b8d0", w: 1.2 }) + `<g clip-path="url(#${id})">${c.join("")}</g>`;
  }
  // Cặp trục vít – bánh vít ăn khớp đúng pha. tren: trục vít ở trên
  function cap(V, m, x, y, mo, q, z1, z2, tay, dx, tren, W, o = {}) {
    const r1 = mo * q / 2, r2 = mo * z2 / 2, p = PI * mo, k = tren ? 1 : -1, y2 = y + k * (r1 + r2), x0 = p / 2 - k * tay * p * z1 / 4 + dx, a = -k * PI / 2 + k * dx / r2;
    return { y2, r1, r2, s: V.G(x, y2, a / D, V.L(V.rang(z2, mo), { f: F2, s: "#a8780a", w: 1.1 })) + vit(V, x, y, W, r1, mo, p, z1, tay, x0, { id: "k" + m.id + (o.so || ""), ...o }) };
  }
  const nua = (V, x, y, xuong, m, c = "vt", k = 1) => V.L(xuong ? `M${x} ${y - 19 * k}Q${x - 15 * k} ${y} ${x - 1} ${y + 18 * k}` : `M${x} ${y + 19 * k}Q${x - 15 * k} ${y} ${x - 1} ${y - 18 * k}`, { s: V.M[c], w: 2.6, m: m[c] });
  const cham = (V, x, y, ra, c) => V.C(x, y, 8, { f: "#fff", s: c, w: 2.2 }) + (ra ? V.C(x, y, 2.6, { f: c, s: c }) : V.L(`M${x - 4.5} ${y - 4.5}l9 9M${x + 4.5} ${y - 4.5}l-9 9`, { s: c, w: 2.2 }));
  // Lực: w = +1 khi mặt trước trục vít đi xuống
  const huong = (tay, xuong, tren) => { const w = xuong ? 1 : -1, pa1 = tay * w, di = (tren ? -1 : 1) * w; /* di = 1: ren tại chỗ ăn khớp đi ra phía người xem */ return { pa1, p2: -pa1, p1ra: di < 0, thuan: tren ? pa1 < 0 : pa1 > 0 }; };
  // Sơ đồ đơn giản như trong giáo trình
  function sodo(V, m, x, y, R, tay, xuong, tren, luc) {
    // Màu: lực lên trục vít (khâu dẫn) = luc, lực lên bánh vít (khâu bị dẫn) = phan; chiều quay = vt
    const h = huong(tay, xuong, tren), k = tren ? 1 : -1, r = 13, y2 = y + k * (r + R), yc = y + k * r, M = V.M, C1 = M.luc, C2 = M.phan;
    let s = V.C(x, y2, R, { f: "#fff7e6", s: "#a8780a", w: 2 }) + V.L(`M${x - R - 8} ${y2}h${2 * R + 16}M${x} ${y2 - R - 8}v${2 * R + 16}`, { w: .9, d: "10 3 2 3" }) + V.R(x - 98, y - 7, 196, 14, { f: "#d5dce7" }) + V.R(x - 46, y - r, 92, 2 * r, { f: "#dbe7fb", w: 1.8, s: M.gia }) + [-7, 0, 7].map(d => V.L(`M${x + d - tay * 9} ${y - r}L${x + d + tay * 9} ${y + r}`, { w: 1.8, s: M.gia })).join("") + nua(V, x + 97, y, xuong, m) + V.T(x + 106, y + (xuong ? -12 : 20), s_(V, "n", 1), { i: 1, b: 1, c: M.vt, a: "start" });
    if (luc) s += V.quay(x, y2, R * .52, ...(tren ? (h.thuan ? [.7, 2.4] : [2.4, .7]) : (h.thuan ? [-2.4, -.7] : [-.7, -2.4])), m, { s: M.vt, m: m.vt }) + V.T(x - R * .62 - 10, y2 + (tren ? -8 : 20), s_(V, "n", 2), { i: 1, b: 1, c: M.vt })
      + V.luc(x + h.pa1 * 6, y + k * 3, h.pa1 > 0 ? 0 : PI, 62, "luc", m) + V.T(x + h.pa1 * 74, y + (tren ? -16 : 28), s_(V, "P", "a1"), { i: 1, b: 1, nen: 1, c: C1 }) + V.luc(x - h.pa1 * 6, y2 - k * (R - 5), h.pa1 > 0 ? PI : 0, 62, "phan", m) + V.T(x - h.pa1 * 80, y2 - k * (R - 5) + 5 + k * 12, s_(V, "P", 2), { i: 1, b: 1, nen: 1, c: C2 })
      + V.luc(x, yc, k > 0 ? PI / 2 : -PI / 2, 34, "phan", m) + V.T(x - 9, yc + k * 32 + 4, s_(V, "P", "r2"), { a: "end", i: 1, b: 1, nen: 1, c: C2 }) + V.luc(x, yc, k > 0 ? -PI / 2 : PI / 2, 38, "luc", m) + V.T(x - 8, yc - k * 42 + 4, s_(V, "P", "r1"), { a: "end", i: 1, b: 1, nen: 1, c: C1 })
      + cham(V, x + 20, y - k * 1, h.p1ra, C1) + V.T(x + 32, y - k * 24 + 5, s_(V, "P", 1), { i: 1, b: 1, nen: 1, c: C1, a: "start" }) + cham(V, x + 20, yc + k * 18, !h.p1ra, C2) + V.T(x + 33, yc + k * 25 + 6, s_(V, "P", "a2"), { i: 1, b: 1, nen: 1, c: C2, a: "start" });
    return s;
  }
  const h104 = V => V.khung(720, 330, "Kết cấu bánh vít", m => {
    const Y = 285, one = (x, kieu, t) => {
      const w = 34, yt = 40, vr = (k) => `M${x - w} ${yt + 26}Q${x - w} ${yt} ${x - w + 10} ${yt}Q${x} ${yt + 44} ${x + w - 10} ${yt}Q${x + w} ${yt} ${x + w} ${yt + 26}V${k}H${x - w}Z`;
      let s = "";
      const than = (y0, y1 = 215) => `M${x - w} ${y0}H${x + w}V${y0 + 20}Q${x + 12} ${y0 + 24} ${x + 11} ${y0 + 40}V${y1 - 14}Q${x + 14} ${y1} ${x + w} ${y1}V${Y - 28}H${x - w}V${y1}Q${x - 14} ${y1} ${x - 11} ${y1 - 14}V${y0 + 40}Q${x - 12} ${y0 + 24} ${x - w} ${y0 + 20}Z`;
      if (kieu === 0) s = V.L(vr(yt + 70), { f: "none", s: "none" }) + V.L(`M${x - w} ${yt + 26}Q${x - w} ${yt} ${x - w + 10} ${yt}Q${x} ${yt + 44} ${x + w - 10} ${yt}Q${x + w} ${yt} ${x + w} ${yt + 26}V${yt + 62}Q${x + 12} ${yt + 66} ${x + 11} ${yt + 82}V201Q${x + 14} 215 ${x + w} 215V${Y - 28}H${x - w}V215Q${x - 14} 215 ${x - 11} 201V${yt + 82}Q${x - 12} ${yt + 66} ${x - w} ${yt + 62}Z`, { f: m.gacho, w: 1.8 });
      else if (kieu === 2) s = V.L(`M${x - w} ${yt + 26}Q${x - w} ${yt} ${x - w + 10} ${yt}Q${x} ${yt + 44} ${x + w - 10} ${yt}Q${x + w} ${yt} ${x + w} ${yt + 26}V${yt + 60}H${x + 2}V${yt + 108}H${x - 11}V${yt + 60}H${x - w}Z`, { f: m.gacho, w: 1.8 }) + V.L(`M${x + 2} ${yt + 62}H${x + 15}V201Q${x + 17} 215 ${x + w} 215V${Y - 28}H${x - w}V215Q${x - 14} 215 ${x - 11} 201V${yt + 110}H${x + 2}Z`, { f: m.gachx, w: 1.8 }) + V.R(x - 24, yt + 78, 13, 18, { f: m.thep }) + V.R(x - 11, yt + 81, 34, 12, { f: m.thep }) + V.R(x + 15, yt + 77, 12, 20, { f: m.thep });
      else s = V.L(vr(yt + 62) , { f: m.gacho, w: 1.8 }) + V.L(than(yt + 62), { f: m.gachx, w: 1.8 }) + (kieu === 1 ? V.R(x + w - 26, yt + 58, 26, 8, { f: m.thep }) + V.L(`M${x + w - 22} ${yt + 58}v8M${x + w - 17} ${yt + 58}v8M${x + w - 12} ${yt + 58}v8`, { w: 1 }) : V.L(`M${x - 12} ${yt + 62}q0 14 12 14t12 -14Z`, { f: m.gacho, w: 1.6 }));
      return s + V.L(`M${x - w - 14} ${Y}H${x + w + 14}M${x} 30V${Y - 6}`, { w: 1, d: "12 3 2 3" }) + V.L(`M${x - w} ${Y - 28}V${Y}M${x + w} ${Y - 28}V${Y}`, { w: 1.8 }) + V.T(x, 318, t);
    };
    return one(90, 0, "nguyên khối") + one(270, 1, "ép, chốt bằng vít") + one(450, 2, "ghép bu lông") + one(630, 3, "đúc vành lên thân") + V.nhan(280, 88, 345, 26, "vành: đồng", "middle") + V.nhan(280, 170, 352, 190, "thân: gang", "middle");
  }, { y: 0 });
  const h105 = V => V.khung(660, 516, "Trục vít trụ và trục vít lõm", m => {
    const nn = (x, lom) => { const r = u => lom ? 30 + (u * u) * .0052 : 34, L = 78, n = 40, e = (f, s) => Array.from({ length: n + 1 }, (_, i) => { const u = -L + 2 * L * i / n, t = ((u / 19.5) % 1 + 1) % 1, z = t < .32 ? 1 : t < .5 ? 1 - (t - .32) / .18 : t < .82 ? 0 : (t - .82) / .18; return [x + u, 412 + s * (r(u) + (f ? 11 * z : 0))]; }), a = e(1, -1), b = [[x + L, 412 + r(L) + 11], ...e(0, 1).reverse().map(p => [p[0], p[1] + 11]), [x - L, 412 + r(L) + 11]]; return V.R(x - 150, 390, 300, 44, { f: m.thep, w: 1.5 }) + V.L("M" + a.concat(b.slice(1, -1)).map(V.S).join("L") + "Z", { f: "#e3ebf8", w: 1.8 }) + V.L("M" + a.map(V.S).join("L") + `L${x + L} 398Q${x} 408 ${x - L} 398Z`, { f: m.gach, w: 1.6 }) + V.L(`M${x - 165} 412H${x + 165}`, { w: 1, d: "12 3 2 3" }) + V.L("M" + Array.from({ length: 21 }, (_, i) => { const u = -L + i * 7.8; return V.S([x + u, 412 - r(u) - 5]); }).join("L"), { s: V.M.blue, w: 1.8, d: "10 3 2 3" }); };
    return V.anh(A + "tru.webp", 0, 0, 325, 213) + V.anh(A + "lom.webp", 330, 0, 325, 213) + nn(165, 0) + nn(495, 1) + V.T(165, 250, "bánh vít ôm vòng ngoài") + V.T(165, 505, "a) trục vít trụ", { b: 1 }) + V.T(495, 505, "b) trục vít lõm (Globoid)", { b: 1 }) + V.nhan(150, 373, 250, 330, "mặt trụ chia", "middle", { c: V.M.blue }) + V.nhan(480, 377, 580, 330, "mặt chia lõm", "middle", { c: V.M.blue });
  });
  const h107 = V => V.khung(660, 300, "Nguyên tắc làm việc", m => V.anh(A + "bo.webp", 0, 6, 330, 289) + (() => { const g = cap(V, m, 490, 62, 6.6, 9, 2, 26, 1, 0, 1, 150); return g.s + V.C(490, g.y2, 9, { f: "#fff" }) + nua(V, 612, 62, 1, m) + V.T(622, 50, s_(V, "n", 1), { a: "start", b: 1, i: 1, c: V.M.vt }) + V.quay(490, g.y2, 38, -.6, -2.4, m, { s: V.M.vt, m: m.vt }) + V.T(490, g.y2 + 32, s_(V, "n", 2), { b: 1, i: 1, c: V.M.vt }); })());
  const h108 = V => V.khung(720, 420, "Thông số hình học của bộ truyền trục vít – bánh vít", m => {
    const mo = 13, q = 9, r1 = mo * q / 2, x = 230, y = 118, p = PI * mo, W = 270, z2 = 34, g = cap(V, m, x, y, mo, q, 2, z2, 1, 0, 1, W, { dai: 60, fm: m.thep, truc: 34 }), y2 = g.y2, cl = "q" + m.id, ra = r1 + mo, rf = r1 - 1.2 * mo;
    // mặt cắt dọc phía trên
    const x0 = p / 2 - p / 2, t = []; for (let k = -4; k <= 4; k++) { const c = x + p * k + x0 + p / 2 - p; t.push([c - .36 * p, y - rf], [c - .15 * p, y - ra], [c + .15 * p, y - ra], [c + .36 * p, y - rf]); }
    const tt = t.filter(a => a[0] > x - W / 2 && a[0] < x + W / 2);
    return `<clipPath id="${cl}"><rect x="0" y="0" width="470" height="400"/></clipPath><g clip-path="url(#${cl})">${g.s}` + V.C(x, y2, g.r2, { s: V.M.blue, w: 1.5, d: "12 3 2 3" }) + `</g>` + V.L(`M20 ${y}H440`, { w: 1, d: "12 3 2 3" }) + V.L(`M${x - W / 2} ${y - r1}H${x + W / 2}M${x - W / 2} ${y + r1}H${x + W / 2}`, { s: V.M.blue, w: 1.5, d: "12 3 2 3" })
      + V.L(`M${x - W / 2} ${y - ra}V14M${x + W / 2} ${y - ra}V14`, { w: .8 }) + V.do(x - W / 2, 20, x + W / 2, 20, "L", m, { b: 1, i: 1, dy: -4 }) + V.do(x - p * 1.5, 40, x - p * .5, 40, "p", m, { b: 1, i: 1, dy: -4 }) + V.do(x + p * .5, 40, x + 2.5 * p, 40, "S = 2p", m, { b: 1, dy: -4 }) + V.L([-1.5, -.5, .5, 2.5].map(k => `M${x + k * p} ${y - ra + 2}V36`).join(""), { w: .8 })
      // mặt cắt ngang bên phải
      + (() => { const X = 590, w = 62, h1 = 34, bx = X - w, R = ra + 5; return V.L(`M${bx} 400V${y + 34}A${R} ${R} 0 0 0 ${X + w} ${y + 34}V400`, { f: m.gacho, w: 1.8 }) + V.C(X, y, ra, { f: "#dbe7fb", w: 1.8 }) + V.C(X, y, r1, { s: V.M.blue, w: 1.4, d: "12 3 2 3" }) + V.C(X, y, rf, { f: m.gach, w: 1.4 }) + V.L(`M${X} 22V408M${X - 88} ${y}H${X + 78}`, { w: 1, d: "12 3 2 3" }) + V.L(`M${X} ${y}L${bx - 2} ${y + 36}M${X} ${y}L${X + w + 2} ${y + 36}`, { w: 1, s: V.M.green }) + V.cung(X, y, 30, PI - .53, .53, { s: V.M.green, w: 1.8 }) + nen(V.T(X, y + 25, "2γ", { b: 1, i: 1, c: V.M.green })) + V.do(bx, 384, X + w, 384, "B", m, { b: 1, i: 1, dx: 14 })
        + V.L([[ra, 700], [r1, 684], [rf, 668]].map(([r, xx]) => `M${X} ${y - r}H${xx + 4}M${X} ${y + r}H${xx + 4}`).join(""), { w: .7 }) + [[ra, 700, "d", "a1"], [r1, 684, "d", 1], [rf, 668, "d", "f1"]].map(([r, xx, a, b], i) => V.L(`M${xx} ${y - r}V${y + r}`, { w: 1.1, m: m.hai }) + V.T(xx, y + ra + 18 + i * 17, s_(V, a, b), { b: 1, i: 1 })).join("") + V.L(`M${bx - 30} ${y}V340`, { w: 1.1, m: m.hai }) + V.T(bx - 40, 250, "A", { b: 1, i: 1, a: "end" }) + V.L(`M${bx - 36} 344H${bx + 4}`, { w: .8 }) + nen(V.T(bx - 29, 361, "tới trục", { z: 13 }) + V.T(bx - 29, 376, "bánh vít", { z: 13 })); })()
      + [[-2.0, g.r2 - 1.2 * mo, "f2"], [-1.86, g.r2, 2], [-1.28, g.r2 + mo, "a2"]].map(([a, r, b], i) => { const P = V.P(x, y2, r, a), Q = [[70, 372], [150, 388], [330, 388]][i]; return V.L(`M${V.S(P)}L${V.S(Q)}`, { w: 1.1 }) + V.C(...P, 2.6, { f: V.M.ink }) + V.T(Q[0], Q[1] + 18, s_(V, "d", b) + "/2", { b: 1, i: 1, c: i === 1 ? V.M.blue : V.M.ink }); }).join("")
      + V.nhan(x - W / 2 + 26, y - r1 - 6, 60, 26, s_(V, "h", "a") + " = m", "middle") + V.nhan(x + 70, y + 10, 420, 200, "λ: góc vít", "middle", { c: V.M.green });
  }, { y: 0 });
  const h109 = V => V.khung(520, 330, "Vận tốc trượt", m => {
    const x = 230, y = 92, lam = 22 * D, W = [x, y], v1 = 170, v2 = v1 * Math.tan(lam);
    return V.R(40, y - 24, 380, 48, { f: m.thep }) + V.R(x - 120, y - 56, 240, 112, { f: "#dbe7fb", w: 1.8 }) + V.L(`M${x - 56 * Math.tan(lam) - 12} ${y - 56}h24l${112 * Math.tan(lam)} 112h-24Z`, { f: F1, w: 1.6 }) + V.L(`M20 ${y}H440`, { w: 1, d: "12 3 2 3" }) + V.L(`M${W}V${y + v1}`, { s: V.M.dan, w: 3, m: m.dan }) + V.L(`M${W}h${-v2}`, { s: V.M.bd, w: 3, m: m.bd }) + V.L(`M${W}l${v2} ${v1}`, { s: V.M.vt, w: 3, m: m.vt }) + V.L(`M${x} ${y + v1}h${v2}`, { s: V.M.bd, w: 1.6, d: "5 4" }) + V.T(x + v2 / 2, y + v1 + 22, "−" + s_(V, "v", 2), { b: 1, i: 1, c: V.M.bd })
      + V.T(x - 10, y + v1 + 4, s_(V, "v", 1), { a: "end", b: 1, i: 1, c: V.M.dan }) + V.T(x - v2 - 2, y - 10, s_(V, "v", 2), { a: "end", b: 1, i: 1, c: V.M.bd }) + V.T(x + v2 + 10, y + v1 + 6, s_(V, "v", "t"), { a: "start", b: 1, i: 1, c: V.M.vt }) + V.cung(x, y, 100, PI / 2, PI / 2 - lam, { s: V.M.phu, w: 1.6 }) + V.T(x + 19, y + 124, "λ", { b: 1, i: 1 }) + V.nhan(x - 14, y - 40, 120, 20, "ren trục vít", "middle") + nua(V, 432, y, 1, m) + V.T(444, y - 12, s_(V, "n", 1), { a: "start", b: 1, i: 1, c: V.M.vt });
  });
  const h1010 = V => V.khung(620, 340, "Phân tích lực tác dụng lên ren của trục vít", m => {
    const lam = 20 * D, x = 200, y = 100, P1 = 62, Pa = P1 / Math.tan(lam);
    const X = 470, Y = 235, a = 20 * D, pp = 120;
    return V.R(30, y - 22, 350, 44, { f: m.thep }) + V.R(x - 110, y - 56, 220, 112, { f: "#dbe7fb", w: 1.8 }) + V.L(`M${x - 56 * Math.tan(lam) - 11} ${y - 56}h22l${112 * Math.tan(lam)} 112h-22Z`, { f: F1, w: 1.6 }) + V.L(`M14 ${y}H396`, { w: 1, d: "12 3 2 3" }) + V.L(`M${x - 120} ${y + 120 * Math.tan(lam)}L${x + 196} ${y - 196 * Math.tan(lam)}`, { w: 1.2, d: "9 4" }) + V.T(x + 204, y - 70, "n", { b: 1, i: 1 }) + V.T(x - 128, y + 52, "n", { b: 1, i: 1 })
      + V.L(`M${x} ${y}h${Pa}`, { s: V.M.luc, w: 3, m: m.luc }) + V.L(`M${x} ${y}v${-P1}`, { s: V.M.luc, w: 3, m: m.luc }) + V.L(`M${x} ${y}l${Pa} ${-P1}`, { s: V.M.gia, w: 3, m: m.gia }) + V.L(`M${x} ${y - P1}h${Pa}v${P1}`, { s: V.M.phu, w: 1, d: "5 4" }) + V.T(x + Pa - 6, y + 42, s_(V, "P", "a1"), { a: "start", b: 1, i: 1, c: V.M.luc }) + V.T(x - 14, y - P1 - 4, s_(V, "P", 1), { a: "end", nen: 1, b: 1, i: 1, c: V.M.luc }) + V.T(x + Pa - 14, y - P1 - 8, "P′", { b: 1, i: 1, c: V.M.gia }) + V.cung(x, y, 78, -lam, 0, { s: V.M.phu, w: 1.4 }) + V.T(...V.P(x, y, 92, -lam / 2 - .02), "λ", { b: 1, i: 1, c: V.M.phu }) + V.T(x + 4, y + 88, "λ: góc vít của ren", { c: V.M.phu })
      + V.T(X - 40, 184, "mặt cắt n – n", { b: 1 }) + V.L(`M${X - 130} ${Y + 84}H${X - 62}L${X - 38} ${Y - 26}H${X + 12}L${X + 36} ${Y + 84}H${X + 110}`, { f: "none", w: 2 }) + V.L(`M${X - 130} ${Y + 84}H${X - 62}L${X - 38} ${Y - 26}H${X + 12}L${X + 36} ${Y + 84}H${X + 110}V${Y + 100}H${X - 130}Z`, { f: m.gach, s: "none" })
      + V.L(`M${X + 23} ${Y + 22}h${-pp}`, { s: V.M.gia, w: 3, m: m.gia }) + V.L(`M${X + 23} ${Y + 22}v${pp * Math.tan(a)}`, { s: V.M.luc, w: 3, m: m.luc }) + V.L(`M${X + 23} ${Y + 22}l${-pp} ${pp * Math.tan(a)}`, { s: V.M.gia, w: 3, m: m.gia }) + V.T(X - pp + 14, Y + 14, "P′", { b: 1, i: 1, c: V.M.gia, a: "end" }) + V.T(X + 34, Y + 70, s_(V, "P", "r1"), { b: 1, i: 1, c: V.M.luc, a: "start" }) + V.T(X - pp + 10, Y + 78, s_(V, "P", "n"), { b: 1, i: 1, c: V.M.gia, a: "end" }) + V.T(X - 76, Y + 44, "α", { b: 1, i: 1 });
  });
  const h1011 = V => V.khung(420, 330, "Lực tác dụng lên bộ truyền", m => V.G(0, 0, 0) + sodo(V, m, 200, 250, 84, 1, 1, 0, 1) + "</g>" + V.T(200, 318, "ren phải, mặt trước trục vít đi xuống") + chugiai(V, 312, 22));
  const chugiai = (V, x, y) => cham(V, x, y, 1, V.M.ink) + V.T(x + 14, y + 5, "ra phía em", { a: "start" }) + cham(V, x, y + 26, 0, V.M.ink) + V.T(x + 14, y + 31, "vào trong", { a: "start" });
  const SAU = [[1, 1, 1], [1, 1, 0], [-1, 1, 0], [-1, 0, 1], [1, 0, 0], [-1, 0, 0]];
  const h12 = luc => V => V.khung(780, 500, "Sáu trường hợp phân tích lực", m => SAU.map(([t, x, tr], i) => { const X = 118 + (i % 3) * 262, Y = i < 3 ? 0 : 250; return sodo(V, m, X, Y + (tr ? 44 : 194), 62, t, x, tr, luc) + V.T(X - 106, Y + 124, String(i + 1), { b: 1, z: 17 }); }).join(""));
  const h13 = V => V.khung(300, 260, "Bộ truyền trục vít bánh vít, ren trái", m => sodo(V, m, 140, 205, 72, -1, 1, 0, 0));
  const hso = V => V.khung(640, 170, "Bốn bộ truyền cơ khí", () => [10, 11, 8, 9].map((c, i) => V.anh(`hinh/chuong/c${c}.webp`, i * 160 + 4, 0, 152, 114 * 1.2) + V.T(i * 160 + 80, 160, String(i + 1), { b: 1 })).join(""));

  Chuong({
    so: 10, ten: "Truyền động trục vít – bánh vít", hoi: "Vì sao bộ truyền trục vít – bánh vít có thể tạo ra tỉ số truyền lớn chỉ trong một cấp? Trong điều kiện nào bánh vít không thể dẫn động ngược trục vít?",
    hinh: {
      "10.1": [A + "bo.webp", 640, 560, 440, "Bộ truyền trục vít bánh vít: trục vít thép ở trên, bánh vít đồng ở dưới"], "10.2": [A + "vit.webp", 640, 420, 480, "Trục vít thép liền trục"], "10.3": [A + "banh.webp", 560, 520, 400, "Bánh vít có vành đồng ghép với thân gang"], "10.4": h104, "10.5": h105, "10.6": [A + "hop.webp", 800, 710, 560, "Hộp giảm tốc trục vít bánh vít mở mặt trước, trục vít nằm dưới"],
      "10.7": h107, "10.8": h108, "10.9": h109, "10.10": h1010, "10.11": h1011, "10.12": h12(0), "10.13": h12(1), daumoi: [A + "nhieu.webp", 760, 440, 540, "Ba trục vít: một, hai và bốn đầu mối ren"], bon: hso, q12: h13,
    },
    hoc: {
      ten: "Trục vít thu nhỏ", dong: true,
      so: { m: ["Môđun $m$ (và $q$)", "", 0, 5, 1, 2, ["2 (q = 13)", "3 (q = 12)", "4 (q = 11)", "5 (q = 10)", "6 (q = 9)", "8 (q = 8)"]], z1: ["$Z_1$ (đầu mối ren)", "", 1, 4, 1, 2], z2: ["$Z_2$", "răng", 26, 60, 1, 40], n: ["$n_1$", "vòng/phút", 300, 3000, 50, 1450], f: ["Hệ số ma sát $f$", "", 0, 10, 1, 3, Array.from({ length: 11 }, (_, i) => Web.so((i + 2) / 100, 2))], tay: ["Hướng ren", "", 0, 1, 1, 1, ["ren trái", "ren phải"]], q: ["Mặt trước trục vít", "", 0, 1, 1, 1, ["đi lên", "đi xuống"]], tr: ["Trục vít nằm", "", 0, 1, 1, 0, ["dưới bánh vít", "trên bánh vít"]] },
      tinh(v) {
        const [m, q] = MQ[v.m], lam = Math.atan(v.z1 / q), f = (v.f + 2) / 100, ro = Math.atan(f), d1 = m * q, d = m * v.z2, v1 = Math.PI * d1 * v.n / 60000;
        // eta: trục vít dẫn; eta2: bánh vít dẫn ngược (chỉ kể ma sát ăn khớp). lam <= ro thì eta2 <= 0: không dẫn ngược được (tự hãm)
        const eta2 = Math.tan(lam - ro) / Math.tan(lam);
        return { m, q, lam, f, ro, d1, d, A: (d1 + d) / 2, i: v.z2 / v.z1, n2: v.n * v.z1 / v.z2, v1, v2: v1 * Math.tan(lam), vt: v1 / Math.cos(lam), S: v.z1 * PI * m, p: PI * m, eta: Math.tan(lam) / Math.tan(lam + ro), eta2, ham: lam <= ro };
      },
      ve(v, r, b, t, V) {
        const { T, M } = V, vs = (x, k = 1) => Web.so(x, k);
        return V.khung(360, 280, "Mô phỏng trục vít", m => {
          if (b < 2) {
            const z2 = v.z2, mo = Math.min(5.4, 236 / (r.q + z2 + 4)), full = -t * 9 * v.z1 / 2, r1 = mo * r.q / 2;
            const D0 = b ? full : full * .6, g = cap(V, m, 180, 14 + mo + r1, mo, r.q, v.z1, z2, 1, D0 % (PI * mo * z2), 1, 126, { dai: 40 });
            return g.s + V.C(180, g.y2, 7, { f: "#fff" }) + nua(V, 292, 14 + mo + r1, 1, m, "vt", .9) + (b ? T(306, 14 + mo + r1 + 5, vs(v.n, 0), { a: "start", b: 1, c: M.vt, z: 14 }) + V.quay(180, g.y2, 24, -.6, -2.4, m, { s: M.vt, m: m.vt }) + T(180, 276, `trục vít quay ${vs(r.i, 2)} vòng, bánh vít mới quay 1 vòng`, { b: 1, z: 14 }) : V.L(`M150 ${14 + mo + r1}H34M170 ${V.f(g.y2)}H34`, { w: .8, s: M.phu }) + V.do(42, 14 + mo + r1, 42, g.y2, "", m) + T(8, g.y2 / 2 + 24, "A", { a: "start", b: 1 }) + T(180, 276, `d₁ = ${vs(r.d1)}; d₂ = ${vs(r.d)}; A = ${vs(r.A)} mm`, { b: 1, z: 14 }));
          }
          if (b === 2) {
            const L = Math.min(236, 136 * PI * r.d1 / (r.S + (v.z1 - 1) * r.p)), x0 = 74, y0 = 214, k = L / (PI * r.d1), H = r.S * k;   // nhiều đầu ren thì thu nhỏ để đường ren không đè lên chữ
            return V.L(`M${x0} ${y0}h${L}v${V.f(-H)}Z`, { f: "#dbe7fb", s: M.gia, w: 2 }) + Array.from({ length: v.z1 - 1 }, (_, i) => V.L(`M${x0} ${V.f(y0 - (i + 1) * r.p * k)}L${x0 + L} ${V.f(y0 - H - (i + 1) * r.p * k)}`, { s: M.gia, w: 1.4 })).join("") + (() => { const u = (t * .25) % 1; return V.C(x0 + L * u, y0 - H * u, 6, { f: M.dan, s: "#fff" }); })() + V.do(x0, y0 + 20, x0 + L, y0 + 20, `một vòng: π·d₁ ≈ ${vs(PI * r.d1)} mm`, m, { dy: 18, z: 14 }) + V.L(`M${x0 + L + 14} ${y0}V${V.f(y0 - H)}`, { w: 1.2, m: m.hai }) + T(x0 + L + 20, y0 - H / 2 + 5, "S", { a: "start", b: 1 }) + V.cung(x0, y0, 58, 0, -r.lam, { s: M.phu, w: 2 }) + T(x0 - 6, y0 - 12, "λ", { a: "end", b: 1 }) + T(180, 28, `Trải một vòng ren ra mặt phẳng: λ ≈ ${vs(r.lam / D, 2)}°`, { b: 1, z: 14 }) + T(180, 52, `S = ${v.z1}·p ≈ ${vs(r.S)} mm`, { z: 14 });
          }
          if (b === 3) {
            // v1: điểm trên trục vít (khâu dẫn), v2: điểm trên bánh vít (bị dẫn), vt: vận tốc trượt
            const k = 190 / Math.max(r.v1, 1e-6) * Math.min(1, .35 + r.v1 / 14), a = r.v1 * k * .82, h = a * Math.tan(r.lam), x = 96, y = 44;
            return V.L(`M${x} ${y}v${V.f(a)}`, { s: M.dan, w: 3, m: m.dan }) + V.L(`M${x} ${y}h${V.f(-h)}`, { s: M.bd, w: 3, m: m.bd }) + V.L(`M${x} ${y}l${V.f(h)} ${V.f(a)}`, { s: M.vt, w: 3.4, m: m.vt }) + V.L(`M${x} ${V.f(y + a)}h${V.f(h)}`, { s: M.bd, w: 1.4, d: "5 4" }) + T(x + h / 2, y + a + 18, "−v₂", { b: 1, c: M.bd, z: 14 }) + T(x - 8, y + a / 2, `v₁ ≈ ${vs(r.v1, 2)}`, { a: "end", b: 1, c: M.dan, z: 14 }) + T(x + 4, 30, `v₂ ≈ ${vs(r.v2, 2)}`, { a: "end", b: 1, c: M.bd, z: 14 }) + T(x + h / 2 + 24, y + a / 2, `${s_(V, "v", "t")} ≈ ${vs(r.vt, 2)} m/s`, { a: "start", b: 1, c: M.vt }) + T(180, 246, r.vt >= 5 ? "Trượt nhanh: vành đồng thanh thiếc" : r.vt >= 2 ? "Trượt vừa: vành đồng thanh nhôm sắt" : "Trượt chậm: có thể dùng gang", { b: 1 });
          }
          if (b === 4) {
            const w = 300 * r.eta, c = r.ham ? M.luc : M.vt;
            return V.R(30, 40, 300, 44, { f: "#fbd9d6", s: M.luc, r: 6 }) + V.R(30, 40, w, 44, { f: "#cfe6da", s: M.vt, r: 6 }) + T(30 + w / 2, 68, `có ích ${vs(r.eta * 100, 0)}%`, { b: 1, c: M.vt }) + T(180, 26, "trục vít dẫn: 100% công suất vào", { z: 14 }) + T(326, 104, `thành nhiệt ${vs(100 - r.eta * 100, 0)}%`, { a: "end", c: M.luc, z: 14 })
              + T(30, 126, r.ham ? "bánh vít dẫn ngược: không quay được trục vít" : `bánh vít dẫn ngược: η′ ≈ ${vs(r.eta2 * 100, 0)}%`, { a: "start", b: 1, z: 14, c: r.ham ? M.luc : M.ink })
              + (() => { const x = 60, y = 236, aa = r.lam, L = Math.min(210, 86 / Math.tan(aa)); const u = r.ham ? .62 : .62 - ((t * .16) % .5), px = x + L * u, py = y - L * u * Math.tan(aa); return V.L(`M${x} ${y}h${V.f(L)}v${V.f(-L * Math.tan(aa))}Z`, { f: "#dbe7fb", s: M.gia, w: 1.8 }) + V.G(px, py, -aa / D, V.R(-17, -24, 34, 24, { f: F2, s: "#a8780a", w: 1.8, r: 2 })) + V.cung(x, y, 64, 0, -aa, { s: M.phu, w: 2 }) + T(x - 6, y - 4, "λ", { a: "end", b: 1 }); })() + T(180, 266, r.ham ? `λ ≈ ${vs(r.lam / D, 2)}° ≤ ρ ≈ ${vs(r.ro / D, 2)}°: tự hãm (lý thuyết)` : `λ ≈ ${vs(r.lam / D, 2)}° > ρ ≈ ${vs(r.ro / D, 2)}°: không tự hãm`, { b: 1, c });
          }
          return sodo(V, m, 158, v.tr ? 62 : 218, 72, v.tay ? 1 : -1, !!v.q, !!v.tr, 1) + chugiai(V, 262, v.tr ? 226 : 30);
        }, { tuDo: 1 });
      },
      buoc: [
        { ten: "Kích thước", keo: ["m", "z2"], bai: String.raw`**Trục vít** giống một con ốc bằng thép. **Bánh vít** là bánh răng, vành răng thường bằng đồng, ôm lấy con ốc đó. Hai trục **vuông góc** và không cắt nhau.

Bánh vít tính như bánh răng: $d_2=mZ_2$. Trục vít thì **khác**: đường kính không phụ thuộc $Z_1$ mà dùng **hệ số đường kính** $q$ tra bảng theo $m$:

$$d_1=mq\qquad d_2=mZ_2\qquad A=\frac{m\,(q+Z_2)}{2}$$`, hoi: ["Trục vít có $m=5$, $q=10$, $Z_1=2$. Đường kính chia $d_1$ là bao nhiêu?", ["10 mm", 0, "Em lấy $mZ_1$. $Z_1$ chỉ là số đầu ren, trục vít dùng $q$."], ["50 mm", 1, "Đúng. $d_1=mq=5\\cdot10$."]], so: (v, r) => [`d_1=${r.m}\\cdot ${r.q}=${r.d1}\\;\\text{mm}\\qquad d_2=${r.m}\\cdot ${v.z2}=${r.d}\\;\\text{mm}`, `A=\\frac{${r.m}\\,(${r.q}+${v.z2})}{2}${eq(r.A)}${d2(r.A)}\\;\\text{mm}`] },
        { ten: "Tỉ số truyền", keo: ["z1", "z2", "n"], bai: String.raw`Trục vít quay **một vòng** thì đẩy bánh vít đi được $Z_1$ **răng**. Bánh vít có $Z_2$ răng nên:

$$i=\frac{n_1}{n_2}=\frac{Z_2}{Z_1}$$

$Z_1$ chỉ từ 1 đến 4, còn $Z_2$ có thể vài chục răng, nên $i$ lớn, khoảng 8 đến 100, chỉ với **một cặp**. Muốn tỉ số truyền như vậy, bộ truyền bánh răng trụ thường phải dùng 2 ÷ 3 cấp.

**Không** được lấy $d_2/d_1$: ở đây hai tỉ số đó khác nhau.`, hoi: ["Muốn bánh vít quay chậm hơn nữa, chọn trục vít mấy đầu mối?", ["1 đầu mối", 1, "Đúng. $Z_1$ nhỏ nhất thì $i$ lớn nhất."], ["4 đầu mối", 0, "4 đầu mối thì mỗi vòng đẩy 4 răng, bánh vít quay nhanh hơn."]], so: (v, r) => [`i=\\frac{${v.z2}}{${v.z1}}${eq(r.i)}${d2(r.i)}`, `n_2=\\frac{n_1Z_1}{Z_2}=\\frac{${v.n}\\cdot ${v.z1}}{${v.z2}}${eq(r.n2)}${d2(r.n2)}\\;\\text{vòng/phút}`] },
        { ten: "Góc vít", keo: ["z1", "m"], bai: String.raw`Lấy tờ giấy quấn quanh trục vít, vẽ theo đường ren rồi trải ra: ta được một **tam giác vuông**.

- Cạnh đáy: một vòng quanh trục, $\pi d_1$.
- Cạnh đứng: **bước xoắn** $S=Z_1\,p$ với $p=\pi m$.

$$\operatorname{tg}\lambda=\frac{S}{\pi d_1}=\frac{Z_1}{q}$$

Càng nhiều đầu mối ren, dốc càng đứng.`, hoi: ["Bước ren $p$ và bước xoắn $S$ bằng nhau khi nào?", ["Khi $Z_1=1$", 1, "Đúng. Một đầu mối thì quay một vòng đi đúng một bước ren."], ["Luôn luôn", 0, "Ren 2 đầu mối đi được 2 bước ren mỗi vòng."]], so: (v, r) => [`\\operatorname{tg}\\lambda=\\frac{${v.z1}}{${r.q}}${eq(v.z1 / r.q, 4)}${d2(v.z1 / r.q, 4)}\\;\\Rightarrow\\;\\lambda\\approx${d2(r.lam / D)}^\\circ`] },
        { ten: "Vận tốc trượt", keo: ["n", "m", "z1"], bai: String.raw`Răng bánh răng lăn lên nhau. Còn ren trục vít thì **trượt** trên răng bánh vít như con dao miết trên bàn. Vận tốc trượt lớn hơn cả $v_1$:

$$v_1=\frac{\pi d_1n_1}{60\cdot1\,000}\qquad v_t=\frac{v_1}{\cos\lambda}\;\text{(m/s)}$$

Trượt nhiều thì nóng và mòn. Vì vậy vành bánh vít thường làm bằng **đồng thanh** (khi $v_t<2$ m/s có thể dùng gang), và chọn vật liệu theo $v_t$.`, hoi: ["Vì sao vành bánh vít thường làm bằng đồng mà không làm bằng thép?", ["Đồng cứng hơn thép", 0, "Đồng mềm hơn thép."], ["Đồng trượt trên thép ít ma sát, khó dính", 1, "Đúng. Thép trượt trên thép dễ dính và xước."]], so: (v, r) => { const k = Web.duSo({ v1: [r.v1, 3], lam: [r.lam / D, 2], vt: [r.vt, 3] }, [["vt", q => q.v1 / Math.cos(q.lam * D)]]); return [`v_1=\\frac{\\pi\\cdot ${r.d1}\\cdot ${v.n}}{60\\,000}\\approx${d2(r.v1, k.v1)}\\;\\text{m/s}`, `v_t=\\frac{v_1}{\\cos\\lambda}=\\frac{${d2(r.v1, k.v1)}}{\\cos ${d2(r.lam / D, k.lam)}^\\circ}\\approx${d2(r.vt, k.vt)}\\;\\text{m/s}`]; } },
        { ten: "Hiệu suất, tự hãm", keo: ["z1", "f", "m"], bai: String.raw`Ren trượt trên răng nên ma sát lớn, một phần công suất biến thành **nhiệt**. Chỉ kể ma sát ăn khớp, khi **trục vít dẫn**:

$$\eta=\frac{\operatorname{tg}\lambda}{\operatorname{tg}(\lambda+\rho)}\qquad\rho=\operatorname{arctg}f$$

$\rho$ là **góc ma sát**. Nếu đảo vai, **bánh vít dẫn ngược** trục vít, hiệu suất là:

$$\eta'=\frac{\operatorname{tg}(\lambda-\rho)}{\operatorname{tg}\lambda}$$

Khi $\lambda\le\rho$ thì $\eta'\le0$: bánh vít **không** quay ngược được trục vít. Đó là **tự hãm**, giống vật nằm yên trên dốc thoải. Khi tự hãm, hiệu suất thuận $\eta$ dưới 50%.

Điều kiện $\lambda\le\rho$ là tự hãm **theo lý thuyết**, tính với hệ số $f$ đã chọn.

Kéo $Z_1$ về 1 và tăng $f$ để thấy lúc tự hãm.

::note Lưu ý an toàn
Hệ số $f$ thực tế không cố định. Khi rung động, va đập, bôi trơn tốt hơn, vận tốc trượt tăng hoặc ren mòn, $f$ có thể giảm và bộ truyền có thể mất tự hãm; $\lambda$ càng sát $\rho$ thì càng dễ mất. Tự hãm trên hình **không** bảo đảm giữ được tải trong thực tế. Vì vậy thiết bị nâng vẫn phải có **phanh** và cơ cấu an toàn riêng, không chỉ dựa vào tự hãm.
::`, hoi: ["Máy cần hiệu suất cao thì chọn $Z_1$ thế nào?", ["Nhiều đầu mối", 1, "Đúng. $\\lambda$ lớn thì hiệu suất cao, nhưng thường không tự hãm."], ["Một đầu mối", 0, "Một đầu mối có $\\lambda$ nhỏ nên hiệu suất thấp nhất."]], so: (v, r) => { const l = r.lam / D, p = r.ro / D, tg = x => Math.tan(x * D), hien = !r.ham && l - p >= 1, k = Web.duSo({ l: [l, 2], p: [p, 2], eta: [r.eta, 3], ...(r.ham ? {} : { eta2: [r.eta2, 3] }) }, [["eta", q => tg(q.l) / tg(q.l + q.p)], ...(r.ham ? [] : [["eta2", q => tg(q.l - q.p) / tg(q.l)]])]); return { ct: [`\\rho=\\operatorname{arctg}${d2(r.f)}\\approx${d2(p, k.p)}^\\circ,\\quad\\lambda\\approx${d2(l, k.l)}^\\circ`, `\\eta=\\frac{\\operatorname{tg}${d2(l, k.l)}^\\circ}{\\operatorname{tg}(${d2(l, k.l)}^\\circ+${d2(p, k.p)}^\\circ)}\\approx${d2(r.eta, k.eta)}`, r.ham ? `\\lambda\\le\\rho\\;\\Rightarrow\\;\\eta'=\\frac{\\operatorname{tg}(\\lambda-\\rho)}{\\operatorname{tg}\\lambda}\\le0:\\;\\text{tự hãm (lý thuyết)}` : `\\eta'=\\frac{\\operatorname{tg}(\\lambda-\\rho)}{\\operatorname{tg}\\lambda}${hien ? `=\\frac{\\operatorname{tg}(${d2(l, k.l)}^\\circ-${d2(p, k.p)}^\\circ)}{\\operatorname{tg}${d2(l, k.l)}^\\circ}` : ""}\\approx${d2(r.eta2, k.eta2)}:\\;\\text{bánh vít dẫn ngược được}`] }; } },
        { ten: "Chiều của lực", keo: ["tay", "q", "tr"], bai: String.raw`Khi **trục vít là khâu dẫn**, làm theo thứ tự sau:

1. Ren phải dùng **tay phải**, ren trái dùng **tay trái**. Nắm các ngón theo chiều quay trục vít. **Ngón cái** chỉ $P_{a1}$.
2. $P_2$ trên bánh vít **ngược** chiều $P_{a1}$. Bánh vít quay **theo** $P_2$.
3. $P_1$ ngược chiều quay của trục vít tại chỗ ăn khớp. $P_{a2}$ ngược $P_1$.
4. Hai lực hướng tâm đi về **trục của mình**.

$$P_{a1}=P_2\qquad P_{a2}=P_1$$

$$P_{r1}=P_{r2}=P_2\operatorname{tg}\alpha$$

Trên hình: lực lên **trục vít** màu đỏ, lực lên **bánh vít** màu xanh dương; mỗi cặp đỏ – xanh là lực và phản lực, cùng phương, ngược chiều. Công thức $P_r$ bỏ qua ma sát, là công thức gần đúng của giáo trình.`, hoi: ["Đổi chiều quay trục vít thì lực nào **không** đổi chiều?".replace(/\*\*/g, ""), ["Lực hướng tâm", 1, "Đúng. Nó luôn đi về trục của mình."], ["Lực dọc trục", 0, "Lực dọc trục đổi chiều theo chiều quay."]], so: (v, r) => { const h = huong(v.tay ? 1 : -1, !!v.q, !!v.tr); return [`P_{a1}\\;\\text{${h.pa1 > 0 ? "sang phải" : "sang trái"}},\\quad P_2\\;\\text{${h.pa1 > 0 ? "sang trái" : "sang phải"}}`, `\\text{Bánh vít quay ${h.thuan ? "cùng" : "ngược"} chiều kim đồng hồ}`]; } },
      ],
    },
    gt: String.raw`## 10.1. Khái niệm chung

### 10.1.1. Cấu tạo và phân loại

#### a. Cấu tạo

[10.1] Bộ truyền trục vít – bánh vít

Bộ truyền **trục vít – bánh vít** là bộ truyền ăn khớp trực tiếp, dùng để truyền chuyển động giữa 2 trục **chéo nhau** góc 90°. Bộ truyền cơ bản gồm có 2 chi tiết là trục vít và bánh vít.

**Trục vít** là yếu tố dẫn động, là một trục trên đó có gia công ren. Trục vít thường được làm bằng thép và chế tạo liền trục.

[10.2] Trục vít

**Bánh vít** là yếu tố bị dẫn, có cấu tạo giống bánh răng nghiêng nhưng có dạng răng khác. Vành răng của bánh vít thường được làm bằng kim loại màu và không làm liền trục.

[10.3] Bánh vít

Bánh vít có thể được làm nguyên khối nhưng thông thường gồm 2 phần: vành răng bằng kim loại màu và thân bánh vít bằng gang hoặc thép.

[10.4] Kết cấu bánh vít

| Trục vít thường có đặc điểm | Bánh vít thường có đặc điểm |
| Là chi tiết máy dẫn động | Là chi tiết máy bị dẫn động |
| Vật liệu là thép | Vật liệu là kim loại màu |
| Chế tạo liền trục | Chế tạo không liền trục |
| Giống một trục có gia công ren với bước ren lớn | Giống bánh răng nghiêng nhưng lõm phần giữa |

#### b. Phân loại

- Theo **hình dạng mặt trụ chia** của trục vít: trục vít trụ và trục vít lõm (trục vít Globoid).

[10.5] Phân loại theo mặt trụ chia của trục vít

- Theo **biên dạng ren** của trục vít: trục vít thân khai, trục vít acsimet và trục vít convolute.
- Theo **số đầu mối ren**: trục vít một đầu mối và trục vít nhiều đầu mối (từ 2 đầu mối ren trở lên).

[daumoi] Trục vít 1, 2 và 4 đầu mối ren (từ trái sang). Càng nhiều đầu mối, ren càng dốc

- Theo **cách bố trí**: trục vít nằm ngang phía trên hoặc phía dưới so với bánh vít (hình 10.6).

### 10.1.2. Ưu – khuyết điểm và phạm vi sử dụng

#### a. Ưu điểm

- Truyền với tỉ số truyền lớn và khá rộng, khoảng từ 8 đến 100.
- Có khả năng tự hãm. **Ghi chú của web:** tự hãm khi góc vít nhỏ hơn góc ma sát ($\lambda\le\rho$), thường là trục vít một đầu mối.
- Truyền động êm và ít gây tiếng ồn.
- Độ chính xác truyền động cao.
- Truyền mômen xoắn lớn.

#### b. Khuyết điểm

- Hiệu suất truyền động thấp.
- Ma sát giữa bề mặt ren trục vít và răng bánh vít sinh nhiệt lớn, cần biện pháp bôi trơn phù hợp để giảm ma sát và nhiệt độ.
- Bánh vít cần làm bằng vật liệu có ma sát thấp (kim loại màu) nên giá thành tương đối đắt.

#### c. Phạm vi sử dụng

Vì có hiệu suất thấp nên bộ truyền trục vít – bánh vít thường chỉ dùng khi công suất truyền động không quá lớn. Tỉ số truyền lớn là ưu điểm nổi bật, nên thích hợp sử dụng khi cần sự thay đổi lớn về tốc độ và mômen xoắn giữa 2 trục. Khả năng tự hãm giúp bộ truyền được sử dụng trong các thiết bị, máy móc **nâng chuyển**.

::note Ghi chú của web: Lưu ý
Tự hãm chỉ là một tính chất có ích, **không** phải biện pháp an toàn duy nhất. Hệ số ma sát có thể giảm khi rung động, va đập, bôi trơn tốt hoặc ren mòn, làm bộ truyền mất tự hãm. Thiết bị nâng vẫn phải có phanh và các cơ cấu an toàn theo quy định.
::

Ma sát trượt giữa ren trục vít và răng bánh vít gây mài mòn và sinh nhiệt. Để hạn chế điều này, bộ truyền thường được bôi trơn liên tục (ngâm dầu) trong vỏ hộp kín. Do vậy trong thực tế, bộ truyền trục vít – bánh vít được sử dụng dưới dạng **hộp giảm tốc** rất phổ biến.

[10.6] Hộp giảm tốc trục vít – bánh vít, trục vít đặt dưới để ngâm dầu

## 10.2. Nguyên tắc làm việc

Bộ truyền trục vít – bánh vít truyền động dựa trên sự tương tác giữa ren của trục vít và răng của bánh vít. Khi trục vít quay với tốc độ $n_1$, ren của trục vít sẽ tiếp xúc và đẩy răng bánh vít, làm cho bánh vít quay với tốc độ $n_2$.

[10.7] Nguyên tắc truyền động

## 10.3. Thông số hình học của bộ truyền

### a. Thông số cơ bản

- $m$: **môđun** của bộ truyền, là môđun dọc của trục vít và cũng chính là môđun ngang của bánh vít. Môđun là thông số tiêu chuẩn và cơ bản nhất của bộ truyền, đơn vị mm.
- $q$: **hệ số đường kính**, là thông số tiêu chuẩn và được chọn phù hợp với môđun.
- $Z_1$: số đầu mối ren của trục vít, $Z_1=1\div4$.
- $Z_2$: số răng của bánh vít, thông thường nên chọn $Z_2\ge26$ để tránh hiện tượng cắt chân răng và tận dụng ưu điểm tỉ số truyền lớn.

**Bảng 10.1. Giá trị môđun $m$ và hệ số đường kính $q$ theo tiêu chuẩn**

| $m$ (mm) | $q$ | $m$ (mm) | $q$ |
| (2) | 13 | (9) | 8 (11) |
| (2,5) | 12 | 10 | 8 (11) |
| 3 | 12 | 12 | 8 (11) |
| (3,5) | 12 | (14) | 9 |
| 4 | 11 | 16 | 9 |
| (4,5) | 11 | (18) | 8 |
| 5 | 10 (12) | 20 | 8 |
| 6 | 9 (11) | (24) | 8 |
| 7 | 9 (11) | (30) | 8 |
| 8 | 8 (11) | – | – |

Giá trị trong ngoặc đơn không ưu tiên sử dụng.

[10.8] Thông số hình học của bộ truyền trục vít – bánh vít

### b. Thông số hình học của trục vít

| Thông số | Công thức |
| $d_1$: đường kính mặt trụ chia, mặt trụ lăn | $d_1=m\,q$ |
| $d_{a1}$: đường kính mặt trụ đỉnh ren | $d_{a1}=d_1+2m$ |
| $d_{f1}$: đường kính mặt trụ chân ren | $d_{f1}=d_1-2{,}4m$ |
| $\lambda$: góc vít, góc nâng ren | $\operatorname{tg}\lambda=\dfrac{Z_1}{q}$ |
| $L$: chiều dài phần cắt ren, $Z_1=1\div2$ | $L\ge(11+0{,}06Z_2)\,m$ |
| $L$: chiều dài phần cắt ren, $Z_1=3\div4$ | $L\ge(12{,}5+0{,}09Z_2)\,m$ |
| $p$: bước ren trục vít, bước răng bánh vít | $p=m\,\pi$ |
| $S$: bước xoắn của ren trục vít | $S=Z_1\,p$ |

### c. Thông số hình học của bánh vít

| Thông số | Công thức |
| $d_2$: đường kính vòng chia, vòng lăn | $d_2=m\,Z_2$ |
| $d_{a2}$: đường kính vòng đỉnh răng | $d_{a2}=d_2+2m$ |
| $d_{f2}$: đường kính vòng chân răng | $d_{f2}=d_2-2{,}4m$ |
| $d_n$: đường kính ngoài, $Z_1=1$ | $d_n=d_{a2}+2m$ |
| $d_n$: đường kính ngoài, $Z_1=2\div3$ | $d_n=d_{a2}+1{,}5m$ |
| $d_n$: đường kính ngoài, $Z_1=4$ | $d_n=d_{a2}+m$ |
| $B$: bề rộng bánh vít, $Z_1\le3$ | $B=0{,}75\,d_{a1}$ |
| $B$: bề rộng bánh vít, $Z_1=4$ | $B=0{,}67\,d_{a1}$ |
| $\beta$: góc nghiêng phương răng | $\beta=\lambda$ |
| $2\gamma$: góc ôm của bánh vít lên trục vít | $\sin\gamma=\dfrac{B}{d_{a1}-0{,}5m}$ |
| $h$: chiều cao ren, chiều cao răng | $h=h_a+h_f=2{,}2m$ |
| $h_a$: chiều cao đỉnh | $h_a=m$ |
| $h_f$: chiều cao chân | $h_f=1{,}2m$ |

Khoảng cách giữa 2 trục của bộ truyền:

$$A=\frac{d_1+d_2}{2}=\frac{m\,(q+Z_2)}{2}$$

## 10.4. Thông số động học của bộ truyền

### 10.4.1. Vận tốc và tỉ số truyền

Vận tốc $v_1$ của 1 điểm trên mặt trụ chia trục vít và $v_2$ của 1 điểm trên vòng chia bánh vít có phương **vuông góc** nhau và có giá trị không bằng nhau.

$$v_1=\frac{n_1\,\pi\,d_1}{60\cdot1\,000}\;\text{(m/s)}\tag{10.1}$$

$$v_2=\frac{n_2\,\pi\,d_2}{60\cdot1\,000}\;\text{(m/s)}\tag{10.2}$$

Trong đó $n_1$, $n_2$ là tốc độ quay của trục vít, bánh vít, vòng/phút; $d_1$, $d_2$ là đường kính chia, mm.

Khi trục vít quay 1 vòng thì một điểm trên vòng chia của bánh vít di chuyển một đoạn bằng bước xoắn $S$, tương ứng với bánh vít quay $\dfrac{S}{\pi d_2}$ vòng. Như vậy khi trục vít quay với tốc độ $n_1$ thì bánh vít quay $n_2=n_1\dfrac{S}{\pi d_2}$. Tỉ số truyền:

$$i=\frac{n_1}{n_2}=\frac{\pi d_2}{S}=\frac{\pi mZ_2}{Z_1p}=\frac{Z_2}{Z_1}\tag{10.3}$$

Biến đổi theo cách khác:

$$i=\frac{n_1}{n_2}=\frac{\pi d_2}{S}=\frac{\pi d_2}{\pi d_1\operatorname{tg}\lambda}=\frac{d_2}{d_1\operatorname{tg}\lambda}\tag{10.4}$$

::note Nhận xét
Tỉ số truyền bằng tỉ số giữa số răng của bánh vít và số đầu mối ren của trục vít. Số đầu mối ren rất bé, $Z_1=1\div4$, nên tỉ số truyền rất lớn. Tỉ số truyền **không** bằng tỉ số giữa hai đường kính chia.
::

### 10.4.2. Vận tốc trượt

Khi truyền động, bề mặt ren của trục vít trượt trên bề mặt răng của bánh vít. Vận tốc trượt $v_t$ có phương tiếp tuyến với đường xoắn ốc của bề mặt ren trục vít.

[10.9] Vận tốc trượt

Vận tốc $v_1$ của trục vít và $v_2$ của bánh vít có phương vuông góc nhau nên:

$$v_t=\sqrt{v_1^2+v_2^2}\qquad\text{hoặc}\qquad v_t=\frac{v_1}{\cos\lambda}$$

Vận tốc trượt là vận tốc **tương đối** giữa hai mặt răng: $\vec v_t=\vec v_1-\vec v_2$, nên trên hình phải cộng $\vec v_1$ với $-\vec v_2$.

Trong đó $v_1=\dfrac{n_1\pi d_1}{60\cdot1\,000}$ và $\cos\lambda=\dfrac{1}{\sqrt{\operatorname{tg}^2\lambda+1}}=\dfrac{q}{\sqrt{Z_1^2+q^2}}$. Thay vào công thức trên:

$$v_t=\frac{n_1\,\pi\,d_1\sqrt{Z_1^2+q^2}}{60\cdot1\,000\cdot q}=\frac{n_1\,\pi\,m\sqrt{Z_1^2+q^2}}{60\cdot1\,000}$$

Lấy $\pi=3{,}14$ ta được:

$$v_t=\frac{n_1\,m\sqrt{Z_1^2+q^2}}{19\,100}\;\text{(m/s)}\tag{10.5}$$

## 10.5. Lực tác dụng lên bộ truyền

Khi truyền động, ren của trục vít và răng của bánh vít tương tác lực lẫn nhau. Lực tác dụng của răng bánh vít lên ren trục vít là lực toàn phần $P_n$. Xét mặt cắt n – n để thấy rõ vị trí ăn khớp và phân tích $P_n$ thành 2 thành phần: lực hướng tâm $P_{r1}$ và lực $P'$. Tiếp tục phân tích $P'$ theo quy tắc hình bình hành thành **lực vòng** $P_1$ và **lực dọc trục** $P_{a1}$.

[10.10] Phân tích lực tác dụng lên ren của trục vít

Như vậy, giống như bộ truyền bánh trụ răng nghiêng, lực trên bộ truyền trục vít – bánh vít gồm 3 thành phần: lực vòng $P$, lực hướng tâm $P_r$ và lực dọc trục $P_a$.

[10.11] Lực tác dụng lên bộ truyền

Lực vòng:

$$P_1=\frac{2M_{Z1}}{d_1}=\frac{2\cdot9{,}55\cdot10^6\,KN_1}{d_1n_1}\tag{10.6}$$

$$P_2=\frac{2M_{Z2}}{d_2}=\frac{2\cdot9{,}55\cdot10^6\,KN_2}{d_2n_2}\tag{10.7}$$

Lực dọc trục: $P_{a1}=P_2$ và $P_{a2}=P_1$.

Lực hướng tâm: $P_{r1}=P_{r2}=P_2\operatorname{tg}\alpha$.

Trong đó $K$ là hệ số tải trọng; $M_{Z1}$, $M_{Z2}$ là mômen xoắn trên trục vít và bánh vít; $\alpha$ là góc ăn khớp.

**Ghi chú của web:** khi dùng dạng có $K$ (tính sức bền) thì $M_{Z1}$, $M_{Z2}$ đã nhân $K$; tính lực danh nghĩa thì lấy $K=1$. Công thức $P_r$ đúng khi $\alpha=20^\circ$ là góc trong mặt cắt dọc trục vít; nếu dùng góc $\alpha$ của mặt cắt n – n (hình 10.10) thì đó là công thức gần đúng.

::vd Ví dụ. Tính lực trên bộ truyền
**Ghi chú của web:** ví dụ này web thêm, không có trong bản in; số liệu lấy từ trắc nghiệm 13–16 của bản in, thêm $N_1$ và $\eta$.

Bộ truyền có $m=5$, $q=10$, $Z_1=2$, $Z_2=30$. Trục vít nhận $N_1=3$ kW, quay $n_1=1\,500$ vòng/phút, hiệu suất $\eta=0{,}85$, lấy $K=1$, $\alpha=20^\circ$. Tính các lực.

**Đường kính:** $d_1=mq=50$ mm; $d_2=mZ_2=150$ mm.

**Bánh vít:** $n_2=\dfrac{1\,500}{15}=100$ vòng/phút. Công suất qua ma sát còn lại $N_2=\eta N_1=0{,}85\cdot3=2{,}55$ kW.

**Lực vòng trên trục vít:**

$$P_1=\frac{2\cdot9{,}55\cdot10^6\cdot3}{50\cdot1\,500}=764\;\text{N}=P_{a2}$$

**Lực vòng trên bánh vít**, dùng $N_2$ và $n_2$:

$$P_2=\frac{2\cdot9{,}55\cdot10^6\cdot2{,}55}{150\cdot100}=3\,247\;\text{N}=P_{a1}$$

**Lực hướng tâm:** $P_{r1}=P_{r2}=3\,247\operatorname{tg}20^\circ\approx1\,182$ N.

Lực dọc trục trên trục vít lớn hơn lực vòng hơn 4 lần, vì vậy ổ của trục vít phải là loại chịu được lực dọc trục.
::

## 10.6. Các dạng hỏng cần chú ý của bộ truyền

Bộ truyền trục vít – bánh vít cũng có các dạng hỏng tương tự như bộ truyền bánh răng. Nhưng vì vận tốc trượt lớn nên bộ truyền nóng lên, nhiệt sinh ra nhiều, lớp dầu bôi trơn ngăn cách giữa bề mặt ren trục vít và răng bánh vít bị phá hỏng. Do đó hiện tượng **dính** và **mòn** xảy ra nhiều hơn và cần được chú ý.

### 10.6.1. Hiện tượng dính răng

Khi bánh vít làm bằng vật liệu tương đối **rắn** như đồng thanh nhôm sắt, đồng thanh nhôm sắt niken, những hạt tinh thể của vật liệu bánh vít sẽ bám chặt lên bề mặt ren của trục vít, làm cho bề mặt ren trở nên sần sùi. Bề mặt sần sùi này làm cho bánh vít bị mài mòn rất nhanh.

Khi bánh vít làm bằng vật liệu tương đối **mềm** như đồng thanh thiếc, đồng thanh thiếc niken, những hạt tinh thể của vật liệu bánh vít sẽ quét đều lên bề mặt ren trục vít, không làm cho bề mặt ren bị sần sùi. Do đó bánh vít ít bị mài mòn hơn.

Để bộ truyền không bị dính, nên làm vành răng bánh vít bằng kim loại màu để giảm ma sát, giảm vận tốc trượt $v_t$. Mặt khác phải chọn dầu bôi trơn thích hợp, dùng thêm dầu chống dính.

### 10.6.2. Hiện tượng mòn

Thường xảy ra đối với bộ truyền bôi trơn không tốt, dầu bôi trơn bị bẩn, các bộ truyền lắp ghép không chính xác. Để giảm mài mòn nên dùng dầu bôi trơn đầy đủ và thích hợp, giữ không cho bụi bẩn vào bộ truyền.

Mặc dù hiện tượng dính và mòn xảy ra nhiều hơn, nhưng hiện nay chưa có phương pháp tính dính và mòn, vì vậy vẫn tạm dùng tính theo sức bền tiếp xúc và ứng suất uốn theo các số liệu thực nghiệm.

## 10.7. Vật liệu và ứng suất cho phép

### 10.7.1. Vật liệu của trục vít

Trục vít thường được làm bằng thép hợp kim, thép cacbon chất lượng tốt hoặc gang.

- Bộ truyền **quan trọng**, khả năng tải cao: thép nhiệt luyện, nhất là thép hợp kim thấm than, đạt độ cứng HRC = 58 ÷ 63.
- Bộ truyền ít quan trọng, tải trung bình: thép cacbon tôi bề mặt hoặc tôi thể tích, HRC = 45 ÷ 55.
- Vận tốc thấp, tải trọng nhỏ: thép cacbon không tôi, HB ≤ 350.
- Vận tốc chậm, tải trọng nhỏ, kích thước không giới hạn: có thể làm bằng gang.

### 10.7.2. Vật liệu của bánh vít

Bánh vít thường làm bằng hợp kim đồng, phổ biến nhất là **đồng thanh**. Một số trường hợp gang cũng được chọn để chế tạo bánh vít.

| Vận tốc trượt | Vật liệu vành răng |
| Cao, $v_t=5\div30$ m/s, làm việc lâu dài | đồng thanh thiếc hoặc đồng thanh thiếc niken |
| Trung bình, $v_t=2\div5$ m/s | đồng thanh nhôm sắt hoặc đồng thanh nhôm sắt niken |
| Thấp, $v_t<2$ m/s | gang |

### 10.7.3. Ứng suất tiếp xúc cho phép

Trường hợp bánh vít làm bằng vật liệu tương đối **mềm**, có sức bền chống dính cao thì ứng suất tiếp xúc cho phép $[\sigma]_\text{tx}$ lấy theo bảng 10.2, hoặc tính theo giới hạn mỏi của vật liệu, phụ thuộc vào số chu kỳ làm việc của bộ truyền.

**Bảng 10.2. Ứng suất cho phép của răng bánh vít (N/mm²)**

| Vật liệu răng bánh vít | Cách đúc | $\sigma_\text{ch}$ | $\sigma_\text{bk}$ | $\sigma_\text{bu}$ | $[\sigma]_{0u}$ | $[\sigma]_{-1u}$ | $[\sigma]_\text{tx}$ | $[\sigma]_{0u}$* | $[\sigma]_{-1u}$* | $[\sigma]_\text{tx}$* |
| БрОФ10–1 | Khuôn cát | 100 | 180 | – | 40 | 29 | 130 | 50 | 36 | 160 |
| БрОФ10–1 | Khuôn kim loại | 150 | 260 | – | 58 | 42 | 100 | 72 | 52 | 225 |
| БрОНФ | Đúc ly tâm | 170 | 290 | – | 65 | 46 | 210 | 81 | 57 | 250 |
| БрАЖ9–4 | Khuôn cát | – | 400 | – | 92 | 64 | – | 115 | 85 | – |
| БрАЖ9–4 | Khuôn kim loại | – | 550 | – | 95 | 70 | – | 120 | 88 | – |
| СЧ12–28 | Khuôn cát | – | 120 | 280 | 34 | 21 | – | 42 | 26 | – |
| СЧ15–32 | Khuôn cát | – | 150 | 320 | 38 | 24 | – | 48 | 30 | – |
| СЧ18–36 | Khuôn cát | – | 180 | 360 | 43 | 27 | – | 54 | 34 | – |

Cột không có dấu *: mặt ren trục vít có độ rắn HRC < 45. Cột có dấu *: HRC ≥ 45.

**Ghi chú của web:** ô $[\sigma]_\text{tx}=100$ của БрОФ10–1 đúc khuôn kim loại (HRC < 45) chép đúng bản in nhưng có thể in nhầm: đúc khuôn kim loại có cơ tính cao hơn khuôn cát ($\sigma_\text{bk}$ 260 so với 180) mà trị số lại thấp hơn 130 của khuôn cát; theo tỉ lệ cột HRC ≥ 45 (225/160) trị số hợp lý vào khoảng 180. Nên kiểm lại trước khi dùng. Hàng БрАЖ9–4 cũng lệch quy luật $[\sigma]_{-1u}=0{,}16\,\sigma_\text{bk}$ của mục 10.7.4: khuôn cát HRC ≥ 45 tính ra 80 (bảng ghi 85), khuôn kim loại HRC < 45 tính ra 88 (bảng ghi 70).

Gọi $N$ là số chu kỳ làm việc thực tế của bộ truyền: $N=60n_2T$, với $n_2$ là số vòng quay của bánh vít (vòng/phút), $T$ là tổng số giờ làm việc.

- Nếu $N<N_0=10^7$: $[\sigma]_\text{tx}=(0{,}75\div0{,}9)\,\sigma_\text{bk}$.
- Nếu $10^7<N<25\cdot10^7$: tính theo công thức trên rồi nhân với hệ số $K_N=\sqrt[8]{\dfrac{10^7}{N}}$.
- Nếu $N>25\cdot10^7$: lấy $N=25\cdot10^7$ và tính tương tự.

Trường hợp vành răng bánh vít làm bằng vật liệu có độ rắn **cao** hoặc bằng gang thì ứng suất cho phép được xác định theo điều kiện chống dính, phụ thuộc vào vận tốc trượt mà không phụ thuộc vào số chu kỳ ứng suất.

**Bảng 10.3. $[\sigma]_\text{tx}$ (N/mm²) của răng bánh vít bằng đồng thanh có độ rắn cao hoặc bằng gang, theo vận tốc trượt (m/s)**

| Bánh vít | Trục vít | < 0,25 | 0,25 | 0,5 | 1 | 2 | 3 | 4 | 6 | 8 |
| БрАЖ9–4 | Thép tôi | – | – | 250 | 230 | 210 | 180 | 160 | 120 | 90 |
| СЧ12–28 hoặc СЧ15–32 | СЧ15–32, СЧ18–36 hoặc СЧ21–40 | 220 | 200 | 190 | 170 | 145 | 100 | – | – | – |
| СЧ15–32 hoặc СЧ18–36 | Thép 20 hoặc 20Х thấm than | 190 | 160 | 130 | 115 | 90 | – | – | – | – |
| СЧ12–28 hoặc СЧ15–32 | Thép 45 hoặc CT6 | 170 | 140 | 110 | 90 | 70 | – | – | – | – |

Trường hợp bánh vít làm việc quá tải trong thời gian ngắn thì phải kiểm tra ứng suất tiếp xúc quá tải: $[\sigma]_\text{txqt}=4\sigma_\text{ch}$ (đồng thanh thiếc); $2\sigma_\text{ch}$ (đồng thanh không thiếc); $1{,}5\sigma_\text{bu}$ (gang).

### 10.7.4. Ứng suất uốn cho phép

Số chu kỳ cơ sở $N_0=10^6$. Trường hợp $N<N_0$:

| Chế độ làm việc | Đồng thanh | Gang |
| Làm việc 1 chiều (chu kỳ mạch động) | $[\sigma]_u=0{,}25\sigma_\text{ch}+0{,}08\sigma_\text{bk}$ | $[\sigma]_u=0{,}12\,\sigma_\text{bu}$ |
| Làm việc 2 chiều (chu kỳ đối xứng) | $[\sigma]_u=0{,}16\,\sigma_\text{bk}$ | $[\sigma]_u=0{,}075\,\sigma_\text{bu}$ |
| Quá tải trong thời gian ngắn | $[\sigma]_\text{uqt}=0{,}8\,\sigma_\text{ch}$ | $[\sigma]_\text{uqt}=0{,}6\,\sigma_\text{bu}$ |

Nếu bánh vít làm việc với trục vít tôi có độ cứng HRC ≥ 45 và được mài thì ứng suất uốn cho phép được lấy tăng thêm khoảng 25%.

- Nếu $10^6<N<25\cdot10^7$: nhân với hệ số $K'_N=\sqrt[8]{\dfrac{10^6}{N}}$. **Ghi chú của web:** căn bậc 8 chép đúng bản in (tr. 131). Nhiều tài liệu thiết kế khác dùng căn bậc 9 với $N_0=10^6$, tức $K'_N=\sqrt[9]{10^6/N}$; số mũ này nên kiểm lại theo sổ tay trước khi dùng.
- Nếu $N>25\cdot10^7$: lấy $N=25\cdot10^7$ và tính tương tự.

## 10.8. Hiệu suất và bôi trơn

### 10.8.1. Hiệu suất

Tương tự như bộ truyền bánh răng, bộ truyền trục vít – bánh vít cũng có những mất mát công suất do ăn khớp, do ma sát trong ổ và do khuấy dầu, trong đó mất mát do ăn khớp là chủ yếu. Nếu bỏ qua mất mát do ma sát trong ổ và do khuấy dầu:

$$\eta=\frac{\operatorname{tg}\lambda}{\operatorname{tg}(\lambda+\rho)}$$

Trong đó $\rho=\operatorname{arctg}f$ là góc ma sát, $f$ là hệ số ma sát.

::note Ghi chú của web: Khi bánh vít dẫn ngược trục vít
Công thức trên dùng khi **trục vít dẫn**. Nếu bánh vít là khâu dẫn, hiệu suất ăn khớp là $\eta'=\dfrac{\operatorname{tg}(\lambda-\rho)}{\operatorname{tg}\lambda}$. Khi $\lambda\le\rho$ thì $\eta'\le0$: bánh vít không thể quay trục vít, bộ truyền **tự hãm**. Khi đó hiệu suất thuận $\eta<0{,}5$.
::

**Bảng 10.4. Trị số hệ số ma sát $f$ và góc ma sát $\rho$ (trục vít thép, răng bánh vít đồng thanh)**

| $v_t$ (m/s) | $f$ | $\rho$ |
| 0,01 | 0,11 ÷ 0,12 | 6°17′ ÷ 6°51′ |
| 0,1 | 0,08 ÷ 0,09 | 4°34′ ÷ 5°09′ |
| 0,25 | 0,065 ÷ 0,075 | 3°43′ ÷ 4°17′ |
| 0,5 | 0,055 ÷ 0,065 | 3°09′ ÷ 3°43′ |
| 1 | 0,045 ÷ 0,055 | 2°35′ ÷ 3°09′ |
| 1,5 | 0,04 ÷ 0,05 | 2°17′ ÷ 2°52′ |
| 2 | 0,035 ÷ 0,045 | 2°00′ ÷ 2°35′ |
| 2,5 | 0,03 ÷ 0,04 | 1°43′ ÷ 2°17′ |
| 3 | 0,028 ÷ 0,035 | 1°36′ ÷ 2°00′ |
| 4 | 0,023 ÷ 0,03 | 1°19′ ÷ 1°43′ |
| 7 | 0,018 ÷ 0,026 | 1°02′ ÷ 1°29′ |
| 10 | 0,016 ÷ 0,024 | 0°55′ ÷ 1°22′ |
| 15 | 0,014 ÷ 0,020 | 0°48′ ÷ 1°09′ |

**Ghi chú của web:** hàng $v_t=4$ m/s: bản in ghi $\rho$ = 1°26′ cho $f=0{,}023$; tính lại $\rho=\operatorname{arctg}0{,}023\approx1{,}318^\circ$, tức 1°19′ (trị 1°26′ ứng với $f=0{,}025$), nên web ghi 1°19′. Các hàng khác khớp với $\rho=\operatorname{arctg}f$.

Nếu kể cả công suất mất mát do ma sát trong ổ và do khuấy dầu:

$$\eta=(0{,}96\div0{,}98)\,\frac{\operatorname{tg}\lambda}{\operatorname{tg}(\lambda+\rho)}$$

Nếu kích thước bộ truyền chưa được biết trước thì hiệu suất được chọn gần đúng theo số đầu mối ren của trục vít:

| $Z_1$ | 1 | 2 | 3 | 4 |
| $\eta$ | 0,70 ÷ 0,75 | 0,75 ÷ 0,82 | 0,82 ÷ 0,87 | 0,87 ÷ 0,92 |

### 10.8.2. Bôi trơn

Vì bộ truyền trục vít – bánh vít làm việc với ma sát lớn, nhiệt sinh ra nhiều làm cho bộ truyền nóng lên, khi đó dầu bôi trơn bị biến chất, màng dầu bôi trơn bị phá hỏng. Do đó cần phải tính nhiệt sinh ra trong bộ truyền. Nếu $t>[t]$ thì tìm loại dầu bôi trơn thích hợp hơn hoặc sử dụng các biện pháp làm nguội nhân tạo.

Nhiệt lượng **sinh ra** trong 1 giờ:

$$Q_1=3\,600\,(1-\eta)\,N_1\;\text{(kJ/h)}\quad\text{hoặc}\quad Q_1=860\,(1-\eta)\,N_1\;\text{(kcal/h)}$$

Nhiệt lượng **thoát ra** qua vỏ hộp trong 1 giờ:

$$Q_2=K_tF_t\,(t-t_0)$$

- $K_t$: hệ số thoát nhiệt, $K_t=30\div60\ \mathrm{kJ/(m^2{\cdot}h{\cdot}}\text{độ}\mathrm{)}$ hoặc $7{,}5\div15\ \mathrm{kcal/(m^2{\cdot}h{\cdot}}\text{độ}\mathrm{)}$.
- $F_t$: diện tích thoát nhiệt, bao gồm diện tích xung quanh và diện tích đáy hộp. Bề mặt nào không tiếp xúc với không khí lưu thông thì không được tính. Bề mặt nào có làm thêm gân thì được cộng thêm 50% diện tích của bề mặt đó.
- $t$: nhiệt độ của dầu trong quá trình làm việc; $t_0$: nhiệt độ của dầu lúc ban đầu, cũng là nhiệt độ môi trường xung quanh.

Nhiệt sinh ra bằng nhiệt thoát đi, $Q_1=Q_2$, suy ra:

$$t=t_0+\frac{3\,600\,(1-\eta)\,N_1}{K_tF_t}\le[t]\qquad(K_t:\text{kJ/m}^2\text{h·độ})$$

$$t=t_0+\frac{860\,(1-\eta)\,N_1}{K_tF_t}\le[t]\qquad(K_t:\text{kcal/m}^2\text{h·độ})$$

với $[t]=75\div85\;^\circ$C.

## 10.9. Tính toán bộ truyền trục vít – bánh vít

Để bộ truyền làm việc tốt, hạn chế các dạng hỏng xảy ra trên bề mặt và không để gãy răng, cần tính toán theo 2 tiêu chí: sức bền **tiếp xúc** và sức bền **uốn**.

### 10.9.1. Tính theo sức bền tiếp xúc

Tương tự như bộ truyền bánh răng, dùng công thức Héc:

$$\sigma_\text{tx}=0{,}418\sqrt{\frac{qE}{\rho}}\le[\sigma]_\text{tx}$$

(ở đây $q$ là cường độ tải trọng, $\rho$ là bán kính cong; không nhầm với hệ số đường kính và góc ma sát).

Bán kính cong tương đương: $\dfrac1\rho=\dfrac1{\rho_1}+\dfrac1{\rho_2}$. Bánh vít ăn khớp với trục vít tương tự như bánh răng nghiêng ăn khớp với **thanh răng** ($\rho_1=\infty$), do đó:

$$\rho=\rho_2=\frac{d_2\sin\alpha}{2\cos^2\lambda}$$

Cường độ tải trọng, với $l=1{,}3d_1$ là tổng chiều dài tiếp xúc giữa răng bánh vít và ren trục vít:

$$q=\frac{P_n}{l}=\frac{P_2}{l\cos\alpha}=\frac{P_2}{1{,}3\,d_1\cos\alpha}$$

Môđun đàn hồi tương đương, với $E_1=2{,}15\cdot10^5$ N/mm² (thép) và $E_2=0{,}9\cdot10^5$ N/mm² (kim loại màu):

$$E=\frac{2E_1E_2}{E_1+E_2}=1{,}27\cdot10^5\;\text{N/mm}^2$$

Thế $q$, $E$, $\rho$ vào công thức Héc:

$$\sigma_\text{tx}=\frac{1{,}45\cdot10^6}{d_2}\sqrt{\frac{KN_2}{n_2d_1}}\le[\sigma]_\text{tx}\tag{10.8}$$

Thế $d_1=mq$, $d_2=mZ_2$ và $m=\dfrac{2A}{q+Z_2}$:

$$\sigma_\text{tx}=\frac{512\,000}{Z_2/q}\sqrt{\left(\frac{Z_2/q+1}{A}\right)^3\frac{KN_2}{n_2}}\le[\sigma]_\text{tx}\tag{10.9}$$

Công thức thiết kế tính khoảng cách trục $A$:

$$A\ge\left(\frac{Z_2}{q}+1\right)\sqrt[3]{\left(\frac{512\,000}{(Z_2/q)\,[\sigma]_\text{tx}}\right)^2\frac{KN_2}{n_2}}\tag{10.10}$$

Muốn xác định được $A$ cần phải chọn trước $q$, nhưng lúc này chưa biết môđun nên chỉ có thể chọn sơ bộ $q_\text{sb}$. Sau khi tính được $m$, phải tra bảng 10.1 để xem $q$ và $m$ có thích hợp hay không. Nếu không thích hợp phải chọn lại $q$ và tính lại $A$. Để tiện cho tính toán thiết kế, thường sử dụng công thức (10.11) thay cho (10.10):

$$m\sqrt[3]q\ge\sqrt[3]{\left(\frac{1{,}45\cdot10^6}{Z_2\,[\sigma]_\text{tx}}\right)^2\frac{KN_2}{n_2}}\tag{10.11}$$

Sau khi tính được vế phải của (10.11), tra bảng 10.1 sẽ tìm được $m$ và $q$ thỏa mãn điều kiện này.

### 10.9.2. Tính theo sức bền uốn

Xác định ứng suất uốn của răng bánh vít rất phức tạp, vì dạng răng thay đổi theo chiều rộng của bánh vít, chân răng lại cong, đường tiếp xúc nằm chếch trên mặt răng. Do đó dùng phương pháp gần đúng: xem bánh vít như bánh trụ răng nghiêng, đồng thời điều chỉnh cho thích ứng các đặc điểm sau:

- Tổng chiều dài tiếp xúc của răng bánh vít và ren trục vít bằng $1{,}3d_1$.
- Hệ số dạng răng $y$ của bánh vít lớn hơn của bánh trụ răng nghiêng khoảng 40%: $y_\text{bv}=1{,}4\,y_\text{br}$.
- Răng bánh vít bị mài mòn nhanh, nên để tăng tuổi thọ phải tăng ứng suất uốn tính toán lên 1,5 lần.

Ứng suất uốn của bộ truyền trục vít – bánh vít với $\lambda=\beta$:

$$\sigma_u=1{,}5\,\frac{P_2}{m\,b\,y}\cos^2\beta$$

Thế chiều dài tiếp xúc $1{,}3d_1$ thay cho $b$, hệ số dạng răng $1{,}4y$, $d_1=mq$, $d_2=mZ_2$ và $P_2=\dfrac{2\cdot9{,}55\cdot10^6\,KN_2}{d_2\,n_2}$:

$$\sigma_u=1{,}5\,\frac{P_2\cos^2\lambda}{m\,(1{,}3d_1)(1{,}4y)}=1{,}5\,\frac{2\cdot9{,}55\cdot10^6\,KN_2\cos^2\lambda}{1{,}3\cdot1{,}4\,m\,(mq)\,y\,(mZ_2)\,n_2}$$

$\lambda=5^\circ\div25^\circ$ nên $\cos\lambda=0{,}996\div0{,}906$, giả sử chọn $\cos\lambda=0{,}95$. Rút gọn ta được:

$$\sigma_u=\frac{15\cdot10^6\,KN_2}{m^3\,q\,y\,Z_2\,n_2}\le[\sigma]_u\tag{10.12}$$

Trong đó $y$ là hệ số dạng răng của bánh răng nghiêng, tra bảng 9.8 theo số răng tương đương $Z_\text{tđ}=Z_2/\cos^3\lambda$; hệ số 1,4 đã tính sẵn trong $15\cdot10^6$.

**Ghi chú của web:** thay số,

$$\frac{1{,}5\cdot2\cdot9{,}55\cdot10^6\cdot0{,}95^2}{1{,}3\cdot1{,}4}\approx14{,}2\cdot10^6;$$

Bản in làm tròn lên $15\cdot10^6$ (ứng với $\cos\lambda\approx0{,}98$), thiên về an toàn. Hệ số 247 trong (10.13), (10.14) là $\sqrt[3]{15\cdot10^6}\approx246{,}6$.

Từ công thức (10.12) suy ra công thức thiết kế môđun $m$:

$$m\ge247\sqrt[3]{\frac{KN_2}{q\,y\,Z_2\,n_2\,[\sigma]_u}}\tag{10.13}$$

Hoặc tính theo cả môđun và hệ số đường kính:

$$m\sqrt[3]q\ge247\sqrt[3]{\frac{KN_2}{y\,Z_2\,n_2\,[\sigma]_u}}\tag{10.14}$$

**Ghi chú của web:** bản in ghi (10.14) với $q$ vẫn còn ở mẫu số vế phải; đã chuyển $q$ sang vế trái thành $m\sqrt[3]q$ thì vế phải không còn $q$, nên web bỏ $q$ ở vế phải.

## 10.10. Câu hỏi ôn tập

1. Phân tích ưu khuyết điểm của bộ truyền trục vít – bánh vít, từ đó nêu lên phạm vi sử dụng của bộ truyền này.
2. Trình bày các dạng hỏng của bộ truyền trục vít – bánh vít, từ đó so sánh với các dạng hỏng của bộ truyền bánh răng.
3. Tại sao tính toán cho bộ truyền trục vít – bánh vít thường chỉ tính cho bánh vít?
4. Trình bày công thức kiểm nghiệm bền theo ứng suất tiếp xúc và ứng suất uốn. Giải thích ý nghĩa của các đại lượng trong công thức đó.
5. Nêu ý nghĩa các thông số $L$, $p$, $h_a$, $h_f$, $h$, $d_{f1}$, $d_1$, $d_{a1}$ của trục vít (hình 10.8).
6. Cho bộ truyền: $m=3$, $q=12$, $Z_1=1$, $Z_2=30$, $n_1=1\,450$ vòng/phút. Xác định các đường kính, khoảng cách trục, chiều cao răng, tốc độ bánh vít và vận tốc trượt (làm ở mục Làm bài).
7. Nêu ý nghĩa các thông số $B$, $d_{f2}$, $d_2$, $d_{a2}$, $d_n$ của bánh vít.
8. Phân tích lực lên các bộ truyền trục vít – bánh vít ở hình 10.12.

[10.12] Sáu bộ truyền cần phân tích lực

::note Lời giải câu 8
[10.13] Chiều quay bánh vít và chiều các lực. Vòng có chấm: hướng ra phía em, vòng có dấu nhân: hướng vào trong
::

::note Ghi chú của web: chỗ web sửa so với bản in
- Mục 10.3c: bản in ghi “$d_{f2}$: đường kính vòng chân răng của bánh vít: $d_{f1}=d_1-2{,}4m$” → web “$d_{f2}=d_2-2{,}4m$”.
- Mục 10.6.1: bản in ghi vật liệu rắn “đồng thanh nhôm sắt, đồng thanh nhôm thiết niken” và vật liệu mềm “đồng thanh nhôm thiết, đồng thanh nhôm thiết niken” → web “đồng thanh nhôm sắt, đồng thanh nhôm sắt niken” (rắn) và “đồng thanh thiếc, đồng thanh thiếc niken” (mềm).
- Mục 10.7.2, bảng chọn vật liệu theo $v_t=5\div30$ m/s: bản in “đồng thanh thiết hoặc đồng thanh nhôm thiết” → web “đồng thanh thiếc hoặc đồng thanh thiếc niken” (khớp БрОНФ ở bảng 10.2).
- Mục 10.7.3: bản in ghi $[\sigma]_\text{txqt}=1{,}5\sigma_u$ cho gang → web $1{,}5\sigma_\text{bu}$ (giới hạn bền uốn của gang, như mục 10.7.4).
- Bảng 10.4, hàng $v_t=4$ m/s: bản in ghi $\rho$ từ “1°26′” → web “1°19′” ($\operatorname{arctg}0{,}023\approx1{,}318^\circ$, tức 1°19′).
- Mục 10.8.2: bản in “Nếu $t>t_0$” → web “Nếu $t>[t]$” (so với nhiệt độ cho phép $[t]=75\div85$ °C).
- Mục 10.9.2: bản in “lớn hơn bánh trụ răng nghiêng là $1{,}3d_1$ lần” → web “bằng $1{,}3d_1$” (như mục 10.9.1).
- Trắc nghiệm, câu tốc độ quay của bánh vít: bản in ghi đơn vị “mm” → web “vòng/phút”.
::`,
    bai: [
      { ten: "Câu ôn tập 6", loai: "Kích thước, tốc độ, vận tốc trượt", de: String.raw`Bộ truyền trục vít – bánh vít có $m=3$ mm, $q=12$, $Z_1=1$, $Z_2=30$. Trục vít quay $n_1=1\,450$ vòng/phút.`,
        cau: [["$d_1$", "mm", 36, 0, "Trục vít dùng hệ số đường kính $q$, không dùng $Z_1$.", "d_1=mq=3\\cdot12=36", [[3, "Em lấy $mZ_1$. Trục vít phải dùng $q$."]]], ["$d_{a1}$", "mm", 42, 0, "Đỉnh ren cao $1m$ mỗi bên.", "d_{a1}=36+2\\cdot3=42", []], ["$d_{f1}$", "mm", 28.8, 1, "Chân ren sâu $1{,}2m$ mỗi bên, nên trừ $2{,}4m$.", "d_{f1}=36-2{,}4\\cdot3=28{,}8", [[28.5, "Em dùng $2{,}5m$ của bánh răng. Trục vít là $2{,}4m$."]], [], .004],
          ["$d_2$", "mm", 90, 0, "Bánh vít tính như bánh răng.", "d_2=mZ_2=3\\cdot30=90", []], ["$d_{a2}$", "mm", 96, 0, "Cộng $2m$.", "d_{a2}=90+6=96", []], ["$d_{f2}$", "mm", 82.8, 1, "Trừ $2{,}4m$.", "d_{f2}=90-7{,}2=82{,}8", [[82.5, "Em dùng $2{,}5m$ của bánh răng."]], [], .002], ["$d_n$", "mm", 102, 0, "$Z_1=1$ nên cộng $2m$.", "d_n=96+2\\cdot3=102", []],
          ["$A$", "mm", 63, 0, "Nửa tổng hai đường kính chia.", "A=\\frac{3\\,(12+30)}{2}=63", [[126, "Em quên chia 2."]]], ["$h$", "mm", 6.6, 1, "Chiều cao ren và răng đều là $2{,}2m$.", "h=2{,}2\\cdot3=6{,}6", [[6.75, "$2{,}25m$ là của bánh răng."]], [], .01], ["$n_2$", "vòng/phút", 48.33, 2, "Tỉ số truyền $i=Z_2/Z_1=30$.", "n_2=\\frac{1\\,450}{30}\\approx48{,}33", [[580, "Em dùng tỉ số $d_2/d_1$. Trục vít phải dùng $Z_2/Z_1$."]]], ["$v_t$", "m/s", 1450 * 3 * Math.sqrt(145) / 19100, 2, "Trượt dọc theo đường ren nên lớn hơn $v_1$ một chút.", "v_t=\\frac{1\\,450\\cdot3\\sqrt{1^2+12^2}}{19\\,100}\\approx2{,}74", []]], ket: "Vận tốc trượt ≈ 2,74 m/s (trong khoảng 2 ÷ 5 m/s): dùng vành đồng thanh nhôm sắt." },
      { ten: "Bài 10.1", loai: "Kích thước, tốc độ, vận tốc trượt", de: String.raw`Bộ truyền trục vít – bánh vít có $m=4$ mm, $q=11$, $Z_1=2$, $Z_2=50$. Trục vít quay $n_1=1\,450$ vòng/phút.`,
        cau: [["$i$", "", 25, 0, "Số răng chia số đầu mối ren.", "i=\\frac{50}{2}=25", [[4.545, "Đó là $d_2/d_1$. Trục vít không dùng tỉ số đường kính."]]], ["$d_1$", "mm", 44, 0, "Dùng $q$.", "d_1=4\\cdot11=44", [[8, "Em lấy $mZ_1$."]]], ["$d_{a1}$", "mm", 52, 0, "Cộng $2m$.", "d_{a1}=44+8=52", []], ["$d_{f1}$", "mm", 34.4, 1, "Trừ $2{,}4m$.", "d_{f1}=44-9{,}6=34{,}4", [[34, "Em dùng $2{,}5m$ của bánh răng."]], [], .005],
          ["$d_2$", "mm", 200, 0, "Như bánh răng.", "d_2=4\\cdot50=200", []], ["$d_{a2}$", "mm", 208, 0, "Cộng $2m$.", "d_{a2}=200+8=208", []], ["$d_{f2}$", "mm", 190.4, 1, "Trừ $2{,}4m$.", "d_{f2}=200-9{,}6=190{,}4", [[190, "Em dùng $2{,}5m$ của bánh răng."]], [], .001], ["$d_n$", "mm", 214, 0, "$Z_1=2$ nên cộng $1{,}5m$.", "d_n=208+1{,}5\\cdot4=214", [[216, "Cộng $2m$ chỉ dùng khi $Z_1=1$."]], [], .002],
          ["$A$", "mm", 122, 0, "Nửa tổng.", "A=\\frac{4\\,(11+50)}{2}=122", []], ["$h$", "mm", 8.8, 1, "$h=2{,}2m$.", "h=2{,}2\\cdot4=8{,}8", [[9, "$2{,}25m$ là của bánh răng."]]], ["$n_2$", "vòng/phút", 58, 0, "Chia cho tỉ số truyền.", "n_2=\\frac{1\\,450}{25}=58", []], ["$v_t$", "m/s", 1450 * 4 * Math.sqrt(125) / 19100, 3, "Dùng công thức (10.5).", "v_t=\\frac{1\\,450\\cdot4\\sqrt{2^2+11^2}}{19\\,100}\\approx3{,}395", []]] },
      { ten: "Bài thêm 1", loai: "Lực trên bộ truyền", de: String.raw`Bộ truyền $m=4$ mm, $q=11$, $Z_1=2$, $Z_2=50$ (bài 10.1) nhận $N_1=2$ kW ở $n_1=1\,450$ vòng/phút. Hiệu suất $\eta=0{,}8$; $K=1$; $\alpha=20^\circ$. Tính các lực.<br>**Ghi chú của web:** bài này web thêm, không có trong bản in.`,
        cau: [["$P_1=P_{a2}$", "N", 2 * 9.55e6 * 2 / (44 * 1450), 2, "Lực vòng trên trục vít dùng $N_1$, $n_1$, $d_1$.", "P_1=\\frac{2\\cdot9{,}55\\cdot10^6\\cdot2}{44\\cdot1\\,450}\\approx598{,}75", []], ["$N_2$", "kW", 1.6, 2, "Một phần công suất mất vì ma sát.", "N_2=0{,}8\\cdot2=1{,}6", []], ["$P_2=P_{a1}$", "N", 2 * 9.55e6 * 1.6 / (200 * 58), 1, "Dùng công suất và tốc độ của bánh vít.", "P_2=\\frac{2\\cdot9{,}55\\cdot10^6\\cdot1{,}6}{200\\cdot58}\\approx2\\,634{,}5", [[3293, "Em quên hiệu suất: phải dùng $N_2$, không dùng $N_1$."], [598.75, "Lực vòng hai bên không bằng nhau. $P_2$ bằng $P_{a1}$."]]], ["$P_r$", "N", 2 * 9.55e6 * 1.6 / (200 * 58) * Math.tan(20 * PI / 180), 1, "Tính từ $P_2$.", "P_r=2\\,634{,}5\\operatorname{tg}20^\\circ\\approx958{,}9", [[217.9, "Lực hướng tâm tính từ $P_2$, không phải $P_1$."]]]] },
      { ten: "Bài thêm 2", loai: "Hiệu suất và tự hãm", de: String.raw`Trục vít có $Z_1=1$, $q=12$, hệ số ma sát $f=0{,}05$. Tính góc vít, góc ma sát, hiệu suất khi trục vít dẫn và khi bánh vít dẫn ngược (chỉ kể ăn khớp), rồi cho biết có tự hãm không.<br>**Ghi chú của web:** bài này web thêm, không có trong bản in.`,
        cau: [["$\\lambda$", "độ", Math.atan(1 / 12) / PI * 180, 2, "Tam giác khai triển một vòng ren.", "\\lambda=\\operatorname{arctg}\\frac{1}{12}\\approx4{,}764^\\circ", []], ["$\\rho$", "độ", Math.atan(.05) / PI * 180, 2, "Góc ma sát.", "\\rho=\\operatorname{arctg}0{,}05\\approx2{,}862^\\circ", []], ["$\\eta$ (trục vít dẫn)", "", (1 / 12) / Math.tan(Math.atan(1 / 12) + Math.atan(.05)), 3, "Thay vào công thức hiệu suất.", "\\eta=\\frac{\\operatorname{tg}4{,}764^\\circ}{\\operatorname{tg}(4{,}764^\\circ+2{,}862^\\circ)}\\approx0{,}622", [[62.24, "Hiệu suất là số nhỏ hơn 1, hoặc ghi kèm dấu %."]]], ["$\\eta'$ (bánh vít dẫn ngược)", "", Math.tan(Math.atan(1 / 12) - Math.atan(.05)) * 12, 3, "Đảo vai: $\\eta'=\\dfrac{\\operatorname{tg}(\\lambda-\\rho)}{\\operatorname{tg}\\lambda}$.", "\\eta'=\\frac{\\operatorname{tg}(4{,}764^\\circ-2{,}862^\\circ)}{\\operatorname{tg}4{,}764^\\circ}\\approx0{,}398", [[(1 / 12) / Math.tan(Math.atan(1 / 12) + Math.atan(.05)), "Đó là hiệu suất khi trục vít dẫn. Khi bánh vít dẫn phải dùng $\\lambda-\\rho$."]]], ["Tự hãm? (1 có, 0 không)", "", 0, 0, "Tự hãm khi $\\lambda\\le\\rho$, tức $\\eta'\\le0$.", "4{,}764^\\circ>2{,}862^\\circ\\;\\Rightarrow\\;\\eta'>0\\;\\Rightarrow\\;\\text{không tự hãm}", [[1, "Góc vít lớn hơn góc ma sát nên bánh vít vẫn quay ngược được trục vít."]]]], ket: "Bộ truyền này không tự hãm: tải trên bánh vít có thể quay ngược trục vít. Ngay cả bộ truyền tự hãm ($\\lambda\\le\\rho$) cũng có thể mất tự hãm khi rung động hoặc hệ số ma sát giảm, nên thiết bị nâng vẫn phải có phanh và cơ cấu an toàn riêng." },
    ],
    tn: String.raw`? {bon} Tên các bộ truyền theo thứ tự từ 1 đến 4 là:
- Đai, trục vít – bánh vít, xích, bánh răng | Hình 1 có trục vít nằm trên bánh vít.
- Bánh răng, trục vít – bánh vít, xích, đai | Hình 1 có trục vít nằm trên bánh vít.
+ Trục vít – bánh vít, xích, đai, bánh răng | Đúng.
- Tất cả đáp án trả lời đều sai | Có một phương án đúng.
? Bộ truyền trục vít – bánh vít thích hợp truyền động với tỉ số truyền:
- $i=2\div4$ | Khoảng này dùng đai, xích, bánh răng.
- $i=4\div6$ | Khoảng này một cặp bánh răng làm được.
- $i=6\div8$ | Còn nhỏ so với khả năng của trục vít.
+ $i=8\div100$ | Đúng. Tỉ số truyền lớn là ưu điểm chính.
? Đường kính mặt trụ chia của trục vít:
- $d_1=mZ_1$ | Đó là cách tính của bánh răng. $Z_1$ chỉ là số đầu mối ren.
- $d_{a1}=d_1+2m$ | Đó là đường kính đỉnh ren.
- $d_{f1}=d_1-2{,}2m$ | Đường kính chân ren là $d_1-2{,}4m$.
+ $d_1=mq$ | Đúng.
? Khi tính sức bền tiếp xúc, bán kính cong của trục vít có giá trị:
- 0 | Bán kính cong bằng 0 là mũi nhọn.
- 1 | Bán kính cong có đơn vị mm, không phải một hằng số.
+ $\infty$ | Đúng. Ren trục vít cắt dọc có cạnh thẳng như thanh răng.
- Tất cả đều sai | Có một phương án đúng.
? Vật liệu nào thích hợp để làm trục vít?
- Nhôm | Quá mềm.
+ Thép | Đúng. Trục vít vừa là trục vừa là ren, cần bền và cứng.
- Polyme | Không đủ bền và chịu nhiệt kém.
- Đồng | Đồng dùng cho vành bánh vít.
? Vành răng bánh vít thường làm bằng kim loại màu vì:
+ Giảm ma sát | Đúng. Đồng trượt trên thép ít ma sát và khó dính.
- Cơ tính cao | Kim loại màu kém bền hơn thép.
- Dễ chế tạo | Không phải lý do chính.
- Tất cả đều sai | Có một phương án đúng.
? Phân tích lực lên bộ truyền trục vít – bánh vít gồm các thành phần:
- Lực vòng | Đúng nhưng chưa đủ.
- Lực hướng tâm | Đúng nhưng chưa đủ.
- Lực dọc trục | Đúng nhưng chưa đủ.
+ Tất cả đều đúng | Đúng. Đủ ba lực như bánh răng nghiêng.
? Trục vít có các dạng sau:
- Thân khai, hình vuông, hình thang, tam giác | Hình vuông, thang, tam giác là tên dạng ren vít.
+ Thân khai, acsimet, convolute | Đúng.
- Hình vuông, hình thang, tam giác, acsimet | Hình vuông, thang, tam giác là tên dạng ren vít.
- Thân khai, tam giác, acsimet, convolute | Không có trục vít tam giác.
? Công thức tính góc vít $\lambda$ của trục vít:
- $\operatorname{tg}\lambda=\dfrac{mZ_1}{d_2}$ | Phải dùng đường kính trục vít $d_1$.
- $\operatorname{tg}\lambda=\dfrac{S}{\pi d_2}$ | Phải dùng chu vi trục vít $\pi d_1$.
- $\operatorname{tg}\lambda=\dfrac{Z_2}{Z_1}$ | Đó là tỉ số truyền.
+ $\operatorname{tg}\lambda=\dfrac{Z_1}{q}$ | Đúng.
? Để bộ truyền trục vít – bánh vít không bị dính răng thì:
- Dùng kim loại màu làm vành răng bánh vít | Đúng nhưng chưa đủ.
- Chọn dầu bôi trơn thích hợp | Đúng nhưng chưa đủ.
- Sử dụng dầu chống dính | Đúng nhưng chưa đủ.
+ Tất cả đều đúng | Đúng.
? Ưu điểm của bộ truyền trục vít – bánh vít:
- Có khả năng tự hãm | Đúng nhưng chưa đủ.
- Tỉ số truyền lớn | Đúng nhưng chưa đủ.
- Làm việc êm, ít tiếng ồn | Đúng nhưng chưa đủ.
+ Tất cả đều đúng | Đúng. Ghi chú của web: đề trên web khác bản in; bản in có phương án c “Kết cấu nhỏ gọn”, web đổi thành “Làm việc êm, ít tiếng ồn” cho khớp các ưu điểm nêu ở mục 10.1.2.
? {q12} Trục vít quay như hình (mặt trước đi xuống). Chọn cách phân tích lực đúng:
+ $P_{a1}$ sang trái, $P_2$ sang phải, bánh vít quay ngược chiều kim đồng hồ | Đúng. Ren trái nên dùng bàn tay trái: ngón cái chỉ sang trái. $P_2$ ngược lại, kéo đáy bánh vít sang phải. Ghi chú của web: đề trên web khác bản in; bản in cho ba hình phương án a, b, c và phương án d “Tất cả đều sai”, web dùng một hình và phương án bằng chữ.
- $P_{a1}$ sang phải, $P_2$ sang trái, bánh vít quay cùng chiều kim đồng hồ | Đây là kết quả khi dùng tay phải. Ren trên hình là ren trái.
- $P_{a1}$ sang trái, $P_2$ sang phải, bánh vít quay cùng chiều kim đồng hồ | $P_2$ sang phải ở đáy bánh vít thì bánh quay ngược chiều kim đồng hồ.
- Tất cả đều sai | Có một phương án đúng.
? Bộ truyền có $m=5$, $q=10$, $Z_1=2$, $Z_2=30$, $n_1=1\,500$ vòng/phút. Đường kính mặt trụ lăn của trục vít:
- 30 mm | $d_1=mq$.
- 40 mm | $d_1=mq$.
+ 50 mm | Đúng. $5\cdot10=50$.
- 60 mm | Đó là đường kính đỉnh $d_{a1}$.
? Cùng bộ truyền trên ($m=5$, $Z_2=30$). Đường kính vòng chia của bánh vít:
- 10 mm | $d_2=mZ_2$.
- 50 mm | Đó là $d_1$.
- 100 mm | Đó là khoảng cách trục.
+ 150 mm | Đúng. $5\cdot30=150$.
? Cùng bộ truyền trên ($m=5$, $q=10$, $Z_2=30$). Khoảng cách trục:
- 50 mm | Đó là hiệu hai đường kính chia đôi.
+ 100 mm | Đúng. $5(10+30)/2=100$.
- 150 mm | Đó là $d_2$.
- 200 mm | Em quên chia 2.
? Cùng bộ truyền trên ($Z_1=2$, $Z_2=30$, $n_1=1\,500$). Tốc độ quay của bánh vít:
+ 100 vòng/phút | Đúng. $1\,500/15=100$.
- 150 vòng/phút | $i=30/2=15$.
- 200 vòng/phút | $i=30/2=15$.
- 250 vòng/phút | $i=30/2=15$.
? Bộ truyền trục vít – bánh vít tự hãm khi:
- $\lambda>\rho$ | Dốc hơn góc ma sát thì vật vẫn tuột.
+ $\lambda\le\rho$ | Đúng. Góc vít không lớn hơn góc ma sát thì bánh vít không dẫn ngược được trục vít. Ghi chú của web: câu này web thêm, không có trong bản in.
- $Z_1=4$ | Nhiều đầu mối thì góc vít lớn, khó tự hãm.
- $n_1$ lớn | Tự hãm phụ thuộc $\lambda$ và $\rho$, không phải tốc độ quay. Tốc độ trượt lớn còn làm $f$ giảm, khó tự hãm hơn.
? Một tời nâng dùng bộ truyền trục vít tự hãm ($\lambda<\rho$). Phát biểu nào đúng?
- Tự hãm nên không cần phanh | Tự hãm có thể mất khi rung động, va đập hoặc $f$ giảm. Thiết bị nâng vẫn phải có phanh.
+ Tự hãm có ích nhưng thiết bị vẫn phải có phanh và cơ cấu an toàn | Đúng. Tự hãm phụ thuộc ma sát nên không được coi là biện pháp an toàn duy nhất. Ghi chú của web: câu này web thêm, không có trong bản in.
- Tự hãm làm hiệu suất thuận trên 50% | Khi tự hãm thì hiệu suất thuận dưới 50%.
- Bánh vít vẫn quay ngược được trục vít | Khi $\lambda\le\rho$ thì $\eta'\le0$, bánh vít không dẫn ngược được.`,
    tra: {
      ct: String.raw`Đường kính chia trục vít | d_1=mq | mm, **không** dùng $Z_1$
Đường kính chia bánh vít | d_2=mZ_2 | mm
Vòng đỉnh, vòng chân | d_a=d+2m\qquad d_f=d-2{,}4m | mm, cho cả hai
Chiều cao răng | h=2{,}2m | mm
Khoảng cách trục | A=\frac{m(q+Z_2)}{2} | mm
Góc vít | \operatorname{tg}\lambda=\frac{Z_1}{q} | độ
Bước ren, bước xoắn | p=\pi m\qquad S=Z_1p | mm
Tỉ số truyền | i=\frac{n_1}{n_2}=\frac{Z_2}{Z_1} | không đơn vị
Vận tốc trượt | v_t=\frac{v_1}{\cos\lambda}=\frac{n_1m\sqrt{Z_1^2+q^2}}{19\,100} | m/s
Lực vòng trục vít | P_1=\frac{2\cdot9\,550\,000\,N_1}{d_1n_1}=P_{a2} | N, nhân thêm $K$ nếu đề cho
Lực vòng bánh vít | P_2=\frac{2\cdot9\,550\,000\,N_2}{d_2n_2}=P_{a1} | N, $N_2=\eta N_1$
Lực hướng tâm | P_{r1}=P_{r2}=P_2\operatorname{tg}\alpha | N
Hiệu suất (trục vít dẫn) | \eta=\frac{\operatorname{tg}\lambda}{\operatorname{tg}(\lambda+\rho)} | $\rho=\operatorname{arctg}f$
Hiệu suất (bánh vít dẫn ngược) | \eta'=\frac{\operatorname{tg}(\lambda-\rho)}{\operatorname{tg}\lambda} | $\eta'\le0$: không dẫn ngược được
Điều kiện tự hãm | \lambda\le\rho | độ; vẫn phải có phanh ở thiết bị nâng
Nhiệt độ dầu | t=t_0+\frac{3\,600(1-\eta)N_1}{K_tF_t}\le[t] | °C, $[t]=75\div85$`.replace(/\*\*/g, ""),
      them: String.raw`## Môđun và hệ số đường kính (ưu tiên)

| $m$ | 3 | 4 | 5 | 6 | 7 | 8 | 10 | 12 | 16 | 20 |
| $q$ | 12 | 11 | 10 | 9 | 9 | 8 | 8 | 8 | 9 | 8 |

## Hiệu suất sơ bộ

| $Z_1$ | 1 | 2 | 3 | 4 |
| $\eta$ | 0,70 ÷ 0,75 | 0,75 ÷ 0,82 | 0,82 ÷ 0,87 | 0,87 ÷ 0,92 |

## Tìm chiều lực (trục vít dẫn)

1. Ren phải: tay phải. Ren trái: tay trái. Các ngón theo chiều quay trục vít, ngón cái chỉ $P_{a1}$.
2. $P_2$ ngược $P_{a1}$. Bánh vít quay theo $P_2$.
3. $P_1$ ngược chiều chuyển động của ren tại chỗ ăn khớp. $P_{a2}$ ngược $P_1$.
4. $P_{r1}$, $P_{r2}$ đi về trục của mình.`,
      loi: String.raw`Tính $d_1=mZ_1$ | Đường kính trục vít dùng $q$: $d_1=mq$.
Tính $i=d_2/d_1$ | Trục vít chỉ dùng $i=Z_2/Z_1$.
Dùng $2{,}5m$ và $2{,}25m$ của bánh răng | Trục vít – bánh vít: $d_f=d-2{,}4m$ và $h=2{,}2m$.
Cho $P_1=P_2$ như bánh răng | Hai trục vuông góc nên $P_1=P_{a2}$ và $P_2=P_{a1}$.
Quên hiệu suất khi tính $P_2$ | Ma sát lớn, phải dùng $N_2=\eta N_1$.
Dùng tay phải cho mọi trường hợp | Ren trái phải dùng tay trái.
Nghĩ trục vít nào cũng tự hãm | Chỉ khi $\lambda\le\rho$, thường là loại một đầu mối.
Coi tự hãm là phanh an toàn | Tự hãm có thể mất khi rung hoặc $f$ giảm. Thiết bị nâng phải có phanh riêng.`,
    },
  });
})();
