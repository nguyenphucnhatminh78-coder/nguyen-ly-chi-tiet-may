/* Chương 4. Mối ghép đinh tán */
"use strict";
{
  const { so, soTex: s } = Web, PI = Math.PI;
  // Hình chiếu đứng và bằng của mối ghép: cot = [[x, số đinh, bước]], ghép chồng hoặc giáp mối có hai tấm đệm
  const ghep = o => V => V.khung(420, 330, o.ten, m => {
    const { L, R, C, T, M, truc, dan } = V, x0 = 70, x1 = 330, y0 = 140, H = 150, yc = y0 + H / 2, mep = o.mep || [120, 270];
    const song = x => `Q${x - 7} ${y0 + H * .25} ${x} ${y0 + H * .5}T${x} ${y0 + H}`;
    const dinh = (x, a, b) => L(`M${x - 15} ${a}A15 15 0 0 1 ${x + 15} ${a}Z`, { f: m.vang }) + L(`M${x - 15} ${b}A15 15 0 0 0 ${x + 15} ${b}Z`, { f: m.vang }) + L(`M${x - 8} ${a}V${b}M${x + 8} ${a}V${b}`, { w: 1, d: "4 3" }) + truc(`M${x} ${a - 22}V${b + 22}`);
    let r = "";
    if (o.giap) r += R(x0, 50, 128, 20, { f: m.thep }) + R(202, 50, 128, 20, { f: m.thep }) + R(mep[0], 40, mep[1] - mep[0], 10, { f: m.xanh }) + R(mep[0], 70, mep[1] - mep[0], 10, { f: m.xanh }) + o.cot.map(c => dinh(c[0], 40, 80)).join("");
    else r += R(x0, 44, mep[1] - x0, 16, { f: m.xanh }) + R(mep[0], 60, x1 - mep[0], 16, { f: m.thep }) + o.cot.map(c => dinh(c[0], 44, 76)).join("");
    r += L(`M${x0} ${y0}H${x1}${song(x1)}H${x0}V${y0}Z`, { f: "#eef2f8", s: "none" }) + R(o.giap ? mep[0] : x0, y0, mep[1] - (o.giap ? mep[0] : x0), H, { f: "#d3e2fa" }) + L(`M${x0} ${y0}H${x1}M${x0} ${y0 + H}H${x1}M${x0} ${y0}${song(x0)}M${x1} ${y0}${song(x1)}`)
      + (o.giap ? L(`M200 ${y0}V${y0 + H}`, { d: "5 4" }) : L(`M${mep[0]} ${y0}V${y0 + H}`, { d: "5 4" }));
    for (const [x, n, b = 34] of o.cot) for (let i = 0; i < n; i++) { const y = yc + (i - (n - 1) / 2) * b; r += C(x, y, 9, { f: m.vang }) + truc(`M${x - 14} ${y}H${x + 14}M${x} ${y - 14}V${y + 14}`); }
    const yl = o.giap ? [60, 60] : [52, 68];
    for (const [y, y2] of [yl, [yc, yc]]) r += L(`M${x0 - 6} ${y}H${x0 - 44}`, { s: M.blue, w: 2.6, m: m.blue }) + L(`M${x1 + 6} ${y2}H${x1 + 44}`, { s: M.blue, w: 2.6, m: m.blue }) + T(x0 - 28, y - 8, "P", { c: M.blue, b: 1 }) + T(x1 + 28, y2 - 8, "P", { c: M.blue, b: 1 });
    (o.mc || []).forEach((x, i) => { r += L(`M${x} ${y0 - 16}V${y0 - 3}M${x} ${y0 + H + 3}V${y0 + H + 16}`, { w: 2.5 }) + T(x - 8, y0 - 6, i + 1) + T(x - 8, y0 + H + 15, i + 1); });
    r += L(`M392 ${y0}V${y0 + H}`, { w: 1, m: m.hai }) + dan(`M${x1} ${y0}H397M${x1} ${y0 + H}H397`) + T(402, y0 + 24, "b", { a: "start", i: 1 });
    if (o.giap) r += T(mep[0] - 12, 44, o.giap, { a: "end", i: 1 }) + T(x1 - 14, 65, "δ", { i: 1 });
    else r += T(mep[1] + 8, 56, o.d1 || "δ", { a: "start", i: 1 }) + T(mep[0] - 8, 73, o.d2 || "δ", { a: "end", i: 1 });
    return r;
  });
  const D4 = 25, dtC = d => PI * d * d / 4;

  Chuong({
    so: 4, ten: "Mối ghép đinh tán", hoi: "Đinh bị cắt hay tấm bị dập trước?",
    hinh: {
      "4.1": V => V.khung(430, 250, "Mối ghép đinh tán cắt đôi: thân đinh, mũ tán, mũ sẵn, hai tấm ghép", m => V.anh("hinh/c4/h1.webp", 0, 10, 300, 225) + V.nhan(155, 82, 310, 50, "mũ tán") + V.nhan(155, 112, 310, 98, "thân đinh") + V.nhan(238, 137, 310, 146, "hai tấm ghép") + V.nhan(155, 158, 310, 194, "mũ sẵn")),
      "4.2": V => V.khung(640, 190, "Năm dạng mũ đinh: chỏm cầu, chìm, nửa chìm, côn, chữ nhật", m => V.anh("hinh/c4/h2.webp", 0, 0, 640, 160) + ["mũ chỏm cầu", "mũ chìm", "mũ nửa chìm", "mũ côn", "mũ chữ nhật"].map((t, i) => V.T(76 + i * 122, 180, t)).join("")),
      "4.3": V => V.khung(660, 290, "Bốn dạng hỏng của mối ghép đinh tán", m => {
        const { L, R, C, T, M } = V, tam = (x, ve) => R(x, 60, 110, 170, { f: "#d3e2fa" }) + R(x, 186, 110, 44, { f: "#eef2f8" }) + ve + [18, 43, 68, 92].map(k => L(`M${x + k} 58V26`, { s: M.blue, w: 2, m: m.blue }) + L(`M${x + k} 232V262`, { s: M.blue, w: 2, m: m.blue })).join("");
        const dut = (a, b, y) => { let d = `M${a} ${y}`; for (let x = a, k = 1; x < b; x += 5, k = -k) d += `L${Math.min(b, x + 5)} ${y + 3 * k}`; return L(d, { s: M.red, w: 2.6 }); };
        return R(60, 60, 16, 118, { f: m.gach }) + R(76, 112, 16, 118, { f: m.gachx }) + L("M60 128A17 17 0 0 0 60 162Z", { f: m.vang }) + L("M92 128A17 17 0 0 1 92 162Z", { f: m.vang }) + R(60, 137, 16, 15, { f: m.vang, w: 0 }) + R(76, 140, 16, 15, { f: m.vang, w: 0 }) + L("M76 130V164", { s: M.red, w: 3 }) + L("M68 58V26", { s: M.blue, w: 2.5, m: m.blue }) + L("M84 232V262", { s: M.blue, w: 2.5, m: m.blue }) + T(76, 284, "a) cắt thân đinh")
          + tam(180, C(208, 146, 13, { f: "#fff" }) + C(262, 146, 13, { f: "#fff" }) + dut(180, 195, 146) + dut(221, 249, 146) + dut(275, 290, 146)) + T(235, 284, "b) kéo đứt tấm")
          + tam(355, L("M395 146V152A15 17 0 0 0 425 152V146Z", { f: "#f4b0b0", s: M.red, w: 2 }) + C(410, 144, 14, { f: m.vang })) + T(410, 284, "c) dập bề mặt")
          + tam(530, L("M572 146V200M598 146V200", { s: M.red, w: 2.6, d: "5 3" }) + L("M572 186H598V204H572Z", { f: "#f4b0b0", s: M.red, w: 2 }) + C(585, 144, 14, { f: m.vang })) + T(585, 284, "d) cắt đứt mép");
      }),
      "4.4": V => V.khung(430, 330, "Mối ghép chồng một hàng đinh, hai đinh tán", m => {
        const { L, R, C, T, M, truc, dan, cung } = V;
        const mui = (x, y, s1) => L(`M${x} ${y}h${s1 * 40}`, { s: M.blue, w: 2.6, m: m.blue }) + T(x + s1 * 24, y - 8, "P", { c: M.blue, b: 1 });
        return R(70, 58, 150, 17, { f: m.gach }) + R(150, 41, 170, 17, { f: m.gachx }) + R(177, 41, 16, 34, { f: m.vang }) + L("M170 41A15 15 0 0 1 200 41Z", { f: m.vang }) + L("M170 75A15 15 0 0 0 200 75Z", { f: m.vang }) + truc("M185 14V98") + mui(64, 66, -1) + mui(326, 50, 1)
          + L("M150 22H185", { w: 1, m: m.hai }) + dan("M150 38V18") + T(167, 16, "e", { i: 1 }) + T(140, 53, "δ", { i: 1 })
          + R(70, 130, 250, 160, { f: "#eef2f8" }) + R(150, 130, 170, 160, { f: "#d3e2fa" }) + L("M220 130V290", { d: "5 4" }) + [175, 245].map(y => L(`M150 ${y - 9}H185M150 ${y + 9}H185`, { s: M.red, w: 2, d: "4 3" }) + C(185, y, 9, { f: m.vang }) + truc(`M170 ${y}H270M185 ${y - 15}V${y + 15}`)).join("")
          + L("M185 112V127M185 293V308", { w: 2.5 }) + T(176, 124, "1") + T(176, 307, "1") + T(143, 169, "2", { c: M.red }) + T(143, 191, "2", { c: M.red })
          + L("M262 175V245", { w: 1, m: m.hai }) + T(272, 214, "t", { i: 1 }) + mui(64, 210, -1) + mui(326, 210, 1) + L("M392 130V290", { w: 1, m: m.hai }) + dan("M322 130H397M322 290H397") + T(403, 214, "b", { i: 1, a: "start" }) + V.nhan(191, 168, 214, 150, "d", "start", { i: 1 });
      }),
      "4.5b": ghep({ ten: "Mối ghép giáp mối nhiều hàng đinh có hai tấm đệm", giap: "δ₁", mep: [100, 300], cot: [[118, 1], [147, 2, 42], [176, 3, 36], [224, 3, 36], [253, 2, 42], [282, 1]], mc: [118, 147, 176] }),
      "4.5a": ["hinh/c4/h5.webp", 900, 560, 460, "Mối ghép giáp mối có hai tấm đệm, mỗi bên 6 đinh tán, dựng 3D"],
      "4.6": ghep({ ten: "Mối ghép chồng 7 đinh tán, ba cột 2, 3, 2 đinh", mep: [130, 262], cot: [[158, 2, 40], [196, 3, 40], [234, 2, 40]], mc: [158, 196] }),
      "4.7": ghep({ ten: "Mối ghép giáp mối hai tấm đệm, mỗi bên 5 đinh tán", giap: "δ/2", mep: [100, 300], cot: [[128, 2, 38], [167, 3, 38], [233, 3, 38], [272, 2, 38]], mc: [128, 167] }),
      "4.8": ghep({ ten: "Mối ghép chồng 10 đinh tán, ba cột 3, 4, 3 đinh", d1: "δ₁", d2: "δ₂", mep: [130, 262], cot: [[158, 3], [196, 4], [234, 3]], mc: [158, 196] }),
      "4.9": ghep({ ten: "Mối ghép chồng 9 đinh tán, ba cột 2, 5, 2 đinh", mep: [130, 262], cot: [[158, 2, 54], [196, 5, 26], [234, 2, 54]], mc: [158, 196] })
    },

    hoc: {
      ten: "Mối ghép chồng, một hàng đinh",
      so: { P: ["$P$, lực kéo", "kN", 5, 200, 1, 60], n: ["$n$, số đinh", "đinh", 1, 5, 1, 2], d: ["$d$, đường kính đinh", "mm", 8, 30, 1, 20], de: ["$\\delta$, bề dày tấm", "mm", 4, 20, 1, 10], b: ["$b$, bề rộng tấm", "mm", 60, 260, 5, 140], e: ["$e$, tâm lỗ đến mép", "mm", 12, 60, 1, 36] },
      chan(v) { v.b = Math.max(v.b, Math.ceil(v.n * v.d * 1.5 / 5) * 5); v.e = Math.max(v.e, Math.ceil(v.d * .8)); },
      tinh: v => { const P = v.P * 1000; return { tc: P / (v.n * dtC(v.d)), sd: P / (v.n * v.d * v.de), sk: P / ((v.b - v.n * v.d) * v.de), tt: P / (v.n * (2 * v.e - v.d) * v.de) }; },
      ve(v, r, b, t, V) {
        const { L, R, C, T, M, truc } = V, k = .62, H = v.b * k, d = v.d * k, e = v.e * k, y0 = 108, xd = 186, xm = xd + e, dy = v.de * .9, ys = 48;
        const hong = [0, r.tc / 140, r.sd / 320, r.sk / 160, r.tt / 100, Math.max(r.tc / 140, r.sd / 320, r.sk / 160, r.tt / 100)][b] > 1, xau = hong ? M.red : M.org, lech = hong && (b === 1 || b === 5 && r.tc / 140 >= Math.max(r.sd / 320, r.sk / 160, r.tt / 100)) ? 7 : 0;
        const ys_ = [...Array(v.n)].map((_, i) => y0 + H * (i + .5) / v.n);
        const mui = (x, y, s1) => L(`M${x} ${y}h${s1 * 36}`, { s: M.blue, w: 3, m: m_.blue }) + T(x + s1 * 20, y - 9, "P", { c: M.blue });
        let m_;
        return V.khung(360, Math.max(230, y0 + H + 22), "Mối ghép đinh tán nhìn cạnh và nhìn từ trên", m => {
          m_ = m; const than = `M${xd - d / 2 - lech} ${ys - dy}h${d}V${ys}h${-d}Z`, than2 = `M${xd - d / 2 + lech} ${ys}h${d}V${ys + dy}h${-d}Z`, mu = d * .82;
          return R(54 - lech, ys - dy, xm - 54, dy, { f: m.xanh }) + R(xd - e + lech, ys, 306 - xd + e, dy, { f: m.thep }) + L(than, { f: b === 1 ? xau : m.vang, w: 1 }) + L(than2, { f: b === 1 ? xau : m.vang, w: 1 })
            + L(`M${xd - mu - lech} ${ys - dy}a${mu} ${mu} 0 0 1 ${2 * mu} 0Z`, { f: m.vang }) + L(`M${xd - mu + lech} ${ys + dy}a${mu} ${mu} 0 0 0 ${2 * mu} 0Z`, { f: m.vang }) + (b === 1 ? L(`M${xd - d / 2 - 8} ${ys}h${d + 16}`, { s: M.red, w: 2.5 }) : "")
            + mui(50 - lech, ys - dy / 2, -1) + mui(310 + lech, ys + dy / 2, 1)
            + R(xd - e, y0, 306 - xd + e, H, { f: "#dde3ec" }) + R(54, y0, xm - 54, H, { f: "#cfe0fb" })
            + (b === 4 || b === 5 && hong ? ys_.map(y => R(xd, y - d / 2, e, d, { f: b === 4 ? (hong ? "#f7b5b5" : "#ffe0bf") : "none", w: b === 4 ? 1.8 : 0, s: xau, d: "4 3" })).join("") : "")
            + (b === 3 ? L(`M${xd} ${y0}V${y0 + H}`, { s: xau, w: 4 }) : "")
            + ys_.map(y => C(xd, y, d / 2, { f: m.vang }) + (b === 2 ? V.cung(xd, y, d / 2 + 1, -PI / 2, PI / 2, { s: xau, w: 5 }) : "")).join("")
            + mui(50, y0 + H / 2, -1) + mui(310, y0 + H / 2, 1)
            + (b === 4 ? L(`M${xd} ${y0 + H + 10}H${xm}`, { w: 1, m: m.hai }) + T(xm + 8, y0 + H + 15, "e", { a: "start", i: 1 }) : "");
        }, { tuDo: 1 });
      },
      buoc: [
        { ten: "Đinh giữ hai tấm", keo: ["P", "n"], bai: `Đinh tán là một thanh trụ có mũ ở hai đầu. **Mũ sẵn** có từ lúc chế tạo, **mũ tán** được tạo ra khi tán đinh vào lỗ.

Kéo hai tấm về hai phía bằng lực $P$, hai tấm muốn trượt lên nhau. Đinh chắn ngang chỗ trượt đó. Lực đi từ tấm trên, qua thân đinh, sang tấm dưới.

Lực đi qua trọng tâm nhóm đinh thì các đinh **chia đều** lực:

$$P_n=\\frac{P}{n}$$`,
          hoi: ["Kéo lực 60 kN, thay 2 đinh bằng 3 đinh. Mỗi đinh chịu bao nhiêu?", ["20 kN", 1, "Đúng. Chia đều: 60 : 3 = 20 kN. Thêm đinh thì mỗi đinh nhẹ hơn."], ["60 kN", 0, "60 kN là lực của cả nhóm, chia đều cho 3 đinh."], ["30 kN", 0, "Đó là khi có 2 đinh."]],
          so: v => [`P_n=\\frac{P}{n}=\\frac{${v.P}}{${v.n}}=${s(v.P / v.n)}\\ \\mathrm{kN}`] },
        { ten: "Cắt thân đinh", keo: ["P", "n", "d"], bai: `Hai tấm kéo ngược chiều ngay tại mặt tiếp xúc. Thân đinh bị **cắt ngang** như bị kéo cắt.

Diện tích chống cắt của một đinh là tiết diện tròn $\\frac{\\pi d^2}{4}$. Có $n$ đinh, mỗi đinh có $i$ mặt bị cắt:

$$\\tau_c=\\frac{4P}{n\\,i\\,\\pi d^2}\\le[\\tau_c]$$

Ghép chồng có $i=1$. Ghép giáp mối hai tấm đệm có $i=2$. Thép CT3, lỗ khoan: $[\\tau_c]=140\\ \\mathrm{N/mm^2}$.`,
          hoi: ["Tăng đường kính đinh gấp đôi, ứng suất cắt thay đổi thế nào?", ["Còn một nửa", 0, "Diện tích tròn theo $d^2$ chứ không theo $d$."], ["Còn một phần tư", 1, "Đúng. $d$ gấp đôi thì $d^2$ gấp 4, ứng suất giảm 4 lần."], ["Không đổi", 0, "$d$ nằm ở mẫu số nên có ảnh hưởng."]],
          so: (v, r) => ({ ct: [`\\tau_c=\\frac{4\\cdot ${v.P * 1000}}{${v.n}\\cdot 1\\cdot\\pi\\cdot ${v.d}^2}=${s(r.tc, 1)}\\ \\mathrm{N/mm^2}`], xau: r.tc > 140, loi: r.tc > 140 ? "Vượt 140: đinh bị cắt đứt." : "Đạt: nhỏ hơn 140 N/mm²." }) },
        { ten: "Dập bề mặt", keo: ["P", "d", "de"], bai: `Đinh ép vào thành lỗ. Nếu ép quá mạnh, thành lỗ bị **bẹp** ra, lỗ rộng dần và mối ghép lỏng.

Diện tích chịu ép lấy bằng hình chữ nhật cao $\\delta$, rộng $d$ (nhìn thẳng vào lỗ):

$$\\sigma_d=\\frac{P}{n\\,d\\,\\delta}\\le[\\sigma_d]$$

Thép CT3, lỗ khoan: $[\\sigma_d]=320\\ \\mathrm{N/mm^2}$.`,
          hoi: ["Tấm bị dập. Tăng bề rộng $b$ của tấm có cứu được không?", ["Có", 0, "Công thức dập không có $b$. Tấm rộng thêm thì chỗ đinh tì vào vẫn thế."], ["Không, phải tăng $\\delta$, $d$ hoặc $n$", 1, "Đúng. Ba đại lượng này nằm ở mẫu số."]],
          so: (v, r) => ({ ct: [`\\sigma_d=\\frac{${v.P * 1000}}{${v.n}\\cdot ${v.d}\\cdot ${v.de}}=${s(r.sd, 1)}\\ \\mathrm{N/mm^2}`], xau: r.sd > 320, loi: r.sd > 320 ? "Vượt 320: thành lỗ bị dập." : "Đạt: nhỏ hơn 320 N/mm²." }) },
        { ten: "Kéo đứt tấm", keo: ["P", "b", "d", "n"], bai: `Khoan lỗ làm tấm yếu đi. Chỗ yếu nhất là **mặt cắt đi qua tâm các lỗ**: bề rộng thật chỉ còn $b-n\\,d$.

$$\\sigma_k=\\frac{P}{(b-n\\,d)\\,\\delta}\\le[\\sigma_k]$$

Thép CT3: $[\\sigma_k]=160\\ \\mathrm{N/mm^2}$. Ở đây $n$ là số đinh nằm trên mặt cắt đang xét.`,
          hoi: ["Tăng số đinh trên cùng một hàng thì tấm bền hơn hay yếu hơn?", ["Bền hơn", 0, "Thân đinh nhẹ hơn, nhưng tấm bị khoét thêm lỗ."], ["Yếu hơn", 1, "Đúng. Thêm lỗ thì $b-nd$ nhỏ đi. Vì vậy khi cần nhiều đinh, người ta xếp thành nhiều hàng."]],
          so: (v, r) => ({ ct: [`\\sigma_k=\\frac{${v.P * 1000}}{(${v.b}-${v.n}\\cdot ${v.d})\\cdot ${v.de}}=${s(r.sk, 1)}\\ \\mathrm{N/mm^2}`], xau: r.sk > 160, loi: r.sk > 160 ? "Vượt 160: tấm đứt qua hàng lỗ." : "Đạt: nhỏ hơn 160 N/mm²." }) },
        { ten: "Cắt đứt mép", keo: ["P", "e", "d", "de"], bai: `Lỗ nằm quá sát mép thì đinh **xé** phần mép ra ngoài. Phần bị xé trượt theo hai mặt, mỗi mặt dài $e-\\frac{d}{2}$:

$$\\tau_c^t=\\frac{P}{2n\\left(e-\\frac{d}{2}\\right)\\delta}=\\frac{P}{n(2e-d)\\,\\delta}\\le[\\tau_c^t]$$

Thép CT3: $[\\tau_c^t]=100\\ \\mathrm{N/mm^2}$.`,
          hoi: ["Tấm bị xé mép. Cách sửa rẻ nhất?", ["Dời lỗ vào trong, tăng $e$", 1, "Đúng. Chỉ đổi vị trí khoan, không tốn thêm vật liệu đáng kể."], ["Dùng đinh to hơn", 0, "$d$ lớn hơn làm $2e-d$ nhỏ đi, càng dễ xé."], ["Tăng bề rộng $b$", 0, "Công thức xé mép không có $b$."]],
          so: (v, r) => ({ ct: [`\\tau_c^t=\\frac{${v.P * 1000}}{${v.n}\\,(2\\cdot ${v.e}-${v.d})\\cdot ${v.de}}=${s(r.tt, 1)}\\ \\mathrm{N/mm^2}`], xau: r.tt > 100, loi: r.tt > 100 ? "Vượt 100: mép bị xé." : "Đạt: nhỏ hơn 100 N/mm²." }) },
        { ten: "Chỗ nào hỏng trước?", keo: ["P", "n", "d", "de", "b", "e"], bai: `Mối ghép chỉ bền khi **cả bốn** điều kiện cùng đạt. Chỗ nào dùng gần hết sức nhất sẽ hỏng trước.

Em kéo $P$ tăng dần và xem điều kiện nào vượt 100% đầu tiên. Rồi chỉnh kích thước để bốn con số gần bằng nhau: khi đó không chỗ nào thừa vật liệu.`,
          hoi: ["Đinh dùng 95% sức, tấm mới dùng 40%. Nên làm gì trước?", ["Tăng bề dày tấm", 0, "Tấm đang thừa sức rồi, dày thêm chỉ tốn thép."], ["Tăng đường kính hoặc số đinh", 1, "Đúng. Gia cố chỗ yếu nhất trước."]],
          so: (v, r) => { const q = [["cắt đinh", r.tc / 140], ["dập", r.sd / 320], ["kéo tấm", r.sk / 160], ["xé mép", r.tt / 100]], mx = q.reduce((a, c) => c[1] > a[1] ? c : a); return { ct: q.map(([a, x]) => `\\text{${a}: }${s(x * 100, 0)}\\%`), xau: mx[1] > 1, loi: mx[1] > 1 ? `Hỏng vì ${mx[0]}.` : `Bền. Chỗ yếu nhất: ${mx[0]}.` }; } }
      ]
    },

    gt: String.raw`
## 4.1 Khái niệm chung

Mối ghép đinh tán là mối ghép không tháo được, dùng để ghép các tấm kim loại. Muốn tháo phải phá hỏng đinh tán.

### 4.1.1 Cấu tạo và phân loại

Đinh tán (hình 4.1) là một thanh trụ tròn có mũ ở hai đầu. Một mũ được chế tạo cùng lúc với đinh gọi là **mũ sẵn**; mũ kia được tạo ra trong quá trình tán đinh vào mối ghép gọi là **mũ tán**.

Để đặt được đinh vào mối ghép, đường kính lỗ được làm lớn hơn đường kính thân đinh. Khi tán, thân đinh được chèn ra và khít vào lỗ của tấm ghép.

[4.1] Cấu tạo mối ghép đinh tán

Theo hình dáng mũ, đinh tán chia làm nhiều loại (hình 4.2): mũ chỏm cầu, mũ chìm, mũ nửa chìm, mũ côn, mũ chữ nhật. Đinh tán mũ chỏm cầu được dùng nhiều nhất.

[4.2] Các dạng mũ đinh

Theo **điều kiện làm việc**, mối ghép đinh tán chia làm 2 loại:

- **Mối ghép chắc:** truyền tải trọng từ tấm này sang tấm kia.
- **Mối ghép chắc kín:** ngoài truyền tải trọng còn ngăn không cho chất lỏng và chất khí lọt qua.

Theo **kết cấu**, có mối ghép giáp mối (đối đỉnh) và mối ghép chồng (chập). Theo **số hàng đinh**, có mối ghép 1 hàng đinh và mối ghép nhiều hàng đinh.

### 4.1.2 Ưu, khuyết điểm và phạm vi sử dụng

- **Ưu điểm:** ổn định, dễ kiểm tra chất lượng và đáng tin cậy.
- **Khuyết điểm:** tốn nhiều kim loại, khó chế tạo và giá thành cao.

**Phạm vi sử dụng.** Do kỹ thuật hàn ngày càng phát triển nên phạm vi sử dụng mối ghép đinh tán ngày càng thu hẹp. Tuy nhiên đinh tán vẫn được dùng trong các trường hợp sau:

- Những mối ghép quan trọng, chịu tải trọng va đập lặp lại và tải trọng dao động với cường độ lớn: kết cấu máy bay, cầu, cầu trục, khung ô tô tải…
- Những mối ghép nếu nung nóng sẽ bị vênh hoặc giảm chất lượng.
- Những mối ghép làm bằng vật liệu hiện nay chưa hàn được, và mối ghép chắc kín như nồi hơi, bình chứa áp suất cao.

## 4.2 Điều kiện làm việc

Khi tán đinh có thể tán nóng hoặc tán nguội.

### 4.2.1 Tán nóng

Dùng khi đinh tán bằng thép có đường kính $d>10$ mm. Đinh được nung nóng cục bộ đến khoảng 1000–1100 °C rồi dùng búa hoặc đột để tán. Khi nguội, đinh co lại theo chiều dọc và chiều ngang:

- **Co dọc** tạo lực xiết lớn, ép chặt các tấm ghép. Nhờ đó giữa hai tấm sinh ra lực ma sát lớn, giữ cho hai tấm không trượt lên nhau khi chịu tải trọng ngang.
- **Co ngang** tạo khe hở giữa lỗ và thân đinh, làm các tấm có xu hướng trượt lên nhau khi chịu tải trọng ngang.

Gọi $F_{ms}$ là lực ma sát giữa hai tấm:

- Nếu $P\le F_{ms}$: các tấm không trượt, mối ghép đảm bảo chắc và chắc kín.
- Nếu $P>F_{ms}$: các tấm trượt lên nhau một khoảng bằng khe hở giữa lỗ và thân đinh; lúc này thân đinh bị cắt và dập.

### 4.2.2 Tán nguội

Dùng khi đinh tán bằng thép có $d<10$ mm hoặc đinh bằng kim loại màu. Giữa lỗ và thân đinh không có khe hở, lực ma sát giữa các tấm nhỏ vì không có lực xiết. Khi chịu tải trọng ngang, bản thân đinh làm việc ngay để truyền tải từ tấm này sang tấm kia, nên thân đinh bị cắt và dập.

## 4.3 Vật liệu chế tạo đinh tán

Vật liệu làm đinh tán phải **dẻo** để dễ tán, và phải **giống hoặc gần giống** vật liệu tấm ghép để tránh ăn mòn điện hóa. Đinh thường làm bằng thép ít hoặc vừa carbon như CT2, CT3, 10, 15. Mối ghép tải nhỏ hoặc tấm ghép bằng kim loại màu thì đinh thường làm bằng nhôm hoặc đồng.

## 4.4 Các dạng hỏng và phương pháp tính

Mối ghép hỏng do thân đinh hoặc tấm ghép không đủ bền (hình 4.3):

- a) Cắt thân đinh tán.
- b) Kéo đứt tấm giữa hai đinh kế tiếp nhau.
- c) Dập bề mặt tấm ghép tiếp xúc với đinh.
- d) Tấm ghép bị cắt đứt ở vùng mép.

[4.3] Các dạng hỏng của mối ghép đinh tán

## 4.5 Tính toán mối ghép chắc

### 4.5.1 Mối ghép 1 hàng đinh

Khảo sát mối ghép đơn giản nhất (hình 4.4): ghép chồng, một mặt cắt, một hàng đinh, chịu tải trọng ngang qua trọng tâm hai đinh.

[4.4] Mối ghép chồng một hàng đinh

| Ký hiệu | Ý nghĩa | Đơn vị |
| $P$ | tải trọng tác dụng lên mối ghép | N |
| $P_n$ | tải trọng tác dụng lên mỗi đinh | N |
| $n$ | số đinh tán trên mối ghép | – |
| $i$ | số mặt bị cắt của mỗi đinh | – |
| $\delta$, $b$ | bề dày, bề rộng tấm ghép | mm |
| $d$ | đường kính đinh tán | mm |
| $t$ | bước đinh tán | mm |
| $e$ | khoảng cách từ mép tấm đến tâm lỗ đinh | mm |
| $[\tau_c]$ | ứng suất cắt cho phép của đinh | N/mm² |
| $[\sigma_d]$ | ứng suất dập cho phép giữa đinh và tấm | N/mm² |
| $[\sigma_k]$ | ứng suất kéo cho phép của tấm | N/mm² |
| $[\tau_c^t]$ | ứng suất cắt cho phép của tấm | N/mm² |

Khi chịu tải trọng ngang $P$ qua trọng tâm nhóm đinh, đinh có thể bị cắt, bề mặt tiếp xúc giữa lỗ và thân đinh có thể bị dập; tấm có thể bị kéo đứt qua tâm các đinh (1–1) và bị cắt ở mép (2–2). Đinh và tấm phải đủ bền theo các điều kiện sau.

#### a) Đinh tán

Điều kiện bền cắt:

$$\tau_c=\frac{4P}{n\,i\,\pi d^2}\le[\tau_c]\tag{4.1}$$

Điều kiện bền dập:

$$\sigma_d=\frac{P}{n\,d\,\delta}\le[\sigma_d]\tag{4.2}$$

#### b) Tấm ghép

Để tấm không bị kéo đứt qua tâm các đinh:

$$\sigma_k=\frac{P}{n(t-d)\delta}=\frac{P}{(b-nd)\delta}\le[\sigma_k]\tag{4.3}$$

Để tấm không bị cắt đứt ở mép:

$$\tau_c^t=\frac{P}{2n\left(e-\frac{d}{2}\right)\delta}=\frac{P}{n(2e-d)\delta}\le[\tau_c^t]\tag{4.4}$$

**Bảng 4.1.** Ứng suất cho phép của mối ghép đinh tán (N/mm²)

| Ứng suất | Cách gia công lỗ | Thép CT0, CT2 | Thép CT3 |
| $[\tau_c]$ | Khoan | 140 | 140 |
| $[\tau_c]$ | Đột | 100 | 100 |
| $[\sigma_d]$ | Khoan | 280 | 320 |
| $[\sigma_d]$ | Đột | 240 | 280 |
| $[\sigma_k]$ | Khoan hoặc đột | 140 | 160 |
| $[\tau_c^t]$ | Khoan hoặc đột | 90 | 100 |

### 4.5.2 Mối ghép nhiều hàng đinh

Xét mối ghép ở hình 4.5 chịu tải trọng ngang qua trọng tâm nhóm đinh. Tấm chính dày $\delta$, mỗi tấm đệm dày $\delta_1$.

[4.5a] Mối ghép giáp mối có hai tấm đệm, mỗi bên 6 đinh

[4.5b] Hình chiếu của mối ghép giáp mối nhiều hàng đinh

::note Tấm chính hay tấm đệm yếu hơn?
Các công thức (4.7)–(4.9) dùng bề dày $\delta$ của tấm chính. Nếu $\delta>2\delta_1$ thì hai tấm đệm mỏng hơn tấm chính, phải kiểm tra thêm tấm đệm ở mặt cắt 3–3: bề dày $2\delta_1$, chịu toàn bộ lực $P$.
::

Đinh hỏng giống mối ghép 1 hàng. Tấm không bị cắt mép nữa, chỉ còn khả năng bị kéo đứt ở các mặt cắt 1–1, 2–2, 3–3 qua tâm các đinh. Diện tích và tải trọng tại mỗi mặt cắt $j$–$j$ khác nhau:

$$A_k^{j-j}=\left(b-n^{j-j}\,d\right)\delta\tag{4.5}$$

$$P_k^{j-j}=P-\frac{m}{n}P\tag{4.6}$$

Trong đó $n^{j-j}$ là số đinh trên mặt cắt $j$–$j$; $m$ là tổng số đinh nằm trước mặt cắt đó, đếm từ phía có lực kéo.

Điều kiện bền kéo ở từng mặt cắt của hình 4.5:

$$\sigma_k^{1-1}=\frac{P}{(b-d)\delta}\le[\sigma_k]\tag{4.7}$$

$$\sigma_k^{2-2}=\frac{5P}{6(b-2d)\delta}\le[\sigma_k]\tag{4.8}$$

$$\sigma_k^{3-3}=\frac{P}{2(b-3d)\delta}\le[\sigma_k]\tag{4.9}$$

::vd Ví dụ 4.1
Kiểm tra bền mối ghép chịu tải trọng ngang như hình 4.6. Đinh và tấm bằng thép CT3, lỗ khoan, $d=20$ mm, $\delta=12$ mm, $b=300$ mm, $P=320$ kN. Cho $[\sigma_d]=320$, $[\tau_c]=140$, $[\sigma_k]=160\ \mathrm{N/mm^2}$.

[4.6] Mối ghép chồng của ví dụ 4.1

**Cách làm.** Mối ghép chỉ bền khi cả đinh và tấm cùng bền, nên kiểm tra lần lượt. Có $n=7$ đinh, ghép chồng nên $i=1$.

**1. Bền dập của đinh**

$$\sigma_d=\frac{P}{n\,d\,\delta}=\frac{320000}{7\cdot 20\cdot 12}=190{,}5\ \mathrm{N/mm^2}<320$$

Đạt điều kiện dập.

**2. Bền cắt của đinh**

$$\tau_c=\frac{4P}{n\,i\,\pi d^2}=\frac{4\cdot 320000}{7\cdot 1\cdot\pi\cdot 20^2}=145{,}5\ \mathrm{N/mm^2}>140$$

**Không đạt** điều kiện cắt.

**3. Bền kéo của tấm, mặt cắt 1–1** (2 đinh, chưa có đinh nào phía trước)

$$\sigma_k^{1-1}=\frac{320000}{(300-2\cdot 20)\cdot 12}=102{,}6\ \mathrm{N/mm^2}<160$$

**4. Bền kéo của tấm, mặt cắt 2–2** (3 đinh, 2 đinh phía trước đã nhận bớt 2/7 lực)

$$\sigma_k^{2-2}=\frac{5\cdot 320000}{7\,(300-3\cdot 20)\cdot 12}=79{,}4\ \mathrm{N/mm^2}<160$$

**Kết luận.** Tấm đủ bền nhưng đinh bị cắt quá mức cho phép, nên mối ghép **không đủ bền**. Cần tăng số đinh hoặc đường kính đinh rồi kiểm tra lại.
::

## 4.6 Câu hỏi ôn tập

1. Các ưu, nhược điểm của mối ghép đinh tán và phạm vi sử dụng?
2. Trình bày các dạng đinh tán chủ yếu. Phân loại mối ghép đinh tán.
3. Đinh tán và tấm ghép có các dạng hỏng nào?
4. Có thể ghép các tấm thép bằng đinh tán đồng, hoặc ghép các tấm đồng bằng đinh tán nhôm được không? Tại sao?
`,

    bai: (() => {
      const d1 = Math.sqrt(4 * 250000 / (5 * 2 * PI * 60)), k = 1000;
      return [
        { ten: "Bài tập 4.1", loai: "Thiết kế mối ghép giáp mối", hinh: "4.7", de: "Mối ghép có $b=200$ mm, chịu lực kéo $P=250000$ N qua trọng tâm nhóm đinh. Đinh và tấm cùng loại thép: $[\\tau_c]=60$, $[\\sigma_d]=100$, $[\\sigma_k]=70\\ \\mathrm{N/mm^2}$. Mỗi bên có 5 đinh, có hai tấm đệm.",
          cau: [
            ["Đường kính đinh nhỏ nhất theo bền cắt", "mm", d1, 2, "Lực truyền qua 5 đinh ở một bên. Hai tấm đệm kẹp hai phía nên mỗi đinh có $i=2$ mặt bị cắt.", "d\\ge\\sqrt{\\frac{4P}{n\\,i\\,\\pi[\\tau_c]}}=\\sqrt{\\frac{4\\cdot 250000}{5\\cdot 2\\cdot\\pi\\cdot 60}}\\approx 23{,}033\\ \\mathrm{mm}\\;\\Rightarrow\\;d=24\\ \\mathrm{mm}", [[d1 * Math.SQRT2, "Có hai tấm đệm nên mỗi đinh bị cắt ở 2 mặt: i = 2."], [d1 / Math.SQRT2, "Chỉ 5 đinh ở một bên truyền lực P, không phải 10."]], [[24, "Đúng, 24 mm là trị số chọn. Tính ra tối thiểu 23,033 mm, làm tròn lên theo dãy đường kính đinh."]], .01, { gh: "min" }],
            ["Bề dày tấm nhỏ nhất theo bền kéo (dùng $d=24$ mm)", "mm", 250000 / (152 * 70), 1, "Xét hai mặt cắt. Mặt 1–1 có 2 lỗ, chịu cả $P$. Mặt 2–2 có 3 lỗ nhưng chỉ còn $\\frac35P$. Mặt 1–1 cần dày hơn nên lấy nó.", "\\delta\\ge\\frac{P}{(b-2d)[\\sigma_k]}=\\frac{250000}{(200-48)\\cdot 70}\\approx 23{,}496\\ \\mathrm{mm}\\;\\Rightarrow\\;\\delta=24\\ \\mathrm{mm}", [[250000 * .6 / (128 * 70), "Đây là mặt cắt 2–2. Mặt 1–1 cần bề dày lớn hơn."], [250000 / (200 * 70), "Em quên trừ các lỗ đinh."]], [[24, "Đúng, 24 mm là trị số chọn. Tính ra tối thiểu 23,496 mm, làm tròn lên."]], .01, { gh: "min" }],
            ["Ứng suất dập với $d=24$, $\\delta=24$ mm", "N/mm²", 250000 / (5 * 24 * 24), 1, "Tấm giữa dày $\\delta$; hai tấm đệm cộng lại cũng dày $\\delta$.", "\\sigma_d=\\frac{P}{n\\,d\\,\\delta}=\\frac{250000}{5\\cdot 24\\cdot 24}\\approx 86{,}81\\ \\mathrm{N/mm^2}", [[250000 / (10 * 24 * 24), "Chỉ có 5 đinh ở một bên truyền lực P."]]]
          ], ket: "$86{,}8<[\\sigma_d]=100\\ \\mathrm{N/mm^2}$: thỏa điều kiện bền dập." },
        { ten: "Bài tập 4.2", loai: "Tính ứng suất", hinh: "4.8", de: "Mối ghép chồng có 10 đinh, $d=15$ mm, $\\delta_1=8$ mm, $\\delta_2=10$ mm, $b=200$ mm, $P=270$ kN.",
          cau: [
            ["Ứng suất cắt $\\tau_c$ của đinh", "N/mm²", 270000 / (10 * dtC(15)), 1, "Ghép chồng nên mỗi đinh có một mặt bị cắt, $i=1$.", "\\tau_c=\\frac{4\\cdot 270000}{10\\cdot 1\\cdot\\pi\\cdot 15^2}=152{,}8\\ \\mathrm{N/mm^2}", [[270 / (10 * dtC(15)), "Em quên đổi kN ra N."], [270000 / (20 * dtC(15)), "Ghép chồng chỉ có một mặt cắt: i = 1."]]],
            ["Ứng suất dập lớn nhất $\\sigma_d$", "N/mm²", 225, 1, "Cùng một lực ép vào hai tấm, tấm mỏng chịu ứng suất lớn hơn. Dùng $\\delta_1=8$ mm.", "\\sigma_d=\\frac{270000}{10\\cdot 15\\cdot 8}=225\\ \\mathrm{N/mm^2}", [[180, "Em dùng tấm dày 10 mm. Tấm mỏng 8 mm mới nguy hiểm."], [100, "Em cộng hai bề dày. Mỗi tấm chịu dập riêng."]]],
            ["Ứng suất kéo tấm trên ở mặt cắt 1–1", "N/mm²", 270000 / (155 * 8), 1, "Mặt cắt 1–1 có 3 lỗ, tấm trên chịu cả lực $P$.", "\\sigma_k^{1-1}=\\frac{270000}{(200-3\\cdot 15)\\cdot 8}=217{,}7\\ \\mathrm{N/mm^2}", [[270000 / 1600, "Em quên trừ 3 lỗ đinh."]]],
            ["Ứng suất kéo tấm trên ở mặt cắt 2–2", "N/mm²", 168.75, 1, "Ba đinh phía trước đã nhận $\\frac{3}{10}P$, còn lại $\\frac{7}{10}P$. Mặt này có 4 lỗ.", "\\sigma_k^{2-2}=\\frac{7}{10}\\cdot\\frac{270000}{(200-4\\cdot 15)\\cdot 8}=168{,}75\\ \\mathrm{N/mm^2}", [[270000 / 1120, "3 đinh phía trước đã nhận bớt lực: chỉ còn 7/10 P."]]]
          ], ket: "Mặt cắt 1–1 nguy hiểm hơn mặt cắt 2–2 dù ít lỗ hơn, vì nó chịu toàn bộ lực $P$." },
        { ten: "Bài tập 4.3", loai: "Xác định tải trọng cho phép", hinh: "4.9", de: "Mối ghép chồng có 9 đinh, $d=12$ mm, $\\delta=8$ mm, $b=180$ mm. $[\\sigma_d]=100$, $[\\tau_c]=60$, $[\\sigma_k]=70\\ \\mathrm{N/mm^2}$. Tính lực kéo lớn nhất theo từng điều kiện.",
          cau: [
            ["$P$ theo bền cắt", "kN", 9 * dtC(12) * 60 / k, 2, "Đi ngược công thức (4.1) để tìm $P$.", "P\\le n\\,i\\,\\frac{\\pi d^2}{4}[\\tau_c]=9\\cdot 1\\cdot\\frac{\\pi\\cdot 12^2}{4}\\cdot 60=61070\\ \\mathrm{N}=61{,}07\\ \\mathrm{kN}", [[9 * dtC(12) * 60, "Số đúng nhưng đang là N; ô này cần kN."]]],
            ["$P$ theo bền dập", "kN", 86.4, 2, "Đi ngược công thức (4.2).", "P\\le n\\,d\\,\\delta[\\sigma_d]=9\\cdot 12\\cdot 8\\cdot 100=86400\\ \\mathrm{N}=86{,}4\\ \\mathrm{kN}", [[86400, "Số đúng nhưng đang là N; ô này cần kN."]]],
            ["$P$ theo bền kéo, mặt cắt 1–1", "kN", 87.36, 2, "Mặt 1–1 có 2 lỗ, chịu cả $P$.", "P\\le(b-2d)\\delta[\\sigma_k]=(180-24)\\cdot 8\\cdot 70=87{,}36\\ \\mathrm{kN}", [[87360, "Số đúng nhưng đang là N; ô này cần kN."]]],
            ["$P$ theo bền kéo, mặt cắt 2–2", "kN", 86.4, 2, "Mặt 2–2 có 5 lỗ và chịu $\\frac79P$ (2 đinh phía trước đã nhận bớt).", "P\\le\\frac97(180-5\\cdot 12)\\cdot 8\\cdot 70=86{,}4\\ \\mathrm{kN}", [[67.2, "Mặt 2–2 chỉ chịu 7/9 P, nên P cho phép lớn hơn: nhân 9/7."]]]
          ], ket: "Mối ghép bền khi mọi điều kiện cùng đạt, nên lấy số nhỏ nhất: $P\\le 61{,}07$ kN." }
      ];
    })(),

    tn: `
? Tán nóng được áp dụng trong trường hợp nào sau đây?
- Lực ma sát giữa các tấm ghép nhỏ | Tán nóng tạo ma sát lớn; ma sát nhỏ là đặc điểm của tán nguội.
- Đường kính đinh tán $d<10$ mm | Đinh nhỏ hơn 10 mm thì tán nguội.
- Đinh tán làm bằng kim loại màu | Kim loại màu thì tán nguội.
+ Tất cả đều sai | Tán nóng dùng cho đinh thép có $d>10$ mm, cả ba câu trên đều nói về tán nguội.
? Mối ghép đinh tán ngày càng ít dùng nhưng vẫn tồn tại do có ưu điểm nào?
- Dễ kiểm tra chất lượng mối ghép | Đúng nhưng chưa đủ.
- Chịu được tải trọng va đập lặp lại | Đúng nhưng chưa đủ.
- Mối ghép chắc chắn, ổn định | Đúng nhưng chưa đủ.
+ Tất cả đều đúng | Cả ba đều là ưu điểm nêu trong giáo trình.
? Dạng đinh tán nào được sử dụng phổ biến nhất?
+ Mũ chỏm cầu | Mũ chỏm cầu dễ tán, giữ chắc.
- Mũ chìm | Chỉ dùng khi cần bề mặt phẳng.
- Mũ côn | Ít dùng hơn mũ chỏm cầu.
- Mũ chữ nhật | Ít dùng hơn mũ chỏm cầu.
? Yêu cầu đối với vật liệu chế tạo đinh tán?
- Tính giòn | Vật liệu giòn sẽ nứt khi tán.
- Tính dẻo | Đúng nhưng chưa đủ.
- Giống hoặc gần giống vật liệu của tấm ghép | Đúng nhưng chưa đủ.
+ b và c đều đúng | Dẻo để dễ tán, giống tấm ghép để tránh ăn mòn điện hóa.
? Để tránh ăn mòn hóa học, phải chọn vật liệu đinh tán thế nào?
- Cùng vật liệu với chi tiết ghép | Đúng nhưng chưa đủ.
- Khác vật liệu với chi tiết ghép | Hai kim loại khác nhau tiếp xúc sẽ ăn mòn điện hóa.
- Khác vật liệu nhưng phải xử lý vấn đề ăn mòn điện hóa | Đúng nhưng chưa đủ.
+ a và c đều đúng | Tốt nhất là cùng vật liệu; nếu khác thì phải xử lý chống ăn mòn.
? Đinh được tán vào lỗ tấm ghép bằng phương pháp nào?
- Tán nguội | Đúng nhưng chưa đủ.
- Tán nóng | Đúng nhưng chưa đủ.
- Ép | Ép không tạo ra mũ tán.
+ a và b đều đúng | Đinh nhỏ tán nguội, đinh thép trên 10 mm tán nóng.
? Mối ghép đinh tán ít được sử dụng do đâu?
- Tốn nhiều kim loại | Đúng nhưng chưa đủ.
- Khó chế tạo | Đúng nhưng chưa đủ.
- Giá thành cao | Đúng nhưng chưa đủ.
+ Tất cả đều đúng | Vì ba lý do này mà mối ghép hàn thay dần đinh tán.
`,

    tra: {
      ct: String.raw`
Bền cắt đinh | \tau_c=\frac{4P}{n\,i\,\pi d^2}\le[\tau_c] | P: N, d: mm → N/mm²
Bền dập | \sigma_d=\frac{P}{n\,d\,\delta}\le[\sigma_d] | P: N; d, δ: mm → N/mm²
Bền kéo tấm, 1 hàng | \sigma_k=\frac{P}{(b-nd)\delta}\le[\sigma_k] | P: N; b, d, δ: mm → N/mm²
Bền kéo tấm, mặt cắt j–j | \sigma_k^{j-j}=\frac{P\left(1-\frac{m}{n}\right)}{(b-n^{j-j}d)\delta}\le[\sigma_k] | m: số đinh đứng trước mặt cắt
Cắt mép tấm | \tau_c^t=\frac{P}{n(2e-d)\delta}\le[\tau_c^t] | P: N; e, d, δ: mm → N/mm²
Đường kính đinh | d\ge\sqrt{\frac{4P}{n\,i\,\pi[\tau_c]}} | mm, làm tròn lên`,
      them: `### Ứng suất cho phép (N/mm²)

| Ứng suất | CT0, CT2 | CT3 | Ghi chú |
| $[\\tau_c]$ | 140 (100) | 140 (100) | trong ngoặc: lỗ đột |
| $[\\sigma_d]$ | 280 (240) | 320 (280) | trong ngoặc: lỗ đột |
| $[\\sigma_k]$ | 140 | 160 | khoan hoặc đột |
| $[\\tau_c^t]$ | 90 | 100 | khoan hoặc đột |`,
      loi: `
Quên số mặt cắt i | Ghép chồng i = 1. Ghép giáp mối hai tấm đệm i = 2.
Đếm cả hai bên của mối giáp mối | Lực P chỉ truyền qua số đinh ở một bên mối nối.
Dùng tấm dày khi tính dập | Hai tấm khác bề dày thì tấm mỏng bị dập trước.
Quên trừ lỗ khi tính kéo | Bề rộng còn lại là b − n·d, với n là số lỗ trên mặt cắt đang xét.
Mặt cắt 2–2 vẫn lấy cả P | Các đinh đứng trước đã nhận bớt lực. Chỉ còn P·(1 − m/n).
Chưa đổi kN ra N | 1 kN = 1000 N. Ra ứng suất cỡ 0,1 là quên đổi.`
    }
  });
}
