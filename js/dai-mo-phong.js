/* Chương 8, tab Học: bộ truyền đai thu theo tỉ lệ, kéo thanh trượt là hình và phép tính đổi theo.
   Hình vẽ dùng hình học chính xác (nhánh đai tiếp tuyến thật với hai bánh); phép tính theo công thức giáo trình (có ghi ≈ khi gần đúng). */
"use strict";
{
  const { $, so, soTex: s, tex, chu, luu, doc, khiMo, itChuyenDong } = Web;
  const MK = Ve.M, PI = Math.PI, DO = 180 / PI;   // đổi radian ra độ: 180/π, không dùng 57 trong hình học
  const TT = {   // tên, đơn vị, nhỏ nhất, lớn nhất, bước, giá trị đầu
    D1: ["$D_1$, bánh dẫn", "mm", 80, 400, 5, 160], D2: ["$D_2$, bánh bị dẫn", "mm", 80, 800, 5, 400], A: ["$A$, khoảng cách trục", "mm", 200, 2000, 10, 700],
    n1: ["$n_1$, vòng quay bánh dẫn", "vòng/phút", 200, 3000, 10, 1450], N: ["$N$, công suất truyền", "kW", 0.2, 12, 0.1, 3], S0: ["$S_0$, lực căng ban đầu", "N", 100, 1000, 10, 450]
  };
  const cu = doc("dai:so", {}), v = Object.fromEntries(Object.entries(TT).map(([k, t]) => [k, Web.trenThanh(cu?.[k], t) ? cu[k] : t[5]]));
  // Hai bánh không được chạm nhau, và góc ôm phải còn ý nghĩa
  const aMin = () => Math.ceil(Math.max((v.D1 + v.D2) / 2 + 30, Math.abs(v.D2 - v.D1)) / 10) * 10;
  v.A = Math.max(v.A, aMin());
  const XI = .02, PHI0 = .6;
  const tinh = () => {
    const v1 = PI * v.D1 * v.n1 / 6e4, P = 1000 * v.N / v1, L = 2 * v.A + PI / 2 * (v.D1 + v.D2) + (v.D2 - v.D1) ** 2 / (4 * v.A);
    const be = Math.asin((v.D2 - v.D1) / (2 * v.A));   // nửa góc giữa hai nhánh, hình học chính xác
    const S1 = v.S0 + P / 2, S2 = v.S0 - P / 2, phi = +(P / (2 * v.S0)).toPrecision(12);   // bỏ sai số dấu phẩy động để φ đúng bằng φ₀ vẫn tính là "≤"
    return { v1, P, L, be, i: v.D2 / (v.D1 * (1 - XI)), n2: v.n1 * v.D1 * (1 - XI) / v.D2,
      a1: 180 - (v.D2 - v.D1) / v.A * 57,                     // công thức gần đúng (8.1) của giáo trình
      a1x: 180 - 2 * be * DO,                                  // chính xác
      Lx: 2 * v.A * Math.cos(be) + PI / 2 * (v.D1 + v.D2) + be * (v.D2 - v.D1),   // chính xác
      S1, S2, phi, mat: S2 <= 0, u: v1 / (L / 1000) };
  };
  // Dấu "=" chỉ khi số hiển thị đúng bằng giá trị; làm tròn thì dùng "≈"
  const bang = (x, d = 2) => Math.abs(x - Math.round(x * 10 ** d) / 10 ** d) < 1e-9 * Math.max(1, Math.abs(x)) ? "=" : "\\approx";
  const kq = (x, d = 2) => `${bang(x, d)}${s(x, d)}`, bangChu = (x, d = 1) => bang(x, d) === "=" ? "=" : "≈";

  const BUOC = [
    { ten: "Đai truyền chuyển động", keo: ["n1"], bai: `
      <p>Bánh dẫn (bên trái) nối với động cơ. Nó quay, <b>ma sát</b> kéo dây đai chạy theo, rồi dây đai lại nhờ ma sát kéo bánh bị dẫn quay.</p>
      <p>Bánh dẫn quay theo chiều kim đồng hồ, kéo dây về phía mình ở nhánh dưới, nên nhánh dưới là <b>nhánh căng</b>. Nhánh trên được nhả ra, là <b>nhánh chùng</b>.</p>
      <div class="f" data-x="v_1=\\frac{\\pi\\cdot D_1\\cdot n_1}{60\\cdot 1\\,000}\\;(\\mathrm{m/s})"></div>
      <p class="small">$D_1$ tính bằng mm, $n_1$ bằng vòng/phút. Số 60 đổi phút ra giây, số 1 000 đổi mm ra m.</p>`,
      hoi: ["Muốn đai chạy nhanh gấp đôi mà giữ nguyên bánh đai, em làm gì?", [["Tăng $n_1$ gấp đôi", 1, "Đúng. $v_1$ tỉ lệ thuận với $n_1$."], ["Tăng khoảng cách trục $A$", 0, "$A$ không có trong công thức $v_1$. Trục xa hơn thì dây dài hơn, nhưng vẫn chạy nhanh như cũ."], ["Căng đai hơn", 0, "Căng đai làm tăng ma sát, không đổi tốc độ của bánh dẫn."]]],
      so: r => [`v_1=\\frac{\\pi\\cdot ${s(v.D1)}\\cdot ${s(v.n1)}}{60\\cdot 1\\,000}${kq(r.v1)}\\ \\mathrm{m/s}`] },
    { ten: "Tỉ số truyền i", keo: ["D1", "D2", "n1"], bai: `
      <p>Cùng một đoạn dây đi qua hai bánh. Bánh lớn có chu vi dài hơn nên quay được ít vòng hơn: <b>bánh lớn quay chậm</b>.</p>
      <div class="f" data-x="i=\\frac{n_1}{n_2}=\\frac{D_2}{D_1\\,(1-\\xi)}"></div>
      <p>$\\xi$ là hệ số trượt, thường 0,01 ÷ 0,02. Khi truyền tải, đai co giãn nên có trượt đàn hồi: bánh bị dẫn quay chậm hơn một chút so với tính theo đường kính. Đề ghi "bỏ qua trượt" thì lấy $\\xi=0$. Mô phỏng này lấy $\\xi=0{,}02$.</p>`,
      hoi: ["Bánh bị dẫn to gấp 3 bánh dẫn, bỏ qua trượt. Bánh bị dẫn quay thế nào?", [["Nhanh gấp 3 lần", 0, "Ngược lại. Một vòng của bánh lớn cần đoạn dây dài gấp 3, nên bánh lớn quay chậm hơn."], ["Chậm đi 3 lần", 1, "Đúng. $i=D_2/D_1=3$ nên $n_2=n_1/3$."], ["Bằng nhau, vì chung một dây", 0, "Hai bánh có chung tốc độ dây (m/s), không chung số vòng quay (vòng/phút)."]]],
      so: r => [`i=\\frac{${s(v.D2)}}{${s(v.D1)}\\,(1-0{,}02)}${kq(r.i, 3)}`, `n_2=\\frac{n_1\\,D_1\\,(1-\\xi)}{D_2}=\\frac{${s(v.n1)}\\cdot ${s(v.D1)}\\cdot 0{,}98}{${s(v.D2)}}${kq(r.n2, 1)}\\ \\mathrm{vòng/phút}`] },
    { ten: "Góc ôm α₁", keo: ["D1", "D2", "A"], bai: `
      <p>Góc ôm là phần bánh dẫn được dây đai ôm lấy (cung có ghi $\\alpha_1$ trên hình). Ôm càng nhiều thì ma sát càng lớn, đai càng khó trượt.</p>
      <p>Giáo trình dùng công thức gần đúng (8.1):</p>
      <div class="f" data-x="\\alpha_1\\approx 180^\\circ-\\frac{D_2-D_1}{A}\\cdot 57^\\circ"></div>
      <p>Số 57 để đổi từ radian ra độ ($180^\\circ/\\pi\\approx 57{,}3^\\circ$). Công thức này coi $\\sin\\beta\\approx\\beta$, nên chỉ gần đúng khi hai bánh chênh nhau ít so với $A$. Hình vẽ dùng hình học chính xác:</p>
      <div class="f" data-x="\\alpha_1=180^\\circ-2\\arcsin\\frac{D_2-D_1}{2A}"></div>
      <p class="note"><b>Dễ sai:</b> phải lấy $(D_2-D_1)$ chia cho $A$ và nhân 57 xong rồi mới trừ, đừng lấy 180 trừ trước. Làm bài theo giáo trình thì dùng công thức (8.1).</p>`,
      hoi: ["Góc ôm trên bánh nhỏ đang quá bé. Cách nào làm nó lớn lên?", [["Đưa hai trục ra xa nhau", 1, "Đúng. $A$ lớn lên thì phần bị trừ đi nhỏ lại. Kéo thử thanh $A$ để thấy."], ["Tăng $D_2$", 0, "$D_2$ tăng thì hiệu $D_2-D_1$ tăng, góc ôm còn bé hơn."], ["Tăng số vòng quay", 0, "Góc ôm chỉ phụ thuộc kích thước $D_1$, $D_2$, $A$."]]],
      so: r => [`\\alpha_1\\approx 180^\\circ-\\frac{${s(v.D2)}-${s(v.D1)}}{${s(v.A)}}\\cdot 57^\\circ${kq(r.a1, 1)}^\\circ\\quad\\text{(8.1)}`,
        `\\text{Chính xác: }\\alpha_1=180^\\circ-2\\arcsin\\frac{${s(v.D2)}-${s(v.D1)}}{2\\cdot ${s(v.A)}}${kq(r.a1x, 1)}^\\circ`] },
    { ten: "Chiều dài đai L", keo: ["D1", "D2", "A"], bai: `
      <p>Đi một vòng theo dây đai: hai đoạn thẳng, nửa vòng quanh bánh nhỏ, nửa vòng quanh bánh lớn, cộng một ít vì hai đoạn thẳng nằm nghiêng.</p>
      <div class="f" data-x="L\\approx\\underbrace{2A}_{\\text{hai đoạn thẳng}}+\\underbrace{\\frac{\\pi}{2}(D_1+D_2)}_{\\text{2 nửa vòng}}+\\underbrace{\\frac{(D_2-D_1)^2}{4A}}_{\\text{phần nghiêng}}"></div>
      <p>Đây là công thức gần đúng (8.2) của giáo trình, sai khác rất nhỏ so với chiều dài đo đúng trên hình (dòng "chính xác" bên dưới hình). Đai thang bán theo chiều dài tiêu chuẩn (400, 450, 500, … 2 000, 2 240, 2 500 mm…). Tính ra $L$ rồi chọn trị số tiêu chuẩn gần đó, sau đó <b>tính lại $A$</b> theo $L$ đã chọn.</p>`,
      hoi: ["Hai bánh bằng nhau ($D_1=D_2$) thì số hạng nào mất đi?", [["$2A$", 0, "Hai đoạn dây thẳng vẫn còn đó."], ["Số hạng có $\\pi$", 0, "Dây vẫn ôm nửa vòng ở mỗi bánh."], ["Số hạng $(D_2-D_1)^2$", 1, "Đúng. Hai đoạn thẳng song song với đường tâm nên không còn phần nghiêng."]]],
      so: r => [`L\\approx 2\\cdot ${s(v.A)}+\\frac{\\pi}{2}(${s(v.D1)}+${s(v.D2)})+\\frac{(${s(v.D2)}-${s(v.D1)})^2}{4\\cdot ${s(v.A)}}`, `\\phantom{L}${kq(r.L, 0)}\\ \\mathrm{mm}\\quad\\text{(8.2)}`,
        `\\text{Chính xác: }L=2A\\cos\\beta+\\frac{\\pi}{2}(D_1+D_2)+\\beta\\,(D_2-D_1)${kq(r.Lx, 0)}\\ \\mathrm{mm}`] },
    { ten: "Lực và sự trượt", keo: ["N", "S0", "D1", "n1"], bai: `
      <p>Lúc máy đứng yên, hai nhánh căng như nhau: $S_0$. Khi truyền lực vòng $P$, một nhánh căng thêm $P/2$, nhánh kia chùng đi $P/2$.</p>
      <div class="f" data-x="P=\\frac{1\\,000\\,N}{v_1}"></div>
      <div class="f" data-x="S_1=S_0+\\frac{P}{2}\\qquad S_2=S_0-\\frac{P}{2}"></div>
      <p>Đai có trượt trơn hay không thì xem hệ số kéo, so với trị số tới hạn $\\varphi_0$ (0,6 với đai da và đai vải cao su):</p>
      <div class="f" data-x="\\varphi=\\frac{P}{2S_0}\\le\\varphi_0"></div>
      <p class="small">$N$ tính bằng kW, $v_1$ bằng m/s thì $P$ ra N. Kiểm tra nhanh: $S_1-S_2$ phải bằng $P$.</p>
      <p class="note"><b>Lưu ý:</b> dây đai chỉ chịu kéo, không chịu nén. Nếu tính ra $S_2\\le 0$ (tức $P\\ge 2S_0$) thì kết quả đã vượt phạm vi khả thi của mô hình: lực âm đó không có thật. Thực tế đai trượt trơn toàn phần trên bánh, bánh bị dẫn chậm hẳn hoặc dừng. Kéo thử $N=12$ kW, $S_0=100$ N.</p>`,
      hoi: ["Máy đang chạy tốt, sau vài tháng đai bị dãn nên $S_0$ giảm. Chuyện gì dễ xảy ra?", [["Đai trượt trơn", 1, "Đúng. $P$ giữ nguyên mà $S_0$ giảm thì $\\varphi$ tăng, vượt $\\varphi_0$ là đai trượt. Kéo thử $S_0$ xuống."], ["Đai bền hơn vì đỡ căng", 0, "Lực trên trục có giảm, nhưng đai trượt sẽ nóng và mòn rất nhanh."], ["Không đổi gì", 0, "$\\varphi$ có $S_0$ ở mẫu số nên thay đổi ngay."]]],
      so: r => {
        const P2 = r.P / 2, k = Web.duSo({ v1: [r.v1, 2], P: [r.P, 0], P2: [P2, 0], S1: [r.S1, 0], S2: [r.S2, 0], phi: [r.phi, Web.leKhac(r.phi, [PHI0], 3)] },
          [["phi", q => q.P / (2 * v.S0)], ["S1", q => v.S0 + q.P2], ["S2", q => v.S0 - q.P2], ["P2", q => q.P / 2], ["P", q => 1000 * v.N / q.v1]]);
        const ct = [`P=\\frac{1\\,000\\cdot ${s(v.N, 1)}}{${s(r.v1, k.v1)}}${kq(r.P, k.P)}\\ \\mathrm{N},\\quad \\frac{P}{2}${kq(P2, k.P2)}\\ \\mathrm{N}`,
          `S_1=${s(v.S0)}+${s(P2, k.P2)}${kq(r.S1, k.S1)}\\ \\mathrm{N},\\quad S_2=${s(v.S0)}-${s(P2, k.P2)}${kq(r.S2, k.S2)}\\ \\mathrm{N}${r.mat ? "\\le 0" : ""}`,
          `\\varphi=\\frac{${s(r.P, k.P)}}{2\\cdot ${s(v.S0)}}${kq(r.phi, k.phi)}\\ ${r.phi <= PHI0 ? "\\le" : ">"}\\ \\varphi_0=0{,}6`];
        return ct;
      } },
    { ten: "Số vòng chạy u", keo: ["n1", "D1", "A"], bai: `
      <p>Mỗi lần dây uốn qua bánh đai là một lần mỏi. Trong một giây dây chạy hết bao nhiêu vòng thì gọi là số vòng chạy $u$. $u$ càng lớn, đai càng mau hỏng.</p>
      <div class="f" data-x="u=\\frac{v_1}{L}\\le [u]"></div>
      <p>$[u]$ = 3 ÷ 5 với đai dẹt, $[u]$ = 10 với đai thang.</p>
      <p class="note"><b>Dễ sai:</b> $v_1$ là m/s nên $L$ phải đổi ra <b>mét</b>. Quên đổi thì $u$ nhỏ đi 1 000 lần.</p>`,
      hoi: ["$u$ vượt quá $[u]$. Cách sửa nào hợp lý?", [["Dùng dây dài hơn", 1, "Đúng. $L$ ở mẫu số: dây dài hơn thì mỗi giây chạy ít vòng hơn. Tăng $A$ để dùng dây dài hơn."], ["Dùng dây ngắn hơn", 0, "Dây ngắn thì mỗi giây chạy nhiều vòng hơn, mau mỏi hơn."], ["Tăng công suất", 0, "Công suất không có trong công thức $u$."]]],
      so: r => { const k = Web.duSo({ v1: [r.v1, 2], L: [r.L / 1000, 3], u: [r.u, 2] }, [["u", q => q.v1 / q.L]]); return [`u=\\frac{v_1}{L}=\\frac{${s(r.v1, k.v1)}}{${s(r.L / 1000, k.L)}}${kq(r.u, k.u)}\\ \\text{vòng/giây}`]; } }
  ];

  let cao = 0, b = Web.soBuoc(doc("dai:dang", 0), 6), xong = doc("dai:buoc", {}), goc = 0, gocDai = 0, gocLon = 0, truoc = 0, rong = 600, chay = !itChuyenDong, hien = false, khung = 0;
  const hinh = $("#mo-phong");

  /* Đặt nhãn chữ không đè nét: thử lần lượt các vị trí, lấy vị trí đầu tiên không chạm bánh, nhánh đai, mép khung.
     Vị trí là tâm chân dòng chữ (text-anchor middle). */
  function datNhan(chuoi, co, ung, vc, W, H) {
    const w = chuoi.length * co * .64, h = co;
    for (const [x, y] of ung) {
      const q = [x - w / 2 - 7, y - h - 7, x + w / 2 + 7, y + h * .3 + 7];
      if (q[0] < 2 || q[2] > W - 2 || q[1] < 30 || q[3] > H - 30) continue;
      if (vc.tron.some(([cx, cy, r]) => Math.hypot(Math.max(q[0] - cx, 0, cx - q[2]), Math.max(q[1] - cy, 0, cy - q[3])) < r)) continue;
      if (vc.diem.some(([px, py]) => px > q[0] && px < q[2] && py > q[1] && py < q[3])) continue;
      return [x, y];
    }
    return null;
  }
  const mau = (c, t, x, y, o = "", W = 1e9) => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" style="fill:${c}${o}"${t.length * 14 * .6 > W - 12 ? ` textLength="${W - 12}" lengthAdjust="spacingAndGlyphs"` : ""}>${t}</text>`;

  function ve() {
    if (!hinh.clientWidth) return;
    rong = hinh.clientWidth;
    // Chiều cao hình: theo bề rộng, nhưng không cao hơn chỗ trống mà khung .sim cho phép (--svg-max, trình chiếu), để chữ không bị thu nhỏ
    const r = tinh(), R1 = v.D1 / 2, R2 = v.D2 / 2, W = rong, gioi = parseFloat(hinh.closest(".sim")?.style.getPropertyValue("--svg-max")) || 1e9;
    cao = gioi; const Ht = Math.round(Math.max(220, Math.min(340, W * .58, gioi)));
    // Dải trên (0–30) dành cho dòng thông báo, dải dưới (Ht−30…Ht) cho đường kích thước A
    const k = Math.min((W - 90) / (v.A + R1 + R2), (Ht - 116) / (2 * Math.max(R1, R2))), r1 = R1 * k, r2 = R2 * k, x1 = (W - (v.A * k + r1 + r2)) / 2 + r1, x2 = x1 + v.A * k, y = Ht / 2;
    const be = r.be, pt = (x, q, a) => [x + q * Math.cos(a), y + q * Math.sin(a)], S = p => `${p[0].toFixed(2)} ${p[1].toFixed(2)}`, U = -PI / 2 - be, X = PI / 2 + be;
    // Mất căng (S₂ ≤ 0): nhánh trên võng xuống, vẫn rời bánh theo tiếp tuyến (đường cong bậc ba có tiếp tuyến tại hai đầu)
    const mat = r.mat, d1 = mat ? .55 : 0, d2 = mat ? .3 : 0, tt = a => [Math.cos(a + PI / 2), Math.sin(a + PI / 2)];
    const P0 = pt(x1, r1, U + d1), P3 = pt(x2, r2, U - d2), B1 = pt(x1, r1, X), B2 = pt(x2, r2, X);
    let tren;
    if (mat) {
      const h = Math.hypot(P3[0] - P0[0], P3[1] - P0[1]) * .42, t0 = tt(U + d1), t3 = tt(U - d2);
      tren = `M${S(P0)}C${S([P0[0] + h * t0[0], P0[1] + h * t0[1]])} ${S([P3[0] - h * t3[0], P3[1] - h * t3[1]])} ${S(P3)}`;
    } else tren = `M${S(P0)}L${S(P3)}`;
    const duoi = `M${S(B2)}L${S(B1)}`, e2 = X - (U - d2), e1 = U + d1 + 2 * PI - X;
    const cung1 = `M${S(B1)}A${r1.toFixed(1)} ${r1.toFixed(1)} 0 ${e1 > PI ? 1 : 0} 1 ${S(P0)}`, cung2 = `M${S(P3)}A${r2.toFixed(1)} ${r2.toFixed(1)} 0 ${e2 > PI ? 1 : 0} 1 ${S(B2)}`;
    const vong = `${tren}A${r2.toFixed(1)} ${r2.toFixed(1)} 0 ${e2 > PI ? 1 : 0} 1 ${S(B2)}L${S(B1)}A${r1.toFixed(1)} ${r1.toFixed(1)} 0 ${e1 > PI ? 1 : 0} 1 ${S(P0)}`;
    const nan = (q, n) => Array.from({ length: n }, (_, i) => `<path d="M${q * .2} 0H${q * .82}" transform="rotate(${i * 360 / n})" stroke="#9aa7ba" stroke-width="${Math.max(3, q * .1)}"/>`).join("");
    const banh = (id, x, q, n, c, nen) => `<g transform="translate(${x.toFixed(2)} ${y})"><g id="${id}"><circle r="${q.toFixed(1)}" fill="${nen}" stroke="${c}" stroke-width="1.6"/><circle r="${(q * .82).toFixed(1)}" fill="#fff" stroke="${c}"/>${nan(q, n)}<circle r="${(q * .2).toFixed(1)}" fill="${c}"/></g></g>`;
    const tw = 6;
    // Vật cản cho nhãn: hai bánh (cả dây ôm) và các điểm trên nhánh đai
    const diem = [], lay = (a, c, n = 40) => { for (let i = 0; i <= n; i++) diem.push([a[0] + (c[0] - a[0]) * i / n, a[1] + (c[1] - a[1]) * i / n]); };
    if (mat) { const m = tren.match(/-?[\d.]+/g).map(Number), Q = [[m[0], m[1]], [m[2], m[3]], [m[4], m[5]], [m[6], m[7]]]; for (let i = 0; i <= 60; i++) { const t = i / 60, c = [(1 - t) ** 3, 3 * t * (1 - t) ** 2, 3 * t * t * (1 - t), t ** 3]; diem.push([0, 1].map(j => Q.reduce((z, q, n) => z + c[n] * q[j], 0))); } }
    else lay(P0, P3);
    lay(B2, B1);
    const cungDiem = (x, q, a0, a1) => { for (let i = 0; i <= 40; i++) diem.push(pt(x, q, a0 + (a1 - a0) * i / 40)); };
    cungDiem(x1, r1 + 4, X, U + d1 + 2 * PI); cungDiem(x2, r2 + 4, U - d2, X);
    const vc = { tron: [[x1, y, r1 + tw], [x2, y, r2 + tw]], diem };
    // Các vị trí thử: dọc nhánh, lùi dần ra ngoài
    const doc1 = (A_, B_, huong) => { const o = []; for (const dd of [16, 26, 38, 52, 68, 86]) for (const t of [.5, .4, .6, .3, .7, .2, .8, .1, .9, 0, 1]) o.push([A_[0] + (B_[0] - A_[0]) * t, A_[1] + (B_[1] - A_[1]) * t + huong * dd + (huong > 0 ? 10 : 0)]); return o; };
    const roi = [];   // nhãn không còn chỗ cạnh nhánh đai thì đưa lên dải trên
    const nhanh = (txt, c, A_, B_, huong) => { const p = datNhan(txt, 14, doc1(A_, B_, huong), vc, W, Ht); if (!p) roi.push([txt, c]); return p ? mau(c, txt, p[0], p[1]) : ""; };
    let them = "", bang1 = "";
    if (b === 0 || b === 4) {
      const tChung = mat ? "nhánh chùng: mất căng (S₂ ≤ 0)" : "nhánh chùng" + (b === 4 ? " " + so(r.S2, 0) + " N" : ""), tCang = "nhánh căng" + (b === 4 && !mat ? " " + so(r.S1, 0) + " N" : "");
      them += nhanh(tChung, mat ? MK.luc : MK.phu, P0, P3, -1) + nhanh(tCang, MK.luc, B1, B2, 1);
    }
    const dai1 = [];
    if (mat && (b === 0 || b === 4)) dai1.push(["S₂ ≤ 0: mô hình không khả thi, đai trượt toàn phần", MK.luc]);
    else if (mat) dai1.push(["S₂ ≤ 0 (xem bước 5): đai trượt toàn phần", MK.luc]);
    for (const [txt, c] of roi) if (!(mat && /chùng/.test(txt))) dai1.push([txt, c]); else dai1[0][0] = "S₂ ≤ 0: mất căng theo mô hình, thực tế đai trượt toàn phần";
    const vua = s_ => s_.length * 14 * .6 > W - 12 ? ` textLength="${W - 12}" lengthAdjust="spacingAndGlyphs"` : "";   // dòng dài thì co lại cho vừa khung
    if (dai1.length) bang1 = `<text x="${(W / 2).toFixed(1)}" y="20" text-anchor="middle"${vua(dai1.map(d_ => d_[0]).join(" · "))}>${dai1.map(([txt, c], i) => `<tspan style="fill:${c}">${i ? " · " : ""}${txt}</tspan>`).join("")}</text>`;
    if (b === 2) {
      them += `<path d="M${x1.toFixed(1)} ${y}L${S(P0)}M${x1.toFixed(1)} ${y}L${S(B1)}" stroke="${MK.phu}" stroke-width="1.5" stroke-dasharray="5 3"/><path d="M${S(pt(x1, r1 + 11, X))}A${(r1 + 11).toFixed(1)} ${(r1 + 11).toFixed(1)} 0 ${e1 > PI ? 1 : 0} 1 ${S(pt(x1, r1 + 11, U + d1))}" fill="none" stroke="${MK.gia}" stroke-width="3"/>`;
      const p = datNhan("α₁", 15, [[x1 - r1 - 26, y + 5], [x1 - r1 - 20, y - 18], [x1 - r1 - 20, y + 26], [x1, y + r1 + 30], [x1, y - r1 - 24]], vc, W, Ht);
      if (p) them += mau(MK.gia, "α₁", p[0], p[1], ";font-style:italic");
      if (!mat) bang1 = mau(MK.gia, `α₁ ${bangChu(r.a1x)} ${so(r.a1x, 1)}° (đo trên hình) · theo (8.1) ≈ ${so(r.a1, 1)}°`, W / 2, 20, "", W);
    }
    if (b === 1) {
      const t1 = `${so(v.n1, 0)} vòng/phút`, t2 = `${so(r.n2, 0)} vòng/phút`, quanh = (x, q) => [[x, y - q - 16], [x, y + q + 28], [x, y - q - 34], [x, y + q + 46]];
      const p1 = datNhan(t1, 14, quanh(x1, r1), vc, W, Ht), tranh = p1 ? Array.from({ length: 13 }, (_, i) => [p1[0] + (i - 6) * t1.length * .7, p1[1] - 5]) : [], p2 = datNhan(t2, 14, quanh(x2, r2), { ...vc, diem: diem.concat(tranh) }, W, Ht);   // nhãn thứ hai tránh cả nhãn thứ nhất
      if (p1 && p2) them += mau(MK.dan, t1, p1[0], p1[1]) + mau(MK.bd, t2, p2[0], p2[1]);
      else if (`n₁ = ${t1} · n₂ ≈ ${t2}`.length * 14 * .6 <= W - 12) bang1 = `<text x="${(W / 2).toFixed(1)}" y="20" text-anchor="middle"><tspan style="fill:${MK.dan}">n₁ = ${t1}</tspan><tspan style="fill:${MK.phu}"> · </tspan><tspan style="fill:${MK.bd}">n₂ ≈ ${t2}</tspan></text>`;   // hết chỗ cạnh bánh thì ghi ở dải trên
      else bang1 = mau(MK.dan, `n₁ = ${t1}`, W / 2, 16) + mau(MK.bd, `n₂ ≈ ${t2}`, W / 2, 34);   // khung hẹp: hai dòng, không co chữ
    }
    // Chú giải bước 4: đủ chỗ thì hai mục cùng một dòng, cách nhau rõ; khung hẹp (điện thoại) thì xuống hai dòng để không đè nhau
    const chuGiai = W => { const g1 = "— đoạn thẳng", g2 = "— cung ôm trên bánh"; return (g1.length + g2.length + 4) * 14 * .6 <= W - 12 ? `<text x="${(W / 2).toFixed(1)}" y="20" text-anchor="middle"><tspan style="fill:${MK.tg}">${g1}</tspan><tspan style="fill:${MK.dan}" dx="22">${g2}</tspan></text>` : mau(MK.tg, g1, W / 2, 16) + mau(MK.dan, g2, W / 2, 34); };
    hinh.innerHTML = `<svg width="${W}" height="${Ht}" viewBox="0 0 ${W} ${Ht}" role="img" aria-label="Bộ truyền đai vẽ theo tỉ lệ: bánh dẫn ${so(v.D1)} mm, bánh bị dẫn ${so(v.D2)} mm, khoảng cách trục ${so(v.A)} mm${mat ? "; nhánh chùng mất căng" : ""}">
      ${banh("s1", x1, Math.max(1.5, r1 - tw / 2), 3, MK.dan, "#fbe7cc")}${banh("s2", x2, Math.max(1.5, r2 - tw / 2), 5, MK.bd, "#dfe8fb")}
      <path d="${vong}" fill="none" stroke="#2b3442" stroke-width="${tw + 2}"/>
      ${b === 0 || b === 4 ? `<path d="${tren}" fill="none" stroke="${mat ? "#cbd5e1" : MK.phu}" stroke-width="${tw - 1}"${mat ? ' stroke-dasharray="7 5"' : ""}/><path d="${duoi}" fill="none" stroke="${MK.luc}" stroke-width="${tw + 3}"/>` : ""}
      ${b === 3 ? `<path d="${tren}${duoi}" fill="none" stroke="${MK.tg}" stroke-width="${tw + 1}"/><path d="${cung1}${cung2}" fill="none" stroke="${MK.dan}" stroke-width="${tw + 1}"/>` : ""}
      <path id="s3" d="${vong}" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="8 14"/>
      <path d="M${x1.toFixed(1)} ${Ht - 26}V${Ht - 14}M${x2.toFixed(1)} ${Ht - 26}V${Ht - 14}M${x1.toFixed(1)} ${Ht - 20}H${x2.toFixed(1)}" stroke="${MK.phu}"/>${them}${bang1}
      ${b === 3 && !mat ? chuGiai(W) : ""}
      <text class="n" x="${((x1 + x2) / 2).toFixed(1)}" y="${Ht - 4}" text-anchor="middle">A = ${so(v.A)} mm</text></svg>`;
    hinh._ = { r1, r2 };
    xoay();
    const o = $("#ket-qua");
    o.innerHTML = BUOC[b].so(r).map(t => `<div>${Web.dongThaySo(t)}</div>`).join("") + nhan(r);
    o.classList.toggle("xau", r.mat || (b === 4 && r.phi > PHI0) || (b === 5 && r.u > 10));
  }
  function nhan(r) {
    if (b === 4) {
      if (r.phi <= PHI0) return `<p><b>${chu("$\\varphi\\le\\varphi_0$: chỉ có trượt đàn hồi, bộ truyền làm việc bình thường.")}</b></p>` + (r.v1 > 30 ? `<p>${chu(`Lưu ý: $v_1\\approx ${s(r.v1, 1)}$ m/s vượt mức thường dùng (khoảng 25 ÷ 30 m/s). Lực ly tâm khi đó đáng kể, các công thức này không còn đủ.`)}</p>` : "");
      if (!r.mat) return `<p><b>${chu(`$\\varphi>\\varphi_0$: quá tải, đai có trượt trơn; $\\varphi$ càng lớn thì càng gần trượt trơn toàn phần. Đai mau mòn. Tăng $S_0$ hoặc giảm $N$.`)}</b></p><p class="small">Mô phỏng minh họa định tính: bánh bị dẫn quay chậm lại.</p>`;
      const banhTruot = v.D1 <= v.D2 ? "bánh dẫn" : "bánh bị dẫn";
      // Gọn để hình, thanh trượt, công thức và cảnh báo cùng nằm trong một màn hình; giải thích đầy đủ ở khung lưu ý của bài và giáo trình (8.4)
      return `<p><b>${chu(`Không khả thi: $S_2\\approx ${s(r.S2, 0)}$ N $\\le 0$, vượt phạm vi của mô hình.`)}</b></p><p>${chu(`Đai không chịu nén nên lực âm này không có thật; (8.4) chỉ dùng khi $P<2S_0$, không lấy $S_2=0$ rồi tính tiếp. Thực tế đai trượt trơn toàn phần trên ${banhTruot} (góc ôm nhỏ hơn), bánh bị dẫn chậm hẳn hoặc dừng (hình minh họa định tính). Cần $S_0\\ge\\frac{P}{2\\varphi_0}\\approx ${s(r.P / (2 * PHI0), 0)}$ N, hoặc giảm $N$, hoặc tăng $v_1$.`)}</p>`;
    }
    const canh = r.mat ? `<p class="small">${chu(`Với $N$ và $S_0$ đang chọn, $S_2\\le 0$: vượt phạm vi khả thi của mô hình. Hình minh họa đai trượt toàn phần. Xem bước 5.`)}</p>` : "";
    if (b === 5) return `<p><b>${r.u <= 5 ? "Đạt với đai thang; với đai dẹt cần so với [u] = 3 ÷ 5 của đề." : r.u <= 10 ? "Đạt với đai thang, không đạt với đai dẹt." : "Vượt [u] của cả đai dẹt và đai thang: đai mau hỏng vì mỏi."}</b></p>` + canh;
    return canh;
  }
  function xoay() {
    const q = hinh._;
    if (!q || !$("#s1")) return;
    $("#s1").setAttribute("transform", `rotate(${(goc / q.r1 * DO).toFixed(2)})`);
    $("#s2").setAttribute("transform", `rotate(${(gocLon / q.r2 * DO).toFixed(2)})`);
    $("#s3").setAttribute("stroke-dashoffset", (-gocDai).toFixed(1));
  }
  function chuyen(ts) {
    khung = 0;
    if (!hien || !chay) return;
    const r = tinh(), buoc = Math.min(ts - truoc, 50) / 1000 * (25 + r.v1 * 5);
    // Bánh dẫn quay theo chiều kim đồng hồ. Trượt đàn hồi: bánh bị dẫn chậm hơn (1 − ξ).
    // φ > φ₀: trượt trơn tăng dần (minh họa định tính). S₂ ≤ 0: ngoài phạm vi mô hình; đai trượt toàn phần trên bánh có góc ôm nhỏ hơn:
    // D₁ ≤ D₂ thì dây và bánh bị dẫn đứng, bánh dẫn quay trượt trong vòng đai; D₁ > D₂ thì dây chạy theo bánh dẫn, trượt trên bánh bị dẫn đang đứng.
    const tr = r.mat ? 0 : r.phi > PHI0 ? Math.max(0, 1 - (r.phi - PHI0) / .4) * (1 - XI) : 1 - XI;
    truoc = ts; goc += buoc; if (!r.mat || v.D1 > v.D2) gocDai += buoc; gocLon += buoc * tr;
    xoay(); khung = requestAnimationFrame(chuyen);
  }
  const tiep = () => { if (hien && chay && !khung) { truoc = performance.now(); khung = requestAnimationFrame(chuyen); } };

  function thanh() {
    $("#thanh-truot").innerHTML = BUOC[b].keo.map(k => `<label class="sl" for="k-${k}"><span>${chu(TT[k][0])}</span><output id="o-${k}"></output><input type="range" id="k-${k}" min="${TT[k][2]}" max="${TT[k][3]}" step="${TT[k][4]}"></label>`).join("");
    const ghi = () => BUOC[b].keo.forEach(k => { $("#k-" + k).value = v[k]; $("#o-" + k).textContent = so(v[k], 1) + " " + TT[k][1]; });
    BUOC[b].keo.forEach(k => {
      $("#k-" + k).oninput = e => {
        v[k] = +e.target.value;
        const min = aMin();
        $("#cham").hidden = v.A >= min; v.A = Math.max(v.A, min);
        ghi(); luu("dai:so", v); ve();
      };
    });
    $("#cham").hidden = true;
    ghi();
  }
  function mo(k, cuon) {
    b = k; luu("dai:dang", b);
    const B = BUOC[b];
    $("#buoc").innerHTML = BUOC.map((x, i) => `<button type="button" class="${xong[i] ? "done" : ""}"${i === b ? ' aria-current="step"' : ""}><i>${i + 1}</i>${x.ten}</button>`).join("");
    [...$("#buoc").children].forEach((e, i) => { e.onclick = () => mo(i); });
    const dang = $("#buoc").children[b]; $("#buoc").scrollLeft = dang.offsetLeft - $("#buoc").offsetLeft - 40;
    $("#bai").innerHTML = `<h2>${B.ten}</h2>${chu(B.bai)}<div class="ask"><b>Em thử đoán: ${chu(B.hoi[0])}</b><div class="opt">${B.hoi[1].map(o => `<button type="button"><span>${chu(o[0])}</span></button>`).join("")}</div><p class="fb" id="fb-bai" aria-live="polite"></p></div>
      <div class="navs"><button type="button" id="lui"${b ? "" : " disabled"}>← Trước</button><span class="small">Bước ${b + 1} / 6</span>${b < 5 ? '<button type="button" class="main" id="toi">Tiếp →</button>' : '<a class="btn main" href="#dai-lam-bai">Làm bài →</a>'}</div>`;
    $("#bai").querySelectorAll("[data-x]").forEach(e => { e.innerHTML = tex(e.dataset.x, 1); });
    [...$("#bai .opt").children].forEach((e, i) => {
      e.onclick = () => {
        const [, dung, loi] = B.hoi[1][i];
        [...$("#bai .opt").children].forEach(o => o.classList.remove("dung", "sai"));
        e.classList.add(dung ? "dung" : "sai");
        $("#fb-bai").className = "fb " + (dung ? "dung" : "sai"); $("#fb-bai").innerHTML = chu(loi);
        if (dung) { xong[b] = 1; luu("dai:buoc", xong); $("#buoc").children[b].classList.add("done"); }
      };
    });
    $("#lui").onclick = () => mo(b - 1, 1);
    if (b < 5) $("#toi").onclick = () => mo(b + 1, 1);
    thanh(); ve();
    if (cuon) $("#buoc").scrollIntoView({ block: "center" });
  }
  const nut = $("#mp-chay"), ghiNut = () => { nut.textContent = chay ? "Dừng" : "Chạy"; };
  nut.onclick = () => { chay = !chay; ghiNut(); tiep(); };
  $("#mp-lai").onclick = () => { for (const k in TT) v[k] = TT[k][5]; luu("dai:so", v); thanh(); ve(); };
  ghiNut(); mo(b);
  const theoCo = new ResizeObserver(() => { if (hinh.clientWidth !== rong) ve(); });
  theoCo.observe(hinh);
  // Khung .sim đổi giới hạn chiều cao hình (cuộn, trình chiếu, phóng to) thì vẽ lại cho vừa
  const sim = hinh.closest(".sim");
  if (sim) new MutationObserver(() => { const g = parseFloat(sim.style.getPropertyValue("--svg-max")) || 1e9; if (g !== cao) ve(); }).observe(sim, { attributes: true, attributeFilter: ["style"] });
  khiMo(t => { hien = t === "hoc"; if (hien) ve(); tiep(); });
  window.DAI_MP = { v, tinh, ve, mo: i => mo(i), dongSo: () => BUOC[b].so(tinh()), dat: o => { Object.assign(v, o); thanh(); ve(); } };   // cho kiểm thử
}
