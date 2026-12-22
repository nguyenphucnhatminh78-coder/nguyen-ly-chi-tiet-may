/* Chương 8, tab Học: bộ truyền đai thu theo tỉ lệ, kéo thanh trượt là hình và phép tính đổi theo. */
"use strict";
{
  const { $, so, soTex: s, tex, chu, luu, doc, khiMo, itChuyenDong } = Web;
  const TT = {   // tên, đơn vị, nhỏ nhất, lớn nhất, bước, giá trị đầu
    D1: ["$D_1$, bánh dẫn", "mm", 80, 400, 5, 160], D2: ["$D_2$, bánh bị dẫn", "mm", 80, 800, 5, 400], A: ["$A$, khoảng cách trục", "mm", 200, 2000, 10, 700],
    n1: ["$n_1$, số vòng quay bánh dẫn", "vg/ph", 200, 3000, 10, 1450], N: ["$N$, công suất truyền", "kW", 0.2, 12, 0.1, 3], S0: ["$S_0$, lực căng ban đầu", "N", 100, 1000, 10, 450]
  };
  const v = Object.assign(Object.fromEntries(Object.entries(TT).map(([k, t]) => [k, t[5]])), doc("dai:so", {}));
  const XI = .02, PHI0 = .6;
  const tinh = () => {
    const v1 = Math.PI * v.D1 * v.n1 / 6e4, P = 1000 * v.N / v1, L = 2 * v.A + Math.PI / 2 * (v.D1 + v.D2) + (v.D2 - v.D1) ** 2 / (4 * v.A);
    return { v1, P, L, i: v.D2 / (v.D1 * (1 - XI)), n2: v.n1 * v.D1 * (1 - XI) / v.D2, a1: 180 - (v.D2 - v.D1) / v.A * 57, S1: v.S0 + P / 2, S2: v.S0 - P / 2, phi: P / (2 * v.S0), u: v1 / (L / 1000) };
  };

  const BUOC = [
    { ten: "Đai truyền chuyển động", keo: ["n1"], bai: `
      <p>Bánh dẫn (nhỏ, bên trái) nối với động cơ. Nó quay, <b>ma sát</b> kéo dây đai chạy theo, rồi dây đai lại nhờ ma sát kéo bánh bị dẫn quay.</p>
      <p>Bánh dẫn kéo dây về phía mình ở nhánh dưới, nên nhánh dưới là <b>nhánh căng</b>. Nhánh trên được nhả ra, là <b>nhánh chùng</b>.</p>
      <div class="f" data-x="v_1=\\frac{\\pi\\cdot D_1\\cdot n_1}{60\\cdot 1000}\\;(\\mathrm{m/s})"></div>
      <p class="small">$D_1$ tính bằng mm, $n_1$ bằng vg/ph. Số 60 đổi phút ra giây, số 1000 đổi mm ra m.</p>`,
      hoi: ["Muốn đai chạy nhanh gấp đôi mà giữ nguyên bánh đai, em làm gì?", [["Tăng $n_1$ gấp đôi", 1, "Đúng. $v_1$ tỉ lệ thuận với $n_1$."], ["Tăng khoảng cách trục $A$", 0, "$A$ không có trong công thức $v_1$. Trục xa hơn thì dây dài hơn, nhưng vẫn chạy nhanh như cũ."], ["Căng đai hơn", 0, "Căng đai làm tăng ma sát, không đổi tốc độ của bánh dẫn."]]],
      so: r => [`v_1=\\frac{\\pi\\cdot ${s(v.D1)}\\cdot ${s(v.n1)}}{60\\cdot 1000}=${s(r.v1)}\\ \\mathrm{m/s}`] },
    { ten: "Tỉ số truyền i", keo: ["D1", "D2", "n1"], bai: `
      <p>Cùng một đoạn dây đi qua hai bánh. Bánh lớn có chu vi dài hơn nên quay được ít vòng hơn: <b>bánh lớn quay chậm</b>.</p>
      <div class="f" data-x="i=\\frac{n_1}{n_2}=\\frac{D_2}{D_1\\,(1-\\xi)}"></div>
      <p>$\\xi$ là hệ số trượt, thường 0,01–0,02. Đai co giãn nên luôn trượt nhẹ, bánh bị dẫn quay chậm hơn một chút so với tính theo đường kính. Đề ghi "bỏ qua trượt" thì lấy $\\xi=0$.</p>`,
      hoi: ["Bánh bị dẫn to gấp 3 bánh dẫn, bỏ qua trượt. Bánh bị dẫn quay thế nào?", [["Nhanh gấp 3 lần", 0, "Ngược lại. Một vòng của bánh lớn cần đoạn dây dài gấp 3, nên bánh lớn quay chậm hơn."], ["Chậm đi 3 lần", 1, "Đúng. $i=D_2/D_1=3$ nên $n_2=n_1/3$."], ["Bằng nhau, vì chung một dây", 0, "Hai bánh có chung tốc độ dây (m/s), không chung số vòng quay (vg/ph)."]]],
      so: r => [`i=\\frac{${s(v.D2)}}{${s(v.D1)}\\,(1-0{,}02)}=${s(r.i)}`, `n_2=\\frac{n_1}{i}=\\frac{${s(v.n1)}}{${s(r.i)}}=${s(v.n1 / r.i, 0)}\\ \\mathrm{vg/ph}`] },
    { ten: "Góc ôm α₁", keo: ["D1", "D2", "A"], bai: `
      <p>Góc ôm là phần bánh dẫn được dây đai ôm lấy (cung xanh trên hình). Ôm càng nhiều thì ma sát càng lớn, đai càng khó trượt.</p>
      <div class="f" data-x="\\alpha_1=180^\\circ-\\frac{D_2-D_1}{A}\\cdot 57^\\circ"></div>
      <p>Số 57 để đổi từ radian ra độ ($180/\\pi\\approx 57$).</p>
      <p class="note"><b>Dễ sai:</b> phải lấy $(D_2-D_1)$ chia cho $A$ và nhân 57 xong rồi mới trừ, đừng lấy 180 trừ trước.</p>`,
      hoi: ["Góc ôm trên bánh nhỏ đang quá bé. Cách nào làm nó lớn lên?", [["Đưa hai trục ra xa nhau", 1, "Đúng. $A$ lớn lên thì phần bị trừ đi nhỏ lại. Kéo thử thanh $A$ để thấy."], ["Tăng $D_2$", 0, "$D_2$ tăng thì hiệu $D_2-D_1$ tăng, góc ôm còn bé hơn."], ["Tăng số vòng quay", 0, "Góc ôm chỉ phụ thuộc kích thước $D_1$, $D_2$, $A$."]]],
      so: r => [`\\alpha_1=180^\\circ-\\frac{${s(v.D2)}-${s(v.D1)}}{${s(v.A)}}\\cdot 57^\\circ=${s(r.a1, 1)}^\\circ`] },
    { ten: "Chiều dài đai L", keo: ["D1", "D2", "A"], bai: `
      <p>Đi một vòng theo dây đai: hai đoạn thẳng, nửa vòng quanh bánh nhỏ, nửa vòng quanh bánh lớn, cộng một ít vì hai đoạn thẳng nằm nghiêng.</p>
      <div class="f" data-x="L=\\underbrace{2A}_{\\text{hai đoạn thẳng}}+\\underbrace{\\frac{\\pi}{2}(D_1+D_2)}_{\\text{hai nửa vòng}}+\\underbrace{\\frac{(D_2-D_1)^2}{4A}}_{\\text{phần nghiêng}}"></div>
      <p>Đai thang bán theo chiều dài tiêu chuẩn (400, 450, 500, … 2000, 2240, 2500 mm…). Tính ra $L$ rồi chọn trị số tiêu chuẩn gần đó, sau đó <b>tính lại $A$</b> theo $L$ đã chọn.</p>`,
      hoi: ["Hai bánh bằng nhau ($D_1=D_2$) thì số hạng nào mất đi?", [["$2A$", 0, "Hai đoạn dây thẳng vẫn còn đó."], ["Số hạng có $\\pi$", 0, "Dây vẫn ôm nửa vòng ở mỗi bánh."], ["Số hạng $(D_2-D_1)^2$", 1, "Đúng. Hai đoạn thẳng song song với đường tâm nên không còn phần nghiêng."]]],
      so: r => [`L=2\\cdot ${s(v.A)}+\\frac{\\pi}{2}(${s(v.D1)}+${s(v.D2)})+\\frac{(${s(v.D2)}-${s(v.D1)})^2}{4\\cdot ${s(v.A)}}`, `\\phantom{L}=${s(r.L, 0)}\\ \\mathrm{mm}`] },
    { ten: "Lực và sự trượt", keo: ["N", "S0", "D1", "n1"], bai: `
      <p>Lúc máy đứng yên, hai nhánh căng như nhau: $S_0$. Khi truyền lực vòng $P$, một nhánh căng thêm $P/2$, nhánh kia chùng đi $P/2$.</p>
      <div class="f" data-x="P=\\frac{1000\\,N}{v_1}\\qquad S_1=S_0+\\frac{P}{2}\\qquad S_2=S_0-\\frac{P}{2}"></div>
      <p>Đai có trượt trơn hay không thì xem hệ số kéo, so với trị số tới hạn $\\varphi_0$ (0,6 với đai da và đai vải cao su):</p>
      <div class="f" data-x="\\varphi=\\frac{P}{2S_0}\\le\\varphi_0"></div>
      <p class="small">$N$ tính bằng kW, $v_1$ bằng m/s thì $P$ ra N. Kiểm tra nhanh: $S_1-S_2$ phải bằng $P$.</p>`,
      hoi: ["Máy đang chạy tốt, sau vài tháng đai bị dãn nên $S_0$ giảm. Chuyện gì dễ xảy ra?", [["Đai trượt trơn", 1, "Đúng. $P$ giữ nguyên mà $S_0$ giảm thì $\\varphi$ tăng, vượt $\\varphi_0$ là đai trượt. Kéo thử $S_0$ xuống."], ["Đai bền hơn vì đỡ căng", 0, "Lực trên trục có giảm, nhưng đai trượt sẽ nóng và mòn rất nhanh."], ["Không đổi gì", 0, "$\\varphi$ có $S_0$ ở mẫu số nên thay đổi ngay."]]],
      so: r => [`P=\\frac{1000\\cdot ${s(v.N, 1)}}{${s(r.v1)}}=${s(r.P, 0)}\\ \\mathrm{N}`, `S_1=${s(v.S0)}+${s(r.P / 2, 0)}=${s(r.S1, 0)}\\ \\mathrm{N}\\qquad S_2=${s(v.S0)}-${s(r.P / 2, 0)}=${s(r.S2, 0)}\\ \\mathrm{N}`, `\\varphi=\\frac{${s(r.P, 0)}}{2\\cdot ${s(v.S0)}}=${s(r.phi)}\\ ${r.phi <= PHI0 ? "\\le" : ">"}\\ 0{,}6`] },
    { ten: "Số vòng chạy u", keo: ["n1", "D1", "A"], bai: `
      <p>Mỗi lần dây uốn qua bánh đai là một lần mỏi. Trong một giây dây chạy hết bao nhiêu vòng thì gọi là số vòng chạy $u$. $u$ càng lớn, đai càng mau hỏng.</p>
      <div class="f" data-x="u=\\frac{v_1}{L}\\le [u]"></div>
      <p>$[u]$ = 3–5 với đai dẹt, $[u]$ = 10 với đai thang.</p>
      <p class="note"><b>Dễ sai:</b> $v_1$ là m/s nên $L$ phải đổi ra <b>mét</b>. Quên đổi thì $u$ nhỏ đi 1000 lần.</p>`,
      hoi: ["$u$ vượt quá $[u]$. Cách sửa nào hợp lý?", [["Dùng dây dài hơn", 1, "Đúng. $L$ ở mẫu số: dây dài hơn thì mỗi giây chạy ít vòng hơn. Tăng $A$ để dùng dây dài hơn."], ["Dùng dây ngắn hơn", 0, "Dây ngắn thì mỗi giây chạy nhiều vòng hơn, mau mỏi hơn."], ["Tăng công suất", 0, "Công suất không có trong công thức $u$."]]],
      so: r => [`u=\\frac{v_1}{L}=\\frac{${s(r.v1)}}{${s(r.L / 1000, 3)}}=${s(r.u)}\\ \\text{vòng/giây}`] }
  ];

  let b = Math.min(doc("dai:dang", 0), 5), xong = doc("dai:buoc", {}), goc = 0, gocLon = 0, truoc = 0, rong = 600, chay = !itChuyenDong, hien = false, khung = 0;
  const hinh = $("#mo-phong");

  function ve() {
    if (!hinh.clientWidth) return;
    rong = hinh.clientWidth;
    const r = tinh(), R1 = v.D1 / 2, R2 = v.D2 / 2, W = rong, Ht = Math.round(Math.max(250, Math.min(330, W * .56)));
    const k = Math.min((W - 90) / (v.A + R1 + R2), (Ht - 96) / (2 * Math.max(R1, R2))), r1 = R1 * k, r2 = R2 * k, x1 = (W - (v.A * k + r1 + r2)) / 2 + r1, x2 = x1 + v.A * k, y = (Ht - 26) / 2 + 4;
    const be = Math.asin((R2 - R1) / v.A), d = a => a * 180 / Math.PI, p = (x, q, a) => `${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`, U = -Math.PI / 2 - be, X = Math.PI / 2 + be;
    const chung = b === 4 ? Math.max(0, Math.min(1, r.phi)) * 16 : 6, xm = (x1 + x2) / 2 - 8, ym = y - (r1 + r2) / 2 + chung;
    const tren = `M${p(x1, r1, U)}Q${xm} ${ym} ${p(x2, r2, U)}`, duoi = `M${p(x2, r2, X)}L${p(x1, r1, X)}`;
    const vong = `${tren}A${r2} ${r2} 0 ${be > 0 ? 1 : 0} 1 ${p(x2, r2, X)}L${p(x1, r1, X)}A${r1} ${r1} 0 ${be < 0 ? 1 : 0} 1 ${p(x1, r1, U)}`;
    const nan = (q, n) => Array.from({ length: n }, (_, i) => `<path d="M${q * .2} 0H${q * .82}" transform="rotate(${i * 360 / n})" stroke="#9aa7ba" stroke-width="${Math.max(3, q * .1)}"/>`).join("");
    const banh = (id, x, q, n) => `<g transform="translate(${x} ${y})"><g id="${id}"><circle r="${q}" fill="#dfe5ee" stroke="#2b3442" stroke-width="1.5"/><circle r="${q * .82}" fill="#fff" stroke="#2b3442"/>${nan(q, n)}<circle r="${q * .2}" fill="#2b3442"/></g></g>`;
    const tw = 6, ds = Math.max(15, r2 * .16);
    let them = "";
    if (b === 0 || b === 4) them += `<text x="${xm}" y="${y - (r1 + r2) / 2 - 16}" text-anchor="middle" fill="#005ac8" style="fill:#005ac8">nhánh chùng${b === 4 ? " " + so(r.S2, 0) + " N" : ""}</text><text x="${xm}" y="${y + (r1 + r2) / 2 + 26}" text-anchor="middle" style="fill:#cd1e1e">nhánh căng${b === 4 ? " " + so(r.S1, 0) + " N" : ""}</text>`;
    if (b === 2) them += `<path d="M${x1} ${y}L${p(x1, r1, U)}M${x1} ${y}L${p(x1, r1, X)}" stroke="#008246" stroke-width="1.5"/><path d="M${p(x1, r1 + 11, X)}A${r1 + 11} ${r1 + 11} 0 ${be < 0 ? 1 : 0} 1 ${p(x1, r1 + 11, U)}" fill="none" stroke="#008246" stroke-width="5"/><text x="${Math.max(30, x1 - r1 - 10)}" y="${Math.max(18, y - r1 - 18)}" text-anchor="middle" style="fill:#008246;font-size:17px">${so(r.a1, 1)}°</text>`;
    if (b === 1) them += `<text x="${Math.max(48, x1)}" y="${y - r1 - 16}" text-anchor="middle">${so(v.n1, 0)} vg/ph</text><text x="${Math.min(W - 48, x2)}" y="${y - r2 - 14}" text-anchor="middle">${so(r.n2, 0)} vg/ph</text>`;
    hinh.innerHTML = `<svg width="${W}" height="${Ht}" viewBox="0 0 ${W} ${Ht}" role="img" aria-label="Bộ truyền đai vẽ theo tỉ lệ: bánh dẫn ${so(v.D1)} mm, bánh bị dẫn ${so(v.D2)} mm, khoảng cách trục ${so(v.A)} mm">
      ${banh("s1", x1, r1 - tw / 2, 3)}${banh("s2", x2, r2 - tw / 2, 5)}
      <path d="${vong}" fill="none" stroke="#2b3442" stroke-width="${tw + 2}"/>
      ${b === 0 || b === 4 ? `<path d="${tren}" fill="none" stroke="#005ac8" stroke-width="${tw}"/><path d="${duoi}" fill="none" stroke="#cd1e1e" stroke-width="${tw + 3}"/>` : ""}
      ${b === 3 ? `<path d="${tren}M${duoi.slice(1)}" fill="none" stroke="#e88b3a" stroke-width="${tw + 1}"/><path d="M${p(x1, r1, X)}A${r1} ${r1} 0 ${be < 0 ? 1 : 0} 1 ${p(x1, r1, U)}M${p(x2, r2, U)}A${r2} ${r2} 0 ${be > 0 ? 1 : 0} 1 ${p(x2, r2, X)}" fill="none" stroke="#008246" stroke-width="${tw + 1}"/>` : ""}
      <path id="s3" d="${vong}" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="8 14"/>
      <path d="M${x1} ${Ht - 26}V${Ht - 14}M${x2} ${Ht - 26}V${Ht - 14}M${x1} ${Ht - 20}H${x2}" stroke="#7a869a"/>${them}
      <text class="n" x="${(x1 + x2) / 2}" y="${Ht - 4}" text-anchor="middle">A = ${so(v.A)} mm</text></svg>`;
    hinh._ = { r1, r2 };
    xoay();
    const o = $("#ket-qua");
    o.innerHTML = BUOC[b].so(r).map(t => `<div>${tex("\\displaystyle " + t)}</div>`).join("") + nhan(r);
    o.classList.toggle("xau", (b === 4 && r.phi > PHI0) || (b === 5 && r.u > 10));
  }
  function nhan(r) {
    if (b === 4) return `<p><b>${r.phi <= PHI0 ? "Chỉ trượt đàn hồi, bộ truyền làm việc được." : r.S2 <= 0 ? "S₂ không còn dương: nhánh chùng hết căng, đai trượt hoàn toàn." : "Quá tải: đai bắt đầu trượt trơn. Tăng S₀ hoặc giảm N."}</b></p>`;
    if (b === 5) return `<p><b>${r.u <= 5 ? "Đạt với đai thang; với đai dẹt cần so với [u] = 3–5 của đề." : r.u <= 10 ? "Đạt với đai thang, không đạt với đai dẹt." : "Không đạt: đai mau hỏng vì mỏi."}</b></p>`;
    return "";
  }
  function xoay() {
    const q = hinh._;
    if (!q || !$("#s1")) return;
    $("#s1").setAttribute("transform", `rotate(${goc / q.r1 * 180 / Math.PI})`);
    $("#s2").setAttribute("transform", `rotate(${gocLon / q.r2 * 180 / Math.PI})`);
    $("#s3").setAttribute("stroke-dashoffset", -goc);
  }
  function chuyen(ts) {
    khung = 0;
    if (!hien || !chay) return;
    const r = tinh(), buoc = Math.min(ts - truoc, 50) / 1000 * (25 + r.v1 * 5), tr = b === 4 && r.phi > PHI0 ? Math.max(0, 1 - (r.phi - PHI0) / .4) : 1;
    truoc = ts; goc += buoc; gocLon += buoc * tr;
    xoay(); khung = requestAnimationFrame(chuyen);
  }
  const tiep = () => { if (hien && chay && !khung) { truoc = performance.now(); khung = requestAnimationFrame(chuyen); } };

  function thanh() {
    $("#thanh-truot").innerHTML = BUOC[b].keo.map(k => `<label class="sl" for="k-${k}"><span>${chu(TT[k][0])}</span><output id="o-${k}"></output><input type="range" id="k-${k}" min="${TT[k][2]}" max="${TT[k][3]}" step="${TT[k][4]}"></label>`).join("");
    const ghi = () => BUOC[b].keo.forEach(k => { $("#k-" + k).value = v[k]; $("#o-" + k).textContent = so(v[k], 1) + " " + TT[k][1]; });
    BUOC[b].keo.forEach(k => {
      $("#k-" + k).oninput = e => {
        v[k] = +e.target.value;
        // Hai bánh không được chạm nhau, và góc ôm phải còn ý nghĩa
        const min = Math.ceil(Math.max((v.D1 + v.D2) / 2 + 30, Math.abs(v.D2 - v.D1)) / 10) * 10;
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
  khiMo(t => { hien = t === "hoc"; if (hien) ve(); tiep(); });
}
