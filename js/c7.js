/* Chương 7. Mối ghép ren */
"use strict";
{
  const { soTex: s } = Web, PI = Math.PI;
  // Bảng 7.1: d, d2, d1, bước
  const REN = [[3.5, 3.110, 2.850, .6], [4, 3.546, 3.242, .7], [4.5, 4.013, 3.688, .75], [5, 4.480, 4.134, .8], [6, 5.350, 4.918, 1], [7, 6.350, 5.918, 1], [8, 7.188, 6.647, 1.25], [9, 8.188, 7.647, 1.25], [10, 9.026, 8.376, 1.5], [11, 10.026, 9.376, 1.5], [12, 10.863, 10.106, 1.75], [14, 12.701, 11.835, 2], [16, 14.701, 13.835, 2], [18, 16.376, 15.294, 2.5], [20, 18.376, 17.294, 2.5], [22, 20.376, 19.294, 2.5], [24, 22.051, 20.752, 3], [27, 25.051, 23.752, 3], [30, 27.727, 26.211, 3.5], [33, 30.727, 29.211, 3.5], [36, 33.402, 31.670, 4]];
  const v_ = x => String(x).replace(".", ",");
  // "=" khi số hiển thị đúng bằng giá trị thật, "≈" khi đã làm tròn
  const bs = (x, d = 2) => (Math.abs(Math.round(x * 10 ** d) / 10 ** d - x) < 1e-9 * Math.max(1, Math.abs(x)) ? "=" : "\\approx ") + s(x, d);
  const hai = m => ` marker-start="url(#${m.id}phu)" marker-end="url(#${m.id}phu)"`, KT = { w: 1, s: "#64748B" }, dp = (V, d) => V.L(d, KT);
  const bang = REN.map(q => `| ${q.map(v_).join(" | ")} |`).join("\n");
  const an = (f, w, h, r, x) => ["hinh/c7/" + f + ".webp", w, h, r, x];
  // Bu lông đứng (mũ dưới, đai ốc trên) xuyên hai tấm. r: bán kính thân, y0: mặt trên tấm trên, khe: khe hở lỗ
  const bl = (V, m, x, y0, h1, h2, r, o = {}) => {
    const { R, L } = V, H = h1 + h2, k = o.khe ?? 0, W = r * 1.75, top = y0 - 6 - r * 1.6, x0 = o.x0 ?? x - 70, x1 = o.x1 ?? x + 70, xa = o.xa ?? x0, xb = o.xb ?? x1;
    let g = R(xa, y0, x - r - k - xa, h1, { f: m.gach }) + R(x + r + k, y0, x1 - x - r - k, h1, { f: m.gach }) + R(x0, y0 + h1, x - r - k - x0, h2, { f: m.gachx }) + R(x + r + k, y0 + h1, xb - x - r - k, h2, { f: m.gachx });
    g += R(x - r, top - r * .9, 2 * r, y0 + H - top + r * .9, { f: m.thepd });
    for (let y = top - r * .9 + 4; y < y0 + h1 * .5; y += 4) g += L(`M${x - r} ${y}L${x + r} ${y - 2}`, { w: .7 });
    return g + R(x - W - 5, y0 - 6, 2 * W + 10, 6, { f: m.thepd }) + R(x - W, top, 2 * W, r * 1.6, { f: m.vang, r: 3 }) + L(`M${x - W * .45} ${top}v${r * 1.6}M${x + W * .45} ${top}v${r * 1.6}`, { w: 1 }) + R(x - W, y0 + H, 2 * W, r * 1.35, { f: m.thepd, r: 3 }) + L(`M${x - W * .45} ${y0 + H}v${r * 1.35}M${x + W * .45} ${y0 + H}v${r * 1.35}`, { w: 1 }) + V.truc(`M${x} ${top - r * .9 - 12}V${y0 + H + r * 1.35 + 12}`);
  };
  const luc6 = (V, x, y, r, m, t) => V.L("M" + [0, 1, 2, 3, 4, 5].map(i => V.S(V.P(x, y, r, i * PI / 3))).join("L") + "Z", { f: m.vang }) + V.truc(`M${x - r - 5} ${y}H${x + r + 5}M${x} ${y - r - 5}V${y + r + 5}`) + (t ? V.L(`M${x + 2} ${y}h${t}`, { s: V.M.luc, w: 2, m: m.luc }) : "");
  // Nhóm bu lông trên tấm: o.cot = [x...], hang
  const nhom = o => V => V.khung(420, 300, o.ten, m => {
    const { R, L, T, dan, M } = V, x0 = 70, x1 = 330, b = o.b || 130, y0 = 150, P = (x, y, k) => L(`M${x} ${y}h${k * 42}`, { s: M.luc, w: 2.8, m: m.luc }) + T(x + k * 26, y - 8, "P", { c: M.luc, b: 1 });
    let g = "";
    const bu = (x, a, c) => R(x - 5, a - 14, 10, c - a + 24, { f: m.thepd }) + R(x - 10, a - 10, 20, 10, { f: m.vang }) + R(x - 10, c, 20, 9, { f: m.thepd });
    if (o.kieu === "chong") g += R(x0, 48, 210, 18, { f: m.xanh }) + R(120, 66, 210, 18, { f: m.thep }) + o.cot.map(x => bu(x, 48, 84)).join("") + P(x0 - 6, 57, -1) + P(x1 + 6, 75, 1) + T(290, 62, "δ₁", { i: 1 }) + T(108, 80, "δ₂", { i: 1 });
    if (o.kieu === "dem") g += R(x0, 56, 129, 18, { f: m.thep }) + R(201, 56, 129, 18, { f: m.thep }) + R(96, 46, 208, 10, { f: m.xanh }) + R(96, 74, 208, 10, { f: m.xanh }) + o.cot.map(x => bu(x, 46, 84)).join("") + P(x0 - 6, 65, -1) + P(x1 + 6, 65, 1) + T(82, 50, "δ₂", { i: 1 }) + T(317, 70, "δ₁", { i: 1 });
    if (o.kieu === "cang") g += L("M70 56H120L136 38H330V50H142L128 68L142 86H330V98H136L120 80H70Z", { f: m.xanh }).replace("H330V50", "H290V50").replace("H330V98", "H290V98") + R(160, 52, 170, 32, { f: m.thep }) + o.cot.map(x => bu(x, 38, 98)).join("") + P(x0 - 6, 68, -1) + P(x1 + 6, 68, 1) + T(302, 46, "δ₁", { i: 1 }) + T(318, 73, "δ₂", { i: 1 });
    g += R(x0, y0, x1 - x0, b, { f: "#d3e2fa" }) + (o.kieu === "dem" ? L(`M200 ${y0}V${y0 + b}`, { d: "5 4" }) : L(`M${o.kieu === "chong" ? 120 : 142} ${y0}V${y0 + b}`, { d: "5 4" }));
    for (const x of o.cot) for (let i = 0; i < o.hang; i++) g += luc6(V, x, y0 + b * (i + .5) / o.hang, 11, m, o.kieu === "dem" ? 0 : 0);
    return g + P(x0 - 6, y0 + b / 2, -1) + P(x1 + 6, y0 + b / 2, 1) + L(`M392 ${y0}V${y0 + b}`, { ...KT, m: hai(m) }) + dp(V, `M${x1} ${y0}H397M${x1} ${y0 + b}H397`) + T(400, y0 + 24, "b", { i: 1, a: "start" });
  });
  // Biên dạng ren trong đai ốc: pro = các điểm trong một bước (u 0..1, v 0 đáy..1 đỉnh)
  const bd = (V, m, x, y, w, p, h, pro, o = {}) => {
    let d = "", n = Math.round(w / p);
    for (let i = 0; i < n; i++) d += pro.map(([u, v]) => `L${V.f(x + (i + u) * p)} ${V.f(y - v * h)}`).join("");
    d = d.slice(1) + `L${x + w} ${V.f(y - pro[0][1] * h)}`;
    return V.L(`M${x} ${y - h - 38}H${x + w}V${y - pro[0][1] * h}L${d.split("L").reverse().join("L")}L${x} ${y - h - 38}Z`, { f: m.gach }) + V.L(`M${d}V${y + 34}H${x}Z`, { f: m.gachx }) + V.L("M" + d, { w: 2.4 }) + V.T(x + w - 8, y - h - 20, "đai ốc", { a: "end" }) + V.T(x + w - 8, y + 24, "bu lông", { a: "end" }) + V.L(`M${x + p * (o.d ?? .5)} ${y - h - 10}h${p}`, { ...KT, m: hai(m) }) + dp(V, `M${x + p * (o.d ?? .5)} ${y - h - 4}v-12m${p} 0v12`) + V.T(x + p * ((o.d ?? .5) + .5), y - h - 16, "p", { i: 1 }) + (o.goc ? V.cung(x + p * (o.g ?? 1), y - .02 * h, 26, -PI / 2 - o.goc / 2, -PI / 2 + o.goc / 2, { s: V.M.phu, w: 2 }) + V.T(x + p * (o.g ?? 1), y - 32, o.gt, { c: V.M.phu, b: 1 }) : "");
  };
  const tamgiac = [[0, .06], [.06, .06], [.46, .97], [.54, .97], [.94, .06]];
  const nap = V => V.khung(430, 330, "Nắp bình kín ghép bằng 12 bu lông, áp lực đẩy nắp lên", m => {
    const { C, L, R, T, truc, M } = V; let g = C(215, 110, 98, { f: "#d3e2fa" }) + C(215, 110, 80, { s: "#7a869a", w: 1, d: "12 3 2 3" }) + truc("M110 110H320M215 6V214");
    for (let i = 0; i < 12; i++) g += luc6(V, ...V.P(215, 110, 80, i * PI / 6), 9, m);
    g += L("M117 236H313V252H117Z", { f: m.xanh }) + L("M117 256H160V320H146V272H117Z", { f: m.gachx }) + L("M313 256H270V320H284V272H313Z", { f: m.gachx }) + R(117, 252, 43, 4, { f: "#e88b3a" }) + R(270, 252, 43, 4, { f: "#e88b3a" });
    for (const x of [135, 295]) g += R(x - 4, 224, 8, 58, { f: m.thepd }) + R(x - 9, 228, 18, 8, { f: m.vang }) + R(x - 9, 272, 18, 7, { f: m.thepd });
    for (let i = 0; i < 6; i++) g += L(`M${178 + i * 15} 296V258`, { s: M.luc, w: 2, m: m.luc });
    return g + T(215, 314, "P", { c: M.luc, b: 1 });
  });

  Chuong({
    so: 7, ten: "Mối ghép ren", hoi: "Vặn đai ốc, vì sao tấm ghép bị ép chặt và đai ốc không tự lỏng?",
    hinh: {
      "7.1": V => V.khung(640, 300, "Ba mối ghép ren: bu lông, vít, vít cấy", m => V.anh("hinh/c7/ba.webp", 0, 0, 640, 277) + V.T(104, 292, "a) bu lông") + V.T(324, 292, "b) vít") + V.T(538, 292, "c) vít cấy")),
      "7.2": V => V.khung(440, 330, "Các thông số hình học của ren", m => {
        const { L, T, R, dan, truc, cung, M } = V, x = 120, y1 = 88, y2 = 232, h = 30, p = 44; let g = "", d = `M${x} ${y1 + h}`;
        for (let i = 0; i < 5; i++) d += `L${x + i * p + 3} ${y1 + h}L${x + i * p + 19} ${y1}h6L${x + i * p + 41} ${y1 + h}`;
        d += `H${x + 5 * p}V${y2}`; for (let i = 4; i >= 0; i--) d += `L${x + i * p + 19} ${y2}L${x + i * p + 3} ${y2 + h}h-6L${x + i * p - 19} ${y2}`.replace(/L(\d+) (\d+)$/, (q, a) => `L${Math.max(x, a)} ${y2}`);
        g += R(x + 44, 30, 132, 58 + h, { f: m.gach }) + R(x + 44, y2, 132, 58 + h - 20, { f: m.gach }) + L(d + "Z", { f: m.thep, w: 2 });
        for (let i = 0; i < 5; i++) g += L(`M${x + i * p + 22} ${y1}L${x + i * p} ${y2 + h}`, { w: .9 }) + L(`M${x + i * p + 44} ${y1 + h}L${x + i * p + 22} ${y2}`, { w: .7 });
        const ya = y1, yb = y2 + h;
        g += truc(`M20 ${(ya + yb) / 2}H420`) + dp(V, `M36 ${ya}H${x + 20}M36 ${yb}H${x + 4}M62 ${ya + h / 2}H${x + 10}M62 ${yb - h / 2}H${x + 10}M88 ${ya + h}H${x}M88 ${yb - h}H${x}`) + L(`M42 ${ya}V${yb}`, { ...KT, m: hai(m) }) + L(`M68 ${ya + h / 2}V${yb - h / 2}`, { ...KT, m: hai(m) }) + L(`M94 ${ya + h}V${yb - h}`, { ...KT, m: hai(m) }) + T(32, 150, "d") + T(58, 150, "d₂") + T(84, 150, "d₁")
          + L(`M${x + 66} 62h${p}`, { ...KT, m: hai(m) }) + dp(V, `M${x + 66} ${y1}V56M${x + 66 + p} ${y1}V56`) + T(x + 88, 54, "p", { i: 1 }) + L(`M362 ${ya}V${ya + h}`, { ...KT, m: hai(m) }) + dp(V, `M${x + 4 * p + 24} ${ya}H368M${x + 5 * p} ${ya + h}H368`) + T(374, ya + 20, "h", { i: 1, a: "start" })
          + cung(x + 88, y1 + h, 20, -PI / 2 - .5, -PI / 2 + .5, { s: M.phu, w: 2 }) + T(x + 88, y1 + 6, "α", { c: M.phu, b: 1 }) + V.nhan(x + 60, 40, 376, 30, "đai ốc", "start") + V.nhan(x + 200, 190, 376, 226, "bu lông", "start");
        return g;
      }),
      "7.3": V => V.khung(640, 330, "Ren một, hai, ba đầu mối", m => V.anh("hinh/c7/moi.webp", 10, 0, 620, 310) + V.T(82, 324, "1 đầu mối: S = p") + V.T(322, 324, "2 đầu mối: S = 2p") + V.T(558, 324, "3 đầu mối: S = 3p")),
      "7.4a": V => V.khung(420, 200, "Ren tam giác hệ mét, góc đỉnh 60 độ", m => bd(V, m, 30, 140, 360, 90, 76, tamgiac, { goc: PI / 3, gt: "60°" })), "7.4b": V => V.khung(420, 200, "Ren tam giác hệ Anh, góc đỉnh 55 độ", m => bd(V, m, 30, 140, 360, 90, 82, tamgiac, { goc: .96, gt: "55°" })),
      "7.5a": V => V.khung(420, 180, "Ren hình thang cân", m => bd(V, m, 30, 130, 360, 72, 38, [[0, 0], [.18, 0], [.32, 1], [.68, 1], [.82, 0]], { goc: .52, gt: "30°" })), "7.5b": V => V.khung(420, 180, "Ren hình thang không cân", m => bd(V, m, 30, 130, 360, 72, 38, [[0, 0], [.2, 0], [.24, 1], [.5, 1], [.9, 0]], { d: .24 })),
      "7.6a": V => V.khung(420, 180, "Ren hình vuông", m => bd(V, m, 30, 130, 360, 72, 38, [[0, 0], [.25, 0], [.25, 1], [.75, 1], [.75, 0]], { d: .25 })), "7.6b": V => V.khung(420, 180, "Ren hình tròn", m => bd(V, m, 30, 130, 360, 72, 40, [...Array(24)].map((_, i) => [i / 24, .5 - .5 * Math.sign(Math.cos(2 * PI * i / 24)) * Math.abs(Math.cos(2 * PI * i / 24)) ** .7]))),
      "7.7": V => V.khung(430, 290, "Ren trái và ren phải", m => V.anh("hinh/c7/chieu.webp", 0, 0, 430, 272) + V.T(118, 284, "ren trái") + V.T(318, 284, "ren phải")),
      "7.8": ["hinh/chuong/c7.webp", 640, 480, 330, "Bu lông, đai ốc và vòng đệm"],
      "7.9": V => V.khung(640, 240, "Đệm thường, đệm vênh, đệm gập, đệm cánh", m => V.anh("hinh/c7/dem.webp", 0, 0, 640, 221) + V.T(70, 232, "đệm thường") + V.T(222, 232, "đệm vênh") + V.T(388, 232, "đệm gập") + V.T(560, 232, "đệm cánh")),
      "7.10a": an("phu", 420, 360, 250, "Hai đai ốc siết vào nhau"), "7.10b": an("che", 420, 360, 250, "Chốt chẻ xuyên qua đai ốc có rãnh"), "7.10c": an("venh", 420, 360, 250, "Đệm vênh dưới đai ốc"), "7.10d": an("dot", 420, 360, 250, "Đột ba điểm ở đầu bu lông"), "7.10e": an("tan", 420, 360, 250, "Tán bẹp đầu bu lông"),
      "7.11": V => V.khung(640, 380, "Bu lông vòng, móc treo, bu lông nền", m => V.anh("hinh/c7/dacbiet.webp", 0, 0, 640, 358) + V.T(92, 372, "a) bu lông vòng") + V.T(342, 372, "b) móc treo") + V.T(560, 372, "c) bu lông nền")),
      "7.12": V => V.khung(300, 330, "Móc treo chịu lực dọc trục", m => { const { L, R, M, T } = V, x = 150; return R(70, 70, 66, 26, { f: m.gachx }) + R(164, 70, 66, 26, { f: m.gachx }) + R(x - 9, 24, 18, 130, { f: m.thepd }) + [...Array(12)].map((_, i) => L(`M${x - 9} ${30 + i * 4}l18 -2`, { w: .7 })).join("") + R(x - 19, 50, 38, 20, { f: m.vang, r: 3 }) + L("M137 154H163V184C200 194 208 246 168 264C128 278 98 244 106 214C108 206 122 206 124 216C126 236 142 246 158 238C178 226 172 206 137 196Z", { f: m.cam }) + L("M150 284V316", { s: M.luc, w: 3, m: m.luc }) + T(166, 310, "P", { c: M.luc, b: 1 }) + L("M150 22V4", { s: M.phan, w: 3, m: m.phan }) + L(`M${x - 7} 26V50M${x + 7} 26V50`, { w: .8 }) + V.nhan(x + 7, 38, 200, 22, "d₁", "start"); }),
      "7.13": V => V.khung(430, 250, "Bu lông lắp khít chịu tải trọng ngang", m => { const { L, M, T } = V; return bl(V, m, 200, 84, 40, 40, 20, { x0: 70, xa: 120, x1: 330, xb: 280 }) + L("M334 104h44", { s: M.luc, w: 3, m: m.luc }) + L("M66 144h-44", { s: M.luc, w: 3, m: m.luc }) + T(360, 96, "P", { c: M.luc, b: 1 }) + T(40, 136, "P", { c: M.luc, b: 1 }) + L("M174 124h52", { s: M.dan, w: 3 }) + V.nhan(226, 124, 300, 190, "mặt chịu cắt", "start", { c: M.dan }) + T(104, 108, "δ₁", { i: 1 }) + T(296, 150, "δ₂", { i: 1 }) + V.nhan(230, 60, 300, 40, "đai ốc"); }),
      "7.14": V => V.khung(430, 230, "Lực chia đều cho các bu lông trong nhóm", m => { const { C, R, L } = V; let g = C(110, 112, 96, { f: "#d3e2fa" }) + R(236, 16, 170, 192, { f: "#d3e2fa", r: 8 }); const b = (x, y) => luc6(V, x, y, 10, m) + L(`M${x} ${y}v-34`, { s: V.M.luc, w: 2.4, m: m.luc }) + V.T(x + 4, y - 14, "P/n", { c: V.M.luc, a: "start" }); for (let i = 0; i < 6; i++) g += b(...V.P(110, 120, 56, i * PI / 3)); for (const x of [276, 356]) for (const y of [62, 122, 182]) g += b(x, y); return g; }),
      "7.15": an("binh", 860, 560, 440, "Nắp bình kín bắt bằng bu lông, cắt một phần tư"),
      "7.16": V => V.khung(420, 250, "Siết đai ốc: mômen siết, lực siết V", m => { const { L, M, T } = V; return bl(V, m, 200, 90, 40, 40, 20, { khe: 4 }) + L("M200 38V6", { s: M.luc, w: 3, m: m.luc }) + T(216, 16, "V", { c: M.luc, b: 1 }) + L("M250 48A54 16 0 0 1 150 54", { s: M.luc, w: 2.8, m: m.luc }) + T(134, 46, "Mᵥ", { c: M.luc, b: 1 }) + V.nhan(230, 68, 306, 60, "đai ốc") + V.nhan(236, 87, 306, 92, "vòng đệm") + V.nhan(192, 184, 306, 200, "bu lông"); }),
      "7.17": V => V.khung(420, 260, "Bu lông siết chặt chịu lực dọc trục", m => { const { L, M, T } = V; let g = bl(V, m, 200, 96, 40, 40, 20, { khe: 4 }) + L("M200 42V8", { s: M.luc, w: 3, m: m.luc }) + T(248, 20, "V + χP₁", { c: M.luc, b: 1 }); for (const x of [112, 288]) g += L(`M${x} 94V58`, { s: M.luc, w: 2.6, m: m.luc }) + L(`M${x} 178V214`, { s: M.luc, w: 2.6, m: m.luc }) + T(x + (x < 200 ? -16 : 16), 74, "P₁", { c: M.luc }) + T(x + (x < 200 ? -16 : 16), 206, "P₁", { c: M.luc }); for (const x of [140, 152, 164, 236, 248, 260]) g += L(`M${x} 118V134`, { s: M.phan, w: 1.6, m: m.phan }) + L(`M${x} 154V138`, { s: M.phan, w: 1.6, m: m.phan }); return g; }),
      "7.18": V => V.khung(400, 290, "Bu lông mũ lệch chịu tải lệch tâm", m => { const { L, R, M, T, truc, dan } = V, x = 200; return R(100, 120, 82, 50, { f: m.gachx }) + R(218, 120, 82, 50, { f: m.gachx }) + L("M130 58H224V120H178V96H130Z", { f: m.thepd }) + R(x - 16, 110, 32, 130, { f: m.thepd }) + R(x - 28, 170, 56, 24, { f: m.vang, r: 3 }) + [...Array(9)].map((_, i) => L(`M${x - 16} ${202 + i * 4}l32 -2`, { w: .7 })).join("") + truc("M200 24V270") + L("M146 134V100", { s: M.luc, w: 3, m: m.luc }) + T(124, 116, "Pₖ", { c: M.luc, b: 1 }) + L("M200 242V276", { s: M.luc, w: 3, m: m.luc }) + T(216, 268, "P", { c: M.luc, b: 1 }) + dp(V, "M146 96V34") + L("M146 40H200", { ...KT, m: hai(m) }) + T(173, 32, "e", { i: 1 }); }),
      "7.19": V => V.khung(430, 250, "Bu lông có khe hở, giữ bằng ma sát", m => { const { L, M, T } = V; let g = bl(V, m, 200, 84, 40, 40, 18, { x0: 70, xa: 120, x1: 330, xb: 280, khe: 7 }) + L("M334 104h44", { s: M.luc, w: 3, m: m.luc }) + L("M66 144h-44", { s: M.luc, w: 3, m: m.luc }) + T(360, 96, "P", { c: M.luc, b: 1 }) + T(40, 136, "P", { c: M.luc, b: 1 }) + L("M200 34V6", { s: M.luc, w: 3, m: m.luc }) + T(216, 16, "V", { c: M.luc, b: 1 }); g += L("M170 124h-44", { s: M.phan, w: 3, m: m.phan }) + L("M274 124h-40", { s: M.phan, w: 3, m: m.phan }); return g + T(262, 196, "ma sát giữ hai tấm", { c: M.phan, a: "start", b: 1 }) + L("M268 184L252 130", { s: M.phan, w: 1.2 }); }),
      "7.20": nhom({ ten: "Nhóm 6 bu lông ghép chồng chịu lực ngang", kieu: "chong", cot: [150, 200, 250], hang: 2 }), "7.21": nap,
      "7.22": nhom({ ten: "Mối ghép càng, 6 bu lông", kieu: "cang", cot: [190, 256], hang: 3, b: 140 }), "7.23": nhom({ ten: "Mối ghép chồng 10 bu lông", kieu: "chong", cot: [138, 169, 200, 231, 262], hang: 2 }), "7.24": nhom({ ten: "Mối ghép giáp mối hai tấm đệm, mỗi bên 6 bu lông", kieu: "dem", cot: [114, 147, 180, 220, 253, 286], hang: 2 })
    },

    hoc: {
      ten: "Mối ghép bu lông", dong: true,
      so: { d: ["$d$, bu lông", "", 4, 20, 1, 12, REN.map(q => "M" + v_(q[0]))], P: ["$P$, tải trọng", "kN", 1, 120, 1, 20], n: ["$n$, số bu lông", "cái", 1, 12, 1, 4], f: ["$f$, hệ số ma sát", "", .1, .3, .01, .2], V: ["$V$, lực siết", "kN", 1, 60, 1, 15], de: ["$\\delta$, bề dày tấm", "mm", 4, 20, 1, 10] },
      tinh: v => { const q = REN[v.d], P = v.P * 1e3, P1 = P / v.n, A = PI * q[2] ** 2 / 4, k = 1.5, ch = .25; return { q, A, s1: P / A, tc: 4 * P1 / (PI * q[0] ** 2), sd: P1 / (q[0] * v.de), sv: 1.3 * v.V * 1e3 / A, V: k * P1 / v.f, sn: 1.3 * k * P1 / v.f / A, Ps: (1.3 * k * (1 - ch) + ch) * P1, sb: (1.3 * k * (1 - ch) + ch) * P1 / A, P1 }; },
      ve(v, r, b, t, V) {
        const { L, R, C, T, M } = V, rr = 9 + r.q[0] * .55, HH = b >= 2 && b <= 4 ? Math.max(250, Math.max(92, rr * 2.4 + 44) + 2 * (22 + v.de * 1.2) + rr * 1.35 + 30) : 250;
        return V.khung(360, HH, "Mối ghép bu lông", m => {
          if (b === 0) {
            // Đai ốc trên bu lông ren phải: tịnh tiến một bước ren p (9 px) thì quay đúng một vòng; đi xuống thì mặt trước quay sang trái
            const p = 9, u = (Math.sin(t * .8) + 1) / 2, yo = 60 + u * 60, xuong = Math.cos(t * .8) > 0, pha = (((-u * 60 / p * 2 * PI) % (PI / 3)) + PI / 3) % (PI / 3);
            let g = R(180 - rr, 20, 2 * rr, 190, { f: m.thepd }); for (let y = 24; y < 206; y += p) g += L(`M${180 - rr} ${y + p / 2}L${180 + rr} ${y}`, { w: 1.1 });
            const yc = yo + rr * 1.7 + 6, rx = rr * 2.3;
            return g + R(180 - rr * 2, yo, rr * 4, rr * 1.7, { f: m.vang, r: 4 }) + [-1, 0, 1].map(k => L(`M${180 + rr * 2 * Math.sin(k * PI / 3 + pha - PI / 6)} ${yo}v${rr * 1.7}`, { w: 1.2 })).join("")
              + (xuong ? L(`M${180 + rx} ${yc}A${rx} 8 0 0 1 ${180 - rx} ${yc}`, { s: M.vt, w: 2.6, m: m.vt }) : L(`M${180 - rx} ${yc}A${rx} 8 0 0 0 ${180 + rx} ${yc}`, { s: M.vt, w: 2.6, m: m.vt }))
              + L(`M${180 - rr * 2 - 22} ${yo + (xuong ? -6 : 30)}v${xuong ? 36 : -36}`, { s: M.vt, w: 3, m: m.vt }) + T(300, 226, "quay", { c: M.vt, b: 1 }) + T(62, 226, "tịnh tiến", { c: M.vt, b: 1 });
          }
          if (b === 1) { const h = r.s1 > 160; return R(96, 66, 84 - rr - 3, 28, { f: m.gachx }) + R(183 + rr, 66, 81 - rr, 28, { f: m.gachx }) + R(180 - rr, 22, 2 * rr, 84, { f: m.thepd }) + [...Array(9)].map((_, i) => L(`M${180 - rr} ${30 + i * 8}l${2 * rr} -3`, { w: .8 })).join("") + R(180 - rr * 1.8, 46, rr * 3.6, 20, { f: m.vang, r: 3 }) + R(180 - rr, 106, 2 * rr, 30, { f: m.thepd }) + L(`M${180 - rr} 72h${2 * rr}`, { s: h ? M.luc : M.dan, w: 3 }) + V.G(180, 136, 0, L("M-12 0H12V14C46 24 50 60 16 74C-14 84 -40 60 -34 34C-31 28 -22 28 -20 36C-18 50 -4 58 8 52C24 44 20 26 -12 22Z", { f: m.cam })) + L(`M182 216v22`, { s: M.luc, w: 3, m: m.luc }) + T(200, 240, `P = ${v.P} kN`, { a: "start", c: M.luc, b: 1 }) + V.nhan(180 - rr + 2, 72, 92, 118, "chân ren d₁", "end", { c: h ? M.luc : M.dan }) + (h ? T(180, 14, "vượt ứng suất cho phép", { c: M.luc, b: 1 }) : ""); }
          if (b === 5) { let g = C(110, 125, 92, { f: "#d3e2fa" }) + C(110, 125, 74, { s: "#7a869a", w: 1, d: "8 4" }), h = r.sb > 160; for (let i = 0; i < v.n; i++) g += V.L("M" + [0, 1, 2, 3, 4, 5].map(j => V.S(V.P(...V.P(110, 125, 74, 2 * PI * i / v.n - PI / 2), 5 + rr * .4, j * PI / 3))).join("L") + "Z", { f: h ? "#f28b8b" : m.vang }); g += R(226, 96, 120, 14, { f: m.xanh }) + R(226, 114, 22, 80, { f: m.gachx }) + R(324, 114, 22, 80, { f: m.gachx }); for (const x of [237, 335]) g += R(x - 4, 84, 8, 50, { f: m.thepd }) + R(x - 8, 88, 16, 8, { f: h ? "#f28b8b" : m.vang }); for (let i = 0; i < 4; i++) g += L(`M${260 + i * 17} ${168 + 3 * Math.sin(t * 5 + i)}V116`, { s: M.luc, w: 2.4, m: m.luc }); return g + T(286, 214, `P = ${v.P} kN`, { c: M.luc, b: 1 }) + T(286, 236, `P₁ = P/n ${Math.abs(Math.round(r.P1 / 10) / 100 - r.P1 / 1000) < 1e-9 ? "=" : "≈"} ${Web.so(r.P1 / 1000, 2)} kN`, { c: M.luc }) + (h ? T(110, 14, "vượt ứng suất cho phép", { c: M.luc, b: 1 }) : ""); }
          const lo = b === 2, hong = lo ? r.tc > 100 || r.sd > 200 : b === 3 ? r.sv > 160 : r.sn > 160, h = 22 + v.de * 1.2, Y = Math.max(92, rr * 2.4 + 44);
          const nh = b === 4 || lo;
          let g = V.G(0, 0, 0, bl(V, m, 180, Y, h, h, rr, { x0: 60, xa: 110, x1: 300, xb: 250, khe: lo ? 0 : 5 })) + (nh ? L(`M304 ${Y + h / 2}h38`, { s: M.luc, w: 3, m: m.luc }) + L(`M56 ${Y + h * 1.5}h-38`, { s: M.luc, w: 3, m: m.luc }) + T(322, Y - 8 + h / 2, "P₁", { c: M.luc, b: 1 }) + T(36, Y - 8 + h * 1.5, "P₁", { c: M.luc, b: 1 }) : "");
          if (!lo) g += L(`M180 ${Y - rr * 2.4 - 10}v-26`, { s: M.luc, w: 3, m: m.luc }) + T(196, Y - rr * 2.4 - 22, "V", { c: M.luc, b: 1, a: "start" });
          if (lo) g += L(`M${176 - rr} ${Y + h}h${2 * rr + 8}`, { s: hong ? M.luc : M.dan, w: 3.5 });
          if (b === 4) g += L(`M${168 - rr} ${Y + h}h-38`, { s: M.phan, w: 3, m: m.phan }) + L(`M248 ${Y + h}h-${40 - rr * .6}`, { s: M.phan, w: 3, m: m.phan }) + T(64, Y - 6, "ma sát", { c: M.phan, b: 1 });
          if (b === 3) g += L(`M232 ${Y - 30}A54 14 0 0 1 128 ${Y - 26}`, { s: M.luc, w: 2.6, m: m.luc }) + T(106, Y - 32, "siết", { c: M.luc, b: 1 });
          return g + (hong ? T(180, HH - 6, "vượt ứng suất cho phép", { c: M.luc, b: 1 }) : "");
        }, { tuDo: 1 });
      },
      buoc: [
        { ten: "Ren làm gì?", keo: ["d", "f"], bai: `Ren là một cái **dốc quấn quanh trụ**. Quay đai ốc một vòng thì nó đi dọc trục một đoạn bằng **bước xoắn** $S$:

$$S=Z\\cdot p$$

$p$ là bước ren, $Z$ là số đầu mối. Góc nâng $\\lambda$ của ren tính trên đường kính trung bình $d_2$: $\\operatorname{tg}\\lambda=\\frac{S}{\\pi d_2}$.

Ren **tự hãm** (lực dọc trục không tự đẩy đai ốc quay lỏng ra) khi góc nâng không lớn hơn góc ma sát tương đương:

$$\\lambda\\le\\rho',\\qquad \\rho'=\\operatorname{arctg}\\frac{f}{\\cos(\\alpha/2)}$$

Ren hệ mét có $\\alpha=60^\\circ$. Khi rung động, va đập, ren tự hãm vẫn có thể bị **tự lỏng**, nên cần biện pháp chống lỏng.

Ký hiệu **M10**: ren tam giác hệ mét, đường kính danh nghĩa (đường kính ngoài) 10 mm.`,
          hoi: ["Bu lông M10, bước 1,5 mm, 1 đầu mối. Quay đai ốc 4 vòng thì đi được bao nhiêu?", ["6 mm", 1, "Đúng. $S=1\\cdot 1{,}5=1{,}5$ mm mỗi vòng, 4 vòng đi 6 mm."], ["1,5 mm", 0, "Đó là một vòng."], ["40 mm", 0, "10 là đường kính, không phải bước."]],
          so: (v, r) => { const q = r.q, la = Math.atan(q[3] / (PI * q[1])) * 180 / PI, fp = v.f / Math.cos(PI / 6), ro = Math.atan(fp) * 180 / PI; return { ct: [`\\text{M}${s(q[0], 1)}:\\ p=${s(q[3], 2)},\\ d_2=${s(q[1], 3)}\\ \\mathrm{mm},\\ S=1\\cdot p`, `\\lambda=\\operatorname{arctg}\\frac{${s(q[3], 2)}}{\\pi\\cdot ${s(q[1], 3)}}${bs(la, 2)}^\\circ`, `\\rho'=\\operatorname{arctg}\\frac{${s(v.f, 2)}}{\\cos 30^\\circ}${bs(ro, 2)}^\\circ`], xau: la > ro, loi: la <= ro ? "$\\lambda<\\rho'$: ren thỏa điều kiện tự hãm (khi tải trọng tĩnh)." : "$\\lambda>\\rho'$: ren không tự hãm." }; } },
        { ten: "Ghép lỏng, kéo dọc", keo: ["P", "d"], bai: `**Ghép lỏng** là không siết trước, ví dụ móc treo. Bu lông chỉ chịu **kéo** bởi tải trọng $P$.

Tiết diện nguy hiểm nằm ở phần có ren, tính theo đường kính trong $d_1$ (nhỏ hơn đường kính danh nghĩa $d$):

$$\\sigma_k=\\frac{4P}{\\pi d_1^2}\\le[\\sigma_k]$$

Ở đây lấy $[\\sigma_k]=160\\ \\mathrm{N/mm^2}$. Không siết nên **không** nhân hệ số 1,3.`,
          hoi: ["Tính kéo bu lông M20 thì dùng đường kính nào?", ["$d=20$ mm", 0, "$d$ là đường kính danh nghĩa ở đỉnh ren. Tiết diện chịu kéo nhỏ nhất nằm ở chân ren."], ["$d_1=17{,}294$ mm", 1, "Đúng. Tính kéo theo tiết diện ở chân ren, đường kính $d_1$."]],
          so: (v, r) => ({ ct: [`d_1=${s(r.q[2], 3)}\\ \\mathrm{mm}`, `\\sigma_k=\\frac{4\\cdot ${v.P * 1000}}{\\pi\\cdot ${s(r.q[2], 3)}^2}${bs(r.s1, 1)}\\ \\mathrm{N/mm^2}`], xau: r.s1 > 160, loi: r.s1 > 160 ? "$\\sigma_k>[\\sigma_k]=160\\ \\mathrm{N/mm^2}$: không thỏa điều kiện bền kéo." : "$\\sigma_k\\le[\\sigma_k]=160\\ \\mathrm{N/mm^2}$: thỏa điều kiện bền kéo." }) },
        { ten: "Ghép lỏng, lực ngang", keo: ["P", "n", "d", "de"], bai: `Bu lông lắp **không có khe hở** với lỗ (bu lông lắp khít), lực kéo hai tấm sang hai bên. Bu lông làm việc **giống đinh tán**: chịu cắt và chịu dập. Mặt cắt nằm ở phần thân không có ren nên dùng $d$.

$$\\tau_c=\\frac{4P_1}{i\\,\\pi d^2}\\le[\\tau_c]\\qquad\\sigma_d=\\frac{P_1}{d\\,\\delta}\\le[\\sigma_d]$$

với $P_1=\\frac{P}{n}$. Ở đây $i=1$, $[\\tau_c]=100$, $[\\sigma_d]=200\\ \\mathrm{N/mm^2}$.`,
          hoi: ["Vì sao ở đây dùng $d$ chứ không dùng $d_1$?", ["Vì mặt cắt nằm ở phần thân trơn", 1, "Đúng. Chỗ hai tấm gặp nhau là thân bu lông, không có ren."], ["Vì $d$ lớn hơn cho an toàn", 0, "Dùng số lớn hơn thực tế thì lại kém an toàn."]],
          so: (v, r) => { const k = Web.duSo({ P1: [r.P1, 0], tc: [r.tc, 1], sd: [r.sd, 1] }, [["tc", q => 4 * q.P1 / (Math.PI * r.q[0] ** 2)], ["sd", q => q.P1 / (r.q[0] * v.de)]]); return { ct: [`P_1=\\frac{${v.P * 1000}}{${v.n}}${bs(r.P1, k.P1)}\\ \\mathrm{N}`, `\\tau_c=\\frac{4\\cdot ${s(r.P1, k.P1)}}{1\\cdot\\pi\\cdot ${s(r.q[0], 1)}^2}${bs(r.tc, k.tc)}\\ \\mathrm{N/mm^2}`, `\\sigma_d=\\frac{${s(r.P1, k.P1)}}{${s(r.q[0], 1)}\\cdot ${v.de}}${bs(r.sd, k.sd)}\\ \\mathrm{N/mm^2}`], xau: r.tc > 100 || r.sd > 200, loi: r.tc > 100 && r.sd > 200 ? "Không thỏa cả điều kiện bền cắt và bền dập." : r.tc > 100 ? "$\\tau_c>[\\tau_c]=100\\ \\mathrm{N/mm^2}$: không thỏa điều kiện bền cắt." : r.sd > 200 ? "$\\sigma_d>[\\sigma_d]=200\\ \\mathrm{N/mm^2}$: không thỏa điều kiện bền dập." : "Thỏa cả điều kiện bền cắt và bền dập." }; } },
        { ten: "Siết chặt: số 1,3", keo: ["V", "d"], bai: `**Ghép chặt:** siết đai ốc tạo lực $V$ kéo dài bu lông và ép hai tấm lại. Trong lúc siết, thân bu lông vừa bị **kéo** vừa bị **xoắn** do mômen ma sát trên ren.

Gộp hai phần theo thuyết bền thứ tư. Với bu lông ren hệ mét tiêu chuẩn, ứng suất tương đương xấp xỉ **1,3 lần** ứng suất kéo:

$$\\sigma_{td}\\approx 1{,}3\\,\\frac{4V}{\\pi d_1^2}\\le[\\sigma_k]$$

Hệ số 1,3 chỉ dùng cho lực siết $V$ (vì có xoắn khi siết). Bu lông ghép lỏng không siết thì không nhân 1,3.`,
          hoi: ["Số 1,3 đến từ đâu?", ["Hệ số an toàn tự chọn", 0, "Hệ số an toàn là $k$, khác với 1,3."], ["Phần ứng suất xoắn khi siết đai ốc", 1, "Đúng. Xoắn làm ứng suất tương đương tăng khoảng 30% so với chỉ kéo."]],
          so: (v, r) => ({ ct: [`\\sigma_{td}=1{,}3\\cdot\\frac{4\\cdot ${v.V * 1000}}{\\pi\\cdot ${s(r.q[2], 3)}^2}${bs(r.sv, 1)}\\ \\mathrm{N/mm^2}`], xau: r.sv > 160, loi: r.sv > 160 ? "$\\sigma_{td}>[\\sigma_k]=160\\ \\mathrm{N/mm^2}$: lực siết quá lớn so với bu lông này, không thỏa điều kiện bền." : "$\\sigma_{td}\\le[\\sigma_k]=160\\ \\mathrm{N/mm^2}$: thỏa điều kiện bền." }) },
        { ten: "Ghép chặt, lực ngang", keo: ["P", "n", "f", "d"], bai: `Bu lông lắp **có khe hở**: lỗ rộng hơn bu lông, thân bu lông không tì vào thành lỗ. Hai tấm không trượt nhờ **ma sát** do lực siết $V$ tạo ra. Điều kiện không trượt:

$$V\\cdot i\\cdot f\\ge k\\,P_1\\;\\Rightarrow\\;V=\\frac{k\\,P_1}{i\\,f}$$

Rồi kiểm tra bu lông: $\\sigma_{td}=1{,}3\\dfrac{4kP_1}{\\pi d_1^2\\,i\\,f}\\le[\\sigma_k]$. Lấy $k=1{,}5$, $i=1$.`,
          hoi: ["Vì sao ghép chặt (có khe hở) thường cần bu lông to hơn ghép lỏng (không khe hở)?", ["Vì $f$ nhỏ nên phải siết rất mạnh", 1, "Đúng. Với $k=1{,}5$, $i=1$, $f=0{,}2$ thì $V$ phải lớn gấp 7,5 lần $P_1$."], ["Vì lực $P$ lớn hơn", 0, "Cùng một lực $P$. Khác nhau ở cách truyền lực."]],
          so: (v, r) => { const k = Web.duSo({ P1: [r.P1, 0], V: [r.V, 0], sn: [r.sn, 1] }, [["sn", q => 1.3 * 4 * q.V / (Math.PI * r.q[2] ** 2)], ["V", q => 1.5 * q.P1 / v.f]]); return { ct: [`P_1${bs(r.P1, k.P1)}\\ \\mathrm{N},\\quad V=\\frac{1{,}5\\cdot ${s(r.P1, k.P1)}}{1\\cdot ${s(v.f, 2)}}${bs(r.V, k.V)}\\ \\mathrm{N}`, `\\sigma_{td}=1{,}3\\cdot\\frac{4V}{\\pi d_1^2}${bs(r.sn, k.sn)}\\ \\mathrm{N/mm^2}`], xau: r.sn > 160, loi: r.sn > 160 ? "$\\sigma_{td}>[\\sigma_k]=160\\ \\mathrm{N/mm^2}$: không thỏa điều kiện bền; tăng $d$ hoặc thêm bu lông." : "$\\sigma_{td}\\le[\\sigma_k]=160\\ \\mathrm{N/mm^2}$: thỏa điều kiện bền." }; } },
        { ten: "Nắp bình áp lực", keo: ["P", "n", "d"], bai: `Khí nén đẩy nắp lên với **tổng** lực $P$, chia đều cho $n$ bu lông: $P_1=\\frac{P}{n}$. Mỗi bu lông được siết trước với lực $V=k(1-\\chi)P_1$ để mặt ghép không tách hở.

Khi có áp lực, mỗi bu lông chỉ nhận **thêm** $\\Delta P_b=\\chi P_1$; phần $(1-\\chi)P_1$ còn lại làm giảm lực ép ở mặt ghép:

$$P_\\Sigma=1{,}3V+\\chi P_1$$

$$P_\\Sigma=[1{,}3k(1-\\chi)+\\chi]\\,P_1$$

$$\\sigma_k=\\frac{4P_\\Sigma}{\\pi d_1^2}\\le[\\sigma_k]$$

Ở đây $k=1{,}5$, $\\chi=0{,}25$. Hệ số 1,3 chỉ nhân cho lực siết $V$, không nhân cho $\\chi P_1$.`,
          hoi: ["Với cùng tổng lực siết, cùng kết cấu mặt bích và gioăng, việc bố trí nhiều bu lông phân bố đều quanh nắp thường có tác dụng gì đối với sự phân bố áp suất tiếp xúc?", ["Làm tăng tổng lực ép lên gioăng", 0, "Tổng lực siết đã giữ nguyên. Nhiều bu lông chỉ chia lực đó ra nhiều điểm hơn."], ["Áp suất tiếp xúc trên gioăng đều hơn quanh chu vi nắp", 1, "Đúng. Mỗi bu lông ép mạnh nhất ở vùng quanh nó; giữa hai bu lông, nắp và mặt bích hơi võng nên gioăng bị ép yếu hơn. Bu lông gần nhau thì các vùng ép nối liền, áp suất đều hơn. Độ kín còn phụ thuộc gioăng, độ cứng mặt bích và cách siết, nên thêm bu lông không tự bảo đảm kín."], ["Áp suất dồn vào ngay dưới đầu bu lông, giữa các bu lông không còn ép", 0, "Ngược lại. Bu lông càng gần nhau thì khoảng ép yếu giữa chúng càng ngắn."], ["Chắc chắn kín, không cần kiểm tra gì thêm", 0, "Không có gì chắc chắn tuyệt đối. Vẫn phải kiểm tra bền bu lông và lực ép còn lại trên gioăng; độ kín còn phụ thuộc gioăng, độ phẳng mặt bích và siết đều."]],
          so: (v, r) => { const Vs = 1.5 * .75 * r.P1, dP = .25 * r.P1, k = Web.duSo({ P1: [r.P1, 0], V: [Vs, 0], dP: [dP, 0], Ps: [r.Ps, 0], sb: [r.sb, 1] }, [["sb", q => 4 * q.Ps / (Math.PI * r.q[2] ** 2)], ["Ps", q => 1.3 * q.V + .25 * q.P1], ["V", q => 1.5 * .75 * q.P1], ["dP", q => .25 * q.P1]]); return { ct: [`P_1=\\frac{${v.P * 1000}}{${v.n}}${bs(r.P1, k.P1)}\\ \\mathrm{N},\\quad V=1{,}5\\cdot 0{,}75\\,P_1${bs(Vs, k.V)}\\ \\mathrm{N}`, `\\Delta P_b=\\chi P_1${bs(dP, k.dP)}\\ \\mathrm{N},\\quad P_\\Sigma=1{,}3V+\\chi P_1${bs(r.Ps, k.Ps)}\\ \\mathrm{N}`, `\\sigma_k=\\frac{4P_\\Sigma}{\\pi\\cdot ${s(r.q[2], 3)}^2}${bs(r.sb, k.sb)}\\ \\mathrm{N/mm^2}`], xau: r.sb > 160, loi: r.sb > 160 ? "$\\sigma_k>[\\sigma_k]=160\\ \\mathrm{N/mm^2}$: không thỏa điều kiện bền; thêm bu lông hoặc tăng $d$." : "$\\sigma_k\\le[\\sigma_k]=160\\ \\mathrm{N/mm^2}$: thỏa điều kiện bền." }; } }
      ]
    },
    gt: String.raw`
## 7.1 Khái niệm chung

### 7.1.1 Cấu tạo và phân loại

Ghép bằng ren là loại mối ghép **tháo rời được**. Các chi tiết máy được ghép lại với nhau nhờ các chi tiết có ren: bu lông và đai ốc, vít…

[7.1] Các dạng mối ghép ren (cắt đôi các tấm ghép)

Tùy chi tiết dùng để siết, có mối ghép bu lông (hình 7.1a), mối ghép vít (hình 7.1b) và mối ghép vít cấy (hình 7.1c).

**Mối ghép bu lông** dùng ghép các tấm có chiều dày nhỏ. Các tấm được khoan lỗ, lắp bu lông vào lỗ, vặn đai ốc và siết chặt để ép các tấm lại. Khi chịu tải trọng tĩnh, các tấm không thể đẩy đai ốc xoay trở ra vì mối ghép ren có hiện tượng **tự hãm** (điều kiện ở mục 7.2.1).

**Ghi chú của web:** tự hãm là nhờ ma sát trên ren; khi rung động, va đập, đai ốc vẫn có thể tự lỏng (mục 7.3.1).

**Mối ghép vít** dùng khi có một tấm quá dày. Người ta khoan và tạo lỗ ren trên tấm dày, khoan lỗ trên các tấm khác, đặt chồng lên nhau cho tâm lỗ trùng nhau rồi vặn vít vào lỗ ren. Nếu phải tháo lắp nhiều lần thì không nên dùng, vì lỗ ren sẽ hỏng và phải bỏ cả tấm ghép.

**Mối ghép vít cấy** dùng khi có một tấm quá dày và phải tháo lắp nhiều lần. Người ta tạo lỗ ren trên tấm dày, vặn vít cấy vào lỗ ren, lắp các tấm khác vào vít cấy, rồi vặn đai ốc siết chặt.

### 7.1.2 Ưu điểm và nhược điểm

#### a) Ưu điểm

- Có thể tạo lực dọc trục lớn.
- Cấu tạo đơn giản.
- Có thể cố định chi tiết máy ở bất cứ vị trí nào nhờ khả năng tự hãm.
- Dễ tháo lắp.
- Giá thành tương đối thấp do đã tiêu chuẩn hóa và chế tạo bằng phương pháp có năng suất cao.

#### b) Nhược điểm

- Có tập trung ứng suất ở chân ren nên giảm sức bền.
- Ren thường bị mòn ở những mối ghép tháo lắp thường xuyên.
- Chịu va đập kém.

## 7.2 Ren

### 7.2.1 Các thông số cơ bản của ren

[7.2] Các thông số hình học của mối ghép ren

- $d$, $D$: **đường kính danh nghĩa** của bu lông và đai ốc, là đường kính hình trụ bao quanh đỉnh ren bu lông và chân ren đai ốc.
- $d_1$, $D_1$: **đường kính trong**, là đường kính hình trụ bao quanh chân ren bu lông và đỉnh ren đai ốc.
- $d_2$, $D_2$: **đường kính trung bình**, là đường kính hình trụ phân đôi tiết diện ren, trên đó chiều rộng ren bằng chiều rộng rãnh.

$$d_2\approx\frac{d+d_1}{2},\qquad D_2\approx\frac{D+D_1}{2}\tag{7.1}$$

**Ghi chú của web:** bản in ghi (7.1) với dấu "="; công thức này chỉ gần đúng, trị số chính xác của $d_2$, $d_1$ tra bảng 7.1. Ví dụ M12: $d_2=10{,}863$ mm, còn $\frac{12+10{,}106}{2}\approx 11{,}05$ mm.

- $p$: **bước ren**, khoảng cách theo chiều trục giữa hai vòng ren kề nhau.
- $S$: **bước xoắn**, khoảng cách theo chiều trục giữa hai vòng kề nhau của cùng một mối ren. Với $Z$ là số đầu mối (hình 7.3):

$$S=Z\cdot p\tag{7.2}$$

- $h$: chiều cao tiết diện làm việc của ren.
- $\alpha$: góc đỉnh ren.
- $\lambda$: góc nâng, góc giữa tiếp tuyến của đường xoắn ốc và mặt thẳng góc với trục bu lông:

$$\operatorname{tg}\lambda=\frac{S}{\pi d_2}\tag{7.3}$$

::note Ghi chú của web: điều kiện tự hãm
Bản in không có mục này. Ren tự hãm (lực dọc trục không làm đai ốc tự quay lỏng) khi góc nâng không lớn hơn góc ma sát tương đương:

$$\lambda\le\rho',\qquad \rho'=\operatorname{arctg} f',\qquad f'=\frac{f}{\cos(\alpha/2)}$$

với $f$ là hệ số ma sát trên ren. Ren hệ mét bước lớn trong bảng 7.1 có $\lambda=\operatorname{arctg}\frac{p}{\pi d_2}$ khoảng 2° ÷ 3,6° (lớn nhất ở M4), còn $\rho'$ khoảng 6° ÷ 13° khi $f=0{,}1\div 0{,}2$, nên thường tự hãm khi chịu tải tĩnh. Khi rung động, va đập, đai ốc vẫn có thể tự lỏng (mục 7.3.1).
::

[7.3] Số đầu mối ren (mỗi màu là một đầu mối)

### 7.2.2 Các loại ren thông dụng

**Theo hình dáng ren:**

**Ren tam giác** có mặt cắt hình tam giác, gồm ren hệ mét và ren hệ Anh (hình 7.4).

- **Ren hệ mét:** mọi kích thước đo bằng mm, góc đỉnh $\alpha=60^\circ$. Để tránh xước và cắt chân ren, đỉnh và chân ren được hớt bằng hoặc lượn tròn. Có trong tiêu chuẩn Việt Nam, ký hiệu M, ví dụ M8, M10.
- **Ren hệ Anh:** mọi kích thước đo bằng inch (1 inch = 25,4 mm), góc đỉnh $\alpha=55^\circ$, đỉnh và chân ren được hớt bằng. Không có trong tiêu chuẩn Việt Nam.

[7.4a] Ren hệ mét
[7.4b] Ren hệ Anh

**Ren hình thang** có mặt cắt hình thang cân hoặc không cân, góc đỉnh $\alpha=30^\circ$. Có trong tiêu chuẩn Việt Nam, ký hiệu Tr, ví dụ Tr8, Tr10. Dùng nhiều trong các chi tiết truyền động.

[7.5a] Ren hình thang cân
[7.5b] Ren hình thang không cân

**Ren hình vuông** hiện ít dùng và được thay bằng ren hình thang, do khó chế tạo và sức bền không cao.

**Ren hình tròn** có mặt cắt là nửa hình tròn. Có trong tiêu chuẩn Việt Nam, ký hiệu Rd, ví dụ Rd8, Rd10. Dùng trong các mối lắp phải tháo lắp thường xuyên.

[7.6a] Ren hình vuông
[7.6b] Ren hình tròn

**Theo hướng đường xoắn ốc** có ren phải và ren trái.

[7.7] Hướng xoắn của ren

## 7.3 Các chi tiết thường dùng trong mối ghép ren

### 7.3.1 Bu lông thường

**Bu lông thường** là thanh trụ tròn, một đầu có ren để vặn đai ốc hoặc lỗ ren, đầu kia có hình vuông, sáu cạnh hoặc hình khác để tra chìa vặn. Ren được gia công bằng bàn ren, tiện ren hoặc cán ren.

**Đai ốc** là chi tiết có 6 cạnh, có ren trong. Ren được gia công bằng mũi tarô hoặc tiện.

[7.8] Bu lông, đai ốc và vòng đệm

**Vòng đệm** chủ yếu để bảo vệ bề mặt tấm ghép khỏi bị xước; một số loại còn chống đai ốc tự lỏng. Các loại thường dùng: đệm thường, đệm vênh, đệm gập, đệm cánh.

[7.9] Các loại vòng đệm

**Hiện tượng tự lỏng.** Khi chịu tải trọng động, va đập…, ma sát giữa các bề mặt ren, đai ốc và bu lông giảm dần, sau một thời gian đai ốc lỏng ra và mối ghép mất khả năng làm việc. Các biện pháp chống tự lỏng (hình 7.10):

- Tăng ma sát: dùng đệm vênh hoặc thêm đai ốc phụ.
- Giữ không cho đai ốc xoay: dùng chốt chẻ, đệm gập, đệm có cánh.
- Gây biến dạng dẻo cục bộ, chỉ dùng cho mối ghép không hoặc ít tháo lắp: hàn, tán hoặc đột.

[7.10a] Đai ốc phụ
[7.10b] Chốt chẻ
[7.10c] Đệm vênh
[7.10d] Đột
[7.10e] Tán

### 7.3.2 Bu lông đặc biệt

- **Bu lông vòng** (vít vòng, hình 7.11a): bắt vào vỏ máy, vỏ động cơ điện, vỏ hộp tốc độ để vận chuyển hoặc lắp ráp thuận tiện.
- **Bu lông treo** (móc treo, hình 7.11b): dùng để treo móc, vận chuyển các vật nặng.
- **Bu lông nền** (hình 7.11c): dùng để cố định bệ máy trên nền. Không có tiêu chuẩn, kích thước định theo điều kiện làm việc cụ thể.

[7.11] Bu lông đặc biệt

### 7.3.3 Vật liệu

Vật liệu chủ yếu là thép cacbon và thép hợp kim. Cấp bền của bu lông, vít, vít cấy bằng thép được ký hiệu bằng hai số: 3.6; 4.6; 4.8; 5.6; 5.8; 6.6; 6.9; 8.8; 10.9; 12.9. Số đầu nhân với 100 là giới hạn bền nhỏ nhất (MPa). Số thứ hai chia cho 10 là tỉ số giữa giới hạn chảy và giới hạn bền $\sigma_{ch}/\sigma_b$.

::note Ghi chú của web: ví dụ đọc cấp bền 8.8
Giới hạn bền: 8 · 100 = 800 MPa. Giới hạn chảy: 0,8 · 800 = 640 MPa.
::

- **Thép cacbon chất lượng thường** như CT3, CT10…: biến dạng tốt, dễ dập nguội và lăn ren, dùng cho mối ghép chịu tải nhỏ, ít va đập.
- **Thép cacbon chất lượng tốt** như C20, C30, C35, C45…: dùng cho mối ghép chịu tải trung bình, yêu cầu lắp ghép chính xác.
- **Thép hợp kim** như 30CrNi, 35Cr, 40Cr, 40Mn2…: dùng cho mối ghép chịu tải lớn, chi tiết quan trọng có va đập, môi trường có thay đổi nhiệt độ.

**Ghi chú của web:** "CT3, CT10" giữ đúng bản in (tr. 46). Dãy thép cacbon chất lượng thường ký hiệu CT thường không có mác CT10; mác 10 (C10) thuộc nhóm thép cacbon chất lượng tốt. Có thể bản in muốn ghi một mác khác trong dãy CT (chẳng hạn CT5), nên kiểm lại theo sổ tay trước khi dùng.

### 7.3.4 Các dạng hỏng

- Thân bu lông bị kéo đứt tại phần có ren hoặc tại tiết diện sát mũ.
- Các vòng ren bị cắt đứt, dập bề mặt tiếp xúc; tháo lắp nhiều lần thì bị mòn.
- Mũ bu lông bị dập bề mặt tiếp xúc hoặc cắt đứt.

Thường tính bu lông theo sức bền kéo để tìm đường kính $d_1$, từ đó tra đường kính danh nghĩa $d$ và các kích thước khác theo tiêu chuẩn.

## 7.4 Tính toán mối ghép ren

### 7.4.1 Bu lông ghép lỏng

#### a) Chịu tải trọng dọc trục

Đai ốc không siết chặt, không có lực siết ban đầu, ví dụ móc treo (hình 7.12) hoặc phần có ren ở cuối móc cần trục.

[7.12] Bu lông ghép lỏng chịu tải trọng dọc trục

$$\sigma_k=\frac{4P}{\pi d_1^2}\le[\sigma_k]\tag{7.4a}$$

- $\sigma_k$: ứng suất kéo trong bu lông, N/mm²; $[\sigma_k]$: ứng suất kéo cho phép, N/mm².
- $P$: tải trọng dọc trục bu lông, N.
- $d_1$: đường kính trong của bu lông, mm.

Từ đó:

$$d_1\ge\sqrt{\frac{4P}{\pi[\sigma_k]}}\tag{7.4b}$$

Theo $d_1$ vừa tìm, chọn bu lông tiêu chuẩn theo bảng 7.1.

**Bảng 7.1.** Các kích thước chủ yếu của ren hệ mét (mm)

| $d$ | $d_2$ | $d_1$ | Bước $p$ |
${bang}

**Ghi chú của web:** ở bảng 4.1 của bản in, sáu dòng có $d_2$ từ 5,350 đến 10,026 ghi cột $d$ lệch một hàng (5,5; 6; 7; 8; 9; 10) và dòng $d=12$ lặp lại ở cuối nửa trái. Web ghi lại $d$ = 6; 7; 8; 9; 10; 11 cho khớp với $d_2$, $d_1$, $p$ của ren hệ mét tiêu chuẩn và bỏ dòng lặp.

#### b) Chịu tải trọng ngang

Thân bu lông được gia công chính xác, lắp **không có khe hở** với lỗ (hình 7.13). Lực siết $V$ chỉ hỗ trợ thêm, khi tính không xét ma sát. Thân bu lông làm việc như đinh tán.

[7.13] Bu lông ghép lỏng chịu tải trọng ngang

Điều kiện bền cắt:

$$\tau_c=\frac{4P}{i\,\pi d^2}\le[\tau_c]\tag{7.5a}$$

Điều kiện bền dập:

$$\sigma_d=\frac{P}{d\,\delta}\le[\sigma_d]\tag{7.5b}$$

- $d$: đường kính danh nghĩa của bu lông, mm.
- $i$: số mặt chịu cắt của mỗi bu lông.
- $\delta$: bề dày tấm ghép, mm. Nếu $\delta_1>\delta_2$ thì lấy $\delta=\delta_2$ (tấm mỏng hơn).

#### c) Nhóm bu lông chịu tải trọng ngang qua trọng tâm nhóm

Tải trọng chia đều cho tất cả bu lông (hình 7.14):

$$P_1=\frac{P}{n}\tag{7.5c}$$

Điều kiện bền của mỗi bu lông dùng (7.5a), (7.5b) với $P$ thay bằng $P_1$.

[7.14] Lực chia đều cho các bu lông trong nhóm

### 7.4.2 Bu lông ghép chặt

#### a) Không chịu ngoại lực

Đai ốc được siết chặt với lực siết ban đầu, ví dụ bu lông nắp bình kín không có áp suất dư (hình 7.15).

[7.15] Nắp bình kín được siết chặt bằng bu lông (cắt một phần tư)

[7.16] Siết đai ốc

Để siết với lực dọc trục $V$ cần mômen siết $M_V$:

$$M_V=M_z+M_{ms}\tag{7.6a}$$

trong đó $M_{ms}$ là mômen ma sát trên bề mặt tiếp xúc của đai ốc, $M_z$ là mômen trên ren:

$$M_{ms}=\frac{V\,f\,D_{tb}}{2},\qquad D_{tb}=\frac{D_0+d_0}{2}\tag{7.6b}$$

$$M_z=0{,}5\,V\,d_2\operatorname{tg}(\lambda+\rho')\tag{7.6c}$$

- $d_0$: đường kính lỗ lắp bu lông; $D_0$: đường kính ngoài mặt tựa đai ốc; $f$: hệ số ma sát giữa mặt tựa đai ốc và chi tiết ghép.
- $\lambda$: góc nâng; $\rho'=\operatorname{arctg} f'$: góc ma sát ren; $f'=\dfrac{f}{\cos(\alpha/2)}$: hệ số ma sát tương đương trên ren.

Ứng suất kéo do $V$ và ứng suất xoắn do $M_z$:

$$\sigma_k=\frac{4V}{\pi d_1^2}\tag{7.6d}$$

$$\tau_z=\frac{M_z}{W_0}=\frac{8V\operatorname{tg}(\lambda+\rho')\,d_2}{\pi d_1^3}\tag{7.6e}$$

với $W_0=\dfrac{\pi d_1^3}{16}$ là mômen chống xoắn, mm³. Theo thuyết bền thứ tư:

$$\sigma_{td}=\sqrt{\sigma_k^2+3\tau_z^2}=\frac{4V}{\pi d_1^2}\sqrt{1+12\left[\operatorname{tg}(\lambda+\rho')\frac{d_2}{d_1}\right]^2}\tag{7.7}$$

Với bu lông tiêu chuẩn lấy gần đúng $d_2=1{,}12d_1$, $\lambda=2^\circ30'$, $f'=0{,}15\div 0{,}2$ thì (7.7) cho $\sigma_{td}\approx(1{,}25\div 1{,}38)\,\sigma_k$; giáo trình lấy tròn $\sigma_{td}\approx 1{,}3\sigma_k$. Điều kiện bền:

$$\sigma_{td}=1{,}3\,\frac{4V}{\pi d_1^2}\le[\sigma_k]\tag{7.8}$$

**Ghi chú của web:** bản in lấy $f'=0{,}2$ và ghi kết quả $\sigma_{td}=1{,}3\sigma_k$. Tính đúng theo (7.7) với $f'=0{,}2$ được khoảng $1{,}38\sigma_k$, nên web ghi $f'=0{,}15\div 0{,}2$ (cho $1{,}25\div 1{,}38$) và coi 1,3 là trị số lấy tròn của giáo trình.

#### b) Chịu ngoại lực không đổi dọc trục bu lông

Đây là trường hợp phổ biến nhất: nắp bình kín có áp suất dư, nắp ổ có lực dọc trục, mặt bích nồi áp suất, máy với nền móng. Phải siết trước với lực $V$ để bề mặt ghép không tách hở, bảo đảm độ cứng và độ kín.

[7.17] Bu lông siết chặt chịu ngoại lực dọc trục

Khi siết, bu lông bị kéo và chi tiết ghép bị nén. Xét **một** bu lông chịu ngoại lực dọc trục $P_1$ (nhóm $n$ bu lông chịu tổng lực $P$ qua trọng tâm nhóm thì $P_1=P/n$). Khi có $P_1$, chỉ phần $\Delta P_b=\chi P_1$ tác dụng thêm lên bu lông, phần $(1-\chi)P_1$ còn lại làm giảm lực ép trên bề mặt ghép. $\chi$ gọi là **hệ số ngoại lực**; với tấm ghép thép hoặc gang và bu lông thép, $\chi=0{,}2$ đến $0{,}3$.

$$P_\Sigma=V+\chi P_1\tag{7.9a}$$

$$V=k(1-\chi)P_1\tag{7.9b}$$

với $k=1{,}3$ đến $5$ là hệ số an toàn. Điều kiện bền khi chịu tải tĩnh:

$$\sigma_k=\frac{4P_\Sigma}{\pi d_1^2}\le[\sigma_k]\tag{7.10a}$$

$$P_\Sigma=1{,}3V+\chi P_1=[1{,}3k(1-\chi)+\chi]P_1\tag{7.10b}$$

::note Ghi chú của web
$P_\Sigma$ trong (7.10b) là lực **tính toán** (đã kể xoắn khi siết), lớn hơn lực thật trong (7.9a). Kiểm tra bền theo (7.10a) thì thay $P_\Sigma$ của (7.10b).
::

Nhân $V$ với 1,3 vì có mômen trên ren lúc siết đai ốc. Phần $\chi P_1$ tác dụng sau khi đã siết nên không nhân 1,3.

#### c) Chịu tải trọng lệch tâm

Khi bề mặt tựa bị lệch một khoảng $e$ từ lực kéo $P_k$ đến tâm trục bu lông (hình 7.18), bu lông chịu cả kéo và uốn:

[7.18] Bu lông chịu tải trọng lệch tâm

$$\sigma_{td}=\sigma_k+\sigma_u=\frac{4P_k}{\pi d_1^2}+\frac{32P_k\,e}{\pi d_1^3}\le[\sigma_k]\tag{7.11}$$

#### d) Chịu tải trọng ngang

Mối ghép có khe hở (hình 7.19). Phải siết bu lông tạo lực $V$ ép các tấm, sinh ra lực ma sát $F_{ms}=V\,i\,f$ giữ các tấm không trượt. Điều kiện không trượt $V\,i\,f\ge k\,P$ cho lực siết cần thiết:

[7.19] Mối ghép chặt chịu tải trọng ngang

$$V=\frac{k\,P}{i\,f}\tag{7.12}$$

- $k=1{,}3$ đến $1{,}5$: hệ số an toàn.
- $i$: số bề mặt ghép, ở hình 7.19 thì $i=1$.
- $f=0{,}15$ đến $0{,}2$: hệ số ma sát với tấm ghép thép hoặc gang.

$$\sigma_{td}=1{,}3\,\frac{4V}{\pi d_1^2}=1{,}3\,\frac{4kP}{\pi d_1^2\,i\,f}\le[\sigma_k]\tag{7.13}$$

#### e) Nhóm bu lông chịu tải trọng ngang qua trọng tâm nhóm

$P$ phân bố đều cho $n$ bu lông: $P_1=P/n$. Điều kiện bền dùng (7.13) với $P$ thay bằng $P_1$.

[7.20] Nhóm bu lông ghép chặt chịu tải trọng ngang

#### f) Nhóm bu lông chịu tải trọng dọc qua trọng tâm nhóm

$P$ phân bố đều cho $n$ bu lông: $P_1=P/n$. Tổng lực $P_\Sigma$ lên một bu lông tính theo (7.10b) với $P_1=P/n$, điều kiện bền dùng (7.10a).

[7.21] Nhóm bu lông nắp bình chịu tải trọng dọc

### 7.4.3 Ví dụ

::vd Ví dụ 7.1
Tính đường kính danh nghĩa của bu lông trong hai trường hợp: a) ghép lỏng; b) ghép chặt (biết $d_1=0{,}8d$). Bu lông và tấm ghép cùng loại thép có $\sigma_{ch}=260\ \mathrm{N/mm^2}$, $[\sigma_d]=[\sigma_k]=0{,}8\sigma_{ch}$, $[\tau_c]=0{,}4\sigma_{ch}$; $P=100$ kN; $\delta_1=6$, $\delta_2=10$, $b=200$ mm; $f=0{,}2$; $k=1{,}5$.

[7.22] Mối ghép của ví dụ 7.1

**Ứng suất cho phép:** $[\sigma_d]=[\sigma_k]=208$, $[\tau_c]=104\ \mathrm{N/mm^2}$. **Lực lên một bu lông** ($n=6$):

$$P_1=\frac{100\,000}{6}\approx 16\,667\ \mathrm{N}$$

**a) Ghép lỏng.** Tấm giữa nằm giữa hai nhánh nên có $i=2$ mặt cắt.

Theo bền cắt:

$$d\ge\sqrt{\frac{4P_1}{i\,\pi[\tau_c]}}=\sqrt{\frac{4\cdot 16\,667}{2\cdot\pi\cdot 104}}\approx 10{,}1\ \mathrm{mm}$$

Theo bền dập, lấy $\delta=\delta_2=10$ mm vì $\delta_2<2\delta_1$:

$$d\ge\frac{P_1}{\delta[\sigma_d]}=\frac{16\,667}{10\cdot 208}\approx 8{,}0\ \mathrm{mm}$$

Lấy số lớn hơn, tra bảng 7.1 chọn $d=12$ mm.

**Ghi chú của web:** số lớn hơn là $d\ge 10{,}1$ mm. Bảng 7.1 có M11 nhưng là cỡ ít dùng, nên giáo trình chọn $d=12$ mm.

**b) Ghép chặt.** Lực truyền bằng ma sát trên $i=2$ mặt:

$$d_1\ge\sqrt{\frac{1{,}3\cdot 4kP_1}{\pi\,i\,f[\sigma_k]}}=\sqrt{\frac{1{,}3\cdot 4\cdot 1{,}5\cdot 16\,667}{\pi\cdot 2\cdot 0{,}2\cdot 208}}\approx 22{,}3\ \mathrm{mm}$$

$$d\approx\frac{d_1}{0{,}8}\approx 27{,}9\ \mathrm{mm}$$

Tra bảng 7.1 chọn $d=30$ mm.
::

## 7.5 Câu hỏi ôn tập

1. So sánh ưu và nhược điểm của mối ghép ren và mối ghép đinh tán.
2. Mối ghép ren có các dạng hỏng thường gặp nào?
3. Kể các loại ren thông dụng.
4. Trình bày các biện pháp chống tự lỏng của đai ốc, cho ví dụ.
5. Bu lông được chế tạo bằng vật liệu gì? Ý nghĩa của ký hiệu cấp bền bu lông?

::note Ghi chú của web: chỗ web sửa so với bản in
- Mục 7.1.1: bản in chỉ ghi "do có hiện tượng tự hãm trong mối ghép ren" → web thêm "khi chịu tải trọng tĩnh" và chỉ tới điều kiện tự hãm.
- Mục 7.3.2: bản in ghi "bu lông nền … (hình 4.13)" → web bỏ chỉ dẫn này vì hình 7.13 là bu lông chịu tải trọng ngang.
- Cả chương: bản in viết $\tan$, $\arctan$ → web viết $\operatorname{tg}$, $\operatorname{arctg}$ cho thống nhất với các chương sau (cách viết, không đổi số).
- Công thức (7.7): bản in ghi $\tan(\lambda+\rho)$ → web ghi $\operatorname{tg}(\lambda+\rho')$, thống nhất với (7.6c).
- Ví dụ 7.1, bền dập: bản in ghi $d\ge 8{,}1$ mm → web ghi $\approx 8{,}0$ mm ($16\,667/2\,080=8{,}01$).
- Câu trắc nghiệm 2: phương án b bản in ghi "Ngoài" → web ghi "Bước", vì với bu lông $d$ cũng là đường kính ngoài nên phương án "Ngoài" dễ gây hiểu nhầm.
::
`,

    bai: (() => {
      const c = Math.sqrt(4 * 20000 / (PI * 100)), t1 = Math.sqrt(1.3 * 4 * 1.4 * 20000 / (PI * .2 * 300)), t2 = Math.sqrt(1.3 * 4 * 1.5 * 50000 / (PI * 2 * .3 * 200)), c2 = Math.sqrt(4 * 50000 / (2 * PI * 150)), PS = 1.475 * 5500, d3 = Math.sqrt(4 * PS / (PI * 65));
      return [
        { ten: "Bài tập 7.1", loai: "Đường kính bu lông, ghép chồng", hinh: "7.23", de: "10 bu lông ghép chồng hai tấm $\\delta_1=6$, $\\delta_2=8$ mm, $b=200$ mm, $P=200$ kN, $f=0{,}2$, $k=1{,}4$, $d_1=0{,}8d$. $[\\sigma_d]=200$, $[\\tau_c]=100$, $[\\sigma_k]=300\\ \\mathrm{N/mm^2}$. Tìm $d$ để an toàn cả khi ghép lỏng và ghép chặt.",
          cau: [
            ["Lực lên một bu lông $P_1$", "N", 20000, 0, "Lực qua trọng tâm nhóm nên chia đều cho 10 bu lông.", "P_1=\\frac{200\\,000}{10}=20\\,000\\ \\mathrm{N}", [[20, "Đó là kN. Ô này cần N."]]],
            ["Ghép lỏng: $d$ theo bền cắt", "mm", c, 2, "Ghép chồng có một mặt cắt, $i=1$.", "d\\ge\\sqrt{\\frac{4\\cdot 20\\,000}{1\\cdot\\pi\\cdot 100}}\\approx 15{,}96\\ \\mathrm{mm}", [[c / Math.SQRT2, "Ghép chồng chỉ có i = 1 mặt cắt."]], [], .01, { gh: "min" }],
            ["Ghép lỏng: $d$ theo bền dập", "mm", 20000 / 1200, 2, "Dùng tấm mỏng hơn, $\\delta=6$ mm.", "d\\ge\\frac{20\\,000}{6\\cdot 200}\\approx 16{,}67\\ \\mathrm{mm}", [[12.5, "Phải dùng tấm mỏng 6 mm, không phải 8 mm."]], [], .01, { gh: "min" }],
            ["Ghép chặt: $d$ (tính $d_1$ rồi chia 0,8)", "mm", t1 / .8, 1, "Lực truyền bằng ma sát trên $i=1$ mặt ghép. Tính theo chân ren $d_1$.", "d_1\\ge\\sqrt{\\frac{1{,}3\\cdot 4\\cdot 1{,}4\\cdot 20\\,000}{\\pi\\cdot 1\\cdot 0{,}2\\cdot 300}}\\approx 27{,}79\\ \\mathrm{mm}\\;\\Rightarrow\\;d\\ge\\frac{d_1}{0{,}8}\\approx 34{,}74\\ \\mathrm{mm}\\;\\Rightarrow\\;\\text{chọn M36}", [[t1, "Đó là d₁. Còn phải chia cho 0,8 để ra d."], [t1 / .8 / Math.sqrt(1.3), "Em quên hệ số 1,3 do xoắn khi siết."]], [[36, "Đúng, M36 là bu lông tiêu chuẩn chọn. Tính ra tối thiểu khoảng 34,74 mm, làm tròn lên."]], .01, { gh: "min" }]
          ], ket: "Để thỏa điều kiện bền trong cả hai trường hợp: $d\\ge 34{,}74$ mm, chọn M36 (theo quy ước $d_1=0{,}8d$ của đề; nếu tra $d_1$ thật trong bảng 7.1 thì M33 có $d_1=29{,}211$ mm cũng đủ)." },
        { ten: "Bài tập 7.2", loai: "Đường kính bu lông, hai tấm đệm", hinh: "7.24", de: "Mối ghép giáp mối, mỗi bên 6 bu lông. Tấm chính $\\delta_1=10$ mm, mỗi tấm đệm $\\delta_2=4$ mm, $b=100$ mm, $P=300$ kN, $f=0{,}3$, $k=1{,}5$, $d_1=0{,}8d$. $[\\sigma_d]=180$, $[\\tau_c]=150$, $[\\sigma_k]=200\\ \\mathrm{N/mm^2}$.",
          cau: [
            ["Lực lên một bu lông $P_1$", "N", 50000, 0, "Lực $P$ chỉ truyền qua 6 bu lông ở một bên.", "P_1=\\frac{300\\,000}{6}=50\\,000\\ \\mathrm{N}", [[25000, "Chỉ tính 6 bu lông ở một bên mối nối."]]],
            ["Ghép lỏng: $d$ theo bền cắt", "mm", c2, 2, "Hai tấm đệm kẹp hai phía nên $i=2$.", "d\\ge\\sqrt{\\frac{4\\cdot 50\\,000}{2\\cdot\\pi\\cdot 150}}\\approx 14{,}57\\ \\mathrm{mm}", [[c2 * Math.SQRT2, "Có hai tấm đệm nên i = 2."]], [], .01, { gh: "min" }],
            ["Ghép lỏng: $d$ theo bền dập", "mm", 50000 / 1440, 1, "Hai tấm đệm cộng lại dày $2\\delta_2=8$ mm, mỏng hơn tấm chính 10 mm, nên tính theo tấm đệm.", "d\\ge\\frac{P_1}{2\\delta_2[\\sigma_d]}=\\frac{50\\,000}{8\\cdot 180}\\approx 34{,}72\\ \\mathrm{mm}", [[50000 / 720, "Lực chia cho hai tấm đệm. Bề dày chịu dập là 2 · 4 = 8 mm."], [50000 / 1800, "Hai tấm đệm cộng lại 8 mm, mỏng hơn tấm chính 10 mm."]], [], .01, { gh: "min" }],
            ["Ghép chặt: $d$", "mm", t2 / .8, 1, "Có $i=2$ mặt ma sát.", "d_1\\ge\\sqrt{\\frac{1{,}3\\cdot 4\\cdot 1{,}5\\cdot 50\\,000}{\\pi\\cdot 2\\cdot 0{,}3\\cdot 200}}\\approx 32{,}16\\ \\mathrm{mm}\\;\\Rightarrow\\;d\\ge\\frac{d_1}{0{,}8}\\approx 40{,}205\\ \\mathrm{mm}", [[t2, "Đó là d₁. Còn phải chia cho 0,8 để ra d."], [t2 / .8 * Math.SQRT2, "Có hai mặt ma sát: i = 2."]], [], .01, { gh: "min" }]
          ], ket: "Để thỏa điều kiện bền trong cả hai trường hợp: $d\\ge 40{,}205$ mm. Bu lông này quá to so với tấm rộng 100 mm, nên thực tế phải tăng số bu lông hoặc bề rộng tấm.<br><b>Ghi chú của web:</b> bản in cho đáp số $d\\ge 69{,}44$ mm, tức $\\frac{50\\,000}{4\\cdot 180}$: chỉ lấy bề dày một tấm đệm. Hai tấm đệm cùng chịu dập nên bề dày tính dập là $\\min(\\delta_1,2\\delta_2)=8$ mm, cho $d\\ge 34{,}72$ mm; kết quả chung do ghép chặt chi phối." },
        { ten: "Bài tập 7.3", loai: "Bu lông nắp bình khí nén", hinh: "7.21", de: "Khí nén đẩy nắp bình với lực $P=66\\,000$ N, dùng $n=12$ bu lông, $[\\sigma_k]=65\\ \\mathrm{N/mm^2}$, $\\chi=0{,}5$, $k=1{,}5$.",
          cau: [
            ["Lực ngoài lên một bu lông $P_1$", "N", 5500, 0, "Chia đều cho 12 bu lông.", "P_1=\\frac{P}{n}=\\frac{66\\,000}{12}=5\\,500\\ \\mathrm{N}", [[66000, "Đó là tổng lực P lên cả nắp. Mỗi bu lông chỉ chịu P₁ = P/n."]]],
            ["Tổng lực tính toán $P_\\Sigma$", "N", PS, 0, "Có siết trước và có ngoại lực dọc trục nên dùng (7.10b), tính cho một bu lông với $P_1$: lực siết $V=k(1-\\chi)P_1$, phần ngoại lực vào bu lông $\\chi P_1$.", "P_\\Sigma=1{,}3V+\\chi P_1=[1{,}3\\cdot 1{,}5(1-0{,}5)+0{,}5]\\cdot 5\\,500=1{,}475\\cdot 5\\,500=8\\,112{,}5\\ \\mathrm{N}", [[1.25 * 5500, "Em quên nhân 1,3 cho phần lực siết V."], [1.475 * 66000, "Phải dùng lực trên một bu lông P₁ = 5 500 N, không dùng tổng lực P."], [1.3 * 1.475 * 5500, "Chỉ nhân 1,3 cho V, không nhân cho χP₁."]]],
            ["Đường kính chân ren $d_1$ nhỏ nhất", "mm", d3, 1, "Bu lông bị kéo nên tính theo chân ren.", "d_1\\ge\\sqrt{\\frac{4\\cdot 8\\,112{,}5}{\\pi\\cdot 65}}\\approx 12{,}61\\ \\mathrm{mm}", [], [], .01, { gh: "min" }]
          ], ket: "Tra bảng 7.1: M16 có $d_1=13{,}835$ mm $>12{,}61$ mm, nên chọn M16. M14 chỉ có $d_1=11{,}835$ mm, chưa thỏa.<br><b>Ghi chú của web:</b> bản in ghi đáp số $d\\ge 12{,}6$ mm; số này là đường kính chân ren $d_1$, không phải đường kính danh nghĩa $d$." }
      ];
    })(),

    tn: `
? Trong mối ghép ren, đường kính ký hiệu $d_2$, $D_2$ gọi là đường kính gì?
- Danh nghĩa | Danh nghĩa là $d$, $D$.
- Trong | Đường kính trong là $d_1$, $D_1$.
+ Trung bình | Ở đó chiều rộng ren bằng chiều rộng rãnh.
- Tất cả đều sai | Đáp án c đúng.
? Đường kính ký hiệu $d$, $D$ trong mối ghép ren gọi là đường kính gì?
- Trong | Đường kính trong là $d_1$, $D_1$.
- Bước | Bước ren ký hiệu $p$, không phải đường kính.
+ Danh nghĩa | Là số ghi trong ký hiệu, ví dụ M10 có $d=10$ mm.
- Trung bình | Đường kính trung bình là $d_2$, $D_2$.
? Biện pháp để đai ốc không tự lỏng gồm có gì?
- Dùng chi tiết phụ để cố định không cho đai ốc xoay | Đúng nhưng chưa đủ.
- Gây biến dạng dẻo cục bộ | Đúng nhưng chưa đủ.
- Dùng chi tiết phụ để tăng ma sát giữa bu lông và đai ốc | Đúng nhưng chưa đủ.
+ Tất cả đều đúng | Ví dụ lần lượt: chốt chẻ; đột, tán; đệm vênh, đai ốc phụ.
? Chi tiết ghép yêu cầu lắp ghép chính xác thường dùng ren làm bằng vật liệu gì?
+ Thép cacbon chất lượng tốt | C20, C30, C35, C45 dùng cho tải trung bình, lắp chính xác.
- Thép cacbon chất lượng thường | Dùng cho mối ghép tải nhỏ.
- Thép hợp kim | Dùng cho tải lớn, va đập, thay đổi nhiệt độ.
- Tất cả đều sai | Đáp án a đúng.
? Mối ghép lỏng chịu tải trọng dọc trục, điều kiện bền kéo của bu lông là công thức nào?
+ $\\sigma_k=\\dfrac{4P}{\\pi d_1^2}\\le[\\sigma_k]$ | Lực chia cho diện tích tròn ở chân ren.
- $\\sigma_k=\\dfrac{P}{\\pi d_1^2}\\le[\\sigma_k]$ | Thiếu số 4 của diện tích hình tròn.
- $\\sigma_k=\\dfrac{6P}{\\pi d_1^2}\\le[\\sigma_k]$ | Hệ số 6 sai.
- a, b, c đều sai | Đáp án a đúng.
? Mối ghép lỏng chịu tải trọng ngang, điều kiện bền dập của bu lông là công thức nào?
+ $\\sigma_d=\\dfrac{P}{d\\,\\delta}\\le[\\sigma_d]$ | Diện tích chịu dập là $d\\cdot\\delta$.
- $\\tau_c=\\dfrac{4P}{\\pi d^2}\\le[\\tau_c]$ | Đây là điều kiện bền cắt.
- $\\sigma_d=\\dfrac{P}{d_1\\,\\delta}\\le[\\sigma_d]$ | Chỗ chịu dập là thân trơn, dùng $d$.
- a, b, c đều sai | Đáp án a đúng.
? M10 thể hiện điều gì?
- Ren tam giác hệ inch | Hệ inch không ký hiệu M.
- Ren hình thang hệ mét | Ren hình thang ký hiệu Tr.
+ Ren tam giác hệ mét | M là ren hệ mét, 10 là đường kính danh nghĩa.
- Ren hình thang hệ inch | Ren hình thang ký hiệu Tr.
? Ghép chặt không chịu ngoại lực, $V$ là lực siết. Điều kiện bền của bu lông là công thức nào?
- $\\sigma_{td}=1{,}3\\dfrac{4V}{\\pi d^2}\\le[\\sigma_k]$ | Phải dùng đường kính chân ren $d_1$.
+ $\\sigma_{td}=1{,}3\\dfrac{4V}{\\pi d_1^2}\\le[\\sigma_k]$ | 1,3 kể đến phần xoắn khi siết.
- $\\sigma_d=\\dfrac{P}{d_1\\,\\delta}\\le[\\sigma_d]$ | Đây là dạng công thức dập.
- a, b, c đều sai | Đáp án b đúng.
? Ghép chặt chịu tải trọng ngang, điều kiện bền của bu lông là công thức nào?
- $\\sigma_{td}=\\dfrac{4V}{\\pi d_1^2}\\le[\\sigma_k]$ | Thiếu 1,3.
- $\\sigma_{td}=\\dfrac{4V}{\\pi d^2}\\le[\\sigma_k]$ | Thiếu 1,3 và dùng sai đường kính.
+ $\\sigma_{td}=1{,}3\\dfrac{4kP}{\\pi d_1^2\\,i\\,f}\\le[\\sigma_k]$ | Thay $V=\\frac{kP}{if}$ vào công thức siết chặt.
- a, b, c đều sai | Đáp án c đúng.
`,

    tra: {
      ct: String.raw`
Bước xoắn | S=Z\cdot p | mm
Góc nâng | \operatorname{tg}\lambda=\frac{S}{\pi d_2} | S, d₂: mm
Tự hãm | \lambda\le\rho'=\operatorname{arctg}\frac{f}{\cos(\alpha/2)} | ren hệ mét α = 60° (web thêm)
Lực lên một bu lông | P_1=\frac{P}{n} | N
Ghép lỏng, dọc trục | \sigma_k=\frac{4P}{\pi d_1^2}\le[\sigma_k] | dùng d₁
Ghép lỏng, ngang: cắt | \tau_c=\frac{4P_1}{i\,\pi d^2}\le[\tau_c] | dùng d
Ghép lỏng, ngang: dập | \sigma_d=\frac{P_1}{d\,\delta}\le[\sigma_d] | dùng d, tấm mỏng
Ghép chặt, chỉ siết | \sigma_{td}=1{,}3\frac{4V}{\pi d_1^2}\le[\sigma_k] | dùng d₁
Ghép chặt, ngang | V=\frac{kP_1}{i\,f} | f = 0,15 ÷ 0,2
Ghép chặt, ngang: bền | \sigma_{td}=1{,}3\frac{4kP_1}{\pi d_1^2\,i\,f}\le[\sigma_k] | k = 1,3 ÷ 1,5
Ghép chặt, dọc: lực siết | V=k(1-\chi)P_1 | P₁ = P/n
Ghép chặt, dọc: phần thêm vào bu lông | \Delta P_b=\chi P_1 | χ = 0,2 ÷ 0,3 (tấm thép, gang); ghi chú của web: có đệm mềm thì lớn hơn
Ghép chặt, dọc trục | P_\Sigma=1{,}3V+\chi P_1=[1{,}3k(1-\chi)+\chi]P_1 | 1,3 chỉ nhân cho V
Đường kính chân ren nhỏ nhất | d_1\ge\sqrt{\frac{4P_\Sigma}{\pi[\sigma_k]}} | tra bảng: d₁ bảng ≥ d₁ tính
Tải lệch tâm | \sigma_{td}=\frac{4P_k}{\pi d_1^2}+\frac{32P_k\,e}{\pi d_1^3}\le[\sigma_k] | e: mm`,
      them: `### Ren hệ mét (mm)

| $d$ | $d_2$ | $d_1$ | $p$ |
${bang}`,
      loi: `
Lẫn d và d₁ | Kéo, siết: dùng d₁ (chân ren). Cắt, dập thân: dùng d.
Quên 1,3 khi siết chặt | Siết đai ốc làm bu lông vừa kéo vừa xoắn.
Tra thẳng d₁ thành M | Tính ra d₁ = 12,6 thì tìm hàng có d₁ lớn hơn: M16, không phải M14.
Lẫn ghép lỏng và ghép chặt | Lỏng: thân bu lông chịu cắt. Chặt: ma sát giữ, bu lông chịu kéo.
Quên chia cho số bu lông | Công thức tính cho một bu lông: P₁ = P/n. Phần ngoại lực vào một bu lông là χP₁, không phải χP.
Nhân 1,3 cho cả χP₁ | Hệ số 1,3 do xoắn lúc siết, chỉ nhân cho lực siết V.
Đếm sai i | Ghép chồng i = 1. Có hai tấm kẹp hai phía thì i = 2.`
    }
  });
}
