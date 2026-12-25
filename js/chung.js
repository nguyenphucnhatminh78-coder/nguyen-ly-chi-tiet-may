/* Dùng chung: định dạng số, công thức KaTeX, chuyển trang theo địa chỉ #, lưu tiến độ, trình chiếu. */
"use strict";
window.Web = (() => {
  const $ = (s, g = document) => g.querySelector(s);
  const $$ = (s, g = document) => [...g.querySelectorAll(s)];

  // Số kiểu Việt Nam: dấu phẩy thập phân, bỏ số 0 thừa ở cuối; phần nguyên từ 1000 trở lên tách nhóm ba chữ số
  // bằng khoảng trắng hẹp (chữ thường: U+202F; KaTeX: \,). Chỉ để hiển thị: số đưa vào ô nhập hay để tính thì dùng số gốc.
  const NGHIN = "\u202F";
  const nhom = (t, g) => t.replace(/^(-?)(\d{4,})/, (m, a, n) => a + n.replace(/\B(?=(\d{3})+$)/g, g));
  const so = (x, d = 2) => nhom((Math.round(x * 10 ** d) / 10 ** d).toFixed(d).replace(/\.?0+$/, m => m[0] === "." ? "" : m), NGHIN).replace("-", "−").replace(".", ",");
  const soTex = (x, d) => so(x, d).replace("−", "-").replace(",", "{,}").replace(/\u202F/g, "\\,");
  /* Số trung gian in vừa đủ chữ số (dùng chung cho mọi chương). Dòng thay số in số trung gian đã làm tròn; in ít chữ số quá thì
     bấm máy theo đúng các số đã in lại ra kết quả khác số in ở dòng sau.
     bang: { tên: [trị số, số chữ số lẻ thường dùng] } cho các số in ra trong bước;
     tinh: [[tên kết quả, hàm tính kết quả đó từ các số đã làm tròn], …].
     Trả về { tên: số chữ số lẻ cần in }: giữ số lẻ thường dùng, chỉ in thêm chữ số ở số trung gian nào cần. Không đổi trị số nào.
     Kết quả nằm sát ranh giới làm tròn (7 812,5 hay 262 989,503) thì in thêm một số lẻ ở chính kết quả đó. */
  // Số lẻ cần in để x không trông bằng đúng giới hạn khi thật ra khác (φ = 0,6001 in 0,6001 chứ không in 0,600 > 0,6)
  const leKhac = (x, moc, k) => { while (k < 8 && moc.some(m => Math.abs(x - m) > 1e-9 && Math.abs(lamTron(x, k) - m) < 1e-12)) k++; return k; };
  const lamTron = (x, k) => Math.round(x * 10 ** k) / 10 ** k;
  function duSo(bang, tinh) {
    const k = {}, q = {}, ten = Object.keys(bang), kq = new Set(tinh.map(d => d[0])), THEM = 6, sat = (x, d) => Math.abs(Math.abs(x) * 10 ** d % 1 - .5) < .01;
    for (const t of ten) { k[t] = bang[t][1] + (kq.has(t) && sat(...bang[t]) ? 1 : 0); q[t] = lamTron(bang[t][0], k[t]); }
    const lech = ([kq, f]) => Math.abs(f(q) - q[kq]) > .5 * 10 ** -k[kq] * (1 + 1e-7) + 1e-10 * Math.max(1, Math.abs(q[kq]));
    for (let i = 0; i < 99; i++) {
      const d = tinh.find(lech); if (!d) break;
      // Thêm một chữ số cho số trung gian đang làm lệch kết quả nhiều nhất
      const y = d[1](q); let chon = "", nhieu = 1e-12 * Math.abs(y);
      for (const t of ten) if (t !== d[0] && k[t] < bang[t][1] + THEM) { const cu = q[t]; q[t] = bang[t][0]; const e = Math.abs(d[1](q) - y); q[t] = cu; if (e > nhieu) { nhieu = e; chon = t; } }
      if (!chon) { tinh = tinh.filter(x => x !== d); continue; }
      k[chon]++; if (kq.has(chon) && sat(bang[chon][0], k[chon])) k[chon]++; q[chon] = lamTron(bang[chon][0], k[chon]);
    }
    return k;
  }
  // KaTeX tách chữ có dấu (ố = o + ˆ + ´, ắ, ề, ẫ…) thành chữ gốc + dấu toán học, dấu đặt lệch và chồng sai.
  // Đổi mỗi chữ Latin có dấu thành {\char"XXXX} để KaTeX giữ nguyên chữ dựng sẵn, phông Be Vietnam Pro hiện đúng dấu.
  const giuDau = s => s.replace(/[\u00C0-\u024F\u1E00-\u1EFF]/g, c => `{\\char"${c.codePointAt(0).toString(16).toUpperCase()}}`);
  // Khoảng trắng hẹp nhóm nghìn (U+202F, U+00A0, U+2009) giữa hai chữ số trong công thức: KaTeX không có chữ này, đổi thành \,
  const nghinTex = s => s.replace(/(\d)[\u202F\u00A0\u2009](?=\d)/g, "$1\\,");
  const tex = (s, khoi) => katex.renderToString(giuDau(nghinTex(s)), { throwOnError: false, strict: "ignore", displayMode: !!khoi });
  // Trong chuỗi chữ, phần nằm giữa hai dấu $ là công thức
  // Đơn vị viết ngay sau công thức kết thúc bằng số ("$A=720$ mm") đưa vào cùng khối công thức, chữ đứng
  const DV = "kN·m|N·mm|N·m|N/mm²|kN/cm²|mm²|mm³|mm|cm|kN|MPa|kW|m/s²|m/s|rad/s|vòng/phút|giờ|N|m|s";
  const dvTex = u => /^(vòng\/phút|giờ)$/.test(u) ? `\\text{${u}}` : "\\mathrm{" + u.replace(/²/g, "^2").replace(/³/g, "^3").replace(/·/g, "{\\cdot}") + "}";
  const chu = s => s.replace(new RegExp(`\\$([^$]+)\\$(?: (${DV})(?![\\p{L}\\p{N}²³]))?([.,;:)?]*)`, "gu"), (m, t, u, d) => {
    if (u && !/\d\}?$/.test(t.trim())) return m.replace(/\$([^$]+)\$/, (_, x) => tex(x.replace(/&lt;/g, "<").replace(/&gt;/g, ">")));
    const h = tex(t.replace(/&lt;/g, "<").replace(/&gt;/g, ">") + (u ? "\\," + dvTex(u) : ""));
    return d ? `<span class="lien">${h}${d}</span>` : h;
  });

  /* ---- Dòng thay số dưới hình (.live), dùng cho cả 14 chương ----
     Câu chữ \text{…} in bằng chữ HTML thường để tự xuống dòng trên điện thoại; chữ là đơn vị đứng sau số vẫn ở trong công thức.
     Công thức cắt trước các dấu =, ≈, ≤, ≥, <, >, ⇒ nằm ngoài ngoặc: màn hình hẹp thì xuống dòng ở đó, đủ rộng thì vẫn một dòng.
     Chỉ đổi cách trình bày: chữ, số và ký hiệu giữ nguyên. */
  const LA_DV = new RegExp(`^(?:${DV}|vòng/giây|triệu vòng|mắt)$`, "u"), QH = /^(?:=|<|>|\\approx|\\leq?|\\geq?|\\Rightarrow)$/;
  const DAU_CACH = /^(?:\\[;,: ]|\s)+/, CUOI_CACH = /(?:\\[;,: ]|\s)+$/;
  const laChu = t => t.startsWith("\\text{") && t.slice(6, -1).trim().length > 1 && !LA_DV.test(t.slice(6, -1).trim());
  const anToan = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/(\p{L}) (?=\d)/gu, "$1\u00A0");   // "bảng 12.2", "ổ 306" không bị ngắt giữa chừng
  function dongThaySo(x) {
    const M = x.match(/\\text\{[^{}]*\}|\\[a-zA-Z]+|\\[^]|[^]/gu) || [];
    let ra = "", m = "", sau = 0;
    // In phần công thức đang gom; khoảng cách ở hai đầu thành dấu cách thường để ngắt dòng được
    const day = () => {
      let t = m; m = "";
      if (DAU_CACH.test(t)) { ra += " "; t = t.replace(DAU_CACH, ""); }
      const cuoi = CUOI_CACH.test(t); t = t.replace(CUOI_CACH, "");
      if (ra && /^[,;:.]/.test(t)) { ra = ra.trimEnd() + t[0]; t = t.slice(1); if (DAU_CACH.test(t)) { ra += " "; t = t.replace(DAU_CACH, ""); } }
      const dau = (t.match(/^(?:\\[a-zA-Z]+|[^])/) || [""])[0], noi = ra && QH.test(dau);
      if (t) ra += (noi ? "<wbr>" : "") + tex("\\displaystyle " + (/^[+-]$/.test(t) ? `{}${t}{}` : noi ? "{}" + dau + (t === dau ? "" : "\\nobreak ") + t.slice(dau.length) : t));   // \\nobreak: dấu =, ≈… luôn đi liền vế sau
      if (cuoi || QH.test(t)) ra += " ";   // dấu ⇒ đứng ngay trước câu chữ vẫn cách ra
    };
    for (let i = 0; i < M.length; i++) {
      const t = M[i];
      if (!sau) {
        if (t === "\\text{}") continue;
        if (laChu(t) && !/[_^]$/.test(m)) {   // chữ ở chỉ số dưới (M_tđ, σ_bđ) thuộc về ký hiệu, để nguyên
          let s = t.slice(6, -1); const dv = s.match(/^(\S+) (\(.*)$/);
          if (dv && LA_DV.test(dv[1])) { m += `\\text{${dv[1]}}`; s = " " + dv[2]; }   // "mắt (số chẵn gần nhất)": đơn vị đi với số, phần trong ngoặc là chữ
          day(); ra += anToan(s); continue;
        }
        if (t === "\\quad" || t === "\\qquad") { day(); ra = ra.trimEnd() + "\u2003"; continue; }
        if (QH.test(t) && m) day();
        if (t === "(") {   // ngoặc có câu chữ bên trong: hai dấu ngoặc cũng là chữ thường
          let k = i, d = 0;
          do { if (M[k] === "(") d++; else if (M[k] === ")") d--; k++; } while (d && k < M.length);
          if (M.slice(i + 1, k - 1).some(laChu)) { day(); ra += `(${dongThaySo(M.slice(i + 1, k - 1).join(""))})`; i = k - 1; continue; }
        }
      }
      if (t === "\\left" || t === "\\right") { sau += t === "\\left" ? 1 : -1; m += t + (M[++i] || ""); continue; }
      if ("{([".includes(t)) sau++; else if ("})]".includes(t)) sau--;
      m += t;
    }
    day(); return ra.trim();
  }
  // Bước đang mở lưu trong máy: số nguyên từ 0 tới n − 1, khác đi thì về bước đầu
  const soBuoc = (x, n) => Number.isInteger(x) && x >= 0 ? Math.min(x, n - 1) : 0;
  // Số lưu trong máy còn dùng được cho thanh kéo không: là số, trong khoảng, đúng vạch. d = [tên, đơn vị, nhỏ nhất, lớn nhất, bước]
  const trenThanh = (x, d) => typeof x === "number" && x >= d[2] && x <= d[3] && Math.abs((x - d[2]) / d[4] - Math.round((x - d[2]) / d[4])) < 1e-6;

  /* Lời nhắc riêng cho đáp số sai (dùng chung cho js/chuong.js và js/dai-bai-tap.js). loi: [[trị số sai, lời nhắc], …]; x: các cách hiểu số em nhập.
     Hai trị số sai có thể nằm sát nhau (110,52 và 111 mắt): lấy lời nhắc của trị số gần nhất, trong phạm vi 1 %. */
  const loiGanNhat = (loi, x) => loi.flatMap(([g, l]) => x.map(q => [Math.abs(q - g), Math.abs(g) * .01 + 1e-9, l])).filter(q => q[0] <= q[1]).sort((a, b) => a[0] - b[0])[0]?.[2];

  /* ---- Đọc đáp số em nhập vào ô (dùng chung cho js/chuong.js và js/dai-bai-tap.js) ----
     docDapSo(chuỗi, đơn vị của câu) → { so: [các cách hiểu] } hoặc { loi: "lời nhắc" }.
     - Bỏ khoảng trắng đầu/cuối và dấu "=", "≈" ở đầu; nhận dấu phẩy hoặc dấu chấm thập phân, cả ",5" (0,5).
     - Nhận phân số a/b (2/3, −1/3); mẫu bằng 0 thì nhắc nhập số.
     - Nhóm nghìn: khoảng trắng (cả U+202F, U+00A0) giữa các nhóm ba chữ số ("65 411"), hoặc dấu chấm ("1.772" có thể là
       1,772 hoặc 1772 nên trả cả hai cách hiểu, như trước).
     - Đơn vị ở cuối trùng đơn vị của câu (mm, N·mm, N.mm, Nmm, N/mm², N/mm2, MPa, °, độ, vòng/phút, v/ph…) thì bỏ đi;
       đơn vị khác thì nhắc "Ô này tính bằng …". */
  const DV_GOI = {   // cách viết tắt → cách viết chuẩn (đã bỏ dấu cách, dấu nhân, đổi ² ³ thành 2 3, chữ thường)
    "mpa": "n/mm2", "nmm2": "n/mm2", "n/mm^2": "n/mm2",
    "v/ph": "vòng/phút", "v/p": "vòng/phút", "vg/ph": "vòng/phút", "vg/phút": "vòng/phút", "vòng/ph": "vòng/phút", "v/phút": "vòng/phút", "rpm": "vòng/phút", "vòng/min": "vòng/phút",
    "v/s": "vòng/s", "vg/s": "vòng/s", "vòng/giây": "vòng/s", "rps": "vòng/s",
    "độ": "°", "deg": "°", "o": "°",
    "h": "giờ", "giờ": "giờ", "gio": "giờ",
    "mắtxích": "mắt", "triệuvòng": "triệuvòng", "trv": "triệuvòng",
    "rad/giây": "rad/s", "m/giây": "m/s", "mm/giây": "mm/s"
  };
  const chuanDV = u => { const t = u.normalize("NFC").toLowerCase().replace(/[\s\u00A0\u202F]/g, "").replace(/[·⋅∙*×.]/g, "").replace(/²/g, "2").replace(/³/g, "3").replace(/\^/g, ""); return DV_GOI[t] || t; };
  const KHONG_SO = "Em nhập một con số, ví dụ 12,5.";
  function docDapSo(chuoi, dv = "") {
    const t = String(chuoi ?? "").trim().replace(/^[=≈~]\s*/, "").replace(/[−–]/g, "-")
      .replace(/^([+-]?)\s*([.,])(?=\d)/, "$10$2");   // ",5" hay ".5" hiểu là 0,5
    // Phân số a/b (đáp số chương 3 như 2/3, −1/3); không nhầm với đơn vị có gạch chéo như N/mm², m/s
    const ps = t.match(/^([+-]?)\s*(\d+(?:[.,]\d+)?)\s*\/\s*(\d+(?:[.,]\d+)?)$/);
    if (ps) { const tu = +ps[2].replace(",", "."), mau = +ps[3].replace(",", "."); return mau ? { so: [(ps[1] === "-" ? -1 : 1) * tu / mau] } : { loi: KHONG_SO }; }
    const m = t.match(/^([+-]?)\s*(\d[\d\s\u00A0\u202F.,]*)(.*)$/su);
    if (!m) return { loi: KHONG_SO };
    let so = m[2].replace(/[\s\u00A0\u202F]+$/, ""), u = m[3].trim();
    if (/[.,]$/.test(so)) return { loi: KHONG_SO };   // "12," hay "12." là chưa gõ xong
    if (/[\s\u00A0\u202F]/.test(so)) {   // khoảng trắng chỉ được dùng để tách nhóm ba chữ số
      if (!/^\d{1,3}(?:[\s\u00A0\u202F]\d{3})+(?:[.,]\d+)?$/.test(so)) return { loi: KHONG_SO };
      so = so.replace(/[\s\u00A0\u202F]/g, "");
    }
    if (u) {
      if (!/\p{L}|[°%/²³]/u.test(u) || /^\d/.test(u) || /^e[+-]?\d/i.test(u)) return { loi: KHONG_SO };   // "12-3", "1,5e3"
      if (chuanDV(u) !== chuanDV(dv)) return { loi: dv ? `Ô này tính bằng ${dv}.` : "Ô này chỉ nhập con số, không ghi đơn vị." };
    }
    const r = [], a = m[1] === "-" ? "-" : "";
    if (/^\d+([.,]\d+)?$/.test(so)) r.push(+(a + so.replace(",", ".")));
    if (/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(so)) r.push(+(a + so.replace(/\./g, "").replace(",", ".")));
    return r.length ? { so: r } : { loi: KHONG_SO };
  }

  const KHOA = "nlmctm-v1:";
  const luu = (k, v) => { try { localStorage.setItem(KHOA + k, JSON.stringify(v)); } catch (e) { /* trình duyệt chặn lưu: vẫn học bình thường */ } };
  const doc = (k, md) => { try { return JSON.parse(localStorage.getItem(KHOA + k)) ?? md; } catch (e) { return md; } };

  const itChuyenDong = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const nghe = [];
  const TAB = { "dai": "hoc", "dai-giao-trinh": "gt", "dai-lam-bai": "lam", "dai-tra-cuu": "tra" };
  function mo() {
    // Chương 8 nằm ở #dai; gõ #c8 (theo cách gọi các chương khác) thì chuyển sang đó
    const c8 = location.hash.match(/^#c8(-giao-trinh|-lam-bai|-tra-cuu)?$/);
    if (c8) { history.replaceState(null, "", "#dai" + (c8[1] || "")); }
    const h = location.hash.slice(1), tab = TAB[h], ch = Chuong.mo(h);
    $("#trang-chu").hidden = !!tab || ch;
    $("#trang-chuong").hidden = !ch;
    $("#trang-dai").hidden = !tab;
    $$(".top nav a").forEach(a => {
      const n = tab ? 8 : ch ? +h.match(/\d+/)[0] : 0, on = n ? a.hash === (n < 4 ? "#phan-1" : "#phan-2") : a.hash === "#" + (h || "trang-chu");
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    if (tab) {
      $$("#trang-dai [role=tab]").forEach(b => {
        const on = b.dataset.tab === tab;
        b.setAttribute("aria-selected", on);
        b.tabIndex = on ? 0 : -1;
        $("#tab-" + b.dataset.tab).hidden = !on;
      });
      document.title = "Truyền động đai · Nguyên lý - Chi tiết máy";
    } else if (!ch) document.title = "Nguyên lý - Chi tiết máy";
    if (phong) phongTo(phong, false);
    nghe.forEach(f => f(tab || (ch ? "chuong" : "chu")));
    doBuoc();
    if (ch) return;
    const den = !tab && h && h !== "trang-chu" && document.getElementById(h);
    if (den) den.scrollIntoView(); else scrollTo(0, 0);
  }

  /* ---- Khung hình mô phỏng (.sim) ----
     Khung hình đứng yên khi cuộn bài (sticky). Hình được thu lại vừa chiều cao màn hình để tiêu đề, thanh trượt và kết quả
     cùng nằm trong một vùng nhìn; trình chiếu tính từ đỉnh khung (không phải cuộn); phóng to thì khung phủ cả màn hình. */
  const NUT_PHONG = '<button type="button" data-phong aria-label="Phóng to hình mô phỏng" title="Phóng to hình (phím F)"><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4"/></svg></button>';
  let phong = null;
  function vua(sim) {
    const svg = sim.querySelector(".mp svg, #mo-phong svg");
    if (!svg || (sim.offsetParent === null && !sim.classList.contains("to"))) return;
    const r = sim.getBoundingClientRect();
    let max;
    // Thu hình để hình, thanh trượt và kết quả cùng nằm trong màn hình, nhưng không nhỏ hơn 0,8 lần khung vẽ
    // (chữ 14 px trong hình còn khoảng 11 px; nhỏ hơn nữa khó đọc)
    const vb = svg.viewBox && svg.viewBox.baseVal, san = vb && vb.height ? vb.height : 250, day = Math.max(160, .8 * san);
    if (sim.classList.contains("to")) {
      // Kết quả .live nằm dưới hình (cùng cột): chừa chỗ cho nó
      const lv = sim.querySelector(":scope > .live"), duoi = lv && getComputedStyle(lv).gridColumnStart === "1" ? lv.getBoundingClientRect().height + parseFloat(getComputedStyle(lv).marginTop) : 0;
      max = innerHeight - (svg.getBoundingClientRect().top - r.top + sim.scrollTop) - 20 - duoi;
    }
    else {
      // Khung đứng yên khi cuộn bài nếu vừa màn hình. Không vừa (kể cả khi thu hình 0,8 lần) thì khung nằm trong dòng trang,
      // trang cuộn một lần, không có thanh cuộn riêng trong khung.
      sim.classList.remove("dai-qua");
      const c2 = getComputedStyle(sim);
      if (c2.position !== "sticky") { sim.style.removeProperty("--svg-max"); return; }
      const dinh = document.documentElement.classList.contains("chieu") ? Math.max(parseFloat(c2.top), sim.getBoundingClientRect().top + scrollY) : parseFloat(c2.top);
      // Chỗ cho khung: phần màn hình dưới đỉnh khung, và không quá max-height của CSS (trình chiếu tính max-height riêng)
      const vien = parseFloat(c2.borderTopWidth) + parseFloat(c2.borderBottomWidth), mh = parseFloat(c2.maxHeight);
      const cho = Math.min(innerHeight - dinh - 14, isFinite(mh) ? mh - vien - 1 : 1e9);
      max = cho - (sim.scrollHeight - svg.getBoundingClientRect().height);
      // Không vừa kể cả khi thu 0,8 lần: khung nằm trong dòng trang, hình giữ cỡ tự nhiên (thu cũng không được lợi gì)
      if (max < day) {
        // Hình vẫn phải nằm trọn trong một màn hình (trình chiếu: hình rộng 100% có thể rất cao), nhưng không thu dưới 0,8 lần
        sim.classList.add("dai-qua");
        const v0 = Math.round(Math.max(day, cho - (svg.getBoundingClientRect().top - sim.getBoundingClientRect().top))) + "px";
        if (sim.style.getPropertyValue("--svg-max") !== v0) sim.style.setProperty("--svg-max", v0);
        return;
      }
    }
    // Đặt một lần, không chỉnh lại sau khi đo (tránh hai bên đẩy qua lại khi hình tự vẽ lại theo --svg-max, như ch.8)
    const v = Math.round(Math.max(sim.classList.contains("to") ? 260 : day, max)) + "px";
    if (sim.style.getPropertyValue("--svg-max") !== v) sim.style.setProperty("--svg-max", v);
  }
  // Theo dõi cả khung lẫn các phần bên trong (thanh trượt, kết quả đổi chiều cao khi đổi bước, kéo thanh trượt)
  const quanSat = new ResizeObserver(ds => new Set(ds.map(d => d.target.closest(".sim"))).forEach(vua));
  function theoSim(sim) {
    quanSat.observe(sim); [...sim.children].forEach(e => quanSat.observe(e));
    sim.addEventListener("click", e => { const b = e.target.closest("[data-phong]"); if (b) phongTo(sim, !sim.classList.contains("to")); });
  }
  function phongTo(sim, on) {
    if (phong && phong !== sim) phongTo(phong, false);
    sim.classList.toggle("to", on); document.documentElement.classList.toggle("co-phong", on);
    phong = on ? sim : null;
    const b = sim.querySelector("[data-phong]");
    if (b) { b.setAttribute("aria-label", on ? "Thu nhỏ hình (Esc)" : "Phóng to hình mô phỏng"); b.title = on ? "Thu nhỏ hình (Esc)" : "Phóng to hình (phím F)"; b.setAttribute("aria-pressed", on); }
    sim.setAttribute("role", on ? "dialog" : "region"); sim.setAttribute("aria-label", "Hình mô phỏng");
    dispatchEvent(new Event("resize"));
    requestAnimationFrame(() => vua(sim));
  }
  addEventListener("resize", () => $$(".sim").forEach(vua));
  /* ---- Khối rộng: hình, bảng, công thức ----
     Máy tính (≥ 861 px, bài nằm cạnh mục lục): không để khối nào cuộn ngang trong khung bài.
     - Hình rộng (svg.rong) không giữ bề rộng tối thiểu (web.css). Hình phải thu dưới 0,8 lần khung vẽ (chữ 14 px còn
       dưới 11 px) thì: cặp hình .two xếp thành một cột; câu trắc nghiệm có hình chiếm cả hàng; còn chưa đủ thì hình
       lấn sang lề trong của khung bài (.tran).
     - Bảng tràn: thu đệm ô, rồi thu chữ (không dưới 0,8rem). Ô tiêu đề bảng số được xuống dòng (web.css).
     - Công thức .f tràn: thu cỡ chữ cho vừa khung, không dưới 0,8 lần.
     Điện thoại, máy tính bảng dọc: hình, bảng, công thức vẫn kéo ngang và có gợi ý: hình ghi ở chú thích (web.css),
     bảng có dòng nhắc ngay trên bảng, công thức có dòng chữ nhỏ dưới công thức và bóng mờ ở mép còn khuất (.keo). */
  const MAY = matchMedia("(min-width: 861px)"), TI = .8, GON = ["gon1", "gon2", "gon3"];
  const tran = e => e.scrollWidth > e.clientWidth + 1;
  const tiLe = s => { const vb = s.viewBox && s.viewBox.baseVal; return vb && vb.width ? s.getBoundingClientRect().width / vb.width : 1; };
  function vuaKhoi() {
    const may = MAY.matches;
    // Hình
    $$(".two.xep, .ask.ca-hang, .tran").forEach(e => e.classList.remove("xep", "ca-hang", "tran"));
    if (may) {
      const nho = () => $$("figure svg.rong").filter(s => s.closest("figure").offsetParent && tiLe(s) < TI - .005);
      nho().forEach(s => { const t = s.closest(".two"), a = s.closest(".mcq > .ask"); if (t) t.classList.add("xep"); if (a) a.classList.add("ca-hang"); });
      nho().forEach(s => { const k = s.closest(".doc > figure, .doc > .two"); if (k) k.classList.add("tran"); });
    }
    // Bảng
    const bang = $$("div.scroll").filter(d => d.offsetParent && d.querySelector(":scope > table")), bg = d => d.querySelector(":scope > table");
    bang.forEach(d => bg(d).classList.remove(...GON));
    if (may) bang.filter(tran).forEach(d => { for (const g of GON) { bg(d).classList.add(g); if (!tran(d)) break; } });
    // Công thức
    const ct = $$(".f, .giai .ct, .live").filter(e => e.offsetParent);
    ct.forEach(e => { e.style.removeProperty("font-size"); e.classList.remove("keo"); });   // .keo thêm khoảng trống cuối: bỏ trước khi đo
    // KaTeX không co giãn đúng tỉ lệ (khoảng cách, nét tính bằng px): thu tối đa ba lần cho tới khi vừa
    if (may) ct.filter(e => e.classList.contains("f") && tran(e)).forEach(e => {
      const c = getComputedStyle(e), dem = parseFloat(c.paddingLeft) + parseFloat(c.paddingRight), goc = parseFloat(c.fontSize);
      let co = goc;
      for (let i = 0; i < 3 && tran(e) && co > TI * goc; i++) {
        co = Math.max(TI * goc, co * (e.clientWidth - dem) / (e.scrollWidth - dem) * .99);
        e.style.fontSize = co.toFixed(2) + "px";
      }
    });
    ct.forEach(e => e.classList.toggle("keo", tran(e) || (e.classList.contains("live") && [...e.children].some(tran))));
    // Hình rộng hơn khung: ghi nhắc kéo ngang ở chú thích (web.css); hình không có chú thích thì ghi một dòng ngay trên hình
    const hv = $$("figure > div").filter(d => d.offsetParent && d.querySelector(":scope > svg"));
    hv.forEach(d => d.parentElement.classList.toggle("keo-hinh", tran(d)));
    nhacKeo(hv.filter(d => !d.parentElement.querySelector("figcaption")), "Hình rộng: kéo ngang để xem hết hình →");
    nhacKeo(bang, "Bảng rộng: kéo ngang để xem hết các cột →");
  }
  // Bảng rộng hơn khung (điện thoại): ghi một dòng nhắc kéo ngang ngay trên bảng, để không bỏ sót cột bị khuất
  const nhacKeo = (khoi, loi) => khoi.forEach(d => {
    const tr = tran(d), p = d.previousElementSibling, co = p && p.classList.contains("keo-ngang");
    if (tr && !co) d.insertAdjacentHTML("beforebegin", `<p class="keo-ngang">${loi}</p>`);
    else if (!tr && co) p.remove();
  });
  let henKeo = 0;
  const henNhac = () => { cancelAnimationFrame(henKeo); henKeo = requestAnimationFrame(vuaKhoi); };
  addEventListener("resize", henNhac);
  addEventListener("load", henNhac);
  // Phông chữ (KaTeX tải phông khi cần) làm công thức rộng ra: đo lại
  if (document.fonts) { document.fonts.ready.then(henNhac); document.fonts.addEventListener("loadingdone", henNhac); }
  // Bảng, hình mới vẽ, hoặc thẻ (Giáo trình, Tra cứu…) vừa hiện ra: đo lại. Hình mô phỏng vẽ lại liên tục: bỏ qua
  const boQua = x => x.target.closest && x.target.closest(".mp, svg, #mo-phong");
  new MutationObserver(m => { if (m.some(x => x.type === "attributes" || (!boQua(x) && [...x.addedNodes].some(n => n.nodeType === 1 && !n.classList.contains("keo-ngang"))))) henNhac(); }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["hidden"] });

  /* Chiều cao thanh bước đang hiện, dùng cho bố cục trình chiếu */
  function doBuoc() {
    const st = $$(".steps").find(e => e.offsetParent !== null);
    document.documentElement.style.setProperty("--steps-h", (st ? st.offsetHeight : 0) + "px");
  }
  const quanBuoc = new ResizeObserver(doBuoc);
  const theoBuoc = st => quanBuoc.observe(st);

  document.addEventListener("DOMContentLoaded", () => {
    $$("[data-t]").forEach(e => { e.innerHTML = tex((e.classList.contains("f") ? "" : "\\displaystyle ") + e.dataset.t, e.classList.contains("f")); });
    $$("[data-c]").forEach(e => { e.innerHTML = chu(e.innerHTML); });
    // Mục lục giáo trình: cuộn tại chỗ, không đổi địa chỉ # của tab
    $$("[data-m]").forEach(a => { a.href = "#dai-giao-trinh"; a.onclick = e => { e.preventDefault(); $("#" + a.dataset.m).scrollIntoView({ behavior: itChuyenDong ? "auto" : "smooth" }); }; });
    const tabs = $$("#trang-dai [role=tab]");
    tabs.forEach((b, i) => {
      b.onclick = () => { location.hash = Object.keys(TAB).find(k => TAB[k] === b.dataset.tab); };
      b.onkeydown = e => {
        const j = { ArrowRight: i + 1, ArrowLeft: i + tabs.length - 1 }[e.key];
        if (j !== undefined) { tabs[j % tabs.length].click(); tabs[j % tabs.length].focus(); }
      };
    });
    const goc = document.documentElement, nut = $("#nut-chieu"), dangChieu = () => goc.classList.contains("chieu"), chieu = on => {
      goc.classList.toggle("chieu", on);
      nut.textContent = on ? "Thoát trình chiếu" : "Trình chiếu";
      nut.setAttribute("aria-pressed", on);
      doBuoc();
      dispatchEvent(new Event("resize"));
      $$(".sim").forEach(vua);
    };
    nut.onclick = () => chieu(!dangChieu());

    /* Phím tắt khi học (dùng cho cả chương 8 và các chương khác, chọn phần tử đang hiện):
       ← → chuyển bước · Space chạy/dừng mô phỏng · F phóng to hình · Esc đóng hình phóng to rồi thoát trình chiếu.
       Không bắt phím khi em đang gõ trong ô nhập, thanh trượt, ô chọn. */
    const hien = s => $$(s).find(e => e.offsetParent !== null || e.classList.contains("to"));
    addEventListener("keydown", e => {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
      const t = e.target instanceof Element ? e.target : document.body;
      if (e.key === "Escape") { if (phong) phongTo(phong, false); else if (dangChieu()) chieu(false); return; }
      if (t.closest("input, textarea, select, [contenteditable]:not([contenteditable=false])")) return;
      const st = hien(".steps"), sim = hien(".sim");
      if (!st || !sim) return;   // chỉ ở tab Học
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        if (t.closest("[role=tab]")) return;   // mũi tên trên thanh tab dùng để đổi tab
        const ds = [...st.querySelectorAll(":scope > button")], i = ds.findIndex(b => b.hasAttribute("aria-current")), j = i + (e.key === "ArrowRight" ? 1 : -1);
        if (i >= 0 && ds[j]) { e.preventDefault(); ds[j].click(); }
      } else if (e.key === " " || e.key === "Spacebar") {
        // Ngoài trình chiếu, Space trên một nút vẫn bấm nút đó như bình thường
        if (!dangChieu() && !phong && t !== document.body && t.closest("button, a, [tabindex]")) return;
        const c = sim.querySelector("[data-chay], #mp-chay");
        if (!c) return;
        e.preventDefault(); if (t !== document.body && t.blur) t.blur(); c.click();
      } else if (e.key === "f" || e.key === "F") {
        e.preventDefault(); phongTo(sim, !sim.classList.contains("to"));
      }
    });

    /* Chương 8 (phần #trang-dai viết sẵn trong index.html): gắn nút phóng to, theo dõi cỡ khung hình và thanh bước */
    const sd = $("#trang-dai .sim");
    if (sd && !$("[data-phong]", sd)) $(".simhead .acts", sd).insertAdjacentHTML("beforeend", NUT_PHONG);
    if (sd) theoSim(sd);
    $$(".steps").forEach(theoBuoc);
    const td = $("#trang-dai .tabs .wrap"), h1 = $("#trang-dai .chap h1");
    if (td && h1) td.dataset.ten = `Chương 8 · ${h1.textContent}`;
    addEventListener("hashchange", mo);
    // #trang-chu là cả trang chủ: trình duyệt tự cuộn tới phần tử cùng tên khi tải trang, đưa về đầu trang
    addEventListener("load", () => { if (location.hash === "#trang-chu") scrollTo(0, 0); });
    mo();
  });

  return { $, $$, so, soTex, duSo, leKhac, dongThaySo, trenThanh, soBuoc, loiGanNhat, tex, chu, docDapSo, luu, doc, khiMo: f => nghe.push(f), itChuyenDong, NUT_PHONG, theoSim, theoBuoc, vua, phongTo };
})();
