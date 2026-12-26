/* Chương 6. Mối ghép then và trục then */
"use strict";
{
  const { soTex: s } = Web, PI = Math.PI;
  // "=" khi số hiển thị đúng bằng giá trị thật, "≈" khi đã làm tròn
  const bs = (x, d = 2) => (Math.abs(Math.round(x * 10 ** d) / 10 ** d - x) < 1e-9 * Math.max(1, Math.abs(x)) ? "=" : "\\approx ") + s(x, d);
  const hai = m => ` marker-start="url(#${m.id}phu)" marker-end="url(#${m.id}phu)"`, KT = { w: 1, s: "#64748B" }, dp = (V, d) => V.L(d, KT);
  // Bảng 6.1: trục đến d ≤ …: b, h, t1, t2
  const THEN = [[8, 2, 2, 1.2, 1], [10, 3, 3, 1.8, 1.4], [12, 4, 4, 2.5, 1.8], [17, 5, 5, 3, 2.3], [22, 6, 6, 3.5, 2.8], [30, 8, 7, 4, 3.3], [38, 10, 8, 5, 3.3], [44, 12, 8, 5, 3.3], [50, 14, 9, 5.5, 3.8], [58, 16, 10, 6, 4.3], [65, 18, 11, 7, 4.4], [75, 20, 12, 7.5, 4.9], [85, 22, 14, 9, 5.4], [95, 25, 14, 9, 5.4], [110, 28, 16, 10, 6.4]];
  const DAI = [6, 8, 10, 12, 14, 18, 20, 22, 25, 28, 32, 36, 40, 45, 50, 56, 63, 70, 80, 90, 100, 110, 125, 140, 160, 180, 200];
  // Nền trắng dưới chữ (viền trắng vẽ trước chữ) cho nhãn nằm trên mặt gạch
  const nen = t => t.replace(/<text /g, '<text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" ');
  const an3 = (f, x) => ["hinh/c6/" + f + ".webp", 640, 460, 340, x];
  // Mặt cắt ngang trục, then, mayơ. o: {R, xoay (độ), mayo, mau, kieu}
  const cat = (V, m, cx, cy, R, o = {}) => {
    const { L, C, G, R: H } = V, b = o.b || R * .3, h = o.h || b, t1 = o.t1 || h * .6, y0 = -R + t1 * 1 - h, Ro = o.Ro || R * 1.75;
    return G(cx, cy, o.xoay || 0) + (o.mayo === 0 ? "" : C(0, 0, Ro, { f: o.dac ? "#d3e2fa" : m.gach })) + C(0, 0, R, { f: o.dac ? "#e3e7ee" : m.gachx }) + H(-b / 2, y0, b, h, { f: m.vang, w: 2 }) + (o.them || "") + "</g>";
  };
  const hoa = (Z, r, R, w, V) => { let d = ""; for (let i = 0; i < Z; i++) { const c = 2 * PI * i / Z - PI / 2, a = Math.asin(w / 2 / r), A = Math.asin(w / 2 / R), g = 2 * PI / Z, p = (q, t) => `${(q * Math.cos(t)).toFixed(1)} ${(q * Math.sin(t)).toFixed(1)}`; d += (i ? "L" : "M") + p(R, c - A) + `A${R} ${R} 0 0 1 ${p(R, c + A)}L${p(r, c + a)}A${r} ${r} 0 0 1 ${p(r, c + g - a)}`; } return d + "Z"; };
  const bang2 = V => THEN.map((q, i) => `| ${i ? "trên " + THEN[i - 1][0] + " đến " : "6 đến "}${q[0]} | ${q.slice(1).map(x => String(x).replace(".", ",")).join(" | ")} |`).join("\n");
  const k_ = (V, m) => V.khung(420, 380, "Mặt cắt mối ghép then bằng và các kích thước", m => {
    const { L, T, R, M, truc, dan } = V;
    return cat(V, m, 190, 220, 90, { b: 44, h: 48, t1: 28, Ro: 140, them: R(-22, -117, 44, 7, { f: "#fff", w: 1.4 }) }) + truc("M190 66V374M36 220H344") + dp(V, "M168 172V52M212 172V52") + L("M168 60H212", { ...KT, m: hai(m) }) + T(190, 50, "b", { i: 1, b: 1 }) + dp(V, "M214 110H398M214 158H398") + L("M390 110V158", { ...KT, m: hai(m) }) + T(400, 139, "h", { i: 1, b: 1, a: "start" }) + dp(V, "M192 130H330") + L("M322 130V158", { ...KT, m: hai(m) }) + T(330, 149, "t₁", { a: "start", i: 1 }) + dp(V, "M214 103H306") + L("M296 103V130", { ...KT, m: hai(m) }) + T(304, 122, "t₂", { a: "start", i: 1 }) + L("M126 284L254 156", { ...KT, m: hai(m) }) + T(236, 192, "d", { i: 1, b: 1 }) + nen(T(215, 282, "trục")) + nen(T(109, 301, "mayơ"));
  });

  Chuong({
    so: 6, ten: "Mối ghép then và trục then", hoi: "Trục quay kéo bánh răng quay theo bằng gì?",
    hinh: {
      "6.1a": ["hinh/c6/n1.webp", 760, 480, 380, "Trục có rãnh then, then và bánh răng tách rời"], "6.1b": ["hinh/c6/n2.webp", 760, 480, 380, "Trục then nhiều răng và bánh răng có lỗ then hoa"],
      "6.2": an3("bang", "Mối ghép then bằng cắt một phần tư"), "6.3": ["hinh/c6/ba.webp", 1100, 440, 620, "Bánh răng, đĩa xích, bánh đai có rãnh then trong lỗ"],
      "6.4": k_,
      "6.5": V => V.khung(430, 230, "Kích thước then bằng: bề rộng b, chiều cao h, chiều dài l", m => { const { L, R, T, dan } = V; return R(40, 30, 190, 44, { f: m.vang }) + R(40, 120, 190, 48, { f: m.vang }) + L("M298 150H372A16 16 0 0 1 372 182H298A16 16 0 0 1 298 150Z", { f: m.vang }) + R(300, 30, 48, 44, { f: m.vang, r: 5 }) + dp(V, "M40 170V204M230 170V204M300 76V106M348 76V106M350 30H384M350 74H384") + L("M40 198H230", { ...KT, m: hai(m) }) + T(135, 216, "l", { i: 1, b: 1 }) + L("M300 100H348", { ...KT, m: hai(m) }) + T(324, 120, "b", { i: 1, b: 1 }) + L("M378 30V74", { ...KT, m: hai(m) }) + T(392, 57, "h", { i: 1, b: 1 }) + T(135, 20, "nhìn cạnh") + T(135, 150, "nhìn từ trên (đầu vuông)") + T(335, 206, "loại đầu tròn") + T(324, 20, "nhìn đầu"); }),
      "6.6": an3("bn", "Mối ghép then bán nguyệt cắt một phần tư"),
      "6.7": V => V.khung(430, 180, "Kích thước then bán nguyệt", m => { const { L, R, T, dan, truc } = V; return L("M60 40H240A92 92 0 0 1 60 40Z", { f: m.vang }) + truc("M150 26V126") + dp(V, "M60 40V20M240 40V20M244 40H284M150 113H284") + L("M60 24H240", { ...KT, m: hai(m) }) + T(150, 18, "l", { i: 1, b: 1 }) + L("M276 40V113", { ...KT, m: hai(m) }) + T(288, 80, "h", { i: 1, b: 1 }) + L("M150 42L95 108", { w: 1, m: m.ink }) + T(100, 82, "d₁/2", { i: 1 }) + R(340, 40, 34, 90, { f: m.vang }) + dp(V, "M340 134V158M374 134V158") + L("M340 152H374", { ...KT, m: hai(m) }) + T(357, 172, "b", { i: 1, b: 1 }); }),
      "6.8": an3("vat", "Mối ghép then vát có đầu"), "6.9": an3("ms", "Mối ghép then ma sát, trục không có rãnh"),
      "6.10": V => V.khung(430, 300, "Lực tác dụng lên then bằng", m => {
        const { L, T, C, M, R } = V; let r = cat(V, m, 160, 175, 80, { b: 44, h: 48, t1: 26, mayo: 0 });
        for (let i = 0; i < 4; i++) r += L(`M106 ${98 + i * 6}H136`, { s: M.luc, w: 1.6, m: m.luc }) + L(`M214 ${74 + i * 6}H184`, { s: M.phan, w: 1.6, m: m.phan });
        return r + T(92, 112, "P", { c: M.luc, b: 1 }) + T(226, 88, "P", { c: M.phan, b: 1 }) + L("M134 96H186", { s: M.dan, w: 3 }) + L("M250 175m-6 26A92 92 0 0 1 160 267A92 92 0 0 1 100 245", { s: M.luc, w: 2.6, m: m.luc }) + T(206, 278, V.sub("M", "z"), { c: M.luc, b: 1 }) + V.nhan(186, 97, 256, 40, "mặt chịu cắt b × l", "start", { c: M.dan }) + L("M290 190L380 150L410 168L320 208Z", { f: "#fde3c0", s: M.dan, w: 2 }) + L("M290 190V214L320 232L410 192V168L320 208L290 190M320 208V232", { f: "none" }) + L("M290 172V190M290 172L320 190L410 150L380 132ZM320 190V208M410 150V168", { d: "4 3", w: 1.2 }) + T(362, 222, "l", { i: 1 }) + T(298, 236, "b", { i: 1 });
      }),
      "6.11": V => V.khung(420, 290, "Áp lực trên then vát: ép ở mặt trên và mặt dưới", m => { const { L, T, M, R } = V; let r = cat(V, m, 210, 180, 86, { b: 70, h: 46, t1: 26, mayo: 0 }); for (let i = 0; i < 6; i++) r += L(`M${181 + i * 12} 40V70`, { s: M.phan, w: 1.8, m: m.phan }) + L(`M${181 + i * 12} 152V124`, { s: M.phan, w: 1.8, m: m.phan }); return r + V.nhan(241, 50, 290, 34, "mayơ ép xuống", "start", { c: M.phan }) + V.nhan(243, 146, 294, 160, "đáy rãnh ép lên", "start", { c: M.phan }); }),
      "6.12": an3("hoa", "Mối ghép trục then cắt một phần tư"),
      "6.13": V => V.khung(640, 230, "Ba dạng răng then hoa: tam giác, chữ nhật, thân khai", m => {
        const tam = (() => { let d = ""; for (let i = 0; i < 56; i++) { const t = PI * i / 28, r = i % 2 ? 54 : 66; d += (i ? "L" : "M") + (r * Math.sin(t)).toFixed(1) + " " + (-r * Math.cos(t)).toFixed(1); } return d + "Z"; })();
        const tk = V.rang(16, 8.2, { f: "none" }), G = V.G, C = V.C;
        return [[110, V.L(tam, { f: m.gachx }), "a) răng tam giác"], [320, V.L(hoa(6, 52, 66, 26), { f: m.gachx }), "b) răng chữ nhật"], [530, typeof tk === "string" && tk[0] === "M" ? V.L(tk, { f: m.gachx }) : tk, "c) răng thân khai"]].map(([x, h, t]) => G(x, 104) + C(0, 0, 90, { f: m.gach }) + h + "</g>" + V.T(x, 220, t)).join("");
      }),
      "6.14": V => V.khung(640, 240, "Ba cách định tâm: theo đường kính ngoài D, theo đường kính trong d, theo cạnh bên b", m => [[110, 66, 57, 70, 53, "a) theo D: khít ở vòng ngoài", "D"], [320, 71, 53, 66, 53, "b) theo d: khít ở vòng trong", "d"], [530, 71, 58, 66, 53, "c) theo b: khít ở hai cạnh", "b"]].map(([x, Rl, rl, , , t, k], i) => { const RT = 66, rt = 53; return V.G(x, 104) + V.C(0, 0, 90, { f: m.gach }) + V.L(hoa(6, rl, i ? 71 : 66, i === 2 ? 26 : 30), { f: "#fff" }) + V.L(hoa(6, rt, RT, 26), { f: m.gachx }) + (i === 0 ? V.C(0, 0, 66, { s: V.M.dan, w: 3, d: "14 55.1", f: "none" }).replace("<circle", '<circle transform="rotate(-96)"') : i === 1 ? V.C(0, 0, 53, { s: V.M.dan, w: 3, d: "26 29.5", f: "none" }).replace("<circle", '<circle transform="rotate(-74)"') : [...Array(6)].map((_, j) => V.L("M-13 -52V-65M13 -52V-65", { s: V.M.dan, w: 3 }).replace("<path", `<path transform="rotate(${j * 60})"`)).join("")) + "</g>" + V.T(x, 224, t); }).join("")),
      "bon": V => V.khung(420, 320, "Bốn mối ghép a, b, c, d", m => [["vat", 0, 0, "a"], ["bn", 210, 0, "b"], ["bang", 0, 160, "c"], ["hoa", 210, 160, "d"]].map(([f, x, y, t]) => V.anh(`hinh/c6/${f}.webp`, x + 4, y + 4, 202, 145) + V.T(x + 14, y + 18, t + ".", { b: 1 })).join("")),
      "bon2": V => V.khung(420, 310, "Bốn mối ghép a, b, c, d", m => [["hinh/c4/h5.webp", 0, 0, "a"], ["hinh/c5/chong.webp", 210, 0, "b"], ["hinh/c6/bang.webp", 0, 155, "c"], ["hinh/chuong/c7.webp", 210, 155, "d"]].map(([f, x, y, t]) => V.anh(f, x + 14, y, 185, 141) + V.T(x + 10, y + 20, t + ".", { b: 1 })).join(""))
    },

    hoc: {
      ten: "Mối ghép then bằng", dong: true,
      so: { N: ["$N$, công suất", "kW", 1, 40, .5, 8], n: ["$n$, tốc độ trục", "vòng/phút", 60, 1500, 10, 300], d: ["$d$, đường kính trục", "mm", 20, 100, 1, 45], l: ["$l$, chiều dài then (đầu vuông)", "mm", 0, DAI.length - 1, 1, 15, DAI], Z: ["$Z$, số răng trục then", "răng", 4, 10, 2, 8] },
      tinh: v => { const t = THEN.find(q => v.d <= q[0]), M = 9550000 * v.N / v.n, l = DAI[v.l], [, b, h, t1, t2] = t, P = 2 * M / v.d; return { b, h, t1, t2, M, l, P, tc: P / (b * l), sd: 2 * P / (h * l), lc: 2 * M / (b * v.d * 80), ld: 4 * M / (h * v.d * 100), D: 1.16 * v.d }; },
      ve(v, r, b, t, V) {
        const { L, C, T, M, G, R } = V, cx = 130, cy = 130, R0 = 62, k = R0 / (v.d / 2), a = t * 40 * Math.min(2, Math.max(.4, v.n / 400)) % 360;
        const hongC = r.tc > 80, hongD = r.sd > 100;
        return V.khung(360, 250, "Mặt cắt trục, then và bánh răng đang quay", m => {
          if (b === 5) { const w = 2 * PI * R0 / v.Z * .42; return G(cx, cy, a) + C(0, 0, 108, { f: "#d3e2fa" }) + L(hoa(v.Z, R0 - 4, R0 + 10, w), { f: "#e3e7ee" }) + [...Array(v.Z)].map((_, i) => L(`M${w / 2} ${-R0 + 3}V${-R0 - 9}`, { s: M.dan, w: 4 }).replace("<path", `<path transform="rotate(${i * 360 / v.Z})"`)).join("") + "</g>" + T(300, 90, v.Z + " răng", { b: 1 }) + T(300, 112, "cùng chịu lực"); }
          const bb = r.b * k, h = r.h * k, t1 = r.t1 * k, y = -R0 + t1 - h;
          const mau = b === 2 && hongC || b === 3 && hongD || b === 4 && (hongC || hongD);
          let g = G(cx, cy, a) + C(0, 0, 112, { f: "#d3e2fa" }) + C(0, 0, R0, { f: "#e3e7ee" }) + R(-bb / 2, y, bb, h, { f: mau ? "#f28b8b" : m.vang, w: 2 }) + C(0, -92, 4, { f: "#fff" }) + C(0, 40, 4, { f: "#fff" });
          if (b >= 1) g += L(`M${-bb / 2 - 26} ${-R0 + t1 / 2 + 1}H${-bb / 2 - 2}`, { s: M.luc, w: 3, m: m.luc }) + L(`M${bb / 2 + 26} ${y + (h - t1) / 2}H${bb / 2 + 2}`, { s: M.phan, w: 3, m: m.phan });
          if (b === 2) g += L(`M${-bb / 2 - 5} ${-R0}H${bb / 2 + 5}`, { s: M.dan, w: 3 });
          if (b === 3) g += L(`M${-bb / 2} ${-R0}V${-R0 + t1}`, { s: M.dan, w: 5 }) + L(`M${bb / 2} ${y}V${-R0}`, { s: M.dan, w: 5 });
          g += "</g>";
          // then phóng to nhìn cạnh, dài theo l
          const x0 = 262, W = Math.min(90, 12 + r.l * .42), hh = Math.max(8, r.h * 2), xc = Math.max(x0 + W / 2, 286);   // then ngắn: chữ lùi sang phải, không chạm vành bánh răng
          if (b >= 2) g += R(x0, 60, W, hh, { f: m.vang }) + (b === 2 || b === 4 ? L(`M${x0 - 4} ${60 + hh * .42}H${x0 + W + 4}`, { s: M.dan, w: 2, d: "4 3" }) : "") + T(xc, 52, "nhìn cạnh") + L(`M${x0} ${76 + hh}H${x0 + W}`, { ...KT, m: hai(m) }) + T(xc, 94 + hh, "l = " + r.l + " mm");
          else g += V.nhan(cx, cy, 262, 176, "trục") + V.nhan(cx + 70, cy + 60, 262, 210, "bánh răng") + T(300, 60, "then", { c: "#8a6414", b: 1 }) + T(300, 80, `${r.b} × ${r.h} mm`);
          return g;
        }, { tuDo: 1 });
      },
      buoc: [
        { ten: "Then để làm gì?", keo: ["n", "d"], bai: `Lắp bánh răng trơn lên trục trơn thì trục quay, bánh răng trượt. **Then** là miếng thép nằm nửa trong rãnh trục, nửa trong rãnh lỗ bánh răng. Trục quay đẩy vào hông then, then đẩy vào bánh răng.

Then truyền **mômen xoắn**. Kích thước $b\\times h$ của then tra theo đường kính trục $d$, không tự chọn.`,
          hoi: ["Trục 45 mm thì tra bảng được then nào?", ["14 × 9", 1, "Đúng. Trục trên 44 đến 50 mm dùng then 14 × 9."], ["45 × 9", 0, "$b$ là bề rộng then, nhỏ hơn đường kính trục nhiều."], ["Then nào cũng được", 0, "Kích thước then đã tiêu chuẩn hóa theo đường kính trục."]], so: (v, r) => [`d=${v.d}\\ \\mathrm{mm}\\;\\Rightarrow\\;b\\times h=${r.b}\\times ${r.h}\\ \\mathrm{mm}`] },
        { ten: "Từ mômen ra lực", keo: ["N", "n", "d"], bai: `Đầu tiên tính mômen xoắn trên trục:

$$M_z=\\frac{9\\,550\\,000\\cdot N}{n}\\quad(\\mathrm{N\\cdot mm})$$

Lực vòng $P$ coi như đặt ở mặt trục, cách tâm $\\frac{d}{2}$, nên:

$$P=\\frac{2M_z}{d}$$

Chú ý đơn vị: $M_z$ tính bằng N·mm, $d$ bằng mm thì $P$ ra N.`,
          hoi: ["Cùng công suất, trục quay chậm đi một nửa thì lực lên then thế nào?", ["Gấp đôi", 1, "Đúng. $n$ giảm một nửa thì $M_z$ gấp đôi, $P$ cũng gấp đôi."], ["Giảm một nửa", 0, "$n$ nằm ở mẫu số: quay chậm thì mômen lớn."], ["Không đổi", 0, "Mômen phụ thuộc cả công suất và tốc độ."]], so: (v, r) => { const k = Web.duSo({ M: [r.M, 0], P: [r.P, 0] }, [["P", q => 2 * q.M / v.d]]); return [`M_z=\\frac{9\\,550\\,000\\cdot ${s(v.N, 1)}}{${v.n}}${bs(r.M, k.M)}\\ \\mathrm{N\\cdot mm}`, `P=\\frac{2M_z}{d}=\\frac{2\\cdot ${s(r.M, k.M)}}{${v.d}}${bs(r.P, k.P)}\\ \\mathrm{N}`]; } },
        { ten: "Then bị cắt", keo: ["N", "d", "l"], bai: `Trục đẩy nửa dưới then sang một bên, mayơ bánh răng giữ nửa trên. Then chịu **cắt** ở mặt phân cách giữa trục và mayơ, diện tích $b\\cdot l$:

$$\\tau_c=\\frac{P}{b\\,l}=\\frac{2M_z}{b\\,l\\,d}\\le[\\tau_c]$$

Ở đây lấy $[\\tau_c]=80\\ \\mathrm{N/mm^2}$. Mẹo nhớ: **cắt hai bê** (số 2, chữ b).`,
          hoi: ["Diện tích bị cắt của then là gì?", ["$b\\cdot l$", 1, "Đúng. Mặt cắt nằm ngang, rộng $b$ và dài $l$."], ["$h\\cdot l$", 0, "$h\\cdot l$ là mặt bên, dùng cho dập."], ["$b\\cdot h$", 0, "Đó là đầu then, không bị cắt."]],
          so: (v, r) => { const k = Web.duSo({ M: [r.M, 0], tc: [r.tc, 1] }, [["tc", q => 2 * q.M / (r.b * r.l * v.d)]]); return { ct: [`\\tau_c=\\frac{2\\cdot ${s(r.M, k.M)}}{${r.b}\\cdot ${r.l}\\cdot ${v.d}}${bs(r.tc, k.tc)}\\ \\mathrm{N/mm^2}`], xau: r.tc > 80, loi: r.tc > 80 ? "$\\tau_c>[\\tau_c]=80\\ \\mathrm{N/mm^2}$: không thỏa điều kiện bền cắt." : "$\\tau_c\\le[\\tau_c]=80\\ \\mathrm{N/mm^2}$: thỏa điều kiện bền cắt." }; } },
        { ten: "Then bị dập", keo: ["N", "d", "l"], bai: `Trục chỉ tì vào **một nửa** chiều cao then, nên diện tích chịu dập là $\\frac{h}{2}\\cdot l$:

$$\\sigma_d=\\frac{P}{\\frac{h}{2}l}=\\frac{4M_z}{h\\,l\\,d}\\le[\\sigma_d]$$

Ở đây lấy $[\\sigma_d]=100\\ \\mathrm{N/mm^2}$. Mẹo nhớ: **dập bốn hát** (số 4, chữ h).`,
          hoi: ["Tại sao công thức dập có số 4 mà cắt chỉ có số 2?", ["Vì chỉ nửa chiều cao then chịu ép", 1, "Đúng. Chia cho $\\frac{h}{2}$ nên số 2 thành số 4."], ["Vì then có 4 mặt", 0, "Số mặt không liên quan. Số 4 đến từ $2:\\frac12$."]],
          so: (v, r) => { const k = Web.duSo({ M: [r.M, 0], sd: [r.sd, 1] }, [["sd", q => 4 * q.M / (r.h * r.l * v.d)]]); return { ct: [`\\sigma_d=\\frac{4\\cdot ${s(r.M, k.M)}}{${r.h}\\cdot ${r.l}\\cdot ${v.d}}${bs(r.sd, k.sd)}\\ \\mathrm{N/mm^2}`], xau: r.sd > 100, loi: r.sd > 100 ? "$\\sigma_d>[\\sigma_d]=100\\ \\mathrm{N/mm^2}$: không thỏa điều kiện bền dập." : "$\\sigma_d\\le[\\sigma_d]=100\\ \\mathrm{N/mm^2}$: thỏa điều kiện bền dập." }; } },
        { ten: "Chọn chiều dài then", keo: ["N", "n", "d", "l"], bai: `Biết mômen và trục, tính ngược ra chiều dài then:

$$l\\ge\\frac{2M_z}{b\\,d\\,[\\tau_c]}\\qquad l\\ge\\frac{4M_z}{h\\,d\\,[\\sigma_d]}$$

Hai số này là chiều dài **nhỏ nhất**. Lấy số **lớn hơn**, rồi làm tròn **lên** theo dãy tiêu chuẩn: … 28, 32, 36, 40, 45, 50, 56, 63, 70, 80 …

Ở đây $l$ là chiều dài làm việc của then, giáo trình lấy bằng chiều dài then (then đầu vuông). Với then đầu tròn, chiều dài làm việc chỉ khoảng $l-b$.`,
          hoi: ["Ví dụ 6.2: cắt cần 18,3 mm, dập cần 45,5 mm. Chọn then dài bao nhiêu?", ["18 mm", 0, "Đủ cắt nhưng hông then sẽ bị dập."], ["45 mm", 0, "Nhỏ hơn 45,5 mm một chút nên chưa đủ."], ["50 mm", 1, "Đúng. Số lớn hơn là 45,5, làm tròn lên trong dãy tiêu chuẩn là 50."]],
          so: (v, r) => { const c = Math.max(r.lc, r.ld), le = x => Web.leKhac(x, DAI, 2), ok = r.l >= c - 1e-9, ch = DAI.find(x => x >= c - 1e-9), ld = n => (n < c - 1e-9 ? "<" : "\\ge"); return { ct: [`\\text{cắt: } l\\ge\\frac{2M_z}{b\\,d\\,[\\tau_c]}${bs(r.lc, le(r.lc))}\\ \\mathrm{mm}`, `\\text{dập: } l\\ge\\frac{4M_z}{h\\,d\\,[\\sigma_d]}${bs(r.ld, le(r.ld))}\\ \\mathrm{mm}`, `l=${r.l}${ld(r.l)}${s(c, le(c))}\\ \\mathrm{mm}`], xau: !ok, loi: !ok ? (ch ? `Then ${r.l} mm chưa thỏa điều kiện bền: chiều dài tiêu chuẩn nhỏ nhất thỏa là ${ch} mm.` : `Then ${r.l} mm chưa thỏa điều kiện bền, và cần dài hơn 200 mm: nên tăng đường kính trục hoặc dùng trục then.`) : r.l === ch ? "Thỏa các điều kiện bền đang xét. Đây là chiều dài tiêu chuẩn nhỏ nhất thỏa." : `Thỏa các điều kiện bền đang xét. Chiều dài tiêu chuẩn nhỏ nhất thỏa là ${ch} mm.` }; } },
        { ten: "Trục then", keo: ["Z", "N", "n"], bai: `Khi mômen lớn, một then có thể không thỏa điều kiện bền dập. **Trục then** (then hoa) có nhiều then làm liền với trục, các răng chia nhau chịu lực và giữ bánh răng đồng tâm hơn.

Các răng không chịu đều nhau, nên nhân hệ số $\\psi=0{,}75$. Chỉ cần tính dập:

$$\\sigma_d=\\frac{2M_z}{d_{tb}\\,\\psi\\,Z\\,F_d}\\le[\\sigma_d]$$`,
          hoi: ["Trục then ký hiệu 8 × 40 × 48. Số 40 là gì?", ["Số răng", 0, "Số răng đứng đầu: 8."], ["Đường kính trong $d$", 1, "Đúng. Thứ tự là $Z\\times d\\times D$."], ["Chiều dài", 0, "Ký hiệu này không ghi chiều dài."]],
          so: (v, r) => { const F = (r.D - v.d) / 2 * r.l, dt = (r.D + v.d) / 2, x = 2 * r.M / (dt * .75 * v.Z * F), k = Web.duSo({ D: [r.D, 1], F: [F, 0] }, [["F", q => (q.D - v.d) / 2 * r.l]]); return { ct: [`Z=${v.Z},\\ d=${v.d},\\ D\\approx 1{,}16d${bs(r.D, k.D)},\\ l=${r.l}\\ \\mathrm{mm}`, `F_d=\\frac{D-d}{2}\\,l${bs(F, k.F)}\\ \\mathrm{mm^2},\\quad \\sigma_d${bs(x, 1)}\\ \\mathrm{N/mm^2}`], loi: `Ví dụ minh họa: lấy $D\\approx 1{,}16d$, bỏ qua vát đỉnh răng. Then bằng cùng chiều dài: $\\sigma_d${bs(r.sd, 1)}\\ \\mathrm{N/mm^2}$.` }; } }
      ]
    },

    gt: String.raw`
## 6.1 Khái niệm chung

Mối ghép then và trục then là mối ghép **tháo được**, dùng để truyền chuyển động quay (mômen xoắn) từ trục đến các chi tiết quay lắp trên trục như bánh răng, đĩa xích, bánh đai… và ngược lại.

[6.1a] Trục, then và bánh răng
[6.1b] Trục then và bánh răng

## 6.2 Then

### 6.2.1 Phạm vi ứng dụng

Mối ghép then dùng chủ yếu để truyền mômen xoắn và tải trọng từ trục sang các chi tiết máy như bánh răng, bánh đai, đĩa xích hoặc ngược lại, tạo ra một mối nối cố định.

[6.2] Mối ghép then bằng (cắt một phần tư)

[6.3] Rãnh then trên các chi tiết ghép: bánh răng, đĩa xích, bánh đai

### 6.2.2 Các loại then

Mối ghép then chia thành 2 loại: then ghép lỏng và then ghép chặt.

#### a) Then ghép lỏng

Mặt làm việc của then là **hai mặt bên**, có độ hở hướng kính. Loại này chỉ truyền mômen xoắn, không truyền lực dọc trục. Điển hình là then bằng, then bán nguyệt và then dẫn hướng.

**Then bằng**

[6.4] Mặt cắt mối ghép then bằng

Thông số hình học: bề rộng then $b$, chiều cao then $h$, chiều dài then $l$.

[6.5] Thông số hình học của then bằng

::note Ghi chú của web
Giáo trình vẽ cả then đầu vuông và then đầu tròn. Hình 6.10 và công thức (6.2), (6.3) tính với then **đầu vuông**: $l$ là chiều dài then, cũng là chiều dài làm việc. Then đầu tròn chỉ tì lên trục và mayơ trên khoảng $l_{lv}\approx l-b$.
::

Chiều dài $l$ chọn theo dãy tiêu chuẩn: 6, 8, 10, 12, 14, 18, 20, 22, 25, 28, 32, 36, 40, 45, 50, 56, 63, 70, 80, 90, 100, 110, 125, 140, 160, 180, 200, 220, 250, 320, 360, 400, 450, 500 mm.

**Ghi chú của web:** dãy trên giữ đúng bản in. Dãy chiều dài then bằng tiêu chuẩn thường có cả 16 mm và 280 mm (mô phỏng ở tab Học có dùng 16 mm); có thể bản in bỏ sót, nên kiểm lại với tiêu chuẩn đang dùng.

Then bằng ký hiệu $b\times h\times l$. Ví dụ trục $d=40$ mm dùng then 12×8×50 nghĩa là $b=12$ mm, $h=8$ mm, $l=50$ mm.

**Bảng 6.1.** Kích thước mối ghép then bằng (mm)

| Đường kính trục $d$ | $b$ | $h$ | $t_1$ (trên trục) | $t_2$ (trên lỗ) |
${bang2()}
| trên 110 đến 130 | 32 | 18 | 11 | 7,4 |
| trên 130 đến 150 | 36 | 20 | 12 | 8,4 |
| trên 150 đến 170 | 40 | 22 | 13 | 9,4 |
| trên 170 đến 200 | 45 | 25 | 15 | 10,4 |
| trên 200 đến 230 | 50 | 28 | 17 | 11,4 |
| trên 230 đến 260 | 56 | 32 | 20 | 12,4 |
| trên 260 đến 290 | 63 | 32 | 20 | 12,4 |
| trên 290 đến 330 | 70 | 36 | 22 | 14,4 |
| trên 330 đến 380 | 80 | 40 | 25 | 15,4 |
| trên 380 đến 440 | 90 | 45 | 28 | 17,4 |
| trên 440 đến 500 | 100 | 50 | 31 | 19,5 |

**Ghi chú của web:** dòng $b=22$, $h=14$ bản in ghi đường kính trục ">57 ÷ 85"; web sửa thành "trên 75 đến 85" cho liền với dòng trước (trên 65 đến 75). Dòng $b=8$, $h=7$: web ghi $t_2=3{,}3$ mm theo tiêu chuẩn DIN 6885; nếu lấy 3 mm thì $t_1+t_2=h$, không còn khe hở hướng kính.

Bán kính góc lượn $r$ hoặc vát mép S×45° của rãnh (nhỏ nhất đến lớn nhất): 0,08 ÷ 0,16 khi $d\le 12$; 0,16 ÷ 0,25 khi $d\le 30$; 0,25 ÷ 0,4 khi $d\le 65$; 0,4 ÷ 0,6 khi $d\le 130$; 0,7 ÷ 1 khi $d\le 230$; 1,2 ÷ 1,6 khi $d\le 330$; 2 ÷ 2,5 khi $d\le 500$ mm.

**Then bán nguyệt**

[6.6] Mối ghép then bán nguyệt (cắt một phần tư)

Kích thước hình học: bề rộng then $b$, đường kính then $d_1$, chiều dài then $l$.

[6.7] Thông số hình học của then bán nguyệt

**Bảng 6.2.** Kích thước mối ghép then bán nguyệt (mm)

| $d$, then truyền mômen | $d$, then cố định chi tiết | $b$ | $h$ | $d_1$ | $l$ | $t_1$ | $t_2$ |
| 3 ÷ 4 | 3 ÷ 4 | 1 | 1,4 | 4 | 3,8 | 1 | 0,6 |
| >4 ÷ 5 | >4 ÷ 5 | 1,5 | 2,6 | 7 | 6,8 | 2 | 0,8 |
| >5 ÷ 6 | >6 ÷ 8 | 2 | 2,6 | 7 | 6,8 | 2 | 1 |
| >6 ÷ 7 | >8 ÷ 10 | 2 | 3,7 | 10 | 9,7 | 2,9 | 1 |
| >7 ÷ 8 | >10 ÷ 12 | 2,5 | 3,7 | 10 | 9,7 | 2,9 | 1 |
| >8 ÷ 10 | >12 ÷ 15 | 3 | 5 | 13 | 12,6 | 3,8 | 1,4 |
| >10 ÷ 12 | >15 ÷ 18 | 3 | 6,5 | 16 | 15,7 | 5,3 | 1,4 |
| >12 ÷ 14 | >18 ÷ 20 | 4 | 6,5 | 16 | 15,7 | 5 | 1,8 |
| >14 ÷ 16 | >20 ÷ 22 | 4 | 7,5 | 19 | 18,6 | 6 | 1,8 |
| >16 ÷ 18 | >22 ÷ 25 | 5 | 6,5 | 16 | 15,7 | 4,5 | 2,3 |
| >18 ÷ 20 | >25 ÷ 28 | 5 | 7,5 | 19 | 18,6 | 5,5 | 2,3 |
| >20 ÷ 22 | >28 ÷ 32 | 6 | 9 | 22 | 21,6 | 7 | 2,3 |
| >22 ÷ 25 | >32 ÷ 36 | 6 | 9 | 22 | 21,6 | 6,5 | 2,8 |
| >25 ÷ 28 | >36 ÷ 40 | 6 | 10 | 25 | 24,5 | 7,5 | 2,8 |
| >28 ÷ 32 | >40 | 8 | 11 | 28 | 27,3 | 8 | 3,3 |
| >32 ÷ 38 | >40 | 10 | 13 | 32 | 31,4 | 10 | 3,3 |

**Ghi chú của web:** dòng $b=1{,}5$ giữ đúng bản in (tr. 29): cả hai cột đường kính đều ghi ">4 ÷ 5", trong khi dòng sau của cột "then cố định chi tiết" bắt đầu từ ">6", nên khoảng 5 ÷ 6 mm bị bỏ trống. Một số tài liệu khác ghi cột này là ">4 ÷ 6"; nên kiểm lại theo sổ tay trước khi dùng.

Bán kính góc lượn rãnh then: 0,1 ÷ 0,16 khi $d\le 10$; 0,16 ÷ 0,25 khi $d\le 28$; 0,25 ÷ 0,4 khi $d\le 38$ mm.

#### b) Then ghép chặt

Mặt làm việc của then là **mặt trên và mặt dưới**, có độ hở ở hai mặt bên. Loại này truyền được cả mômen xoắn và lực dọc trục. Vì lực ép then gây lệch tâm nên làm tăng rung động và làm mayơ bị nghiêng. Hiện nay rất ít dùng, nhất là trong các máy đòi hỏi chính xác cao.

Then ghép chặt được vát một mặt với độ nghiêng 1:100, có kiểu có đầu để ép (hình 6.8) và kiểu không đầu, hai đầu mút gọt bằng hoặc gọt tròn. Điển hình là then vát, then ma sát và then tiếp tuyến. Trừ then tiếp tuyến, rãnh then trên mayơ phải có độ dốc phù hợp với độ nghiêng của then.

**Then vát.** Mặt cắt ngang là hình chữ nhật, mặt làm việc là mặt trên và mặt dưới. Độ nghiêng của then và của rãnh mayơ khó khớp cao, thường phải sửa bằng tay nên không thích hợp với sản xuất hàng loạt. Trong sản xuất hiện nay ít sử dụng loại then này.

[6.8] Mối ghép then vát có đầu

**Then ma sát.** Mặt dưới của then là mặt cong cùng đường kính với trục (hình 6.9). Khi đóng then vào, mặt cong này ma sát với bề mặt trục và truyền chuyển động quay. Then ma sát không cần rãnh trên trục nên không làm trục yếu đi, lắp được ở bất cứ vị trí nào trên trục với góc xoay tùy ý, và có thể trượt để bảo đảm an toàn khi quá tải.

[6.9] Mối ghép then ma sát

### 6.2.3 Tính toán mối ghép then

#### a) Then bằng

Khi truyền mômen xoắn $M_z$, trục tác dụng lên mặt bên của then một lực $P$ (hình 6.10). Theo điều kiện cân bằng $P=\dfrac{2M_z}{d}$, trong đó:

$$M_z=\frac{9{,}55\cdot 10^6\cdot N}{n}\tag{6.1}$$

- $N$: công suất của trục, kW.
- $n$: tốc độ quay của trục, vòng/phút.
- $M_z$: mômen xoắn trên trục, N·mm.

**Ghi chú của web:** bản in viết "Theo điều kiện cân bằng, mối liên hệ giữa $M_z$ và $P$:" nhưng không ghi công thức; web bổ sung $P=\dfrac{2M_z}{d}$ (lực $P$ đặt cách tâm trục khoảng $d/2$).

[6.10] Tính toán then bằng

Then có thể hỏng vì cắt và dập. Điều kiện bền cắt, với $F_c=b\,l$ là diện tích bị cắt:

$$\tau_c=\frac{P}{F_c}=\frac{2M_z}{b\,l\,d}\le[\tau_c]\tag{6.2}$$

Điều kiện bền dập, với $F_d=\dfrac{h}{2}\,l$ là diện tích bị dập (coi chiều cao dập của trục và của mayơ đều bằng $h/2$):

$$\sigma_d=\frac{P}{F_d}=\frac{4M_z}{h\,l\,d}\le[\sigma_d]\tag{6.3}$$

Trong đó $d$ là đường kính trục; $b$, $h$, $l$ là bề rộng, chiều cao, chiều dài then.

::note Ghi chú của web: chiều dài $l$
Trong (6.2) và (6.3), $l$ là **chiều dài làm việc** của then, tức phần then thật sự tì vào trục và mayơ. Giáo trình lấy bằng chiều dài then và vẽ then đầu vuông ở hình 6.10, các ví dụ cũng tính như vậy. Với then bằng đầu tròn, chiều dài làm việc chỉ khoảng $l_{lv}\approx l-b$, nên then phải dài thêm khoảng $b$.
::

#### b) Then bán nguyệt

Điều kiện làm việc giống then bằng nên cách tính tương tự, chú ý hai điểm.

Bề dày $b$ nhỏ nên cần tính cắt:

$$\tau_c=\frac{P}{F_c}=\frac{2M_z}{b\,d\,l}\le[\tau_c]\tag{6.4}$$

Phần then nhô vào mayơ thấp hơn nhiều so với phần nằm trong trục, nên tính dập ở phía mayơ với chiều cao $h-t_1$:

$$\sigma_d=\frac{P}{F_d}=\frac{2M_z}{d\,(h-t_1)\,l}\le[\sigma_d]\tag{6.5}$$

#### c) Then vát

Then được đóng chặt nên mặt trên ép vào đáy rãnh mayơ, mặt dưới ép vào đáy rãnh trục (hình 6.11).

[6.11] Lực tác dụng lên then vát

$$\sigma_d=\frac{2M_z}{f\,b\,l\,(h+d)}\le[\sigma_d]\tag{6.6}$$

Trong đó $f$ là hệ số ma sát giữa then và các chi tiết trong mối ghép.

### 6.2.4 Ví dụ tính mối ghép then

::vd Ví dụ 6.1. Kiểm tra bền
Then bằng $b=10$, $h=8$, $l=40$ mm truyền công suất 3 kW từ trục đến bánh răng. Trục quay 200 vòng/phút, đường kính tại chỗ lắp then 40 mm. $[\sigma_d]=10\ \mathrm{kN/cm^2}$, $[\tau_c]=8\ \mathrm{kN/cm^2}$. Kiểm tra bền.

**Đổi đơn vị.** $1\ \mathrm{kN/cm^2}=10\ \mathrm{N/mm^2}$, nên $[\sigma_d]=100$, $[\tau_c]=80\ \mathrm{N/mm^2}$.

**Mômen xoắn trên trục**

$$M_z=\frac{9\,550\,000\cdot 3}{200}=143\,250\ \mathrm{N\cdot mm}$$

**Cắt**

$$\tau_c=\frac{2\cdot 143\,250}{10\cdot 40\cdot 40}\approx 17{,}9\ \mathrm{N/mm^2}<80$$

**Dập**

$$\sigma_d=\frac{4\cdot 143\,250}{8\cdot 40\cdot 40}\approx 44{,}8\ \mathrm{N/mm^2}<100$$

**Kết luận.** Then thỏa cả hai điều kiện bền.

**Ghi chú của web:** ví dụ giữ đúng số liệu bản in (tr. 33): then $10\times 8$ cho sẵn trong đề để luyện công thức. Nếu tra Bảng 6.1 thì trục $d=40$ mm (trên 38 đến 44) ứng với then $12\times 8$; khi thiết kế thật cần tra bảng theo đường kính trục, nên kiểm lại theo sổ tay trước khi dùng.
::

::vd Ví dụ 6.2. Tìm chiều dài then
Trục truyền mômen $M_z=512$ N·m đến bánh đai qua then bằng $b=14$, $h=9$ mm. $d=50$ mm, $[\sigma_d]=100$, $[\tau_c]=80\ \mathrm{N/mm^2}$. Xác định chiều dài then.

**Đổi đơn vị.** $M_z=512$ N·m $=512\,000$ N·mm.

**Theo bền cắt**

$$l\ge\frac{2M_z}{b\,d\,[\tau_c]}=\frac{2\cdot 512\,000}{14\cdot 50\cdot 80}\approx 18{,}29\ \mathrm{mm}$$

**Theo bền dập**

$$l\ge\frac{4M_z}{h\,d\,[\sigma_d]}=\frac{4\cdot 512\,000}{9\cdot 50\cdot 100}\approx 45{,}51\ \mathrm{mm}$$

**Kết luận.** Cả hai số là chiều dài nhỏ nhất. Lấy số lớn hơn ($l\ge 45{,}51$ mm) và làm tròn lên theo dãy tiêu chuẩn: $l=50$ mm.
::

## 6.3 Trục then

### 6.3.1 Khái niệm

Mối ghép trục then (còn gọi là then hoa) gồm nhiều then được chế tạo liền trục. Trên mayơ của chi tiết quay có các rãnh với kích thước và số lượng phù hợp để lồng vào (hình 6.12).

[6.12] Mối ghép trục then (cắt một phần tư)

**Theo hình dạng răng** có răng tam giác, răng chữ nhật, răng thân khai. Răng chữ nhật được dùng phổ biến nhất hiện nay.

[6.13] Phân loại theo hình dạng răng của then

**Theo phương pháp định tâm** khi lắp ghép:

- Định tâm theo đường kính ngoài $D$.
- Định tâm theo đường kính trong $d$.
- Định tâm theo hai cạnh bên $b$.

[6.14] Phân loại theo cách định tâm (nét cam là chỗ lắp khít)

Định tâm theo cạnh bên không bảo đảm chính xác đồng tâm giữa trục và mayơ, nhưng tải trọng phân bố đều lên các cạnh then. Cách này phù hợp khi truyền mômen xoắn lớn mà không đòi hỏi độ đồng tâm cao.

### 6.3.2 Ưu và khuyết điểm

So với mối ghép then, trục then có các ưu điểm:

- Bảo đảm đồng tâm giữa trục và mayơ.
- Truyền được mômen xoắn lớn hơn.
- Dễ tháo lắp, dễ sử dụng.
- Độ bền mỏi cao, chịu va đập và tải trọng động tốt.

Khuyết điểm:

- Tải trọng phân bố ở các then không đều nhau.
- Chế tạo tương đối khó, cần máy móc và thiết bị chuyên dùng để chế tạo và kiểm tra.
- Giá thành đắt.

### 6.3.3 Tính toán mối ghép trục then

Mặt làm việc là các mặt bên nên dạng hỏng chủ yếu là cắt và dập, nhưng cắt thường không xảy ra. Do đó chỉ tính theo bền dập:

$$\sigma_d=\frac{P}{\psi\,S}=\frac{2M_z}{d_{tb}\,\psi\,Z\,F_d}\le[\sigma_d]\tag{6.7}$$

- $S=Z\,F_d$: diện tích chịu dập của tất cả các then.
- $Z$: số răng của trục then.
- $d_{tb}=\dfrac{D+d}{2}$: đường kính trung bình của then.
- $\psi=0{,}75$: hệ số xét tải trọng phân bố không đều lên các răng.
- $F_d$: diện tích chịu dập của một răng, tùy dạng răng.

Răng tam giác:

$$F_d=\frac{D-d}{2}\,l$$

Răng chữ nhật, với $f$ là độ vát đỉnh răng, $r$ là bán kính góc lượn:

$$F_d=\left(\frac{D-d}{2}-(f+r)\right)l$$

Răng thân khai, với $m$ là môđun:

$$F_d=0{,}8\,m\,l$$

### 6.3.4 Ví dụ tính mối ghép trục then

::vd Ví dụ 6.3
Trục then 6×26×30 răng thân khai, môđun $m=4$ mm, truyền $M_z=150$ N·m đến bánh răng. Chiều dài lắp với mayơ $l=50$ mm. Then làm bằng thép hợp kim với $[\sigma_d]=150$, $[\tau_c]=120\ \mathrm{N/mm^2}$. Kiểm tra bền cho trục then.

**Đọc ký hiệu.** 6×26×30 nghĩa là $Z=6$ răng, $d=26$ mm, $D=30$ mm. Đường kính trung bình $d_{tb}=\dfrac{30+26}{2}=28$ mm.

**Diện tích chịu dập của một răng**

$$F_d=0{,}8\,m\,l=0{,}8\cdot 4\cdot 50=160\ \mathrm{mm^2}$$

**Ứng suất dập**

$$\sigma_d=\frac{2\cdot 150\,000}{28\cdot 0{,}75\cdot 6\cdot 160}\approx 14{,}9\ \mathrm{N/mm^2}<150$$

**Kết luận.** Trục then thỏa điều kiện bền dập.

**Ghi chú của web:** số liệu của đề không khớp nhau: chiều cao chịu dập $0{,}8m=3{,}2$ mm lớn hơn $\dfrac{D-d}{2}=2$ mm. Nếu lấy nhiều nhất là 2 mm thì $\sigma_d\approx 23{,}8\ \mathrm{N/mm^2}$, vẫn thỏa.
::

## 6.4 Câu hỏi ôn tập

1. So sánh ưu và khuyết điểm của mối ghép then và trục then.
2. Phân tích điều kiện làm việc của mối ghép then và trục then.
3. Phân loại mối ghép then và mối ghép then hoa.
4. Công thức tính toán mối ghép then bằng.
5. Công thức tính mối ghép trục then.

::note Ghi chú của web: chỗ web sửa so với bản in
- Bảng 6.1, dòng trục trên 22 đến 30 mm (then 8 × 7): bản in ghi $t_2=3$ → web ghi $t_2=3{,}3$ mm, theo DIN 6885-1 (then 8 × 7: $t_1=4$, $t_2=3{,}3$); với 3 thì $t_1+t_2=7=h$, không còn khe hở hướng kính như các dòng khác ($t_1+t_2-h=0{,}2\div 0{,}4$ mm).
- Mục 6.2.2 b: bản in trỏ "kiểu có đầu để ép (hình 3.6)" và "then ma sát … (hình 3.8)" → web trỏ hình 6.8 và hình 6.9 (hình 3.6 của bản in là then bán nguyệt, hình 3.8 là then vát).
- Công thức (6.1): bản in ghi $M_z=9{,}55\cdot 10^6\cdot\frac{N}{n}\le[\tau]_c$ → web bỏ "$\le[\tau]_c$" vì đây là công thức tính mômen, không phải điều kiện bền.
- Ví dụ 6.1: bản in ghi $\sigma_d=44{,}7\ \mathrm{N/mm^2}$ → web ghi $\approx 44{,}8$ ($573\,000/12\,800=44{,}77$).
- Mục 6.3.3, răng tam giác: bản in ghi $F_d=\frac{D_b-d_a}{2}\,l$ ($D_b$, $d_a$ chưa định nghĩa) → web ghi $\frac{D-d}{2}\,l$, thống nhất với $d_{tb}=\frac{D+d}{2}$.
- Câu trắc nghiệm về ứng suất dập then 14×12×50: phương án nhiễu bản in ghi 5,55 → web ghi 5,56 N/mm² ($2\cdot 100\,000/36\,000=5{,}56$).
::
`,

    bai: [
      { ten: "Bài tập 6.1", loai: "Kiểm tra bền then bằng", hinh: "6.10", de: "Then bằng lắp bánh răng lên trục thép $d=50$ mm, truyền $M_z=135$ N·m. Then cho sẵn trong đề (không tra bảng): $l=50$, $b=16$, $h=10$ mm. $[\\sigma_d]=100$, $[\\tau_c]=87\\ \\mathrm{N/mm^2}$.",
        cau: [
          ["Ứng suất cắt $\\tau_c$", "N/mm²", 6.75, 2, "Đổi $135$ N·m $=135\\,000$ N·mm. Mặt bị cắt là $b\\cdot l$.", "\\tau_c=\\frac{2M_z}{b\\,l\\,d}=\\frac{2\\cdot 135\\,000}{16\\cdot 50\\cdot 50}=6{,}75\\ \\mathrm{N/mm^2}", [[13.5, "Cắt dùng số 2, dập mới dùng số 4."], [.00675, "Em quên đổi N·m ra N·mm: nhân 1 000."], [10.8, "Cắt dùng bề rộng b, không dùng h."]]],
          ["Ứng suất dập $\\sigma_d$", "N/mm²", 21.6, 1, "Chỉ nửa chiều cao then chịu ép, nên có số 4.", "\\sigma_d=\\frac{4M_z}{h\\,l\\,d}=\\frac{4\\cdot 135\\,000}{10\\cdot 50\\cdot 50}=21{,}6\\ \\mathrm{N/mm^2}", [[10.8, "Chỉ h/2 chịu dập nên phải là 4M."], [13.5, "Dập dùng chiều cao h, không dùng b."]]]
        ], ket: "$6{,}75<87$ và $21{,}6<100$: then thỏa cả điều kiện bền cắt và bền dập." },
      { ten: "Bài tập 6.2", loai: "Chọn then, rồi thay bằng trục then", de: "Trục $d=50$ mm, $N=8$ kW, $n=500$ vòng/phút. $[\\sigma_d]=105$, $[\\tau_c]=90\\ \\mathrm{N/mm^2}$. Câu a: chọn then bằng. Câu b: thay bằng trục then 8×52×58 răng chữ nhật, vát cạnh 1,5×45° (bỏ qua góc lượn $r$).",
        cau: [
          ["Mômen xoắn $M_z$", "N·mm", 152800, 0, "Có công suất và tốc độ nên tính mômen trước.", "M_z=\\frac{9\\,550\\,000\\cdot 8}{500}=152\\,800\\ \\mathrm{N\\cdot mm}", [[152.8, "Đó là N·m. Ô này cần N·mm."]]],
          ["Bề rộng then $b$ (tra bảng 6.1)", "mm", 14, 0, "Trục 50 mm thuộc hàng trên 44 đến 50 mm: then 14 × 9.", "d=50\\;\\Rightarrow\\;b\\times h=14\\times 9\\ \\mathrm{mm}", [[16, "Trục 50 mm vẫn thuộc hàng trên 44 đến 50."]]],
          ["Chiều dài nhỏ nhất của then", "mm", 4 * 152800 / (9 * 50 * 105), 1, "Tính cả cắt và dập. Cắt cần khoảng 4,85 mm, dập cần nhiều hơn nên lấy theo dập.", "l\\ge\\frac{4M_z}{h\\,d\\,[\\sigma_d]}=\\frac{4\\cdot 152\\,800}{9\\cdot 50\\cdot 105}\\approx 12{,}94\\ \\mathrm{mm}\\;\\Rightarrow\\;l=14\\ \\mathrm{mm}", [[2 * 152800 / (14 * 50 * 90), "Đó là chiều dài theo cắt. Dập cần dài hơn."]], [[14, "Đúng, 14 mm là chiều dài tiêu chuẩn. Tính ra tối thiểu khoảng 12,94 mm, làm tròn lên."]], .01, { gh: "min" }],
          ["Chiều dài nhỏ nhất của trục then", "mm", 2 * 152800 / (55 * .75 * 8 * 1.5 * 105), 2, "Răng chữ nhật cao $\\frac{58-52}{2}=3$ mm, trừ vát 1,5 mm còn 1,5 mm. $d_{tb}=55$ mm.", "l\\ge\\frac{2M_z}{d_{tb}\\,\\psi\\,Z\\cdot 1{,}5\\cdot[\\sigma_d]}=\\frac{2\\cdot 152\\,800}{55\\cdot 0{,}75\\cdot 8\\cdot 1{,}5\\cdot 105}\\approx 5{,}880\\ \\mathrm{mm}", [[2 * 152800 / (55 * .75 * 8 * 3 * 105), "Em quên trừ phần vát 1,5 mm."], [2 * 152800 / (55 * 8 * 1.5 * 105), "Em quên hệ số ψ = 0,75."]], [], .01, { gh: "min" }]
        ], ket: "Theo điều kiện bền, chiều dài cần thiết rất ngắn. Khi thiết kế, chiều dài then (và trục then) thường lấy theo chiều dài mayơ, nhưng không được nhỏ hơn các giá trị tối thiểu vừa tính." }
    ],

    tn: `
? Then và trục then dùng để truyền gì từ trục sang mayơ và ngược lại?
- Lực tập trung | Then không nhằm truyền lực tại một điểm.
- Tải trọng | Đúng một phần nhưng chưa rõ loại tải.
+ Mômen xoắn | Trục quay, then đẩy mayơ quay theo.
- Lực vòng | Lực vòng chỉ là hệ quả của mômen xoắn.
? Ưu điểm của mối ghép then?
- Cấu tạo đơn giản (1) | Đúng nhưng chưa đủ.
- Dễ tháo lắp (2) | Đúng nhưng chưa đủ.
- Giá thành rẻ (3) | Đúng nhưng chưa đủ.
+ Cả (1), (2), (3) đều đúng | Cả ba đều là ưu điểm của then.
? Khuyết điểm của mối ghép then?
- Truyền mômen xoắn nhỏ (1) | Đúng nhưng chưa đủ.
- Khó bảo đảm đồng tâm giữa trục và mayơ (2) | Đúng nhưng chưa đủ.
+ (1), (2) đúng | Hai điểm này được trục then khắc phục.
- (1), (2) sai | Cả hai đều đúng.
? Ưu điểm của mối ghép trục then?
- Dễ tháo lắp (1) | Đúng nhưng chưa đủ.
- Truyền mômen xoắn tương đối lớn (2) | Đúng nhưng chưa đủ.
- Dễ bảo đảm đồng tâm (3) | Đúng nhưng chưa đủ.
+ Cả (1), (2), (3) đều đúng | Nhiều răng cùng chịu lực và cùng định tâm.
? Khuyết điểm của mối ghép trục then?
- Chế tạo tương đối khó khăn (1) | Đúng nhưng chưa đủ.
- Giá thành đắt (2) | Đúng nhưng chưa đủ.
+ (1), (2) đúng | Cần máy và dụng cụ chuyên dùng nên khó và đắt.
- (1), (2) sai | Cả hai đều đúng.
? Then ghép lỏng khi làm việc có đặc điểm lắp ghép nào?
+ Hở hướng tâm | Mặt trên then hở, hai mặt bên làm việc.
- Dôi hướng tâm | Đó là then ghép chặt.
- Hở hai bên | Đó là then ghép chặt.
- Dôi hai bên | Hai mặt bên lắp khít nhưng đặc điểm phân loại là hở hướng tâm.
? Trong mối ghép then ghép lỏng thường dùng loại then nào?
+ Then bằng | Then bằng làm việc ở hai mặt bên.
- Then vát | Then ghép chặt.
- Then ma sát | Then ghép chặt.
- Then tiếp tuyến | Then ghép chặt.
? Trong mối ghép then ghép chặt thường dùng loại then nào?
- Then bằng | Then ghép lỏng.
- Then dẫn hướng | Then ghép lỏng.
+ Then vát | Đóng chặt, ép ở mặt trên và mặt dưới.
- Then bán nguyệt | Then ghép lỏng.
? Các dạng hỏng chủ yếu của mối ghép then?
+ Cắt, dập | Then bị cắt ngang và bị bẹp hông.
- Dập, mòn | Thiếu cắt.
- Mòn, cắt | Thiếu dập.
- Kéo, xoắn | Then không chịu kéo hay xoắn.
? Then bằng ký hiệu 8×6×45 mm thì bề rộng then là bao nhiêu?
+ b = 8 mm | Thứ tự ký hiệu là b × h × l.
- b = 6 mm | 6 là chiều cao h.
- b = 45 mm | 45 là chiều dài l.
- b = 48 mm | Không có số 48 trong ký hiệu.
? Then bằng ký hiệu 8×6×45 mm thì chiều cao then là bao nhiêu?
- h = 8 mm | 8 là bề rộng b.
+ h = 6 mm | Số thứ hai là chiều cao h.
- h = 45 mm | 45 là chiều dài l.
- h = 48 mm | Không có số 48 trong ký hiệu.
? Then bằng ký hiệu 8×6×45 mm thì chiều dài then là bao nhiêu?
- l = 8 mm | 8 là bề rộng b.
- l = 6 mm | 6 là chiều cao h.
+ l = 45 mm | Số cuối là chiều dài l.
- l = 48 mm | Không có số 48 trong ký hiệu.
? Trục then ký hiệu 8×40×48 mm thì số răng là bao nhiêu?
+ Z = 8 | Thứ tự ký hiệu là Z × d × D.
- Z = 40 | 40 là đường kính trong d.
- Z = 48 | 48 là đường kính ngoài D.
- Z = 44 | 44 là đường kính trung bình.
? Trục then ký hiệu 8×40×48 mm thì đường kính trong là bao nhiêu?
- d = 8 mm | 8 là số răng.
+ d = 40 mm | Số thứ hai là đường kính trong.
- d = 48 mm | 48 là đường kính ngoài D.
- d = 44 mm | 44 là đường kính trung bình.
? Trục then ký hiệu 8×40×48 mm thì đường kính ngoài là bao nhiêu?
- D = 8 mm | 8 là số răng.
- D = 40 mm | 40 là đường kính trong d.
+ D = 48 mm | Số cuối là đường kính ngoài.
- D = 44 mm | 44 là đường kính trung bình.
? {bon2} Hình nào là mối ghép then?
- Hình a | Mối ghép đinh tán.
- Hình b | Mối ghép hàn.
+ Hình c | Then vàng nằm giữa trục và mayơ.
- Hình d | Mối ghép ren.
? {bon} Hình nào là mối ghép trục then?
- Hình a | Then vát có đầu.
- Hình b | Then bán nguyệt.
- Hình c | Then bằng.
+ Hình d | Nhiều răng làm liền với trục.
? {bon} Hình nào là mối ghép then bằng?
- Hình a | Then vát: mặt trên nghiêng, có đầu.
- Hình b | Then bán nguyệt: đáy cong.
+ Hình c | Then hình hộp, mặt trên và mặt dưới song song.
- Hình d | Trục then.
? {bon} Hình nào là mối ghép then bán nguyệt?
- Hình a | Then vát.
+ Hình b | Then có dạng nửa hình tròn.
- Hình c | Then bằng.
- Hình d | Trục then.
? {bon} Hình nào là mối ghép then vát?
+ Hình a | Mặt trên nghiêng và có đầu để đóng, nhổ.
- Hình b | Then bán nguyệt.
- Hình c | Then bằng.
- Hình d | Trục then.
? Then bằng 14×12×50 mm truyền $M_z=100$ N·m từ trục 60 mm đến bánh răng (kích thước then cho theo đề, không tra bảng). Chiều cao then là bao nhiêu?
- 14 mm | 14 là bề rộng b.
+ 12 mm | Ký hiệu b × h × l: số thứ hai là chiều cao h. Ghi chú của web: theo bảng 6.1, trục 60 mm ứng với then 18 × 11; câu này giữ kích thước then như bản in.
- 50 mm | 50 là chiều dài l.
- 60 mm | 60 là đường kính trục.
? Cũng then 14×12×50 mm đó. Bề rộng then là bao nhiêu?
+ 14 mm | Số đầu tiên là bề rộng b.
- 12 mm | 12 là chiều cao h.
- 50 mm | 50 là chiều dài l.
- 52 mm | Không có số 52 trong ký hiệu.
? Cũng then 14×12×50 mm đó. Chiều dài then là bao nhiêu?
- 14 mm | 14 là bề rộng b.
- 12 mm | 12 là chiều cao h.
+ 50 mm | Số cuối là chiều dài l.
- 52 mm | Không có số 52 trong ký hiệu.
? Cũng then 14×12×50 mm đó, $M_z=100$ N·m, trục 60 mm. Ứng suất cắt là bao nhiêu?
+ 4,76 N/mm² | $\\frac{2\\cdot 100\\,000}{14\\cdot 50\\cdot 60}=4{,}76$.
- 2,38 N/mm² | Thiếu số 2 trong công thức.
- 9,5 N/mm² | Dùng nhầm số 4 của công thức dập.
- 7,14 N/mm² | Thay số sai.
? Cũng then 14×12×50 mm đó, $M_z=100$ N·m, trục 60 mm. Ứng suất dập là bao nhiêu?
- 5,56 N/mm² | Dùng nhầm số 2 của công thức cắt.
- 2,27 N/mm² | Thay số sai.
+ 11,1 N/mm² | $\\frac{4\\cdot 100\\,000}{12\\cdot 50\\cdot 60}=11{,}1$.
- 22,2 N/mm² | Gấp đôi kết quả đúng.
? Trục then 8×50×58 mm, dài 70 mm. Số răng của trục then là bao nhiêu?
- 4 | Số răng là số đầu tiên trong ký hiệu.
- 6 | Số răng là số đầu tiên trong ký hiệu.
+ 8 | Ký hiệu Z × d × D: số đầu tiên là số răng Z.
- 7 | Số răng là số đầu tiên trong ký hiệu.
? Trục then 8×50×58 mm có đường kính trung bình là bao nhiêu?
+ 54 mm | $\\frac{58+50}{2}=54$.
- 56 mm | Cộng sai.
- 58 mm | Đó là đường kính ngoài.
- 52 mm | Cộng sai.
? Trục then 8×50×58 mm dài 70 mm, răng chữ nhật, vát cạnh 1×45° (bỏ qua góc lượn $r$). Diện tích chịu dập của một răng?
- 160 mm² | Tính sai.
- 190 mm² | Tính sai.
+ 210 mm² | $(4-1)\\cdot 70=210$.
- 240 mm² | Tính sai.
? Trục then 8×50×58 mm dài 70 mm, răng tam giác. Diện tích chịu dập của một răng?
- 360 mm² | Tính sai.
- 380 mm² | Tính sai.
- 300 mm² | Gần đúng nhưng chưa đúng.
+ 280 mm² | $\\frac{58-50}{2}\\cdot 70=280$. Ghi chú của web: bản in có các phương án 360, 380, 300, 320 mm², không có số đúng; web thay phương án d bằng 280 mm².
? Trục then dài 70 mm, răng thân khai môđun $m=3$ mm. Diện tích chịu dập của một răng?
+ 168 mm² | $0{,}8\\cdot 3\\cdot 70=168$.
- 148 mm² | Tính sai.
- 128 mm² | Tính sai.
- 118 mm² | Tính sai.
`,

    tra: {
      ct: String.raw`
Mômen xoắn | M_z=\frac{9\,550\,000\cdot N}{n} | N: kW, n: vòng/phút → N·mm
Lực vòng lên then | P=\frac{2M_z}{d} | Mz: N·mm, d: mm → N
Chiều dài then nhỏ nhất | l\ge\max\left(\frac{2M_z}{b\,d\,[\tau_c]},\frac{4M_z}{h\,d\,[\sigma_d]}\right) | mm, làm tròn lên
Then bằng, cắt | \tau_c=\frac{2M_z}{b\,l\,d}\le[\tau_c] | cắt hai bê
Then bằng, dập | \sigma_d=\frac{4M_z}{h\,l\,d}\le[\sigma_d] | dập bốn hát
Then bán nguyệt, dập | \sigma_d=\frac{2M_z}{d(h-t_1)l}\le[\sigma_d] | t₁: tra bảng 6.2
Then vát, dập | \sigma_d=\frac{2M_z}{f\,b\,l(h+d)}\le[\sigma_d] | f: hệ số ma sát
Trục then, dập | \sigma_d=\frac{2M_z}{d_{tb}\,\psi\,Z\,F_d}\le[\sigma_d] | ψ = 0,75
Răng chữ nhật | F_d=\left(\frac{D-d}{2}-(f+r)\right)l | mm²
Răng tam giác | F_d=\frac{D-d}{2}\,l | mm²
Răng thân khai | F_d=0{,}8\,m\,l | mm²`,
      them: `### Then bằng theo đường kính trục (mm)

| $d$ | $b$ | $h$ | $t_1$ | $t_2$ |
${bang2()}

Chiều dài tiêu chuẩn: 6, 8, 10, 12, 14, 18, 20, 22, 25, 28, 32, 36, 40, 45, 50, 56, 63, 70, 80, 90, 100, 110, 125, 140, 160, 180, 200…`,
      loi: `
Lẫn số 2 và số 4 | Cắt hai bê: 2M/(b·l·d). Dập bốn hát: 4M/(h·l·d).
Quên đổi N·m ra N·mm | 1 N·m = 1 000 N·mm.
Làm tròn chiều dài xuống | Chiều dài tính được là giới hạn dưới: chọn chiều dài tiêu chuẩn lớn hơn hoặc bằng.
Chỉ tính cắt | Với then bằng, điều kiện dập thường chi phối. Phải tính cả hai rồi lấy l lớn hơn.
Đọc sai ký hiệu trục then | Z × d × D: số răng, đường kính trong, đường kính ngoài.
Đổi sai kN/cm² | 1 kN/cm² = 10 N/mm².`
    }
  });
}
