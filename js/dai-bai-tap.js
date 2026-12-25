/* Chương 8, tab Làm bài: bài tập và trắc nghiệm của giáo trình. Đáp số do trang tự tính lại từ đề. */
"use strict";
{
  const { $, so, soTex: s, tex, chu, luu, doc } = Web;
  const PI = Math.PI, DO = 180 / PI, bang = (x, d = 2) => Math.abs(x - Math.round(x * 10 ** d) / 10 ** d) < 1e-9 * Math.max(1, Math.abs(x)) ? "=" : "\\approx", kq = (x, d = 2) => bang(x, d) + s(x, d), dai = (D1, D2, A) => 2 * A + PI / 2 * (D1 + D2) + (D2 - D1) ** 2 / (4 * A), vt = (D, n) => PI * D * n / 6e4;

  // Mỗi câu: nhãn, đơn vị, đáp số, số chữ số thập phân, lời giải, các lỗi hay gặp [giá trị, lời nhắc], đáp số khác vẫn nhận [giá trị, lời nhắc]
  const B1 = (() => {
    const D1 = 125, i = 2.5, n1 = 980, D2 = i * D1, A = (D2 - D1) * 57 / 20, Ax = (D2 - D1) / (2 * Math.sin(10 / DO)), L = dai(D1, D2, A), v = vt(D1, n1), u = v / (L / 1000);
    return {
      ten: "Bài tập 8.1", loai: "Kiểm tra tuổi thọ đai dẹt",
      de: "Bộ truyền đai dẹt có đường kính bánh đai nhỏ $D_1=125$ mm, tỉ số truyền $i=2{,}5$, số vòng quay bánh dẫn $n_1=980$ vòng/phút. Góc ôm trên bánh đai nhỏ $\\alpha_1=160^\\circ$, bỏ qua trượt. Cho $[u]=5$.",
      cau: [
        ["Đường kính bánh bị dẫn $D_2$", "mm", D2, 1, ["Bỏ qua trượt nên dùng $i=D_2/D_1$, suy ra $D_2$. Chưa có $D_2$ thì chưa tính được $A$ và $L$.", "D_2=i\\cdot D_1=2{,}5\\cdot 125=312{,}5\\ \\mathrm{mm}"], [[D1 / i, "Em đã chia thay vì nhân. Bánh bị dẫn phải lớn hơn bánh dẫn khi i > 1."]]],
        ["Khoảng cách trục $A$", "mm", A, 1, ["Đề cho góc ôm nên đi ngược công thức góc ôm để tìm $A$.", `\\alpha_1\\approx 180^\\circ-\\frac{D_2-D_1}{A}\\cdot 57^\\circ\\;\\Rightarrow\\;A\\approx\\frac{(D_2-D_1)\\cdot 57^\\circ}{180^\\circ-\\alpha_1}=\\frac{187{,}5\\cdot 57}{20}${kq(A, 1)}\\ \\mathrm{mm}`], [[(D2 - D1) * 57 / 160, "Mẫu số là 180° − α₁ = 20°, không phải 160°."], [(D2 - D1) / 20, "Em quên nhân 57°."]], [[Ax, `Đúng theo hình học chính xác: $A=\\frac{D_2-D_1}{2\\sin 10^\\circ}\\approx ${s(Ax, 1)}$ mm. Giáo trình dùng công thức gần đúng (8.1) nên đáp số là ${s(A, 1)} mm.`]]],
        ["Chiều dài đai $L$", "mm", L, 0, ["Đai mắc thường (không chéo) nên dùng công thức (8.2), mọi kích thước để mm.", `L\\approx 2A+\\frac{\\pi}{2}(D_1+D_2)+\\frac{(D_2-D_1)^2}{4A}\\approx ${s(2 * A, 1)}+${s(PI / 2 * (D1 + D2), 1)}+${s((D2 - D1) ** 2 / (4 * A), 1)}${kq(L, 1)}\\ \\mathrm{mm}`], [[2 * A + PI * (D1 + D2) + (D2 - D1) ** 2 / (4 * A), "Em quên chia 2 ở số hạng π/2·(D₁ + D₂)."], [L / 1000, "Số đúng nhưng đang là mét; ô này cần mm."]]],
        ["Vận tốc đai $v_1$", "m/s", v, 2, ["Vận tốc dài trên vành bánh dẫn. Chia 60 để ra giây, chia 1 000 để ra mét.", `v_1=\\frac{\\pi\\cdot 125\\cdot 980}{60\\cdot 1\\,000}${kq(v)}\\ \\mathrm{m/s}`], [[v * 60, "Em quên chia 60 (đổi phút ra giây)."], [v * 1000, "Em quên chia 1 000 (đổi mm ra m)."], [v * 2.5, "Em đã dùng D₂. Vận tốc bánh dẫn dùng D₁."]]],
        ["Số vòng chạy đai $u$", "vòng/s", u, 2, ["$v_1$ là m/s nên đổi $L$ ra mét.", `u=\\frac{v_1}{L}\\approx\\frac{${s(v)}}{${s(L / 1000, 3)}}${kq(u)}\\ \\text{vòng/giây}`], [[u / 1000, "L phải đổi ra mét trước khi chia."], [L / 1000 / v, "Em chia ngược. u = v₁ / L."]]]
      ],
      ket: `$u\\approx ${s(u)}<[u]=5$ nên bộ truyền thỏa điều kiện số vòng chạy (tính theo độ bền lâu).`
    };
  })();
  const B2 = (() => {
    const D = 200, n = 1200, F = 400, S0 = 4000, v = vt(D, n), P = 4000 / v, S1 = S0 + P / 2, S2 = S0 - P / 2, u = v / 1.5;
    return {
      ten: "Bài tập 8.2", loai: "Lực căng và ứng suất kéo",
      de: "Bộ truyền đai dẹt truyền công suất $N_1=4$ kW. Bánh dẫn có $D_1=200$ mm, $n_1=1\\,200$ vòng/phút. Tiết diện đai rộng $b=40$ mm, dày $\\delta=10$ mm. Ứng suất căng ban đầu $\\sigma_0=10\\ \\mathrm{N/mm^2}$. Chiều dài đai $L=1\\,500$ mm.<br><span class=\"small\"><b>Ghi chú của web:</b> đề chép đúng bản in $\\sigma_0=10\\ \\mathrm{N/mm^2}$. Mục 8.4.1 khuyên đai dẹt lấy $\\sigma_0=1{,}8\\div2\\ \\mathrm{N/mm^2}$, nên trị số này có thể in nhầm (nên kiểm lại); web vẫn giải theo số của đề.</span>",
      cau: [
        ["Lực vòng $P$", "N", P, 1, ["Biết công suất và vận tốc thì ra lực. $N$ là kW nên nhân 1 000 để đổi ra W.", `v_1=\\frac{\\pi\\cdot 200\\cdot 1\\,200}{60\\cdot 1\\,000}${kq(v)}\\ \\mathrm{m/s}\\qquad P=\\frac{1\\,000\\cdot 4}{v_1}${kq(P, 1)}\\ \\mathrm{N}`], [[P / 1000, "Em quên nhân 1 000 để đổi kW ra W."], [P / 2, "Đây là P/2. Ô này hỏi cả lực vòng P."]]],
        ["Lực nhánh căng $S_1$", "N", S1, 1, ["Tìm lực căng ban đầu từ ứng suất ban đầu, rồi cộng $P/2$ cho nhánh căng.", `S_0=\\sigma_0\\cdot b\\cdot\\delta=10\\cdot 40\\cdot 10=4\\,000\\ \\mathrm{N}\\qquad S_1=S_0+\\frac{P}{2}${kq(S1, 1)}\\ \\mathrm{N}`], [[S0 + P, "Em cộng cả P. Mỗi nhánh chỉ thay đổi P/2."]], [], .002],
        ["Lực nhánh chùng $S_2$", "N", S2, 1, ["Nhánh chùng giảm đi $P/2$. Kiểm tra lại: $S_1-S_2=P$.", `S_2=S_0-\\frac{P}{2}${kq(S2, 1)}\\ \\mathrm{N}`], [[S0 - P, "Em trừ cả P. Mỗi nhánh chỉ thay đổi P/2."]], [], .002],
        ["Số vòng chạy đai $u$", "vòng/s", u, 2, ["Đổi $L=1\\,500$ mm $=1{,}5$ m.", `u=\\frac{v_1}{L}\\approx\\frac{${s(v)}}{1{,}5}${kq(u)}\\ \\text{vòng/giây}`], [[u / 1000, "L phải đổi ra mét."]]],
        ["Ứng suất kéo nhánh căng $\\sigma_{k1}$", "N/mm²", S1 / F, 2, ["Ứng suất kéo bằng lực chia diện tích tiết diện đai $F=b\\cdot\\delta=400\\ \\mathrm{mm^2}$.", `\\sigma_{k1}=\\frac{S_1}{F}\\approx\\frac{${s(S1, 1)}}{400}${kq(S1 / F)}\\ \\mathrm{N/mm^2}`], []],
        ["Ứng suất kéo nhánh chùng $\\sigma_{k2}$", "N/mm²", S2 / F, 2, ["Cùng tiết diện, chỉ thay lực $S_2$.", `\\sigma_{k2}=\\frac{S_2}{F}\\approx\\frac{${s(S2, 1)}}{400}${kq(S2 / F)}\\ \\mathrm{N/mm^2}`], [[S0 / F - P / F, "Nhánh chùng chỉ giảm σₚ/2, không phải cả σₚ."]]]
      ],
      ket: `Kiểm tra: $S_1-S_2\\approx ${s(P, 1)}$ N, đúng bằng lực vòng $P$. $S_2>0$ nên nhánh chùng vẫn còn căng. Riêng $u\\approx ${s(u)}>[u]=3\\div5$ của đai dẹt: đai mau mỏi, nên dùng đai dài hơn.<br><b>Ghi chú của web:</b> đáp số bản in ghi $\\sigma_{k2}=9{,}2\\ \\mathrm{N/mm^2}$; web sửa thành $\\sigma_{k2}\\approx ${s(S2 / F)}\\ \\mathrm{N/mm^2}$ vì chính bản in cho $S_2=3\\,840{,}75$ N và $F=400\\ \\mathrm{mm^2}$.`
    };
  })();
  const B3 = (() => {
    const D1 = 200, D2 = 600, A = 500, n1 = 900, F = 81, S0 = 800, i = D2 / D1 / .98, n2 = n1 / i, L = dai(D1, D2, A), v = vt(D1, n1), P = 3200 / v, a1 = 180 - 400 / 500 * 57, a1x = 180 - 2 * Math.asin(400 / 1000) * DO, S1 = S0 + P / 2, S2 = S0 - P / 2, u = v / (L / 1000);
    return {
      ten: "Bài tập 8.3", loai: "Bài tổng hợp đai thang",
      de: "Bộ truyền đai thang truyền công suất $N_1=3{,}2$ kW, $n_1=900$ vòng/phút. Đường kính bánh đai $D_1=200$ mm, $D_2=600$ mm, hệ số trượt $\\xi=0{,}02$, khoảng cách trục $A=500$ mm, $S_0=800$ N, tiết diện dây đai $F=81\\ \\mathrm{mm^2}$.<br><span class=\"small\"><b>Ghi chú của web:</b> với số của đề, $\\sigma_0=S_0/F\\approx 9{,}9\\ \\mathrm{N/mm^2}$, lớn hơn nhiều mức $1{,}2\\div1{,}5\\ \\mathrm{N/mm^2}$ của đai thang ở mục 8.4.1, nên $S_0$ hoặc $F$ cần kiểm lại; web vẫn giải theo số của đề.</span>",
      cau: [
        ["Tỉ số truyền $i$", "", i, 2, ["Đề cho $\\xi$ nên phải kể trượt.", `i=\\frac{D_2}{D_1(1-\\xi)}=\\frac{600}{200\\cdot 0{,}98}${kq(i)}`], [[1 / i, "Em chia ngược. i = n₁/n₂ nên lấy bánh bị dẫn chia bánh dẫn."]], [[3, "Đúng nếu bỏ qua trượt. Đề cho ξ = 0,02 nên kể trượt thì i = 3,06."]], .008],
        ["Số vòng quay bánh bị dẫn $n_2$", "vòng/phút", n2, 0, ["Kể trượt thì bánh bị dẫn quay chậm hơn 2%.", "n_2=\\frac{n_1 D_1(1-\\xi)}{D_2}=\\frac{900\\cdot 200\\cdot 0{,}98}{600}=294\\ \\text{vòng/phút}"], [[900 * i, "Bánh lớn phải quay chậm hơn: chia cho i, không nhân."]], [[300, "Đúng nếu bỏ qua trượt. Kể ξ = 0,02 thì n₂ = 294 vòng/phút."]], .008],
        ["Chiều dài đai $L$", "mm", L, 0, ["Dùng công thức (8.2), kích thước để mm.", `L\\approx 2\\cdot 500+\\frac{\\pi}{2}\\cdot 800+\\frac{400^2}{4\\cdot 500}\\approx 1\\,000+1\\,256{,}6+80${kq(L, 1)}\\ \\mathrm{mm}`], [[1000 + PI * 800 + 80, "Em quên chia 2 ở số hạng π/2·(D₁ + D₂)."], [L / 1000, "Số đúng nhưng đang là mét; ô này cần mm."]]],
        ["Vận tốc đai $v_1$", "m/s", v, 2, ["Bánh dẫn: dùng $D_1$ và $n_1$.", `v_1=\\frac{\\pi\\cdot 200\\cdot 900}{60\\cdot 1\\,000}${kq(v)}\\ \\mathrm{m/s}`], [[v * 3, "Em đã dùng D₂."], [v * 60, "Em quên chia 60."]]],
        ["Góc ôm bánh dẫn $\\alpha_1$", "°", a1, 1, ["Bánh nhỏ có góc ôm nhỏ hơn 180° nên dùng dấu trừ.", "\\alpha_1\\approx 180^\\circ-\\frac{600-200}{500}\\cdot 57^\\circ=134{,}4^\\circ"], [[360 - a1, "Đây là α₂. Bánh dẫn nhỏ dùng dấu trừ."], [180 - 400 / 500, "Em quên nhân 57°."]], [[a1x, `Đúng theo hình học chính xác: $\\alpha_1=180^\\circ-2\\arcsin 0{,}4\\approx ${s(a1x, 1)}^\\circ$. Giáo trình dùng công thức gần đúng (8.1) nên đáp số là 134,4°.`]]],
        ["Góc ôm bánh bị dẫn $\\alpha_2$", "°", 360 - a1, 1, ["Bánh lớn dùng dấu cộng. Kiểm tra: $\\alpha_1+\\alpha_2=360^\\circ$.", "\\alpha_2\\approx 180^\\circ+\\frac{600-200}{500}\\cdot 57^\\circ=225{,}6^\\circ"], [[a1, "Đây là α₁. Bánh lớn dùng dấu cộng."]], [[360 - a1x, `Đúng theo hình học chính xác: $\\alpha_2=180^\\circ+2\\arcsin 0{,}4\\approx ${s(360 - a1x, 1)}^\\circ$. Giáo trình dùng công thức gần đúng (8.1) nên đáp số là 225,6°.`]]],
        ["Lực vòng $P$", "N", P, 1, ["Công suất chia vận tốc, đổi kW ra W.", `P=\\frac{1\\,000\\cdot 3{,}2}{v_1}${kq(P, 1)}\\ \\mathrm{N}`], [[P / 1000, "Em quên nhân 1 000 để đổi kW ra W."]]],
        ["Lực nhánh căng $S_1$", "N", S1, 1, ["Nhánh căng tăng $P/2$.", `S_1=800+\\frac{P}{2}${kq(S1, 1)}\\ \\mathrm{N}`], [[S0 + P, "Em cộng cả P. Mỗi nhánh chỉ thay đổi P/2."]]],
        ["Lực nhánh chùng $S_2$", "N", S2, 1, ["Nhánh chùng giảm $P/2$.", `S_2=800-\\frac{P}{2}${kq(S2, 1)}\\ \\mathrm{N}`], [[S0 - P, "Em trừ cả P. Mỗi nhánh chỉ thay đổi P/2."]]],
        ["Ứng suất kéo nhánh căng $\\sigma_{k1}$", "N/mm²", S1 / F, 2, ["Lực chia diện tích tiết diện.", `\\sigma_{k1}=\\frac{S_1}{F}\\approx\\frac{${s(S1, 1)}}{81}${kq(S1 / F)}\\ \\mathrm{N/mm^2}`], []],
        ["Ứng suất kéo nhánh chùng $\\sigma_{k2}$", "N/mm²", S2 / F, 2, ["Cùng tiết diện, thay lực $S_2$.", `\\sigma_{k2}=\\frac{S_2}{F}\\approx\\frac{${s(S2, 1)}}{81}${kq(S2 / F)}\\ \\mathrm{N/mm^2}`], []],
        ["Số vòng chạy đai $u$", "vòng/s", u, 2, ["Đổi $L$ ra mét. Đai thang có $[u]=10$.", `u=\\frac{v_1}{L}\\approx\\frac{${s(v)}}{${s(L / 1000, 3)}}${kq(u)}\\ \\text{vòng/giây}`], [[u / 1000, "L phải đổi ra mét."]]]
      ],
      ket: `$u\\approx ${s(u)}<[u]=10$ nên bộ truyền thỏa điều kiện số vòng chạy (tính theo độ bền lâu).<br><b>Ghi chú của web:</b> đáp số bản in ghi $i=3$, $n_2=300$ vòng/phút (bỏ qua trượt dù đề cho $\\xi=0{,}02$) và $u=4{,}2$. Web kể trượt theo công thức ở mục 8.3.4 nên $i\\approx ${s(i)}$, $n_2=294$ vòng/phút (vẫn nhận 3 và 300), và tính lại $u\\approx ${s(u)}$; kết luận $u<[u]$ không đổi.`
    };
  })();
  const BAI = [B1, B2, B3];

  const gan = (x, y, e = .01) => Math.abs(x - y) <= Math.abs(y) * e + 1e-9;
  /* Cùng cách chấm với js/chuong.js. Mỗi câu: [nhãn, đơn vị, đáp số, số lẻ, [vì sao, công thức], [[giá trị sai, lời nhắc]], [[giá trị vẫn nhận, lời nhắc]], sai số, tùy chọn]
     Tùy chọn { gh: "min" }: đáp số là kích thước nhỏ nhất phải đạt; số em nhập (đã làm tròn) nhỏ hơn giá trị đúng thì cảnh báo.
     { gh: "max" }: đáp số là giới hạn trên; số em nhập lớn hơn giá trị đúng thì cảnh báo.
     Kết quả: [1 đúng | 0 sai, lời nhắc, 1 nếu đúng nhưng cần lưu ý] */
  const soLe = (x, d) => so(x, Math.max(d ?? 2, 3));
  function cham(c, t) {
    const [, dv, dung, d, , loi = [], nhan = [], ss = .01, o = {}] = c, dd = Web.docDapSo(t, dv), x = dd.so || [], tt = t.trim().replace(/[<>&$]/g, "");
    if (!x.length) return [0, dd.loi || "Em nhập một con số, ví dụ 12,5."];
    // Lời nhắc riêng cho đúng một trị số (ví dụ số làm tròn của giáo trình) xét trước, kẻo bị sai số chung che mất
    for (const [g, l] of nhan) if (x.some(q => gan(q, g, .0005))) return [1, l];
    const q = x.find(q => gan(q, dung, ss));
    if (q !== undefined) {
      // Nhập đúng số đã làm tròn như in trong lời giải (hoặc làm tròn đúng chiều) thì báo Đúng, chỉ nhắc nhẹ chiều làm tròn;
      // ⚠ chỉ khi số nhập nhỏ hơn (gh: "min") hay lớn hơn (gh: "max") số đã làm tròn in ra (lời giải in d số lẻ, lời nhắc in ít nhất 3 số lẻ). o.nhac: lời nhắc riêng (ví dụ khả năng tải C của ổ)
      const inRa = +dung.toFixed(d ?? 2), in3 = +dung.toFixed(Math.max(d ?? 2, 3)), daIn = Math.abs(q - inRa) < 1e-9 || Math.abs(q - in3) < 1e-9;
      const nhac = o.nhac || (o.gh === "min" ? "Khi chọn kích thước thì lấy tròn lên." : "Khi chọn trị số sử dụng thì lấy tròn xuống.");
      if (o.gh === "min" && q < dung * (1 - 1e-9) && q < Math.min(inRa, in3) - 1e-9) return [1, `Đúng đáp số tính toán (sai lệch do làm tròn). Nhưng ${tt} nhỏ hơn ${soLe(dung, d)} ${dv}. ${o.nhac || "Khi chọn kích thước thiết kế phải lấy tròn lên, nếu không sẽ chưa thỏa điều kiện bền."}`, 1];
      if (o.gh === "max" && q > dung * (1 + 1e-9) && q > Math.max(inRa, in3) + 1e-9) return [1, `Đúng đáp số tính toán (sai lệch do làm tròn). Nhưng ${tt} lớn hơn ${soLe(dung, d)} ${dv}. ${o.nhac || "Khi chọn trị số sử dụng phải lấy tròn xuống, nếu không sẽ chưa thỏa điều kiện bền."}`, 1];
      if (o.gh) return [1, "Đúng. " + nhac];
      return [1, "Đúng."];
    }
    for (const [g, l] of nhan) if (x.some(q => gan(q, g, .006))) return [1, l];
    const nhacLoi = Web.loiGanNhat(loi, x); if (nhacLoi) return [0, nhacLoi];
    if (o.gh === "min" && x.some(q => q > dung && q <= dung * 1.1)) return [0, (o.nhac ? "Lấy tròn lên là đúng hướng" : "Lấy tròn lên là đúng hướng khi chọn kích thước") + ", nhưng ô này cần giá trị tính được, trước khi làm tròn."];
    if (o.gh === "max" && x.some(q => q < dung && q >= dung * .9)) return [0, (o.nhac ? "Lấy tròn xuống là đúng hướng" : "Lấy tròn xuống là đúng hướng khi chọn trị số sử dụng") + ", nhưng ô này cần giá trị tính được, trước khi làm tròn."];
    return [0, x.some(q => gan(q, dung, .05)) ? "Gần đúng nhưng lệch quá 1%. Em kiểm tra lại phép tính, chú ý không làm tròn số trung gian quá sớm." : "Chưa đúng. Em xem lại công thức và đơn vị."];
  }

  $("#ds-bai").innerHTML = BAI.map((b, i) => `<article class="box ex" id="bai-${i}"><div class="exh"><h3>${b.ten}. ${b.loai}</h3><span class="small" data-d></span></div><p class="de">${chu(b.de)}</p>
    <form>${b.cau.map((c, j) => `<div class="tl"><label for="b${i}-${j}">${chu(c[0])}</label><span class="o"><input id="b${i}-${j}" inputmode="decimal" autocomplete="off"><span>${c[1]}</span></span><div class="r" aria-live="polite"></div></div>`).join("")}
    <div class="exa"><button class="main">Kiểm tra</button><button type="button" data-g aria-expanded="false">Xem lời giải</button><button type="button" data-x>Làm lại</button></div></form><ol class="giai" hidden></ol></article>`).join("");
  BAI.forEach((b, i) => {
    const o = $("#bai-" + i), k = "dai:bai" + i, ip = [...o.querySelectorAll("input")], r = [...o.querySelectorAll(".r")], g = o.querySelector(".giai"), ng = o.querySelector("[data-g]");
    const ch = () => {
      let d = 0, w = 0;
      ip.forEach((e, j) => { if (!e.value.trim()) { r[j].textContent = ""; return; } const [ok, l, canh] = cham(b.cau[j], e.value); d += ok; w += !!canh; r[j].className = "r " + (canh ? "canh" : ok ? "dung" : "sai"); r[j].innerHTML = (canh ? "⚠ " : ok ? "✔ " : "✘ ") + chu(l); });
      o.querySelector("[data-d]").textContent = `Đúng ${d}/${ip.length} câu` + (w ? `, ${w} câu cần lưu ý` : "");
    };
    const cu = doc(k, null);
    if (cu) { ip.forEach((e, j) => { e.value = cu[j] || ""; }); ch(); }
    ip.forEach(e => { e.oninput = () => luu(k, ip.map(q => q.value)); });
    o.querySelector("form").onsubmit = e => { e.preventDefault(); ch(); };
    o.querySelector("[data-x]").onclick = () => { ip.forEach(e => { e.value = ""; }); r.forEach(e => { e.textContent = ""; }); o.querySelector("[data-d]").textContent = ""; luu(k, null); g.hidden = true; ng.textContent = "Xem lời giải"; ng.setAttribute("aria-expanded", false); };
    ng.onclick = () => {
      if (!g.innerHTML) g.innerHTML = b.cau.map(c => `<li><b>${chu(c[0])}.</b> ${chu(c[4][0])}<div class="ct">${tex("\\displaystyle " + c[4][1])}</div></li>`).join("") + `<li class="kl">${chu(b.ket)}</li>`;
      g.hidden = !g.hidden; ng.setAttribute("aria-expanded", !g.hidden); ng.textContent = g.hidden ? "Xem lời giải" : "Ẩn lời giải";
    };
  });
  window.BAI_DAI = BAI; window.CHAM_DAI = cham;   // cho kiểm thử

  /* ---- Trắc nghiệm: [câu hỏi, [phương án], [đáp án đúng], [vì sao từng phương án]] ---- */
  const Q = [
    ["Kiểu truyền động nào đai thang không dùng?", ["Chéo, thường, nửa chéo", "Góc, nửa chéo, thường", "Thường, góc, chéo", "Góc, chéo, nửa chéo"], [3], ["Truyền động thường là kiểu đai thang dùng nhiều nhất.", "Truyền động thường là kiểu đai thang dùng nhiều nhất.", "Truyền động thường là kiểu đai thang dùng nhiều nhất.", "Ba kiểu này làm dây bị xoắn hoặc cọ nhau; đai thang dày và nằm trong rãnh nên thường không dùng."]],
    ["Kiểu truyền động nào có hai trục cắt nhau?", ["Góc", "Chéo", "Nửa chéo", "Cả ba câu trên đều sai"], [0], ["Truyền động góc: hai trục cắt nhau, thường 90°, cần hai bánh phụ.", "Truyền động chéo có hai trục song song, quay ngược chiều.", "Nửa chéo có hai trục chéo nhau (không cắt nhau).", "Có phương án đúng: truyền động góc."]],
    ["Cách nối đai nào dùng khi đai làm việc với vận tốc thấp (v < 10 m/s)?", ["Dán", "Khâu", "Vật nối", "Cả ba câu trên đều sai"], [2], ["Mối dán làm việc được với vận tốc cao.", "Mối khâu làm việc được với vận tốc cao.", "Vật nối nặng và cứng hơn phần đai nguyên, chạy nhanh sẽ sinh tải trọng động.", "Có phương án đúng: vật nối."]],
    ["Hệ số ma sát tương đương $f'$ của đai thang (so với $f$ của đai dẹt) bằng bao nhiêu?", ["$\\dfrac{f}{\\sin\\varphi}$", "$\\dfrac{1}{\\sin\\varphi}$", "$f$", "$3f$"], [0], ["Mục 8.1.2b: đai chêm vào rãnh nên hệ số ma sát tăng lên $f'=\\dfrac{f}{\\sin\\varphi}$, với $\\varphi=\\alpha/2$ là nửa góc rãnh. Ghi chú của web: bản in hỏi “lượng tăng hệ số ma sát so với đai dẹt”; web hỏi thẳng hệ số ma sát tương đương $f'$ cho khớp đáp án (lượng tăng thật là $f'-f$, số lần tăng là $1/\\sin\\varphi$).", "$\\dfrac{1}{\\sin\\varphi}$ là số lần tăng $f'/f$, chưa phải hệ số ma sát của đai thang.", "$f$ là hệ số ma sát của đai dẹt, chưa kể tác dụng chêm của rãnh.", "Số 3 ÷ 3,5 lần trong giáo trình nói về lực ma sát, không phải công thức của hệ số ma sát."]],
    ["$\\Delta S$ là lực tăng thêm hay giảm bớt trên mỗi nhánh đai. $\\Delta S$ bằng gì?", ["$S_0/2$", "$P/2$", "$S_1/2$", "Cả b và c"], [1], ["$S_0$ là lực căng ban đầu, có sẵn từ khi chưa quay.", "Từ $S_1-S_2=P$ mà một nhánh tăng, một nhánh giảm bằng nhau, nên mỗi nhánh đổi $P/2$.", "$S_1$ đã gồm cả $S_0$.", "Chỉ có b đúng."]],
    ["Bộ truyền đai truyền chuyển động chủ yếu nhờ yếu tố nào?", ["Cơ cấu bánh răng", "Ma sát giữa bánh đai và dây đai", "Áp suất dầu", "Lực từ trường"], [1], ["Đó là truyền động bánh răng.", "Dây được ép vào bánh nên có ma sát kéo dây đi.", "Đó là truyền động thủy lực.", "Bộ truyền đai không dùng từ trường."]],
    ["Loại đai nào có tiết diện hình chữ nhật?", ["Đai thang", "Đai tròn", "Đai dẹt", "Đai răng"], [2], ["Đai thang có tiết diện hình thang.", "Đai tròn có tiết diện hình tròn.", "Đai dẹt mỏng và rộng, tiết diện chữ nhật.", "Đai răng có răng ở mặt trong."]],
    ["Khi nào bộ truyền đai xảy ra trượt đàn hồi?", ["$V_1=V_2$", "$V_1\\ne V_2$", "$S_1=S_2$", "Cả ba câu trên đều sai"], [1], ["Hai vận tốc bằng nhau nghĩa là không trượt.", "Đai co giãn nên $V_2$ nhỏ hơn $V_1$ một chút.", "$S_1=S_2$ thì $P=0$: đai chưa truyền tải.", "Có phương án đúng."]],
    ["Ưu điểm nổi bật của đai dẹt là gì?", ["Truyền chính xác tuyệt đối", "Giá thành cao", "Uốn cong tốt, dùng được bánh đai nhỏ", "Truyền công suất thấp"], [2], ["Đai dẹt làm việc nhờ ma sát nên có trượt.", "Giá cao không phải ưu điểm.", "Đai mỏng nên uốn dễ, ứng suất uốn nhỏ.", "Đai dẹt truyền được công suất lớn."]],
    ["Hệ số kéo nằm trong khoảng nào thì đai chỉ trượt đàn hồi?", ["$0\\le\\varphi\\le\\varphi_0$", "$\\varphi_0\\le\\varphi\\le\\varphi_{max}$", "$\\varphi\\approx\\varphi_{max}$", "Cả ba câu trên đều sai"], [0], ["Trong đoạn này đường cong trượt gần như thẳng.", "Đây là giai đoạn trượt từng phần.", "Đây là giai đoạn trượt toàn phần.", "Có phương án đúng."]],
    ["Hệ số kéo bằng bao nhiêu thì bộ truyền làm việc hết công suất?", ["$\\varphi\\approx\\varphi_0$", "$\\varphi>\\varphi_0$", "$\\varphi<\\varphi_0$", "$\\varphi\\approx\\varphi_{max}$"], [0], ["Tại đây hiệu suất đạt cực đại, đai chưa trượt trơn.", "Quá tải, đai mau mòn.", "Non tải, chưa dùng hết khả năng.", "Đai trượt toàn phần, không làm việc được."]],
    ["Lớp dưới cùng của đai dẹt thường phủ gì để tăng ma sát?", ["Nhôm", "Cao su đặc biệt", "Sợi thủy tinh", "Vải bố"], [1], ["Nhôm cứng và trơn, không uốn theo bánh được.", "Lớp này tiếp xúc với bánh đai, cần bám tốt và chịu mòn.", "Sợi thủy tinh dùng để chịu kéo, không để tăng ma sát.", "Vải không bám bằng cao su."]],
    ["Bộ truyền đai làm việc tốt nhất khi nhánh chùng nằm ở đâu?", ["Bên dưới trục dẫn", "Nằm chéo 90°", "Phía trên trục dẫn", "Nằm nghiêng 45°"], [2], ["Nhánh chùng ở dưới sẽ võng xuống, rời khỏi bánh, góc ôm giảm.", "Góc nghiêng không quyết định vị trí nhánh chùng.", "Nhánh chùng ở trên võng xuống, ôm thêm vào hai bánh, góc ôm tăng.", "Góc nghiêng không quyết định vị trí nhánh chùng."]],
    ["Góc rãnh $\\alpha$ của bánh đai thang thường bằng bao nhiêu?", ["45° hoặc 60°", "32° hoặc 38°", "20° hoặc 30°", "15° hoặc 25°"], [1], ["Rãnh quá rộng thì mất tác dụng chêm.", "Trị số của giáo trình, mục 8.1.2.", "Nhỏ hơn trị số dùng thực tế.", "Rãnh quá hẹp, đai bị kẹt."]],
    ["Loại đai nào đảm bảo không trượt?", ["Đai thang", "Đai tròn", "Đai dẹt", "Đai răng"], [3], ["Đai thang làm việc nhờ ma sát nên vẫn trượt.", "Đai tròn làm việc nhờ ma sát.", "Đai dẹt làm việc nhờ ma sát.", "Răng trên dây ăn khớp với răng trên bánh."]],
    ["Nhược điểm lớn nhất của bộ truyền đai là gì?", ["Làm việc ồn", "Không truyền được mômen xoắn", "Tỉ số truyền không ổn định", "Không làm việc được ở khoảng cách xa"], [2], ["Đai đàn hồi nên chạy êm.", "Đai vẫn truyền mômen xoắn.", "Do đai trượt.", "Đai truyền xa được, $A$ tới 15 m."]],
    ["Chức năng chính của lớp sợi trong đai thang là gì?", ["Tăng tính thẩm mỹ", "Chịu tải chính và tạo độ cứng", "Cách nhiệt", "Chống mài mòn"], [1], ["Lớp sợi nằm bên trong, không nhìn thấy.", "Lớp sợi đặt gần trọng tâm mặt cắt, chịu phần lớn lực kéo.", "Không phải nhiệm vụ của lớp sợi.", "Lớp vải bọc ngoài làm việc này."]],
    ["Truyền động chéo giữa hai trục có đặc điểm gì?", ["Quay cùng chiều", "Góc ôm đai nhỏ", "Quay ngược chiều và góc ôm lớn hơn", "Không dùng được đai dẹt"], [2], ["Quay cùng chiều là truyền động thường.", "Dây bắt chéo nên ôm nhiều hơn.", "Dây bắt chéo đổi chiều quay và ôm thêm mỗi bánh.", "Đai dẹt dùng được cho truyền động chéo."]],
    ["Cách giảm ứng suất uốn trong dây đai khi làm việc với bánh đai nhỏ?", ["Tăng bề rộng đai", "Dùng vật liệu có môđun đàn hồi nhỏ", "Giảm lực căng ban đầu", "Dùng bánh đai lớn hơn"], [1], ["$\\sigma_u=E\\,\\delta/D$ không có bề rộng $b$.", "$\\sigma_u=E\\,\\delta/D$: giữ bánh nhỏ thì giảm $E$.", "Lực căng ảnh hưởng ứng suất kéo, không phải ứng suất uốn.", "Đề bài giữ bánh đai nhỏ. Nếu được đổi bánh thì tăng $D$ cũng giảm $\\sigma_u$, nhưng đó là đổi bánh, không phải cách làm với bánh nhỏ."]],
    ["Vì sao góc ôm quá nhỏ có hại cho bộ truyền đai?", ["Đai nhanh đứt", "Tăng lực căng", "Giảm ma sát giữa dây đai và bánh đai", "Tăng hiệu suất"], [2], ["Đứt đai là do kéo và mỏi, không do góc ôm trực tiếp.", "Lực căng do ta chỉnh khi lắp.", "Ôm ít thì ma sát ít, đai dễ trượt trơn.", "Đai trượt làm hiệu suất giảm."]],
    ["Tăng chiều dài dây đai có tác dụng chính nào?", ["Tăng hiệu suất", "Tăng lực căng đai", "Giảm số vòng chạy $u$", "Giảm ứng suất kéo"], [2], ["Chiều dài không quyết định hiệu suất.", "Lực căng do ta chỉnh khi lắp.", "$u=v_1/L$: $L$ tăng thì $u$ giảm, đai lâu mỏi hơn.", "Ứng suất kéo phụ thuộc lực và tiết diện."]],
    ["Vật liệu làm đai cần đặc tính nào để lực tác dụng lên ổ nhỏ?", ["Độ dẻo cao", "Hệ số ma sát lớn", "Trọng lượng riêng nhỏ", "Độ cứng cao"], [1], ["Độ dẻo giúp uốn dễ, không làm giảm lực lên ổ.", "Ma sát lớn thì chỉ cần căng đai ít mà vẫn kéo được tải, nên ổ chịu lực nhỏ.", "Trọng lượng riêng nhỏ làm giảm lực ly tâm, không phải lực căng ép lên ổ.", "Đai cứng khó uốn, không giúp giảm lực."]]
  ];
  let tl = doc("dai:tn22", {});
  for (const i in tl) if (!Q[i]?.[1][tl[i]]) delete tl[i];   // bỏ câu trả lời lưu từ bản cũ không còn hợp lệ
  const diem = () => { const k = Object.keys(tl); $("#tn-diem").textContent = k.length ? `Đúng ${k.filter(i => Q[i][2].includes(tl[i])).length} trên ${k.length} câu đã làm (${Q.length} câu)` : `${Q.length} câu`; };
  $("#tn").innerHTML = Q.map((q, i) => `<div class="ask" id="q${i}"><b>Câu ${i + 1}. ${chu(q[0])}</b><div class="opt">${q[1].map((o, j) => `<button type="button">${"abcd"[j]}.&nbsp;<span>${chu(o)}</span></button>`).join("")}</div><p class="fb" aria-live="polite"></p></div>`).join("");
  const hien = i => {
    const o = $("#q" + i), j = tl[i], q = Q[i];
    [...o.querySelectorAll("button")].forEach((e, k) => { e.className = j === undefined ? "" : q[2].includes(k) && (k === j || q[2].includes(j) === false) ? "dung" : k === j ? "sai" : ""; });
    const fb = o.querySelector(".fb");
    if (j === undefined) { fb.textContent = ""; return; }
    const ok = q[2].includes(j);
    fb.className = "fb " + (ok ? "dung" : "sai");
    fb.innerHTML = (ok ? "✔ " : "✘ ") + chu(q[3][j]) + (ok ? "" : ` Đáp án ${q[2].map(k => "abcd"[k]).join(" hoặc ")}: ${chu(q[3][q[2][0]])}`);
  };
  Q.forEach((_, i) => { [...$("#q" + i).querySelectorAll("button")].forEach((e, j) => { e.onclick = () => { tl[i] = j; luu("dai:tn22", tl); hien(i); diem(); }; }); hien(i); });
  $("#tn-lai").onclick = () => { tl = {}; luu("dai:tn22", tl); Q.forEach((_, i) => hien(i)); diem(); };
  diem();
}
