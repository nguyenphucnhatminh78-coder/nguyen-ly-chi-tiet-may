/* Chương 5. Mối ghép hàn */
"use strict";
{
  const { soTex: s } = Web;
  // "=" khi số hiển thị đúng bằng giá trị thật, "≈" khi đã làm tròn
  const bs = (x, d = 2) => (Math.abs(Math.round(x * 10 ** d) / 10 ** d - x) < 1e-9 * Math.max(1, Math.abs(x)) ? "=" : "\\approx ") + s(x, d);
  const hai = m => ` marker-start="url(#${m.id}phu)" marker-end="url(#${m.id}phu)"`, KT = { w: 1, s: "#64748B" };
  // Chiều dài hàn dọc nhỏ nhất của mối hàn hỗn hợp (2 đường dọc + 1 đường ngang) theo (5.10): giải bằng chia đôi
  const ldMin = (P, M, b, k, T) => { const f = l => P / (k * (2 * l + b)) + M / (k * (l * b + b * b / 6)); if (f(0) <= T) return 0; let a = 0, c = 1e6; for (let i = 0; i < 200; i++) { const g = (a + c) / 2; if (f(g) > T) a = g; else c = g; } return c; };
  const A = (f, alt) => ["hinh/c5/" + f + ".webp", 640, 427, 330, alt], B = (f, alt) => ["hinh/c5/" + f + ".webp", 640, 440, 330, alt];
  const uon = (x0, x1, y, V, m) => V.L(`M${x0} ${y + 30}Q${x0 - 22} ${y + 8} ${x0 + 4} ${y - 8}`, { s: V.M.luc, w: 2.4, m: m.luc }) + V.L(`M${x1} ${y + 30}Q${x1 + 22} ${y + 8} ${x1 - 4} ${y - 8}`, { s: V.M.luc, w: 2.4, m: m.luc }) + V.T(x0 - 26, y + 2, "Mᵤ", { c: V.M.luc, b: 1 }) + V.T(x1 + 26, y + 2, "Mᵤ", { c: V.M.luc, b: 1 });
  const keo = (x0, y0, x1, y1, V, m) => V.L(`M${x0} ${y0}h-42`, { s: V.M.luc, w: 2.8, m: m.luc }) + V.L(`M${x1} ${y1}h42`, { s: V.M.luc, w: 2.8, m: m.luc }) + V.T(x0 - 26, y0 + 18, "P", { c: V.M.luc, b: 1 }) + V.T(x1 + 26, y1 + 18, "P", { c: V.M.luc, b: 1 });
  const MH = "#f08a2c";
  const vay = (x, y, w, h, V, doc) => { let r = V.R(x, y, w, h, { f: MH }), n = Math.round((doc ? h : w) / 8); for (let i = 1; i < n; i++) r += doc ? V.L(`M${x} ${y + i * h / n - 2}q${w / 2} 5 ${w} 0`, { w: .9 }) : V.L(`M${x + i * w / n - 2} ${y}q5 ${h / 2} 0 ${h}`, { w: .9 }); return r; };
  const giap = V => V.khung(430, 270, "Mối hàn giáp mối chịu kéo và uốn", m => {
    const { R, L, T, dan } = V;
    return R(80, 50, 132, 24, { f: m.gach }) + R(218, 50, 132, 24, { f: m.gachx }) + L("M206 50C206 40 224 40 224 50L219 74C219 80 211 80 211 74Z", { f: MH }) + keo(76, 62, 354, 62, V, m) + uon(74, 356, 14, V, m)
      + L("M300 30V48M300 94V76", { ...KT, m: hai(m) }) + T(310, 42, "δ", { i: 1 })
      + L("M80 130H350Q342 155 350 185T350 240H80Q88 215 80 185T80 130Z", { f: "#d3e2fa" }) + vay(207, 130, 16, 110, V, 1) + L("M120 130V240", { ...KT, m: hai(m) }) + T(130, 190, "b", { i: 1 });
  });
  const ngang = V => V.khung(430, 290, "Mối hàn chồng ngang, hai đường hàn vuông góc với lực", m => {
    const { R, L, T } = V;
    return R(80, 62, 190, 24, { f: m.gach }) + R(170, 38, 190, 24, { f: m.gachx }) + L("M170 38V62H146Z", { f: MH }) + L("M270 62V86L294 62Z", { f: MH }) + keo(76, 74, 364, 50, V, m)
      + L("M268 60L291 83", { s: V.M.dan, w: 2, d: "4 3" }) + T(262, 56, "n", { c: V.M.dan, i: 1 }) + T(300, 94, "n", { c: V.M.dan, i: 1 }) + T(116, 56, "δ", { i: 1 }) + L("M104 44V61M104 104V87", { ...KT, m: hai(m) })
      + L("M80 150H360Q352 175 360 205T360 260H80Q88 235 80 205T80 150Z", { f: "#d3e2fa" }) + vay(148, 150, 20, 110, V, 1) + vay(270, 150, 20, 110, V, 1) + L("M168 178H270", { ...KT, m: hai(m) }) + T(219, 172, "l_d > 4δ".replace("_d", ""), { i: 1 }) + L("M116 150V260", { ...KT, m: hai(m) }) + T(126, 210, "lₙ", { a: "start", i: 1 }) + uon(74, 366, 124, V, m);
  });
  const hop = (V, coD) => V.khung(430, 300, coD ? "Mối hàn hỗn hợp: hai đường dọc và một đường ngang" : "Mối hàn chồng dọc: hai đường hàn song song với lực", m => {
    const { R, L, T } = V;
    return R(80, 62, 190, 24, { f: m.gach }) + R(170, 38, 190, 24, { f: m.gachx }) + (coD ? L("M170 38V62H146Z", { f: MH }) : "") + keo(76, 74, 364, 50, V, m) + T(322, 32, "δ", { i: 1 }) + L("M310 20V37M310 80V63", { ...KT, m: hai(m) })
      + R(80, 140, 200, 140, { f: "#e6ebf4" }) + R(170, 162, 190, 96, { f: "#d3e2fa" }) + vay(170, 144, 110, 18, V) + vay(170, 258, 110, 18, V) + (coD ? vay(152, 162, 18, 96, V, 1) : "") + L("M170 212H280", { ...KT, m: hai(m) }) + T(226, 206, V.sub("l", "d"), { i: 1 }) + L("M322 162V258", { ...KT, m: hai(m) }) + T(332, 214, V.sub("l", "n"), { a: "start", i: 1 }) + uon(74, 366, 122, V, m);
  });
  const TC = 96;

  Chuong({
    so: 5, ten: "Mối ghép hàn", hoi: "Tiết diện tính toán của đường hàn nằm ở đâu?",
    hinh: {
      "5.1": A("ho-quang", "Thợ hàn hồ quang bằng que hàn"), "5.2": A("khi", "Hàn ống đồng bằng ngọn lửa khí"), "5.3": A("tig", "Hàn TIG"), "5.4": A("mig", "Hàn MIG/MAG"),
      "5.5": ["hinh/c5/diem.webp", 592, 395, 330, "Máy hàn điểm ép hai tấm thép"], "5.6": A("ma-sat", "Hai chi tiết quay ép vào nhau, chỗ tiếp xúc nóng đỏ"), "5.7": A("chac", "Mối hàn chắc ở chân cột thép"), "5.8": A("kin", "Hàn kín đường ống"),
      "5.9": B("chong", "Hàn chồng, dựng 3D"), "5.10": B("giap", "Hàn giáp mối, dựng 3D"), "5.11": B("chuT", "Hàn góc chữ T, dựng 3D"), "5.12": B("chuL", "Hàn góc chữ L, dựng 3D"),
      "5.13": giap, "5.14": V => hop(V, 0), "5.15": ngang, "5.16": V => hop(V, 1),
      "5.17": V => V.khung(430, 230, "Mặt cắt mối hàn góc: tiết diện nguy hiểm n–n là đường phân giác", m => {
        const { R, L, T } = V;
        return R(50, 140, 330, 60, { f: m.gach }) + R(50, 60, 190, 80, { f: m.gachx }) + L("M240 60L320 140H240Z", { f: MH }) + L("M234 146L286 94", { s: V.M.dan, w: 3 }) + T(222, 158, "n", { c: V.M.dan, b: 1 }) + T(296, 92, "n", { c: V.M.dan, b: 1 }) + L("M224 60V140", { ...KT, m: hai(m) }) + T(212, 105, "δ", { i: 1 }) + L("M240 132H320", { ...KT, m: hai(m) }) + T(330, 136, "δ", { i: 1, a: "start" }) + V.nhan(255, 125, 345, 100, "k = 0,7δ", "start", { c: V.M.dan });
      }),
      "bon": V => V.khung(420, 310, "Bốn mối ghép hàn a, b, c, d", m => [["chuT", 0, 0, "a"], ["chong", 210, 0, "b"], ["chuL", 0, 155, "c"], ["giap", 210, 155, "d"]].map(([f, x, y, t]) => V.anh(`hinh/c5/${f}.webp`, x, y, 205, 141) + V.T(x + 16, y + 20, t + ".", { b: 1 })).join("")),
      "bon2": V => V.khung(420, 310, "Bốn mối ghép a, b, c, d", m => [["hinh/c4/h5.webp", 0, 0, "a"], ["hinh/c5/chong.webp", 210, 0, "b"], ["hinh/chuong/c6.webp", 0, 155, "c"], ["hinh/chuong/c7.webp", 210, 155, "d"]].map(([f, x, y, t]) => V.anh(f, x + 14, y, 185, 141) + V.T(x + 10, y + 20, t + ".", { b: 1 })).join(""))
    },

    hoc: {
      ten: "Mối hàn",
      so: { P: ["$P$, lực kéo", "kN", 20, 500, 5, 200], de: ["$\\delta$, bề dày tấm", "mm", 4, 20, 1, 10], b: ["$b=l_n$, bề rộng", "mm", 60, 300, 10, 150], ld: ["$l_d$, chiều dài hàn dọc", "mm", 40, 300, 10, 120], M: ["$M_u$, mômen uốn", "kN·m", 0, 6, .1, 1] },
      tinh: v => { const P = v.P * 1e3, M = v.M * 1e6, k = .7 * v.de; return { k, sk: P / (v.b * v.de), su: 6 * M / (v.b * v.de ** 2), td: P / (2 * k * v.ld), tn: P / (2 * k * v.b), hP: P / (k * (2 * v.ld + v.b)), hM: M / (k * (v.ld * v.b + v.b * v.b / 6)) }; },
      ve(v, r, b, t, V) {
        const { R, L, T, M } = V;
        if (b === 0) return V.khung(360, 230, "Kim loại nóng chảy nối liền hai tấm", m => R(30, 110, 145, 46, { f: m.thep }) + R(185, 110, 145, 46, { f: m.thep }) + L("M160 110Q180 88 200 110L188 156Q180 164 172 156Z", { f: MH }) + L("M226 24L188 88", { s: "#8a5a2b", w: 11 }) + L("M226 24L186 91", { s: "#c9ced6", w: 5 }) + L("M186 91L180 104", { s: "#7ab6ff", w: 6 }) + V.C(182, 100, 13, { f: "#bfe0ff", s: "none", o: .7 }) + V.nhan(208, 54, 262, 48, "que hàn") + V.nhan(184, 98, 262, 82, "hồ quang") + V.nhan(180, 140, 120, 196, "vũng kim loại nóng chảy", "middle"), { tuDo: 1 });
        if (b === 2) return V.khung(360, 230, "Mặt cắt mối hàn góc", m => { const d = v.de * 5, x = 150, y = 170; return R(20, y, 320, Math.min(50, d), { f: m.gach }) + R(20, y - d, x - 20, d, { f: m.gachx }) + L(`M${x} ${y - d}L${x + d} ${y}H${x}Z`, { f: MH }) + L(`M${x - 4} ${y + 4}L${x + d / 2} ${y - d / 2}`, { s: M.dan, w: 4 }) + T(x + d / 2 + 10, y - d / 2 - 6, "k = 0,7δ", { c: M.dan, a: "start", b: 1 }) + L(`M${x - 14} ${y - d}V${y}`, { ...KT, m: hai(m) }) + T(x - 26, y - d / 2 + 4, "δ", { i: 1 }); }, { tuDo: 1 });
        const hong = b === 1 ? r.sk > 160 : b === 3 ? r.td > TC : b === 4 ? r.tn > TC : r.hP + r.hM > TC, mau = hong ? "#f28b8b" : MH, H = v.b * .5, y0 = 100, ld = v.ld * .5, x0 = 180 - ld / 2, x1 = 180 + ld / 2, dy = Math.max(5, v.de * .9), w = Math.max(5, v.de * .8);
        const vl = (x, y, a, h) => R(x, y, a, h, { f: mau, w: 1.2 });
        return V.khung(360, Math.max(200, y0 + H + 34), "Mối hàn nhìn cạnh và nhìn từ trên", m => {
          const mui = (y, y2) => L(`M46 ${y}H12`, { s: M.luc, w: 3, m: m.luc }) + L(`M314 ${y2}H348`, { s: M.luc, w: 3, m: m.luc });
          let g = "";
          if (b === 1) g = R(50, 40, 126, dy, { f: m.thep }) + R(184, 40, 126, dy, { f: m.thep }) + vl(175, 37, 10, dy + 6) + mui(40 + dy / 2, 40 + dy / 2) + R(50, y0, 260, H, { f: "#cfe0fb" }) + vl(174, y0, 12, H) + mui(y0 + H / 2, y0 + H / 2) + L(`M80 ${y0}V${y0 + H}`, { ...KT, m: hai(m) }) + T(92, y0 + H / 2 + 4, "b", { i: 1 });
          else {
            const doc_ = b === 3 || b === 5, ng = b === 4 || b === 5, to = b === 3 || b === 5 ? 14 : 0;
            g = R(50, 40, x1 - 50, dy, { f: m.thep }) + R(x0, 40 - dy, 310 - x0, dy, { f: m.xanh }) + (ng ? L(`M${x0} ${40 - dy}V40h${-dy}Z`, { f: mau }) : "") + (b === 4 ? L(`M${x1} 40V${40 + dy}L${x1 + dy} 40Z`, { f: mau }) : "") + mui(40 + dy / 2, 40 - dy / 2)
              + R(50, y0 - to, x1 - 50, H + 2 * to, { f: "#e1e6ef" }) + R(x0, y0, 310 - x0, H, { f: "#cfe0fb" }) + (doc_ ? vl(x0, y0 - w, ld, w) + vl(x0, y0 + H, ld, w) : "") + (ng ? vl(x0 - w, y0, w, H) : "") + (b === 4 ? vl(x1, y0, w, H) : "") + mui(y0 + H / 2, y0 + H / 2)
              + (doc_ ? L(`M${x0} ${y0 + H + 22}H${x1}`, { ...KT, m: hai(m) }) + T(x1 + 8, y0 + H + 26, V.sub("l", "d"), { a: "start", i: 1 }) : "") + (ng ? L(`M296 ${y0}V${y0 + H}`, { ...KT, m: hai(m) }) + T(284, y0 + H / 2 + 4, "lₙ", { i: 1 }) : "");
          }
          return g + (hong ? T(180, 15, "vượt ứng suất cho phép", { c: M.luc, b: 1 }) : "");
        }, { tuDo: 1 });
      },
      buoc: [
        { ten: "Hàn là gì?", keo: [], bai: `**Hàn** là làm nóng chỗ nối cho kim loại chảy hoặc dẻo ra rồi dính liền thành một khối. Muốn tháo phải cắt, nên đây là mối ghép **không tháo được**.

- **Hàn nóng chảy:** kim loại chảy ra và tự hòa vào nhau, không cần ép. Ví dụ hàn hồ quang, hàn khí, TIG, MIG.
- **Hàn nóng dẻo:** nung cho dẻo rồi **ép** lại. Ví dụ hàn điểm (lõi có nóng chảy nhưng vẫn phải ép), hàn ma sát.`,
          hoi: ["Vỏ xe ô tô được ghép bằng máy kẹp hai tấm tôn, cho dòng điện chạy qua rồi ép. Đó là loại hàn nào?", ["Hàn nóng chảy", 0, "Giáo trình xếp các cách hàn có lực ép, như hàn điểm, vào nhóm nóng dẻo."], ["Hàn nóng dẻo (hàn điểm)", 1, "Đúng. Giáo trình xếp hàn điểm vào nhóm hàn nóng dẻo vì phải có lực ép để hai tấm dính lại."]], so: () => ["\\text{Không cần đinh, không cần khoan lỗ.}"] },
        { ten: "Hàn giáp mối", keo: ["P", "de", "b"], bai: `Hai tấm đặt đối đầu nhau, đường hàn lấp kín khe giữa. Lực kéo đi thẳng qua đường hàn nên mối hàn chịu **kéo** như chính tấm thép.

Tiết diện tính toán là $b\\cdot\\delta$ (dùng nguyên bề dày, không nhân 0,7):

$$\\sigma_k=\\frac{P}{b\\,\\delta}\\le[\\sigma_k]$$

Ở đây lấy $[\\sigma_k]=160\\ \\mathrm{N/mm^2}$ (thép CT3), là trị số của thép tấm, ứng với hàn tự động hoặc que hàn tốt. Hàn tay que thường lấy thấp hơn.`,
          hoi: ["Cùng lực kéo, tấm dày gấp đôi thì ứng suất kéo thế nào?", ["Giảm một nửa", 1, "Đúng. $\\delta$ ở mẫu số, bậc một."], ["Giảm 4 lần", 0, "Chỉ khi uốn thì $\\delta$ mới có bình phương."], ["Không đổi", 0, "Tiết diện lớn hơn thì ứng suất nhỏ đi."]],
          so: (v, r) => ({ ct: [`\\sigma_k=\\frac{${v.P * 1000}}{${v.b}\\cdot ${v.de}}${bs(r.sk, 1)}\\ \\mathrm{N/mm^2}`], xau: r.sk > 160, loi: r.sk > 160 ? "$\\sigma_k>[\\sigma_k]=160\\ \\mathrm{N/mm^2}$: không thỏa điều kiện bền kéo." : "$\\sigma_k\\le[\\sigma_k]=160\\ \\mathrm{N/mm^2}$: thỏa điều kiện bền kéo." }) },
        { ten: "Tiết diện tính toán 0,7δ", keo: ["de"], bai: `Khi hàn chồng, đường hàn góc có mặt cắt gần đúng là **tam giác vuông cân**, cạnh lấy bằng bề dày tấm $\\delta$. Tiết diện tính toán n–n là chỗ hẹp nhất, nằm trên đường phân giác kẻ từ góc vuông:

$$k=\\delta\\cos 45^\\circ\\approx 0{,}7\\,\\delta$$

Trên tiết diện n–n ta coi mối hàn chịu **cắt**. Vì vậy các công thức hàn chồng đều có $0{,}7\\delta$ và dùng $[\\tau_c]$. Nếu cạnh mối hàn khác $\\delta$ thì thay $\\delta$ bằng cạnh thật của mối hàn.`,
          hoi: ["Tấm dày 10 mm, hàn chồng, cạnh mối hàn bằng bề dày tấm. Chiều dày tính toán của đường hàn là bao nhiêu?", ["10 mm", 0, "Đó là cạnh của tam giác, không phải chỗ hẹp nhất."], ["7 mm", 1, "Đúng. 0,7 · 10 = 7 mm."], ["14 mm", 0, "Đó gần bằng cạnh huyền của tam giác."]], so: (v, r) => [`k=0{,}7\\cdot ${v.de}${bs(r.k, 1)}\\ \\mathrm{mm}`] },
        { ten: "Hàn dọc", keo: ["P", "ld", "de"], bai: `**Hàn dọc** (hàn cạnh): đường hàn **song song** với lực. Thường có 2 đường ở hai bên, nên tiết diện chịu cắt là $2\\cdot 0{,}7\\delta\\cdot l_d$:

$$\\tau_c=\\frac{P}{2\\cdot 0{,}7\\,\\delta\\,l_d}\\le[\\tau_c]$$

Ở đây lấy $[\\tau_c]=0{,}6\\cdot160=96\\ \\mathrm{N/mm^2}$ (hàn tay). Ứng suất phân bố không đều theo chiều dài, nên giáo trình hạn chế $l_d\\le 50\\delta$.`,
          hoi: ["Mối hàn dọc không thỏa điều kiện bền cắt. Cách sửa dễ nhất?", ["Hàn dài hơn", 1, "Đúng. Tăng $l_d$ thì $\\tau_c$ giảm theo, miễn là không quá $50\\delta$."], ["Mài mỏng đường hàn", 0, "Đường hàn mỏng hơn thì tiết diện tính toán nhỏ đi, ứng suất tăng."]],
          so: (v, r) => { const dai = v.ld > 50 * v.de; return { ct: [`\\tau_c=\\frac{${v.P * 1000}}{2\\cdot 0{,}7\\cdot ${v.de}\\cdot ${v.ld}}${bs(r.td, 1)}\\ \\mathrm{N/mm^2}`], xau: r.td > TC || dai, loi: (r.td > TC ? "$\\tau_c>[\\tau_c]=96\\ \\mathrm{N/mm^2}$: không thỏa điều kiện bền cắt." : "$\\tau_c\\le[\\tau_c]=96\\ \\mathrm{N/mm^2}$: thỏa điều kiện bền cắt.") + (dai ? ` Nhưng $l_d=${v.ld}>50\\delta=${50 * v.de}$ mm: vượt giới hạn của giáo trình, ứng suất phân bố rất không đều nên công thức không còn tin cậy.` : "") }; } },
        { ten: "Hàn ngang", keo: ["P", "b", "de"], bai: `**Hàn ngang** (hàn đầu): đường hàn **vuông góc** với lực. Cũng có 2 đường, ở hai đầu chỗ chồng:

$$\\tau_c=\\frac{P}{2\\cdot 0{,}7\\,\\delta\\,l_n}\\le[\\tau_c]$$

Chiều dài $l_n$ không thể dài hơn bề rộng tấm $b$. Đây là hạn chế của hàn ngang.`,
          hoi: ["Hàn ngang hết bề rộng tấm mà vẫn chưa thỏa điều kiện bền. Nên làm gì?", ["Hàn thêm hai đường dọc", 1, "Đúng. Đó là mối hàn hỗn hợp, học ở bước sau."], ["Hàn ngang dài hơn bề rộng tấm", 0, "Không có chỗ để hàn: tấm chỉ rộng bằng $b$."]],
          so: (v, r) => ({ ct: [`\\tau_c=\\frac{${v.P * 1000}}{2\\cdot 0{,}7\\cdot ${v.de}\\cdot ${v.b}}${bs(r.tn, 1)}\\ \\mathrm{N/mm^2}`], xau: r.tn > TC, loi: r.tn > TC ? "$\\tau_c>[\\tau_c]=96\\ \\mathrm{N/mm^2}$: không thỏa điều kiện bền cắt." : "$\\tau_c\\le[\\tau_c]=96\\ \\mathrm{N/mm^2}$: thỏa điều kiện bền cắt." }) },
        { ten: "Hàn hỗn hợp", keo: ["P", "M", "ld", "b", "de"], bai: `Kết hợp 2 đường dọc và 1 đường ngang thì tổng chiều dài hàn là $2l_d+l_n$. Có thêm mômen uốn $M_u$ thì cộng hai phần ứng suất:

$$\\tau_c=\\frac{P}{0{,}7\\delta(2l_d+l_n)}+\\frac{M_u}{0{,}7\\delta\\left(l_d l_n+\\frac{l_n^2}{6}\\right)}\\le[\\tau_c]$$

Dòng cuối cho chiều dài hàn dọc **nhỏ nhất** $l_{d,\\min}$ để thỏa điều kiện trên. Khi thiết kế phải chọn $l_d\\ge l_{d,\\min}$ (làm tròn lên).`,
          hoi: ["Chỉ có lực kéo. $l_n=100$, hai đường dọc mỗi đường 150 mm. Tổng chiều dài hàn?", ["250 mm", 0, "Có hai đường dọc, phải tính cả hai."], ["400 mm", 1, "Đúng. 2 · 150 + 100 = 400 mm."]],
          so: (v, r) => { const x = r.hP + r.hM, lm = ldMin(v.P * 1e3, v.M * 1e6, v.b, r.k, TC), dai = v.ld > 50 * v.de, k = Web.duSo({ P: [r.hP, 1], M: [r.hM, 1], x: [x, 1] }, [["x", q => q.P + q.M]]); return { ct: [`\\tau_P${bs(r.hP, k.P)},\\quad \\tau_M${bs(r.hM, k.M)},\\quad \\tau_c=\\tau_P+\\tau_M${bs(x, k.x)}\\ \\mathrm{N/mm^2}`, lm > 0 ? `l_{d,\\min}${bs(lm, 1)}\\ \\mathrm{mm}` : `\\text{Chỉ đường hàn ngang đã thỏa: }l_{d,\\min}=0`], xau: x > TC || dai, loi: (x > TC ? "$\\tau_c>[\\tau_c]=96\\ \\mathrm{N/mm^2}$: không thỏa điều kiện bền. Có thể tăng $l_d$ đến ít nhất $l_{d,\\min}$." : "$\\tau_c\\le[\\tau_c]=96\\ \\mathrm{N/mm^2}$: thỏa điều kiện bền.") + (dai ? ` Nhưng $l_d>50\\delta=${50 * v.de}$ mm: vượt giới hạn của giáo trình.` : lm > 50 * v.de ? ` Lưu ý: $l_{d,\\min}>50\\delta$, nên tăng $\\delta$ hoặc $l_n$.` : "") }; } }
      ]
    },
    gt: String.raw`
## 5.1 Khái niệm chung

### 5.1.1 Định nghĩa và phân loại

#### a) Định nghĩa

Hàn là quá trình ghép hai hoặc nhiều tấm (thường là kim loại hoặc nhựa nhiệt dẻo) bằng nhiệt, áp suất hoặc cả hai để làm nóng chảy và kết dính chúng lại với nhau.

**Mối ghép hàn là mối ghép cố định không tháo được.**

#### b) Phân loại

**Theo hình thức công nghệ** chia làm 2 nhóm chính:

- **Hàn ở trạng thái nóng chảy:** nung kim loại đến trạng thái nóng chảy để chúng tự liên kết với nhau, không cần lực ép. Ví dụ: hàn hồ quang điện, hàn khí (<span class="no-tex">O₂–C₂H₂</span>), MIG, TIG.

[5.1] Hàn hồ quang
[5.2] Hàn khí <span class="no-tex">O₂–C₂H₂</span>

[5.3] Hàn TIG (điện cực không nóng chảy + khí argon/heli)
[5.4] Hàn MIG/MAG (điện cực nóng chảy + khí argon, heli hoặc <span class="no-tex">CO₂</span>)

- **Hàn ở trạng thái nóng dẻo:** nung kim loại đến trạng thái nóng dẻo, sau đó dùng lực ép cho chúng liên kết với nhau. Ví dụ: hàn điểm, hàn ma sát.

[5.5] Hàn điểm
[5.6] Hàn ma sát

**Theo công dụng** chia làm hàn chắc và hàn kín.

[5.7] Hàn chắc
[5.8] Hàn kín

**Theo hình dáng mối ghép** chia làm 3 trường hợp: hàn chồng, hàn giáp mối (giáp mí) và hàn góc.

[5.9] Hàn chồng
[5.10] Hàn giáp mối

[5.11] Hàn góc T
[5.12] Hàn góc L

### 5.1.2 Ưu và khuyết điểm

#### a) Ưu điểm

- Kết cấu hàn nhẹ hơn mối ghép đinh tán: giảm được khoảng 15 ÷ 30% kim loại so với đinh tán, tiết kiệm khoảng 30 ÷ 50% so với đúc.
- Đảm bảo sức bền đều, vật liệu được sử dụng hợp lý.
- Có thể phục hồi một phần chi tiết bị mòn hoặc bị gãy.

#### b) Khuyết điểm

- Khó kiểm tra khuyết tật bên trong nếu không có thiết bị chuyên dùng.
- Chất lượng phụ thuộc tay nghề của công nhân. Hiện nay máy hàn tự động có thể khắc phục phần nào, nên mối ghép hàn được dùng rất rộng rãi trong chế tạo máy, đóng tàu, sản xuất nồi hơi, công trình xây dựng…

## 5.2 Vật liệu và ứng suất cho phép

### 5.2.1 Vật liệu

Hàn được dùng cho nhiều loại vật liệu: thép thông thường, thép không gỉ, nhôm, magiê, niken, đồng và các hợp kim đặc biệt. Mỗi phương pháp như hàn que, hàn MIG, hàn TIG, hàn laser hợp với một số vật liệu, với kỹ thuật và vật liệu hỗ trợ khác nhau.

### 5.2.2 Ứng suất cho phép

Ứng suất cho phép của mối hàn phụ thuộc nhiều yếu tố:

- Tính chất của vật liệu làm que hàn.
- Phương pháp hàn.
- Tính chất của tải trọng tác dụng lên mối ghép.
- Trình độ và kỹ thuật hàn.

## 5.3 Tính toán mối ghép hàn

Tính toán nhằm bảo đảm ứng suất lớn nhất trong mối hàn nhỏ hơn ứng suất cho phép. Có 2 cách:

- **Thiết kế kết cấu:** căn cứ tải trọng, vật liệu que hàn và vật liệu hàn để xác định chiều dài mối hàn, từ đó thiết kế kết cấu.
- **Kiểm tra ứng suất:** căn cứ kết cấu, kích thước mối hàn, vật liệu và tải trọng để kiểm tra ứng suất.

### 5.3.1 Mối hàn giáp mối

[5.13] Mối hàn giáp mối

Mối hàn chịu kéo:

$$\sigma_k=\frac{P}{F}=\frac{P}{\delta\,b}\le[\sigma_k]\tag{5.1}$$

**Ghi chú của web:** bản in ghi $\sigma_k=\frac{M_u}{W_u}=\frac{P}{\delta.b}$; vế $\frac{M_u}{W_u}$ thuộc trường hợp chịu uốn (5.2) nên web bỏ, thay bằng $\frac{P}{F}$.

Mối hàn chịu uốn:

$$\sigma_u=\frac{M_u}{W_u}=\frac{6M_u}{b\,\delta^2}\le[\sigma_u]\tag{5.2}$$

Mối hàn chịu kéo và uốn đồng thời:

$$\sigma_{td}=\sigma_k+\sigma_u=\frac{P}{\delta\,b}+\frac{6M_u}{b\,\delta^2}\le[\sigma_k]\tag{5.3}$$

### 5.3.2 Mối hàn chồng

Tùy phương của đường hàn so với phương của lực, mối hàn chồng chia làm 4 loại: hàn dọc (còn gọi hàn cạnh), hàn ngang (hàn đầu), hàn xiên và hàn hỗn hợp.

Mặt cắt đường hàn là tam giác vuông cân cạnh $\delta$. Tiết diện nguy hiểm n–n nằm trên đường phân giác của góc vuông (hình 5.17), bề dày tính toán $k=\delta\cos 45^\circ\approx 0{,}7\delta$.

::note Ghi chú của web: về ký hiệu
Bản in chỉ ghi $k=(\cos 45^\circ)\cdot\delta=0{,}7\delta$; câu tả mặt cắt tam giác vuông cân ở trên là web viết thêm để giải thích hệ số 0,7. Giáo trình lấy cạnh mối hàn bằng bề dày tấm $\delta$ và gọi chiều dày tính toán là $k=0{,}7\delta$. Nhiều tài liệu khác ký hiệu **cạnh** mối hàn là $k$ và chiều dày tính toán là $0{,}7k$. Hai cách viết cùng một ý: chiều dày tính toán bằng khoảng 0,7 lần cạnh mối hàn. Khi cạnh mối hàn nhỏ hơn $\delta$, dùng cạnh thật thay cho $\delta$.
::

[5.17] Tiết diện nguy hiểm của đường hàn góc

#### a) Mối hàn dọc

Đường hàn song song với phương của lực tác dụng.

[5.14] Mối hàn dọc

**Chịu kéo.** Ứng suất được tính theo ứng suất cắt trên tiết diện n–n. Ứng suất phân bố không đều dọc đường hàn nên thường hạn chế chiều dài $l_d\le 50\delta$.

$$\tau_c=\frac{P}{2F_c}=\frac{P}{2k\,l_d}=\frac{P}{2\cdot 0{,}7\,\delta\,l_d}\le[\tau_c]\tag{5.4}$$

**Chịu uốn.** Ứng suất cắt phân bố dọc hai đường hàn tạo thành ngẫu lực có cánh tay đòn $l_n$, cân bằng với mômen ngoại lực:

$$M_u=\tau_c F_d\,l_n\;\Rightarrow\;\tau_c=\frac{M_u}{0{,}7\,\delta\,l_d\,l_n}\le[\tau_c]\tag{5.5}$$

**Chịu kéo và uốn đồng thời:**

$$\tau_c=\frac{P}{2\cdot 0{,}7\,\delta\,l_d}+\frac{M_u}{0{,}7\,\delta\,l_d\,l_n}\le[\tau_c]\tag{5.6}$$

#### b) Mối hàn ngang

Đường hàn vuông góc với phương của lực tác dụng.

[5.15] Mối hàn ngang

**Chịu kéo.** Cũng tính theo ứng suất cắt trên tiết diện n–n:

$$\tau_c=\frac{P}{2k\,l_n}=\frac{P}{2\cdot 0{,}7\,\delta\,l_n}\le[\tau_c]\tag{5.7}$$

**Chịu uốn.** Ứng suất cắt phân bố giống ứng suất pháp trên mặt cắt ngang của dầm chịu uốn:

$$\tau_c=\frac{M_u}{W_u}=\frac{6M_u}{0{,}7\,\delta\,l_n^2}\le[\tau_c]\tag{5.8}$$

**Chịu kéo và uốn đồng thời:**

$$\tau_c=\frac{P}{2\cdot 0{,}7\,\delta\,l_n}+\frac{6M_u}{0{,}7\,\delta\,l_n^2}\le[\tau_c]\tag{5.9}$$

**Ghi chú của web:** (5.7) tính lực kéo cho cả hai đường hàn ngang ($2\cdot 0{,}7\delta l_n$), còn (5.8), (5.9) tính phần uốn như chỉ có một đường hàn ($W_u=0{,}7\delta l_n^2/6$). Nếu cả hai đường hàn ở hình 5.15 cùng chịu mômen thì $W_u$ có thể lớn hơn, nên phần uốn của (5.8), (5.9) có thể đã thiên về an toàn; nên kiểm lại theo sơ đồ đặt tải cụ thể.

**Ghi chú của web:** bản in kể bốn loại mối hàn chồng nhưng chỉ trình bày hàn dọc và hàn ngang. Đoạn "Mối hàn xiên", mục c), công thức (5.10) và hình 5.16, 5.17 là phần web thêm, không có trong bản in.

**Mối hàn xiên.** Đường hàn nghiêng một góc so với phương lực. Trong tính toán gần đúng, mối hàn xiên chịu kéo cũng được tính theo cắt trên tiết diện $0{,}7\delta\cdot l_x$, với $l_x$ là chiều dài đường hàn xiên.

#### c) Mối hàn hỗn hợp

Dùng cả đường dọc và đường ngang (hình 5.16). Với hai đường dọc và một đường ngang, cộng khả năng chịu lực của từng phần:

[5.16] Mối hàn hỗn hợp

$$\tau_c=\frac{P}{0{,}7\,\delta(2l_d+l_n)}+\frac{M_u}{0{,}7\,\delta\left(l_d\,l_n+\frac{l_n^2}{6}\right)}\le[\tau_c]\tag{5.10}$$

## 5.4 Câu hỏi ôn tập

1. So sánh ưu và khuyết điểm của mối ghép hàn so với mối ghép đinh tán, từ đó nêu phạm vi sử dụng của chúng.
2. Các cách phân loại mối ghép hàn.
3. Kể các biện pháp khắc phục khi mối ghép hàn không đảm bảo bền.
4. Vật liệu thường dùng trong mối ghép hàn.

::note Ghi chú của web: chỗ web sửa so với bản in
- Mục 5.1.1 b, hình 5.10: bản in ghi "giáp mí" → web thống nhất "giáp mối" như mục 5.3.1 (lần đầu ghi "giáp mối (giáp mí)").
- Mục 5.1.2 b: bản in ghi "với máy hàn tự động, thì các khuyết điểm kể trên có thể được khắc phục" → web ghi "có thể khắc phục phần nào", vì máy hàn tự động không làm mất khó khăn kiểm tra khuyết tật bên trong.
- Công thức (5.2): bản in ghi $b.d^2$ → web ghi $b\,\delta^2$ (bề dày tấm là $\delta$, như (5.3)).
- Công thức (5.7): bản in ghi $2.0{,}7.d.l_n$ → web ghi $2\cdot 0{,}7\,\delta\,l_n$.
- Công thức (5.8): bản in ghi $\frac{M_u}{d.l_n^2/6}=\frac{6M_u}{0{,}7.d.l_n^2}$ (dùng $d$, vế giữa thiếu 0,7) → web ghi $\frac{6M_u}{0{,}7\,\delta\,l_n^2}$.
- Câu trắc nghiệm 1–3: bản in ghi tiêu chí "theo điều kiện làm việc", "theo trạng thái vật liệu hàn", "theo vị trí của tấm ghép hàn" → web ghi "theo công dụng", "theo hình thức công nghệ", "theo hình dáng mối ghép", cho khớp mục 5.1.1 b.
- Câu trắc nghiệm 12 và 13 của bản in giống hệt nhau ("Hãy lựa chọn mối hàn góc…", mỗi câu một đáp án) → web gộp thành một câu, đáp án "Hình a và hình c" (góc chữ T và chữ L).
::
`,

    bai: [
      { ten: "Bài tập 5.1", loai: "Lực kéo lớn nhất", hinh: "5.13", de: "Hai tấm thép CT3 tiết diện $b\\times\\delta=200\\times 12\\ \\mathrm{mm^2}$ nối bằng hàn giáp mối, chịu lực kéo $P$ (không có mômen uốn). $[\\sigma_k]=160\\ \\mathrm{N/mm^2}$. Tính lực kéo lớn nhất.",
        cau: [["Lực kéo lớn nhất $P$", "kN", 384, 1, "Hàn giáp mối chịu kéo nên dùng công thức (5.1), tiết diện là cả $b\\cdot\\delta$, không nhân 0,7.", "P\\le b\\,\\delta[\\sigma_k]=200\\cdot 12\\cdot 160=384\\,000\\ \\mathrm{N}=384\\ \\mathrm{kN}", [[384 * .7, "0,7 chỉ dùng cho hàn chồng. Hàn giáp mối dùng cả bề dày."], [384000, "Số đúng nhưng đang là N; ô này cần kN."]], [], .01, { gh: "max" }]],
        ket: "$P_{max}=384\\,000$ N $=384$ kN.<br><b>Ghi chú của web:</b> bản in ghi $P=384\\cdot 10^6$ N; đúng là $200\\cdot 12\\cdot 160=384\\cdot 10^3$ N." },
      { ten: "Bài tập 5.2", loai: "Mối hàn hỗn hợp chịu kéo và uốn", hinh: "5.16", de: "Mối hàn gồm hai đường dọc $l_d=180$ mm và một đường ngang $l_n=200$ mm. Tấm thép CT3 dày $\\delta=10$ mm, $P=336$ kN, $M_u=2{,}88$ kN·m, $[\\tau_c]=96\\ \\mathrm{N/mm^2}$. Kiểm tra bền.<br>**Ghi chú của web:** đề trên web khác bản in. Bản in cho $P=336\\cdot 10^2$ N, $M_u=288\\cdot 10^3$ N·m, $\\delta=10$ mm, thép CT3 $\\sigma_k=160\\ \\mathrm{N/mm^2}$ và yêu cầu xác định $l_d$, $l_n$ (không có đáp số). Web cho sẵn $l_d$, $l_n$ để bài có một đáp số, đổi số liệu tải ($M_u$ của bản in có vẻ in sai đơn vị, quá lớn với tấm dày 10 mm) và lấy $[\\tau_c]=0{,}6\\cdot 160=96\\ \\mathrm{N/mm^2}$.",
        cau: [
          ["Ứng suất do lực kéo", "N/mm²", 336000 / (7 * 560), 1, "Lực kéo chia cho toàn bộ chiều dài hàn $2l_d+l_n=560$ mm.", "\\tau_P=\\frac{P}{0{,}7\\delta(2l_d+l_n)}=\\frac{336\\,000}{0{,}7\\cdot 10\\cdot 560}\\approx 85{,}71\\ \\mathrm{N/mm^2}", [[336000 / (7 * 380), "Có hai đường dọc: 2·180 + 200 = 560 mm."], [60, "Em quên nhân 0,7: đường hàn góc được tính trên tiết diện dày 0,7δ."]]],
          ["Ứng suất do mômen uốn", "N/mm²", 2.88e6 / (7 * (36000 + 40000 / 6)), 2, "Đổi $2{,}88$ kN·m $=2{,}88\\cdot 10^6$ N·mm. Hai đường dọc tạo ngẫu lực với cánh tay đòn $l_n$, đường ngang chịu uốn như dầm.", "\\tau_M=\\frac{2\\,880\\,000}{0{,}7\\cdot 10\\left(180\\cdot 200+\\frac{200^2}{6}\\right)}\\approx 9{,}64\\ \\mathrm{N/mm^2}", [[2.88e6 / (7 * 36000), "Em quên phần đường hàn ngang: cộng thêm lₙ²/6."]]],
          ["Ứng suất tổng", "N/mm²", 336000 / (7 * 560) + 2.88e6 / (7 * (36000 + 40000 / 6)), 1, "Kéo và uốn xảy ra đồng thời nên cộng lại.", "\\tau_c=\\tau_P+\\tau_M\\approx 85{,}71+9{,}64\\approx 95{,}36\\ \\mathrm{N/mm^2}\\le 96"]
        ], ket: "$\\tau_c\\approx 95{,}4<[\\tau_c]=96\\ \\mathrm{N/mm^2}$: thỏa điều kiện bền; ứng suất đạt khoảng 99% giá trị cho phép." },
      { ten: "Bài tập 5.3", loai: "Kiểm tra mối hàn ngang", hinh: "5.15", de: "Hai tấm thép CT2 tiết diện $b\\times\\delta=200\\times 10$ mm hàn chồng bằng hai đường hàn ngang, hàn tay, que hàn Э42, chỉ chịu lực kéo $P=300$ kN. Thép CT2 có $[\\sigma_k]=140\\ \\mathrm{N/mm^2}$; hàn tay que Э42 lấy $[\\tau_c]=0{,}6[\\sigma_k]$.<br>**Ghi chú của web:** đề trên web khác bản in. Bản in không cho ứng suất cho phép và chỉ yêu cầu kiểm tra an toàn; web thêm $[\\sigma_k]=140\\ \\mathrm{N/mm^2}$ (CT2), quy ước $[\\tau_c]=0{,}6[\\sigma_k]$ và câu 3 (hàn thêm hai đường dọc).",
        cau: [
          ["Ứng suất cắt cho phép $[\\tau_c]$", "N/mm²", 84, 1, "Ứng suất cắt cho phép của mối hàn tay nhỏ hơn ứng suất kéo cho phép của thép tấm, nên nhân hệ số 0,6.", "[\\tau_c]=0{,}6\\cdot 140=84\\ \\mathrm{N/mm^2}"],
          ["Ứng suất cắt trong mối hàn", "N/mm²", 300000 / 2800, 1, "Hai đường hàn, mỗi đường dài bằng bề rộng tấm: $l_n=b=200$ mm.", "\\tau_c=\\frac{300\\,000}{2\\cdot 0{,}7\\cdot 10\\cdot 200}\\approx 107{,}1\\ \\mathrm{N/mm^2}", [[300000 / 1400, "Hình có hai đường hàn, phải chia cho 2."], [75, "Em quên nhân 0,7 cho bề dày đường hàn."]]],
          ["Hàn thêm hai đường dọc: chiều dài nhỏ nhất mỗi đường $l_d$", "mm", (300000 / (7 * 84) - 400) / 2, 1, "Cộng khả năng chịu lực của mọi đường hàn như (5.10): tổng chiều dài $2l_n+2l_d$ phải đủ để $\\tau_c\\le[\\tau_c]$.", "2l_n+2l_d\\ge\\frac{P}{0{,}7\\delta[\\tau_c]}=\\frac{300\\,000}{0{,}7\\cdot 10\\cdot 84}\\approx 510{,}2\\;\\Rightarrow\\;l_d\\ge\\frac{510{,}2-400}{2}\\approx 55{,}1\\ \\mathrm{mm}\\;\\Rightarrow\\;l_d=60\\ \\mathrm{mm}", [[300000 / (7 * 84) / 2, "Hai đường ngang dài 2 · 200 = 400 mm đã chịu một phần lực. Trừ 400 trước rồi mới chia 2."], [(300000 / (7 * 84) - 200) / 2, "Có hai đường ngang: 2 · 200 = 400 mm."]], [[60, "Đúng, 60 mm là trị số chọn. Tính ra tối thiểu khoảng 55,1 mm, làm tròn lên."]], .01, { gh: "min" }]
        ], ket: "$107{,}1>84$: hai đường hàn ngang chưa thỏa điều kiện bền. Hàn thêm hai đường dọc, mỗi đường ít nhất 55,1 mm; chọn $l_d=60$ mm ($\\le 50\\delta=500$ mm)." }
    ],

    tn: `
? Theo công dụng, có các phương pháp hàn nào sau đây?
- Hàn ở trạng thái nóng chảy và hàn ở trạng thái nóng dẻo | Đây là phân loại theo hình thức công nghệ.
+ Hàn chắc và hàn kín | Hàn chắc để chịu lực, hàn kín để không rò rỉ.
- Hàn giáp mối, hàn chồng và hàn góc | Đây là phân loại theo hình dáng mối ghép.
- Hàn khô và hàn ướt | Giáo trình không phân loại theo cách này.
? Theo hình thức công nghệ (trạng thái kim loại khi hàn), có các phương pháp hàn nào sau đây?
+ Hàn ở trạng thái nóng chảy và hàn ở trạng thái nóng dẻo | Nhóm nóng chảy không cần lực ép; nhóm nóng dẻo phải có lực ép. Riêng hàn điểm, lõi mối hàn có nóng chảy; giáo trình xếp vào nhóm này vì dùng lực ép.
- Hàn chắc và hàn kín | Đây là phân loại theo công dụng.
- Hàn giáp mối, hàn chồng và hàn góc | Đây là phân loại theo hình dáng mối ghép.
- Hàn khô và hàn ướt | Giáo trình không phân loại theo cách này.
? Theo hình dáng mối ghép, có các phương pháp hàn nào sau đây?
- Hàn ở trạng thái nóng chảy và hàn ở trạng thái nóng dẻo | Đây là phân loại theo hình thức công nghệ.
- Hàn chắc và hàn kín | Đây là phân loại theo công dụng.
+ Hàn giáp mối, hàn chồng và hàn góc | Phân loại theo cách đặt hai tấm với nhau.
- Hàn khô và hàn ướt | Giáo trình không phân loại theo cách này.
? {5.1} Phương pháp hàn trên hình có tên gọi là gì?
+ Hàn hồ quang | Kìm kẹp que hàn, hồ quang cháy ở đầu que.
- Hàn gió đá | Hàn gió đá dùng mỏ đốt khí, không có que kẹp trong kìm điện.
- Hàn TIG | TIG dùng điện cực vonfram không chảy.
- Hàn MIG/MAG | MIG/MAG dùng súng đẩy dây hàn liên tục.
? {5.2} Phương pháp hàn trên hình có tên gọi là gì?
- Hàn hồ quang | Không có hồ quang điện, chỉ có ngọn lửa.
+ Hàn gió đá | Mỏ hàn phun ngọn lửa <span class="no-tex">O₂–C₂H₂</span>.
- Hàn TIG | TIG dùng hồ quang và khí bảo vệ, không có ngọn lửa.
- Hàn MIG/MAG | MIG/MAG dùng súng đẩy dây hàn.
? {5.3} Phương pháp hàn trên hình có tên gọi là gì?
- Hàn hồ quang | Không thấy que hàn thuốc bọc.
- Hàn gió đá | Không có ngọn lửa khí.
+ Hàn TIG | Một tay cầm mỏ có điện cực không chảy, tay kia đưa que phụ.
- Hàn MIG/MAG | MIG/MAG tự đẩy dây, không cần tay đưa que phụ.
? {5.4} Phương pháp hàn trên hình có tên gọi là gì?
- Hàn hồ quang | Không thấy que hàn thuốc bọc.
- Hàn gió đá | Không có ngọn lửa khí.
- Hàn TIG | TIG cần tay kia đưa que phụ.
+ Hàn MIG/MAG | Súng hàn tự đẩy dây ra, dây vừa dẫn điện vừa chảy.
? Mối ghép hàn có khuyết điểm nào?
- Không đảm bảo sức bền đều | Ngược lại, hàn đảm bảo sức bền đều.
- Khó tự động hóa | Ngược lại, hàn dễ tự động hóa.
+ Khó kiểm tra được khuyết tật | Khuyết tật nằm bên trong, cần thiết bị chuyên dùng.
- Tốn nhiều vật liệu | Ngược lại, hàn tiết kiệm 15 ÷ 30% so với đinh tán.
? Mối ghép hàn có ưu điểm nào?
- Phục hồi được các chi tiết bị hỏng (1) | Đúng nhưng chưa đủ.
- Ít tốn vật liệu (2) | Đúng nhưng chưa đủ.
- Dễ tự động hóa (3) | Đúng nhưng chưa đủ.
+ Cả (1), (2), (3) đều đúng | Cả ba đều là ưu điểm của mối ghép hàn.
? {bon} Hình nào là mối hàn giáp mối (giáp mí)?
- Hình a | Hai tấm vuông góc: hàn góc chữ T.
- Hình b | Hai tấm chồng lên nhau: hàn chồng.
- Hình c | Hai tấm vuông góc ở mép: hàn góc chữ L.
+ Hình d | Hai tấm nằm ngang bằng, đối đầu nhau.
? {bon} Hình nào là mối hàn chồng?
- Hình a | Hàn góc chữ T.
+ Hình b | Tấm này đặt chồng lên tấm kia.
- Hình c | Hàn góc chữ L.
- Hình d | Hàn giáp mối.
? {bon} Hình nào là mối hàn góc?
- Chỉ hình b | Hình b là hàn chồng.
- Chỉ hình d | Hình d là hàn giáp mối.
+ Hình a và hình c | Hai tấm vuông góc với nhau: chữ T và chữ L.
- Hình b và hình d | Hai hình này các tấm song song với nhau.
? Mối hàn thường thích hợp cho loại thép nào?
- Vừa cacbon | Đúng nhưng thiếu thép ít cacbon.
+ Ít và vừa cacbon | Càng ít cacbon càng dễ hàn, ít nứt.
- Cao cacbon | Nhiều cacbon thì mối hàn giòn, dễ nứt.
- Cao và vừa cacbon | Thép cao cacbon khó hàn.
? {bon2} Hình nào là mối ghép hàn?
- Hình a | Mối ghép đinh tán.
+ Hình b | Có đường hàn vảy cá ở mép tấm.
- Hình c | Mối ghép then.
- Hình d | Mối ghép ren.
`,

    tra: {
      ct: String.raw`
Giáp mối, kéo | \sigma_k=\frac{P}{b\,\delta}\le[\sigma_k] | P: N; b, δ: mm → N/mm²
Giáp mối, uốn | \sigma_u=\frac{6M_u}{b\,\delta^2}\le[\sigma_u] | Mᵤ: N·mm
Giáp mối, kéo + uốn | \sigma_{td}=\frac{P}{b\,\delta}+\frac{6M_u}{b\,\delta^2}\le[\sigma_k] | N/mm²
Hàn dọc, kéo | \tau_c=\frac{P}{2\cdot 0{,}7\,\delta\,l_d}\le[\tau_c] | hai đường hàn
Hàn dọc, uốn | \tau_c=\frac{M_u}{0{,}7\,\delta\,l_d\,l_n}\le[\tau_c] | lₙ: cánh tay đòn
Hàn ngang, kéo | \tau_c=\frac{P}{2\cdot 0{,}7\,\delta\,l_n}\le[\tau_c] | hai đường hàn
Hàn ngang, uốn | \tau_c=\frac{6M_u}{0{,}7\,\delta\,l_n^2}\le[\tau_c] | Mᵤ: N·mm
Hàn hỗn hợp | \tau_c=\frac{P}{0{,}7\delta(2l_d+l_n)}+\frac{M_u}{0{,}7\delta(l_dl_n+l_n^2/6)}\le[\tau_c] | 2 đường dọc, 1 đường ngang (web thêm)
Hàn xiên, kéo (gần đúng) | \tau_c=\frac{P}{0{,}7\,\delta\,l_x}\le[\tau_c] | lₓ: chiều dài đường hàn xiên (web thêm)
Giới hạn hàn dọc | l_d\le 50\,\delta | mm`,
      loi: `
Quên 0,7 khi hàn chồng | Đường hàn góc được tính trên tiết diện hẹp nhất n–n, dày khoảng 0,7δ.
Nhân 0,7 cho hàn giáp mối | Hàn giáp mối lấp đầy cả bề dày, dùng nguyên δ.
Quên số đường hàn | Hàn dọc và hàn ngang thường có 2 đường. Nhìn hình rồi đếm.
Lẫn lộn dọc và ngang | Dọc: đường hàn song song với lực. Ngang: vuông góc với lực.
Dùng [σ] cho hàn chồng | Hàn chồng tính theo cắt nên so với [τ].
Mômen chưa đổi đơn vị | 1 kN·m = 1 000 000 N·mm.
Làm tròn chiều dài hàn xuống | Chiều dài tính được là giới hạn dưới: chọn trị số lớn hơn hoặc bằng.`
    }
  });
}
