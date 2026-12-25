/* Chương 14. Khớp nối (chương 11 trong bản tiếng Việt) */
"use strict";
(() => {
  const PI = Math.PI, A = "hinh/c14/";
  const goc = x => String(Math.round(x * 1000) / 1000).replace(".", ",");
  const tx = x => goc(x).replace(",", "{,}");
  const kk = x => String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, "\\,");
  const kt = x => String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f");
  const M0 = 9550000;
  // Dấu "=" chỉ khi số hiển thị đúng bằng giá trị thật; đã làm tròn thì dùng "≈"
  const eq = (x, k = 0) => Math.abs(x - Math.round(x * 10 ** k) / 10 ** k) <= 1e-9 * Math.max(1, Math.abs(x)) ? "=" : "\\approx";
  const t2 = (x, k = 2) => Web.so(x, k).replace(",", "{,}");
  const THEN = d => d <= 30 ? [8, 7] : d <= 38 ? [10, 8] : d <= 44 ? [12, 8] : [14, 9];

  /* ảnh dựng 3D có nhãn: L = [x ảnh, y ảnh, x chữ, y chữ, chữ, neo] */
  const gan = (ten, img, w, h, W, H, dx, dy, L, them) => V => V.khung(W, H, ten, m => V.anh(A + img + ".webp", dx, dy, w, h) + (them ? them(V, m, dx, dy) : "") + L.map(([x, y, a, b, t, k]) => V.nhan(dx + x, dy + y, a, b, t, k || "middle")).join(""));
  /* Hình 14.2a: ảnh dựng gốc vẽ phần chốt nằm trong trục thành vệt vàng cong trên mặt trục. Chốt là chi tiết thẳng xuyên qua ống và trục,
     nên che vệt cong bằng chính mặt trục bên cạnh (chép ảnh dời dọc theo dải sáng của mặt trục, độ dốc 0,22) và kéo phần chốt thẳng xuống tới mặt trục. */
  const chotThang = (V, m, dx, dy) => {
    // mặt nạ mờ biên 1 px, nới rộng 1,5 px để không còn viền vàng ở mép vùng che
    const vung = (id, P, tx, ty) => `<mask id="${m.id}${id}" maskUnits="userSpaceOnUse"><polygon points="${P.map(([x, y]) => `${x + dx},${y + dy}`).join(" ")}" fill="#fff" stroke="#fff" stroke-width="3" stroke-linejoin="round" filter="url(#${m.id}mo)"/></mask><g mask="url(#${m.id}${id})"><image href="${A}ongchot.webp" x="${dx + tx}" y="${dy + ty}" width="640" height="360"/></g>`;
    return `<filter id="${m.id}mo" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation=".8"/></filter>` + vung("c1", [[266, 142], [262, 145], [258, 148], [255, 151], [252, 153], [249, 155], [245, 157], [240, 159], [236, 161], [234, 165], [240, 167], [248, 165], [256, 162], [263, 160], [270, 158], [275, 156], [278, 153], [278, 151]], 42, -9)
      + vung("c2", [[403, 110], [398, 114], [394, 118], [389, 121], [384, 124], [379, 127], [375, 129], [370, 131], [372, 135], [380, 135], [388, 132], [396, 129], [404, 127], [412, 125], [418, 122], [423, 119], [424, 115]], -56, 12)
      + vung("c3", [[266.5, 121], [291.5, 121], [291.5, 148.9], [266.5, 154.4]], 0, 16) + vung("c4", [[403.5, 88], [427.5, 88], [427.5, 119], [403.5, 124.2]], 0, 12);
  };
  const cay = (ten, goc_, L) => V => V.khung(660, 210, ten, m => { const n = L.length, w = 660 / n - 16, x = i => 8 + i * 660 / n + w / 2; return V.R(230, 12, 200, 44, { f: "#dbe8fb", s: V.M.blue, w: 1.6, r: 8 }) + V.T(330, 40, goc_, { b: 1 }) + V.L("M330 56V84", { w: 1.6 }) + V.L(`M${x(0)} 84H${x(n - 1)}`, { w: 1.6 }) + L.map(([t, a, b], i) => V.L(`M${x(i)} 84V106`, { w: 1.6, m: m.ink }) + V.R(x(i) - w / 2, 108, w, 90, { f: "#fff", s: V.M.blue, w: 1.5, r: 8 }) + V.T(x(i), 134, t, { b: 1, c: V.M.blue }) + V.T(x(i), 160, a, { z: 14 }) + V.T(x(i), 180, b, { z: 14 })).join(""); });

  const hSo = V => V.khung(700, 420, "Sơ đồ động hệ thống dẫn động băng tải", m => {
    const { R, L, T, C } = V, noi = (x, y) => L(`M${x - 9} ${y + 13}V${y - 13}L${x + 9} ${y + 13}V${y - 13}`, { s: V.M.red, w: 3 }), o = (x, y) => L(`M${x - 9} ${y - 7}h18M${x - 9} ${y + 7}h18`, { w: 2.4 }), t = (x0, x1, y) => L(`M${x0} ${y}H${x1}`, { w: 3 }), k = (x, y) => L(`M${x - 6} ${y - 6}l12 12m0 -12l-12 12`, { w: 2 });
    return R(40, 55, 110, 70, { f: "#dbe8fb", w: 2, r: 8 }) + C(95, 90, 20, { f: "#fff", w: 1.6 }) + T(95, 97, "M", { b: 1, z: 18 }) + t(150, 182, 90) + noi(191, 90) + t(200, 352, 90) + R(222, 38, 112, 204, { f: "none", s: "#6d7c93", w: 1.6, d: "7 5" }) + R(262, 60, 32, 60, { f: "#fff", w: 2 }) + k(278, 90) + R(262, 120, 32, 100, { f: "#fff", w: 2 }) + k(278, 170) + o(236, 90) + o(320, 90) + t(222, 420, 170) + o(236, 170) + o(320, 170)
      + [380, 398].map(x => R(x - 5, 142, 10, 56, { f: "#fff", w: 2 }) + R(x - 5, 292, 10, 56, { f: "#fff", w: 2 }) + L(`M${x} 142V348`, { s: "#6d7c93", w: 1.6, d: "6 4" })).join("") + t(352, 452, 320) + o(364, 320) + o(425, 320) + noi(461, 320) + t(470, 620, 320) + o(490, 320) + o(606, 320) + R(515, 280, 66, 80, { f: "#fff", w: 2 }) + k(548, 320) + L("M548 280V214", { w: 2.4, m: m.blue }) + T(562, 226, "P", { a: "start", b: 1, i: 1, c: V.M.blue })
      + T(80, 146, "động cơ") + T(183, 146, "khớp nối", { c: V.M.red, b: 1 }) + T(278, 28, "hộp giảm tốc 1 cấp") + T(366, 96, "I", { b: 1, a: "start" }) + T(204, 176, "II", { b: 1 }) + T(420, 252, "xích 2 dãy", { a: "start" }) + T(338, 326, "III", { b: 1 }) + T(461, 364, "khớp nối", { c: V.M.red, b: 1 }) + T(548, 388, "tang băng tải");
  });
  const hAnh = gan("Khớp nối trong hệ thống truyền động", "hethong", 940, 470, 940, 520, 0, 40, [[122, 226, 110, 60, "động cơ"], [276, 184, 262, 60, "khớp nối"], [404, 160, 420, 40, "hộp giảm tốc"], [583, 210, 610, 60, "bộ truyền xích"], [720, 254, 730, 60, "khớp nối"], [808, 207, 860, 40, "băng tải"]]);

  /* bốn kiểu sai lệch */
  const hSai = V => V.khung(700, 330, "Các kiểu sai lệch của hai trục", m => {
    const mot = (x, y, ten, g, s) => `<g transform="translate(${x} ${y})">` + V.R(-120, -17, 112, 34, { f: m.thep, w: 1.6 }) + `<g transform="${g}">` + V.R(8, -17, 112, 34, { f: m.thep, w: 1.6 }) + V.L("M-4 0H140", { s: V.M.bd, w: 1.4, d: "12 4 3 4" }) + "</g>" + V.L("M-140 0H4", { s: V.M.dan, w: 1.4, d: "12 4 3 4" }) + s + V.T(0, 66, ten, { b: 1 }) + "</g>";
    return mot(175, 70, "lệch dọc trục", "translate(24 0)", V.do(-8, 34, 32, 34, "", m)) + mot(525, 70, "lệch hướng tâm", "translate(0 -16)", V.L("M8 0H136", { s: V.M.dan, w: 1, d: "4 4" })) + mot(175, 220, "lệch góc", "rotate(-9)", V.L("M8 0H136", { s: V.M.dan, w: 1, d: "4 4" }) + V.cung(0, 0, 90, -.157, 0, { s: V.M.phu, w: 2 })) + mot(525, 220, "lệch tổng hợp", "translate(12 -10) rotate(-8)", V.L("M8 0H136", { s: V.M.dan, w: 1, d: "4 4" })) + V.T(350, 318, "cam: đường tâm trục 1 (trục dẫn), xanh: đường tâm trục 2 (trục bị dẫn)");
  });

  const LOAI = [["Nối trục đĩa", "dia", "nối trục chặt"], ["Nối trục răng", "rang", "nối trục bù"], ["Nối trục vòng đệm đàn hồi", "vongdem", "nối trục đàn hồi"]];

  Chuong({
    so: 14, ten: "Khớp nối", hoi: "Trên thực tế, trục động cơ và trục hộp số khó lắp thẳng hàng tuyệt đối. Nếu nối cứng hai trục lại thì chuyện gì có thể xảy ra?",
    hinh: {
      "14.1": hSo, "14.1*": hAnh,
      loai: cay("Phân loại khớp nối", "Khớp nối", [["Nối trục", "nối, tách khi", "trục đã dừng"], ["Ly hợp", "nối, tách cả khi", "trục đang quay"], ["Ly hợp tự động", "tự nối, tự tách", "khi đang quay"]]),
      loai2: cay("Phân loại nối trục", "Nối trục", [["Nối trục chặt", "ống, đĩa", "hai trục thẳng hàng"], ["Nối trục bù", "răng, xích, chữ thập", "hai trục bị lệch"], ["Nối trục đàn hồi", "vòng đệm, hình sao,", "vỏ, răng – lò xo"]]),
      sai: hSai,
      "14.2a": gan("Nối trục ống dùng chốt", "ongchot", 640, 360, 660, 430, 10, 40, [[115, 218, 70, 150, "trục"], [275, 90, 250, 30, "chốt"], [384, 90, 420, 30, "ống nối"], [563, 115, 610, 60, "trục"]], chotThang),
      "14.2b": gan("Nối trục ống dùng then", "ongthen", 640, 360, 660, 430, 10, 40, [[115, 211, 70, 150, "trục"], [301, 151, 200, 60, "then"], [371, 77, 390, 30, "ống nối"], [576, 115, 610, 60, "trục"]]),
      "14.3": gan("Nối trục đĩa", "dia", 600, 420, 660, 470, 30, 40, [[102, 218, 60, 170, "trục"], [275, 198, 130, 110, "then"], [226, 80, 190, 50, "đĩa nối"], [339, 79, 400, 30, "bu lông"], [538, 147, 610, 90, "trục"]]),
      "14.4": gan("Nối trục răng", "rang", 600, 420, 700, 500, 50, 50, [[211, 186, 90, 170, "1"], [205, 120, 160, 60, "2"], [314, 55, 330, 28, "3"], [395, 82, 500, 50, "4"], [474, 166, 590, 110, "5"], [90, 236, 50, 330, "trục"], [550, 134, 660, 250, "trục"]]),
      "14.5": gan("Nối trục xích", "xich", 600, 420, 680, 490, 40, 45, [[77, 226, 60, 170, "trục"], [235, 110, 170, 70, "đĩa xích"], [350, 62, 390, 28, "xích con lăn hai dãy"], [346, 315, 520, 450, "vỏ hộp (nửa dưới)"], [538, 104, 630, 80, "trục"]]),
      "14.6": gan("Nối trục chữ thập tháo rời", "oldham", 640, 400, 680, 470, 20, 50, [[115, 100, 100, 40, "đầu nối 1"], [268, 115, 250, 40, "vấu"], [403, 100, 420, 40, "đĩa trung gian"], [550, 40, 600, 28, "đầu nối 2"]]),
      "14.7": gan("Nối trục vòng đệm đàn hồi", "vongdem", 600, 420, 680, 490, 40, 45, [[77, 276, 60, 210, "trục"], [365, 60, 470, 40, "vòng cao su"], [316, 82, 300, 28, "chốt"], [240, 70, 150, 60, "đĩa nối"], [256, 206, 140, 140, "then"], [545, 140, 630, 100, "trục"]]),
      "14.8": gan("Nối trục đàn hồi với đĩa hình sao, tháo rời", "sao", 640, 400, 680, 470, 20, 50, [[115, 130, 100, 60, "đầu nối 1"], [312, 185, 260, 440, "vấu"], [333, 60, 340, 30, "đĩa hình sao (cao su)"], [525, 60, 590, 40, "đầu nối 2"]]),
      "14.9": gan("Nối trục vỏ đàn hồi", "lop", 600, 460, 680, 530, 40, 45, [[205, 105, 110, 60, "vỏ cao su"], [307, 118, 400, 60, "bu lông kẹp vỏ"], [175, 190, 70, 170, "thân nối"], [499, 182, 600, 130, "trục"]]),
      "14.10": gan("Nối trục đàn hồi răng – lò xo", "loxo", 600, 420, 680, 490, 40, 45, [[64, 246, 50, 190, "trục"], [371, 68, 440, 28, "lò xo uốn lượn"], [328, 135, 160, 60, "răng"], [358, 348, 520, 460, "vỏ hộp (nửa dưới)"], [563, 130, 640, 90, "trục"]]),
      oldham: [A + "oldham.webp", 640, 400, 380, "Một loại nối trục đã tháo rời, có đĩa vàng ở giữa"], loxo: [A + "loxo.webp", 600, 420, 360, "Một loại nối trục có dây thép cam uốn lượn quanh các răng"], lop: [A + "lop.webp", 600, 460, 340, "Một loại nối trục có vỏ cao su đen phồng tròn"], xich: [A + "xich.webp", 600, 420, 360, "Một loại nối trục có xích quấn quanh"],
    },
    hoc: {
      ten: "Khớp nối thu nhỏ", dong: true,
      so: { N: ["Công suất $N$", "kW", 1, 20, .5, 5], n: ["Tốc độ $n$", "vòng/phút", 100, 3000, 20, 960], K: ["Hệ số tải trọng $K$", "", 12, 40, 1, 14, Object.fromEntries(Array.from({ length: 29 }, (_, i) => [i + 12, goc((i + 12) / 10)]))], w: ["Kiểu lệch", "", 0, 2, 1, 2, ["dọc trục", "hướng tâm", "góc"]], e: ["Độ lệch", "phần", 0, 10, 1, 6], l: ["Loại nối trục", "", 0, 2, 1, 0, ["chặt", "bù", "đàn hồi"]], c: ["Rung của động cơ", "phần", 0, 10, 1, 7], a: ["Hai trục bị lệch?", "", 0, 1, 1, 1, ["không", "có"]], b: ["Có va đập, rung?", "", 0, 1, 1, 0, ["không", "có"]], d: ["Đường kính trục $d$", "mm", 24, 50, 2, 32], lt: ["Chiều dài then $l$ (đầu vuông)", "mm", 15, 70, 5, 40] },
      tinh(v) { const Mz = M0 * v.N / v.n, Mt = Mz * v.K / 10, [b, h] = THEN(v.d), tau = 2 * Mt / v.d / b / v.lt, sig = 4 * Mt / v.d / h / v.lt; return { Mz, Mt, b, h, tau, sig, ok: tau <= 100 && sig <= 120, xau: (v.l === 0 && v.e > 0) || (v.l === 2 && v.e > 5), chon: v.b ? 2 : v.a ? 1 : 0 }; },
      ve(v, r, b, t, V) {
        const { T, M } = V, w = t * v.n / 600;
        return V.khung(360, 270, "Mô phỏng khớp nối", m => {
          const soc = (x0, x1, y, h, g) => V.R(x0, y - h, x1 - x0, 2 * h, { f: m.thep, w: 1.5 }) + (g ? [0, 1, 2].map(i => { const a = w + i * 2 * PI / 3; return Math.cos(a) > 0 ? V.L(`M${x0 + 2} ${V.f(y - h * Math.sin(a))}H${x1 - 2}`, { s: M.blue, w: 2, o: Math.cos(a) }) : ""; }).join("") : "");
          const dia = (x, y, s, f, rh) => V.R(s < 0 ? x - 46 : x, y - 26, 46, 52, { f, w: 1.5, r: 3 }) + V.R(s < 0 ? x - 15 : x, y - rh, 15, 2 * rh, { f, w: 1.5, r: 3 });
          const bl = (x, y, q, c) => [0, 1, 2, 3].map(i => { const a = w + i * PI / 2; return Math.cos(a) > -.05 ? V.R(x - 21, y - q * Math.sin(a) - 5, 42, 10, { f: c, w: 1.2, r: 2 }) : ""; }).join("");
          if (b === 0) return V.R(8, 74, 96, 104, { f: "#bcd3f5", w: 1.8, r: 10 }) + [0, 1, 2, 3, 4].map(i => V.L(`M18 ${92 + i * 17}H94`, { s: "#6e93cc", w: 2 })).join("") + V.R(18, 178, 76, 12, { f: "#8faedb", w: 1.4 }) + soc(104, 180, 126, 11, 1) + soc(180, 258, 126, 11, 1) + dia(180, 126, -1, "#f4c79a", 46) + dia(180, 126, 1, "#f4c79a", 46) + bl(180, 126, 36, "#5c6b82") + V.R(258, 66, 94, 120, { f: "#cde8d6", w: 1.8, r: 10 }) + V.C(305, 126, 34, { f: "#fff", w: 1.6 }) + [0, 1, 2, 3].map(i => V.L(`M305 126L${V.S(V.P(305, 126, 32, w + i * PI / 2))}`, { s: M.green, w: 4 })).join("") + T(56, 212, "động cơ", { b: 1 }) + T(180, 212, "khớp nối", { b: 1, c: M.org }) + T(305, 212, "máy", { b: 1 }) + T(180, 248, `cả hai trục cùng quay ${kt(v.n)} vòng/phút`, { c: M.blue, b: 1 });
          if (b === 1) { const mx = Math.max(r.Mt, 150000), k = 200 / mx, th = (y, x, c, f, l) => T(20, y - 8, l, { a: "start", b: 1, z: 15 }) + V.R(20, y, Math.max(3, x * k), 30, { f, s: c, w: 1.4, r: 3 }) + T(28 + x * k, y + 21, `${kt(x)} N·mm`, { a: "start", b: 1, z: 14 }); return th(50, r.Mz, M.gia, "#e2e8f0", "Mômen trên trục " + V.sub("M", "z")) + th(136, r.Mt, M.luc, "#f8dcd9", "Mômen tính toán " + V.sub("M", "t") + "\u00a0= K·" + V.sub("M", "z")) + T(180, 212, `nhân K = ${goc(v.K / 10)} để chịu được lúc mở máy, va đập`, { z: 14 }) + T(180, 244, v.n < 300 ? "quay chậm nên mômen rất lớn" : `${V.sub("M", "t")}\u00a0≈ ${goc(Math.round(r.Mt / 100) / 10)} N·m`, { b: 1, c: M.luc }); }
          if (b === 2) {
            const e = v.e / 10, y = 112, g = v.w === 0 ? `translate(${V.f(e * 24)} 0)` : v.w === 1 ? `translate(0 ${V.f(-e * 24)})` : `rotate(${V.f(-e * 13)} 180 ${y})`, x = r.xau, C = x ? "#f3b7b0" : v.l === 0 ? "#bcd3f5" : v.l === 1 ? "#f0d79c" : "#cde8d6";
            const p1 = soc(20, 180, y, 12, 1) + dia(v.l ? 172 : 180, y, -1, C, 50), p2 = `<g transform="${g}">` + soc(180, 330, y, 12, 1) + dia(v.l ? 188 : 180, y, 1, C, 50) + V.L(`M190 ${y}H334`, { s: M.bd, w: 1.2, d: "10 4 2 4" }) + "</g>";
            const gi = v.l === 1 ? V.R(156, y - 62, 48 + (v.w ? 0 : e * 24), 124, { f: "rgba(201,138,27,.25)", s: "#c98a1b", w: 2, r: 6 }) : v.l === 2 ? [-1, 1].map(s => { const q = v.w === 1 ? -e * 24 : v.w === 2 ? s * 0 - e * 2 : 0, dx = v.w === 0 ? e * 24 : v.w === 2 ? s * e * 9 : 0; return V.L(`M168 ${y + s * 36}L${V.f(192 + dx)} ${V.f(y + s * 36 + q)}`, { s: "#20242c", w: 14, o: .88 }); }).join("") : "";
            return p1 + p2 + gi + V.L(`M8 ${y}H176`, { s: M.dan, w: 1.2, d: "10 4 2 4" }) + (x && v.l === 0 && v.w === 0 ? T(180, 200, "Nối chặt: không lắp được, hoặc", { b: 1, c: M.red, z: 15 }) + T(180, 220, "trục, ổ chịu thêm lực dọc trục", { b: 1, c: M.red, z: 15 }) : T(180, 206, x ? (v.l === 0 ? "Nối chặt: trục bị uốn thêm, ổ dễ mau hỏng" : "Lệch lớn: cao su bị ép quá mức, mau hỏng") : !v.e ? "Hai trục thẳng hàng" : v.l === 1 ? "Nối trục bù: răng xê dịch theo độ lệch" : "Cao su biến dạng theo độ lệch", { b: 1, c: x ? M.red : M.green, z: 15 })) + T(180, x && v.l === 0 && v.w === 0 ? 246 : 236, "cam: tâm trục dẫn, xanh: tâm trục bị dẫn", { z: 14 }) + (v.l === 2 && v.e > 5 ? T(180, 260, "chỉ hợp khi độ lệch nhỏ", { z: 14, c: M.org }) : "");
          }
          if (b === 3) {
            const g = v.l === 2 ? .15 : .97, wv = (y, k, c) => V.L("M" + Array.from({ length: 81 }, (_, i) => { const u = i / 80 * 12 - t * 6; return V.S([20 + i * 4, y - k * v.c * (3 * Math.sin(u) + 1.2 * Math.sin(3.1 * u + 1))]); }).join("L"), { s: c, w: 2.6 });
            return T(20, 24, "Mômen ở trục động cơ", { a: "start", b: 1, z: 15 }) + V.L("M20 70H340", { s: "#b9c3d3", w: 1.2, d: "5 4" }) + wv(70, 1, M.red) + V.R(110, 116, 140, 30, { f: v.l === 2 ? "#cde8d6" : "#dbe8fb", s: v.l === 2 ? M.green : M.blue, w: 1.5, r: 6 }) + T(180, 136, ["nối trục chặt", "nối trục bù", "nối trục đàn hồi"][v.l], { b: 1, z: 15 }) + T(20, 172, "Mômen tới máy", { a: "start", b: 1, z: 15 }) + V.L("M20 210H340", { s: "#b9c3d3", w: 1.2, d: "5 4" }) + wv(210, g, v.l === 2 ? M.green : M.red) + T(180, 264, v.l === 2 ? "cao su hút bớt rung" : "rung truyền gần như nguyên vẹn", { b: 1, c: v.l === 2 ? M.green : M.red });
          }
          if (b === 4) { const [ten, img, nh] = LOAI[r.chon]; return V.anh(A + img + ".webp", 46, 4, 268, 188) + T(180, 214, ten, { b: 1, z: 18, c: M.blue }) + T(180, 238, `(${nh})`, { z: 15 }) + T(180, 262, ["thẳng hàng, chạy êm: nối cứng là đủ", "hai trục lệch: phải cho xê dịch", "có rung, va đập: cần cao su hoặc lò xo"][r.chon], { z: 14, c: M.green, b: 1 }); }
          const k = 2.0, x = 95, y = 120, R = v.d / 2 * k, bb = r.b * k, hh = r.h * k, L = v.lt * 1.7;
          return V.C(x, y, 74, { f: m.gach, w: 1.6 }) + V.C(x, y, R, { f: m.thep, w: 1.6 }) + V.R(x - bb / 2, y - R - hh * .45, bb, hh, { f: r.ok ? "#8fd0ab" : "#f0a59d", s: r.ok ? M.green : M.red, w: 2 }) + V.quay(x, y, R * .55, -2.6, .5, m, { s: M.vt, m: m.vt }) + T(x, 222, `d = ${v.d} mm`, { b: 1 }) + V.R(200, 74, L, bb * 1.4, { f: r.ok ? "#8fd0ab" : "#f0a59d", s: r.ok ? M.green : M.red, w: 2, r: 1.5 }) + T(200, 40, "then bằng đầu vuông", { a: "start", z: 14 }) + T(200, 62, `${r.b} × ${r.h} × ${v.lt}`, { a: "start", b: 1, z: 15 }) + T(196, 150, `cắt: ${Web.so(r.tau, 1)} / 100`, { a: "start", b: 1, z: 15, c: r.tau <= 100 ? M.green : M.red }) + T(196, 176, `dập: ${Web.so(r.sig, 1)} / 120`, { a: "start", b: 1, z: 15, c: r.sig <= 120 ? M.green : M.red }) + T(196, 200, "(N/mm²)", { a: "start", z: 14 }) + T(180, 256, r.ok ? "Then thỏa điều kiện bền" : "Then không thỏa điều kiện bền", { b: 1, c: r.ok ? M.green : M.red });
        }, { tuDo: 1 });
      },
      buoc: [
        { ten: "Khớp nối làm gì", keo: ["n"], bai: String.raw`Động cơ mua về có sẵn trục, hộp số cũng có sẵn trục. **Khớp nối** nối hai trục đó lại để truyền chuyển động và mômen xoắn.

Khớp nối **không đổi tốc độ**: hai trục nối với nhau quay cùng số vòng quay. Muốn đổi tốc độ phải dùng đai, xích hoặc bánh răng.`, hoi: ["Động cơ quay 960 vòng/phút, qua khớp nối thì trục I quay bao nhiêu?", ["480 vòng/phút", 0, "Khớp nối không giảm tốc."], ["960 vòng/phút", 1, "Đúng. Hai trục nối với nhau nên quay cùng tốc độ."]], so: v => [`n_\\text{I}=n_\\text{đc}=${v.n}\\;\\text{vòng/phút}`] },
        { ten: "Mômen tính toán", keo: ["N", "n", "K"], bai: String.raw`Mômen trên trục:

$$M_z=\frac{9\,550\,000\,N}{n}$$

Lúc mở máy hay va đập, mômen thật **lớn hơn** số này. Nên ta nhân thêm hệ số $K$ (bảng 14.1):

$$M_t=K\,M_z$$

$N$ tính bằng kW, $n$ bằng vòng/phút thì $M_t$ ra **N·mm**.`, hoi: ["Máy búa và quạt gió, máy nào có $K$ lớn hơn?", ["Máy búa", 1, "Đúng. Va đập mạnh nên $K=2\\div3$."], ["Quạt gió", 0, "Quạt chạy êm, $K$ chỉ 1,2 ÷ 1,5."]], so: (v, r) => { const k = Web.duSo({ Mz: [r.Mz, 0], Mt: [r.Mt, 0] }, [["Mt", q => v.K / 10 * q.Mz]]); return [`M_z=\\frac{9\\,550\\,000\\cdot ${tx(v.N)}}{${v.n}}${eq(r.Mz, k.Mz)}${t2(r.Mz, k.Mz)}\\;\\text{N·mm}`, `M_t=K\\,M_z=${tx(v.K / 10)}\\cdot ${t2(r.Mz, k.Mz)}${eq(r.Mz, k.Mz) === "=" ? eq(r.Mt, k.Mt) : "\\approx"}${t2(r.Mt, k.Mt)}\\;\\text{N·mm}`]; } },
        { ten: "Khi hai trục lệch", keo: ["w", "e", "l"], bai: String.raw`Lắp máy khó mà thẳng hàng tuyệt đối. Trục có thể lệch **dọc trục** (xê dịch theo đường tâm), lệch **hướng tâm** (hai đường tâm song song nhưng không trùng) hoặc lệch **góc** (hai đường tâm cắt nhau một góc nhỏ). Thường gặp lệch tổng hợp.

- **Nối trục chặt** (ống, đĩa) gần như không bù được: hai trục phải thẳng hàng; nếu lệch hướng tâm hay lệch góc, trục bị uốn thêm, ổ lăn mau hỏng; nếu lệch dọc trục thì không lắp được hoặc trục, ổ chịu thêm lực dọc trục.
- **Nối trục bù** cho hai trục xê dịch: nối trục răng nhờ khe hở và răng ăn khớp, nối trục xích nhờ xích nghiêng được trên răng đĩa, nối trục chữ thập nhờ đĩa giữa trượt trong rãnh (chủ yếu bù lệch hướng tâm).
- **Nối trục đàn hồi** bù được độ lệch **nhỏ** nhờ khâu cao su hoặc lò xo biến dạng.

Độ lệch cho phép của từng cỡ khớp nối tra trong bảng của nhà sản xuất. Kéo độ lệch rồi đổi loại nối trục để so sánh.`, hoi: ["Nối trục ống dùng được khi nào?", ["Hai trục thẳng hàng", 1, "Đúng. Đó là nối trục chặt."], ["Hai trục lệch góc", 0, "Ống cứng sẽ bẻ cong trục."]], so: (v, r) => ({ ct: [r.xau ? (v.l === 0 ? (v.w === 0 ? "\\text{nối chặt, lệch dọc trục}\\Rightarrow\\text{không lắp được hoặc trục, ổ chịu thêm lực dọc trục}" : "\\text{nối chặt và lệch}\\Rightarrow\\text{trục bị uốn thêm}") : "\\text{đàn hồi chỉ bù độ lệch nhỏ: phải căn chỉnh lại}") : !v.e ? "\\text{hai trục thẳng hàng: làm việc được}" : "\\text{bù được nếu độ lệch không vượt trị số cho phép của khớp}"], xau: r.xau }) },
        { ten: "Giảm rung", keo: ["c", "l"], bai: String.raw`Động cơ rung thì rung đó truyền sang máy.

**Nối trục đàn hồi** có cao su hoặc lò xo ở giữa. Bộ phận này biến dạng, hút bớt rung và va đập.

Nối trục chặt và nối trục bù không có phần đàn hồi nên gần như truyền hết. (Đồ thị chỉ minh họa, không phải số đo.)`, hoi: ["Phần nào của nối trục vòng đệm đàn hồi làm giảm rung?", ["Then", 0, "Then chỉ truyền mômen."], ["Vòng cao su bọc chốt (bu lông)", 1, "Đúng. Cao su biến dạng và hút rung."]], so: v => [v.l === 2 ? "\\text{có khâu đàn hồi: giảm rung}" : "\\text{không có khâu đàn hồi}"] },
        { ten: "Chọn loại", keo: ["a", "b"], bai: String.raw`Hỏi hai câu:

1. Có **va đập, rung** không? Có thì chọn **nối trục đàn hồi**.
2. Không rung, nhưng hai trục có **lệch** không? Có thì chọn **nối trục bù**.

Cả hai đều không thì **nối trục chặt** là đủ, rẻ và đơn giản.

Chọn xong loại thì chọn **cỡ** theo bảng của khớp nối: mômen cho phép của khớp không nhỏ hơn $M_t$, lỗ lắp trục phù hợp đường kính trục $d$, và số vòng quay không vượt số vòng quay cho phép.`, hoi: ["Động cơ kéo máy nén khí pittông. Chọn loại nào?", ["Nối trục đàn hồi", 1, "Đúng. Pittông gây rung và va đập."], ["Nối trục ống", 0, "Nối cứng thì rung truyền hết sang động cơ."]], so: (v, r) => [`\\text{${["nối trục chặt", "nối trục bù", "nối trục đàn hồi"][r.chon]}}`] },
        { ten: "Kiểm tra bền", keo: ["N", "n", "K", "d", "lt"], bai: String.raw`Mỗi loại khớp nối có **khâu cần kiểm tra** riêng: then lắp đĩa nối với trục, chốt và vòng cao su (nối trục vòng đệm đàn hồi), bu lông (nối trục đĩa), răng (nối trục răng). Luôn tính với $M_t=K\,M_z$ chứ không dùng $M_z$.

Ở đây kiểm tra **then bằng đầu vuông** lắp đĩa nối lên trục, dùng lại công thức (6.2), (6.3) của chương 6:

$$\tau_c=\frac{2M_t}{d\,b\,l}\le[\tau_c]\qquad\sigma_d=\frac{4M_t}{d\,h\,l}\le[\sigma_d]$$

Trong đó $l$ là **chiều dài làm việc** của then. Như giáo trình chương 6, then đầu vuông có chiều dài làm việc bằng chiều dài then. Nếu dùng then bằng **đầu tròn** thì phải thay $l$ bằng $l_{lv}\approx l-b$. Ví dụ $d=32$, then $10\times8\times40$, $M_t\approx278\,542$ N·mm: đầu vuông có $\sigma_d\approx108{,}8$ N/mm², đạt; đầu tròn có $l_{lv}=30$ mm, $\sigma_d\approx145{,}1$ N/mm², không đạt.

Nhớ: **cắt hai bê, dập bốn hát**. Ở đây lấy $[\tau_c]=100$, $[\sigma_d]=120$ N/mm² (giá trị chọn cho bài này; ví dụ ở chương 6 lấy $[\tau_c]=80$, $[\sigma_d]=100$ N/mm²). Vượt giá trị cho phép là **không thỏa** điều kiện bền.`, hoi: ["Then không đủ bền. Cách sửa nào hợp lý?", ["Lắp then dài hơn", 1, "Đúng. $l$ ở mẫu số nên ứng suất giảm. Then không được dài hơn mayơ; không đủ chỗ thì dùng hai then hoặc tăng $d$."], ["Tăng $K$", 0, "$K$ do máy quyết định, tăng lên thì ứng suất càng lớn."]], so: (v, r) => { const ka = r.tau < 10 ? 3 : 2, kb = r.sig < 10 ? 3 : 2, k = Web.duSo({ Mt: [r.Mt, 0], a: [r.tau, ka], b: [r.sig, kb] }, [["a", q => 2 * q.Mt / (v.d * r.b * v.lt)], ["b", q => 4 * q.Mt / (v.d * r.h * v.lt)]]); return { ct: [`\\tau_c=\\frac{2\\cdot ${t2(r.Mt, k.Mt)}}{${v.d}\\cdot ${r.b}\\cdot ${v.lt}}\\approx${t2(r.tau, k.a)}\\;\\text{N/mm}^2${r.tau <= 100 ? "\\le" : ">"}[\\tau_c]=100`, `\\sigma_d=\\frac{4\\cdot ${t2(r.Mt, k.Mt)}}{${v.d}\\cdot ${r.h}\\cdot ${v.lt}}\\approx${t2(r.sig, k.b)}\\;\\text{N/mm}^2${r.sig <= 120 ? "\\le" : ">"}[\\sigma_d]=120`], xau: !r.ok }; } },
      ],
    },
    gt: String.raw`## 14.1. Khái niệm chung

**Khớp nối** là chi tiết máy có công dụng nối hai trục với nhau với mục đích truyền chuyển động và công suất từ trục này sang trục kia. Ngoài nhiệm vụ chính là truyền mômen xoắn, khớp nối còn có nhiệm vụ nối các trục ngắn thành trục dài, đóng mở các cơ cấu, ngăn ngừa quá tải, giảm tải trọng động và bù sai lệch cho các trục.

Ở hệ thống truyền động như hình 14.1, để thực hiện truyền động từ động cơ tới băng tải thì trục động cơ với trục I, trục III và trục tải được nối với nhau bằng khớp nối.

[14.1] Khớp nối trong sơ đồ truyền động (ký hiệu màu đỏ)
[14.1*] Hệ thống ở hình 14.1 khi nhìn thực tế

Trong truyền động cần lựa chọn loại khớp nối phù hợp theo điều kiện làm việc cụ thể của máy hoặc cơ cấu. **Khâu yếu nhất** trong khớp nối cần được tính toán kiểm nghiệm bền. Tính chất của tải trọng tác dụng và điều kiện làm việc của khớp nối là những yếu tố cần lưu ý trong quá trình tính toán. Mômen xoắn tính toán cho khớp nối được tính bằng cách nhân mômen xoắn của trục với hệ số tải trọng:

$$M_t=K\,M_z=9{,}55\cdot10^6\,\frac{K\,N}{n}$$

Trong đó:

- $M_z$: mômen xoắn trên trục truyền động tại vị trí có khớp nối, N·mm.
- $N$: công suất của trục tại vị trí có khớp nối, kW.
- $n$: tốc độ quay của trục tại vị trí có khớp nối, vòng/phút.
- $K$: hệ số tải trọng tính toán cho khớp nối.

Trong trường hợp sử dụng động cơ điện, hệ số tải trọng $K$ được lấy theo bảng 14.1.

**Bảng 14.1. Hệ số tải trọng tính toán cho khớp nối**

| Bộ phận công tác | $K$ |
| Băng tải, quạt gió, máy cắt kim loại có chuyển động liên tục không đảo chiều | 1,2 ÷ 1,5 |
| Xích tải, vít tải, máng cào, bơm ly tâm | 1,5 ÷ 2 |
| Máy cắt kim loại có chuyển động tịnh tiến đảo chiều | 1,5 ÷ 2,5 |
| Bơm pittông, máy nén khí kiểu pittông, máy nghiền, máy búa, máy cắt tấm, máy cán thép | 2 ÷ 3 |
| Guồng tải, máy trục, thang máy | 3 ÷ 4 |

Trong trường hợp sử dụng **động cơ đốt trong** cần phải tăng hệ số $K$ thêm 50 ÷ 70% so với trị số trong bảng.

Khớp nối được phân thành 3 loại:

[loai] Sơ đồ phân loại khớp nối

- **Nối trục** là loại khớp nối có thể thực hiện nối trục hay tách trục khi trục đã ngưng chuyển động.
- **Ly hợp** là loại khớp nối có thể thực hiện nối trục, tháo nối trục hay các chi tiết quay khác kể cả khi trục đang đứng yên hoặc đang quay.
- **Ly hợp tự động** là loại khớp nối có thể tự động nối hoặc tách các trục hay các chi tiết quay khác ngay cả khi trục đang quay.

Ngày nay, các loại khớp nối rất đa dạng và phong phú, được sử dụng rộng rãi ở nhiều lĩnh vực và nhiều loại máy khác nhau. Phạm vi của giáo trình chỉ tìm hiểu về một loại khớp nối điển hình là nối trục.

## 14.2. Nối trục

Nối trục được phân thành 3 loại:

[loai2] Sơ đồ phân loại nối trục

### 14.2.1. Nối trục chặt

Là loại nối trục được sử dụng để nối 2 trục **không có sai lệch** vị trí tương quan và có đường tâm trục trùng nhau. Trường hợp này 2 trục sau khi nối hoàn toàn cố định với nhau. Nối trục chặt thường được sử dụng nối các trục ngắn thành một trục dài hơn, vì các trục quá dài không thuận lợi trong gia công, chế tạo và vận chuyển. Các loại nối trục chặt điển hình: nối trục ống sử dụng chốt, nối trục ống sử dụng then hoặc then hoa và nối trục đĩa.

#### a. Nối trục ống

Là loại đơn giản nhất của nối trục chặt. Bao gồm một ống nối làm bằng thép hoặc gang được lắp vào hai đầu trục cần nối bằng các chốt hoặc then. Nối trục ống có kết cấu đơn giản, dễ chế tạo và giá thành rẻ. Tuy nhiên lắp ghép trục vào ống gặp khó khăn vì phải di chuyển dọc trục một khoảng lớn, đòi hỏi độ đồng trục cao. Do đó nối trục ống thường được sử dụng để lắp ghép với các trục có đường kính **nhỏ hơn 70 mm** (hình 14.2).

[14.2a] Nối trục ống dùng chốt (đã cắt một góc ống nối)
[14.2b] Nối trục ống dùng then

#### b. Nối trục đĩa

Gồm có hai đĩa nối được lắp vào hai đầu trục cần nối bằng mối ghép then, hoặc lắp có độ dôi trong trường hợp truyền tải trọng nhỏ. Hai đĩa nối được lắp cố định với nhau nhờ mối ghép bu lông (hình 14.3).

[14.3] Nối trục đĩa

### 14.2.2. Nối trục bù

Là loại nối trục **cho phép hai trục được nối có sai lệch** vị trí tương quan với nhau. Nhờ đó 2 trục có thể tự lựa vị trí thích hợp khi truyền động. Nối trục bù thích hợp sử dụng để lắp các trục có sai lệch để bù trừ độ sai lệch đó. Sai lệch có thể là lệch dọc trục, lệch hướng tâm, lệch góc và không đồng trục. Các loại nối trục bù điển hình: nối trục răng, nối trục xích và nối trục chữ thập.

[sai] Các kiểu sai lệch của hai trục (vẽ phóng đại)

#### a. Nối trục răng

Gồm có hai ống trong có răng ngoài (1 và 5) và hai ống ngoài có răng trong (2 và 4). Mỗi ống trong được lắp chặt với mỗi đầu trục cần nối, hai ống ngoài được lắp chặt với nhau bằng mối ghép bu lông (3). Truyền động được thực hiện nhờ sự ăn khớp của răng ngoài của ống trong và răng trong của ống ngoài. Sai lệch của hai trục khi nối sẽ được chuyển thành sai lệch ăn khớp cho phép của cặp bánh răng ăn khớp trong (hình 14.4).

[14.4] Nối trục răng: 1, 5 – ống trong có răng ngoài; 2, 4 – ống ngoài có răng trong; 3 – mối ghép bu lông

#### b. Nối trục xích

Gồm hai đĩa xích có số răng bằng nhau, mỗi đĩa xích được lắp cố định trên mỗi đầu trục. Xích sử dụng là xích ống con lăn một dãy hoặc hai dãy. Để đảm bảo bôi trơn và che chắn tốt, phía ngoài là lớp vỏ hộp bao quanh. Sai lệch của hai trục khi lắp sẽ được khắc phục bởi độ nghiêng cho phép của răng đĩa xích với sợi dây xích (hình 14.5).

[14.5] Nối trục xích (đã tháo nửa vỏ trên)

#### c. Nối trục chữ thập

Còn được gọi là cơ cấu Oldham, gồm hai đầu nối trục được cố định với hai đầu trục và một đĩa trung gian lắp ở giữa. Trên mỗi đầu nối trục có các vấu, các vấu của đầu trục này bố trí **vuông góc** với đầu trục kia (hình chữ thập) nên nối trục đảm bảo sự dịch chuyển tự do theo phương hướng tâm. Ngoài ra nó còn đảm bảo dịch chuyển theo phương dọc trục và dịch chuyển góc. Để lắp ghép, kích thước của vấu trên 2 đầu nối phù hợp với kích thước rãnh trên đĩa trung gian (hình 14.6).

[14.6] Nối trục chữ thập (tháo rời để thấy vấu và rãnh)

### 14.2.3. Nối trục đàn hồi

Là loại nối trục có công dụng **giảm tải trọng động, va đập và rung lắc** của hệ thống. Trong truyền động, rung động của động cơ hoặc của bộ phận công tác sẽ truyền hoàn toàn từ trục này sang trục kia nếu sử dụng nối trục chặt (trục nối cố định), trong khi đó nối trục đàn hồi có thể hấp thụ năng lượng rung động vào khâu đàn hồi và không truyền rung động hoặc truyền rất ít tới trục bên kia. Các loại nối trục đàn hồi điển hình: nối trục vòng đệm đàn hồi, nối trục đàn hồi với đĩa hình sao, nối trục vỏ đàn hồi và nối trục đàn hồi răng – lò xo.

#### a. Nối trục vòng đệm đàn hồi

Có cấu tạo giống như nối trục đĩa nhưng thân bu lông được bọc vòng đàn hồi bằng cao su để hấp thụ rung động. Vòng đàn hồi có cấu tạo đơn giản, dễ chế tạo và giá thành rẻ, do đó được sử dụng khá rộng rãi (hình 14.7).

[14.7] Nối trục vòng đệm đàn hồi (vòng cao su màu đỏ)

#### b. Nối trục đàn hồi với đĩa hình sao

Gồm 2 đầu trục có vấu, xen giữa các vấu này là lớp đệm trung gian hình cánh quạt được gọi là đĩa hình sao. Với đĩa hình sao làm bằng vật liệu cao su hoặc chất dẻo có tính đàn hồi nên rung động từ đầu trục vào được hấp thụ, hạn chế truyền tới đầu trục ra (hình 14.8).

[14.8] Nối trục đàn hồi với đĩa hình sao (tháo rời)

#### c. Nối trục vỏ đàn hồi

Có hình dạng giống bánh xe và được sử dụng rộng rãi trong ngành kỹ thuật cơ khí. Vỏ đàn hồi được làm bằng vật liệu cao su có độ cứng phù hợp để truyền được mômen xoắn từ trục vào đến trục ra. Nhờ tính đàn hồi của vỏ làm bằng vật liệu cao su nên hạn chế được rung động và sự lắp đặt trục không chính xác. Khi tính đàn hồi của vỏ không còn tốt, có thể dễ dàng thay thế lớp vỏ đàn hồi này (hình 14.9).

[14.9] Nối trục vỏ đàn hồi

#### d. Nối trục đàn hồi răng – lò xo

Có bộ phận đàn hồi là lò xo bằng thép uốn lượn quanh các răng. Dao động của trục đầu vào sẽ được hấp thụ bởi sự đàn hồi của lò xo và không truyền tới trục đầu ra (hình 14.10).

[14.10] Nối trục đàn hồi răng – lò xo (đã tháo nửa vỏ trên)

## 14.3. Câu hỏi ôn tập

1. Trình bày khái niệm nối trục, ly hợp và ly hợp tự động.
2. Phân biệt nối trục chặt, nối trục bù và nối trục đàn hồi.
3. Trình bày cấu tạo của nối trục ống. Giải thích tại sao nối trục ống được xếp là loại nối trục chặt.
4. Trình bày cấu tạo của nối trục xích. Giải thích tại sao nối trục xích được xếp là loại nối trục bù.
5. Trình bày cấu tạo của nối trục vỏ đàn hồi. Giải thích tại sao nối trục vỏ đàn hồi được xếp là loại nối trục đàn hồi.
6. Trình bày nguyên tắc làm việc của nối trục ống, nối trục đĩa, nối trục răng, nối trục xích, nối trục chữ thập, nối trục vòng đệm đàn hồi, nối trục đàn hồi với đĩa hình sao, nối trục vỏ đàn hồi và nối trục đàn hồi răng – lò xo. Hoàn thiện sơ đồ phân loại nối trục dưới đây:

| Nối trục chặt | …………… | …………… |
| Nối trục ống | …………… | …………… |
| …………… | …………… | …………… |
| | …………… | …………… |
| | | …………… |

::note Ghi chú của web: chỗ web sửa so với bản in
- Mục 14.2.2: bản in "lệch góc và không động trục" → "không đồng trục".
- Mục 14.2.2a, nối trục răng: bản in không đánh số mối ghép bu lông; web ghi "(3)" theo hình 14.4 của web.
- Mục 14.3, câu hỏi ôn tập: bản in đánh câu thứ sáu là "4" → web đánh số 6.
::`,
    bai: [
      { ten: "Bài 14.1", loai: "Bài thêm: mômen tính toán", hinh: "14.1", de: String.raw`Động cơ điện $N=5$ kW, $n=1\,460$ vòng/phút kéo băng tải. Tính mômen để chọn khớp nối giữa động cơ và trục I, lấy $K=1{,}3$.`,
        cau: [["$M_z$", "N·mm", 9550000 * 5 / 1460, 0, "Công suất kW, tốc độ vòng/phút thì mômen ra N·mm.", "M_z=\\frac{9\\,550\\,000\\cdot5}{1\\,460}\\approx32\\,705", [[32.705, "Đó là N·m. Ô này hỏi N·mm."]]], ["$M_t$", "N·mm", 1.3 * 9550000 * 5 / 1460, 0, "Nhân hệ số tải trọng $K$ vì lúc mở máy mômen lớn hơn bình thường.", "M_t=1{,}3\\cdot32\\,705\\approx42\\,517", [[25158, "Phải nhân $K$ chứ không chia."]]]] },
      { ten: "Bài 14.2", loai: "Bài thêm: kiểm tra then của khớp nối", hinh: "14.3", de: String.raw`Nối trục đĩa nối trục III với trục tang băng tải: $N=4{,}64$ kW, $n=326{,}6$ vòng/phút, $K=1{,}4$. Trục $d=45$ mm, then bằng đầu vuông 14 × 9 × 63. $[\tau_c]=100$ N/mm², $[\sigma_d]=120$ N/mm². Then có đủ bền không?<br>**Ghi chú của web:** đề trên web khác bản in: số liệu mượn từ bài 1 phần bài tập hệ thống truyền động của bản in, nhưng web lấy $K=1{,}4$ (bản in $K=1{,}3$) và đặt then ở nối trục của trục III (bản in kiểm tra then lắp bánh răng $Z_1$ trên trục I).`,
        cau: [["$M_t$", "N·mm", 9550000 * 1.4 * 4.64 / 326.6, 0, "Tính mômen trên trục rồi nhân $K$.", "M_t=\\frac{9\\,550\\,000\\cdot1{,}4\\cdot4{,}64}{326{,}6}\\approx189\\,947", [[135677, "Quên nhân $K$."]]], ["$\\tau_c$", "N/mm²", 2 * 9550000 * 1.4 * 4.64 / 326.6 / (45 * 14 * 63), 2, "Cắt hai bê: chiều rộng $b=14$.", "\\tau_c=\\frac{2\\cdot189\\,947}{45\\cdot14\\cdot63}\\approx9{,}57", [[14.89, "Cắt dùng $b=14$, không dùng $h=9$."]]], ["$\\sigma_d$", "N/mm²", 4 * 9550000 * 1.4 * 4.64 / 326.6 / (45 * 9 * 63), 2, "Dập bốn hát: chiều cao $h=9$.", "\\sigma_d=\\frac{4\\cdot189\\,947}{45\\cdot9\\cdot63}\\approx29{,}78", [[19.14, "Dập dùng $h=9$, không dùng $b=14$."], [14.89, "Dập là 4M, cắt mới là 2M."]]]], ket: "$\\tau_c\\approx9{,}57<100$ và $\\sigma_d\\approx29{,}78<120$ N/mm²: then thỏa điều kiện bền, còn dư nhiều." },
      { ten: "Bài 14.3", loai: "Bài thêm: động cơ đốt trong", de: String.raw`Động cơ diesel $N=8$ kW, $n=1\,500$ vòng/phút kéo bơm ly tâm. Theo bảng 14.1 lấy $K=1{,}5$, sau đó tăng thêm 50% vì là động cơ đốt trong. Tính mômen để chọn khớp nối.`,
        cau: [["$K$ sau khi tăng", "", 2.25, 2, "Tăng 50% là nhân 1,5.", "K=1{,}5\\cdot1{,}5=2{,}25", [[2, "Tăng 50% là nhân 1,5, không phải cộng 0,5."]]], ["$M_z$", "N·mm", 9550000 * 8 / 1500, 0, "Mômen trên trục.", "M_z=\\frac{9\\,550\\,000\\cdot8}{1\\,500}\\approx50\\,933", []], ["$M_t$", "N·mm", 114600, 0, "Nhân $K$ đã tăng.", "M_t=2{,}25\\cdot50\\,933{,}3\\approx114\\,600", [[76400, "Em dùng $K=1{,}5$, quên tăng cho động cơ đốt trong."]]]] },
    ],
    tn: String.raw`? Công thức tính mômen xoắn tính toán cho khớp nối ($N$: kW, $n$: vòng/phút):
+ $M_t=9{,}55\cdot10^6\dfrac{KN}{n}$, đơn vị N·mm | Đúng.
- $M_t=\dfrac{2\cdot9{,}55\cdot10^6KN}{d\,n}$, đơn vị N·mm | Đó là công thức lực vòng $P$, đơn vị N.
- $M_t=9{,}55\cdot10^6\dfrac{KN}{n}$, đơn vị N·m | Đúng công thức nhưng sai đơn vị. Muốn ra N·m thì dùng 9 550.
- Tất cả đều sai | Có một đáp án đúng.
? Nối trục là loại khớp nối có đặc điểm:
- Tự động nối và tách hai trục khi trục đang đứng yên hoặc chuyển động | Đó là ly hợp tự động.
+ Nối và tách hai trục khi trục đã ngừng quay | Đúng.
- Nối và tách hai trục khi đang làm việc | Đó là ly hợp.
- Tất cả đều sai | Có một đáp án đúng.
? Nối trục chặt có tính chất:
- Có khả năng bù trừ sai lệch giữa 2 trục | Đó là nối trục bù.
+ Hai trục được nối cố định với nhau | Đúng.
- Hạn chế rung động truyền từ trục này sang trục kia | Đó là nối trục đàn hồi.
- Tất cả đều sai | Có một đáp án đúng.
? Nối trục bù là dạng nối trục thích hợp để lắp ghép hai trục:
- Cố định với nhau | Đó là nối trục chặt.
+ Có sai lệch vị trí tương quan khi lắp ghép | Đúng.
- Cần giảm tải trọng động và rung lắc | Đó là nối trục đàn hồi.
- Tất cả đều sai | Có một đáp án đúng.
? Nối trục đàn hồi là loại nối trục thích hợp để lắp ghép hai trục:
- Có sai lệch không đồng trục | Việc chính của nối trục bù.
- Trùng đường tâm với nhau | Chỉ vậy thì nối trục chặt là đủ.
- Cố định với nhau | Đó là nối trục chặt.
+ Cần giảm tải trọng động và rung lắc | Đúng.
? {xich} Nối trục xích ở hình bên là loại:
- Nối trục đàn hồi | Xích thép không có phần đàn hồi.
- Nối trục chặt | Xích có thể nghiêng trên răng nên hai trục không bị ép cứng.
+ Nối trục bù | Đúng. Xích nghiêng được trên răng đĩa.
- Tất cả đều sai | Có một đáp án đúng.
? Nối trục ống là loại:
- Nối trục đàn hồi | Ống thép không đàn hồi.
+ Nối trục chặt | Đúng. Ống ép hai trục cố định với nhau.
- Nối trục bù | Ống không cho hai trục xê dịch.
- Tất cả đều sai | Có một đáp án đúng.
? {oldham} Hình bên là loại nối trục:
- Nối trục ống | Nối trục ống chỉ có một ống liền.
- Nối trục đĩa | Nối trục đĩa ghép bằng bu lông.
- Nối trục vỏ đàn hồi | Không có vỏ cao su phồng.
+ Nối trục chữ thập | Đúng. Hai vấu vuông góc nhau, lắp vào rãnh của đĩa giữa.
? {loxo} Hình bên là loại nối trục:
- Nối trục vòng đệm đàn hồi | Loại này có vòng cao su bọc chốt (bu lông).
- Nối trục vỏ đàn hồi | Loại này có vỏ cao su giống bánh xe.
+ Nối trục đàn hồi răng – lò xo | Đúng. Lò xo thép uốn lượn quanh các răng.
- Nối trục với đĩa đàn hồi hình sao | Loại này có miếng cao su hình cánh quạt.
? {lop} Bộ phận đàn hồi của nối trục trong hình là:
- Lò xo thép | Không có lò xo trong hình.
+ Vỏ cao su | Đúng. Vỏ mòn hay chai thì thay vỏ mới. (Câu web thêm.)
- Vòng cao su bọc chốt | Đó là nối trục vòng đệm đàn hồi.
- Đĩa hình sao | Đĩa hình sao nằm xen giữa các vấu.
? Trục động cơ quay 1 450 vòng/phút nối với hộp giảm tốc bằng nối trục đĩa. Trục vào của hộp giảm tốc quay:
- 725 vòng/phút | Khớp nối không giảm tốc.
+ 1 450 vòng/phút | Đúng. Hai trục nối với nhau quay cùng tốc độ. (Câu web thêm.)
- 2 900 vòng/phút | Khớp nối không tăng tốc.
- Tùy đường kính đĩa | Đường kính đĩa không ảnh hưởng tới tốc độ.
? Động cơ điện kéo băng tải có $K=1{,}2\div1{,}5$. Thay bằng động cơ đốt trong thì $K$:
- Giữ nguyên | Động cơ đốt trong quay không đều.
- Giảm một nửa | Phải tăng, không giảm.
+ Tăng thêm 50 ÷ 70% | Đúng. (Câu web thêm.)
- Bằng 1 | $K=1$ là không kể tới tải trọng động.`,
    tra: {
      ct: String.raw`Mômen trên trục | M_z=\frac{9\,550\,000\,N}{n} | N·mm, $N$ bằng kW, $n$ bằng vòng/phút
Mômen tính toán cho khớp nối | M_t=K\,M_z | N·mm
Kiểm tra cắt then trong khớp nối (web thêm theo chương 6, chương này của giáo trình không có), $l$ là chiều dài làm việc: then đầu vuông lấy $l$, đầu tròn lấy $l-b$ | \tau_c=\frac{2M_t}{d\,b\,l}\le[\tau_c] | N/mm²
Kiểm tra dập then trong khớp nối (web thêm theo chương 6, chương này của giáo trình không có), $l$ là chiều dài làm việc: then đầu vuông lấy $l$, đầu tròn lấy $l-b$ | \sigma_d=\frac{4M_t}{d\,h\,l}\le[\sigma_d] | N/mm²`,
      them: String.raw`## Hệ số tải trọng $K$ (động cơ điện)

| Máy | $K$ |
| Băng tải, quạt gió, máy cắt kim loại có chuyển động liên tục không đảo chiều | 1,2 ÷ 1,5 |
| Xích tải, vít tải, máng cào, bơm ly tâm | 1,5 ÷ 2 |
| Máy cắt kim loại có chuyển động tịnh tiến đảo chiều | 1,5 ÷ 2,5 |
| Bơm pittông, máy nén khí kiểu pittông, máy nghiền, máy búa, máy cắt tấm, máy cán thép | 2 ÷ 3 |
| Guồng tải, máy trục, thang máy | 3 ÷ 4 |

Động cơ đốt trong: tăng thêm 50 ÷ 70%.

## Nhận ra từng loại

| Loại | Nhìn thấy gì | Nhóm |
| Ống | một ống liền ôm hai đầu trục | chặt |
| Đĩa | hai đĩa ép nhau bằng bu lông | chặt |
| Răng | răng ngoài lồng trong răng trong | bù |
| Xích | xích quấn quanh hai đĩa xích | bù |
| Chữ thập | đĩa giữa có hai rãnh vuông góc | bù |
| Vòng đệm | chốt (giáo trình gọi là thân bu lông) bọc cao su | đàn hồi |
| Hình sao | miếng cao su hình cánh quạt | đàn hồi |
| Vỏ | vỏ cao su phồng như bánh xe | đàn hồi |
| Răng – lò xo | lò xo thép uốn lượn quanh răng | đàn hồi |

## Khả năng bù sai lệch (định tính)

| Loại | Dọc trục | Hướng tâm | Góc |
| Chặt (ống, đĩa) | không | không | không |
| Răng | có | có | có |
| Xích | có, nhỏ | có, nhỏ | có, nhỏ |
| Chữ thập | có | có, chủ yếu | rất nhỏ |
| Đàn hồi | nhỏ | nhỏ | nhỏ |

Trị số cho phép của từng cỡ tra trong bảng của nhà sản xuất.

## Chọn cỡ khớp nối theo bảng

$M_t=K\,M_z\le[M]$ của khớp; đường kính lỗ phù hợp $d$ trục; $n\le n_\text{max}$ của khớp.

## Kiểm tra bền một số khâu (tham khảo, ngoài giáo trình)

Theo lý thuyết chuẩn; ứng suất cho phép tra theo tài liệu thiết kế. $Z$: số chốt hoặc bu lông, $D_0$: đường kính vòng tâm chốt, bu lông; $d_c$: đường kính chốt; $l_v$: chiều dài vòng cao su trên một chốt; $l_0$: chiều dài tính toán của chốt, tra trong bảng của khớp nối; $d_b$: đường kính thân bu lông; $f$: hệ số ma sát giữa hai đĩa; $V$: lực siết một bu lông.

| Khâu | Điều kiện |
| Vòng cao su (nối trục vòng đệm đàn hồi), dập | $\sigma_d=\dfrac{2M_t}{Z\,D_0\,d_c\,l_v}\le[\sigma_d]$ |
| Chốt (nối trục vòng đệm đàn hồi), uốn | $\sigma_u=\dfrac{M_t\,l_0}{0{,}1\,d_c^3\,D_0\,Z}\le[\sigma]_u$ |
| Bu lông lắp không khe hở (nối trục đĩa), cắt | $\tau=\dfrac{8M_t}{\pi\,d_b^2\,Z\,D_0}\le[\tau]$ |
| Bu lông lắp có khe hở (nối trục đĩa), lực siết | $V\ge\dfrac{2M_t}{f\,Z\,D_0}$ để ma sát giữa hai đĩa truyền được mômen |`,
      loi: String.raw`Quên nhân $K$ | Tính khớp nối luôn dùng $M_t=K\,M_z$, không dùng $M_z$.
Tưởng khớp nối giảm tốc | Hai trục nối với nhau quay cùng tốc độ.
Lẫn nối trục với ly hợp | Nối trục phải dừng máy mới tháo được. Ly hợp tách được khi đang quay.
Lẫn nối trục bù với nối trục đàn hồi | Bù là để chịu lệch. Đàn hồi là để giảm rung. Nối trục đàn hồi có khâu đàn hồi (cao su, lò xo…).
Tăng 50% bằng cách cộng 0,5 | Tăng 50% là nhân với 1,5.
Kiểm tra chốt, bu lông bằng $M_z$ | Mọi khâu của khớp nối đều tính với $M_t=K\,M_z$.
Nghĩ nối trục đàn hồi bù được mọi độ lệch | Khâu đàn hồi chỉ bù độ lệch nhỏ; lệch lớn phải dùng nối trục bù hoặc căn chỉnh lại.`,
    },
  });
})();
