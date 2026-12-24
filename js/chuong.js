/* Khung chung của một chương: đọc dữ liệu trong js/cN.js rồi dựng 4 phần Học, Giáo trình, Làm bài, Tra cứu.
   Tệp chương chỉ được tải khi mở chương đó. Địa chỉ: #c4, #c4-giao-trinh, #c4-lam-bai, #c4-tra-cuu. */
"use strict";
window.Chuong = (() => {
  const { $, $$, so, tex, chu, luu, doc, itChuyenDong, NUT_PHONG, theoSim, theoBuoc } = Web;
  const DS = {}, DUOI = { "": "hoc", "-giao-trinh": "gt", "-lam-bai": "lam", "-tra-cuu": "tra" };
  let dang = null, tam = null;   // chương đang dựng; hàm dừng hình chuyển động của chương trước

  /* ---- Chữ giáo trình: mỗi khối cách nhau một dòng trống ----
     ## mục lớn · ### mục · #### mục nhỏ · "- " gạch đầu dòng · "1. " đánh số · $$ công thức riêng dòng $$
     | bảng | · [4.1] chú thích hình · ::vd tiêu đề … :: khung ví dụ · ::note … :: khung lưu ý · <thẻ html> giữ nguyên */
  const dam = s => s.replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
  const dong = s => dam(chu(s));
  function hinh(c, dong1) {
    const [, k, ct] = dong1.match(/^\[([^\]]+)\]\s*(.*)$/s), h = c.hinh[k];
    if (!h) { console.error("Thiếu hình " + k); return ""; }
    const than = typeof h === "function" ? `<div>${h(Ve)}</div>` : `<img src="${h[0]}" width="${h[1]}" height="${h[2]}" loading="lazy" alt="${(h[4] || ct).replace(/\$|"/g, "")}" style="width:${h[3]}px">`;
    return `<figure>${than}<figcaption>${/^\d/.test(k) ? `<b>Hình ${k}.</b> ` : ""}${dong(ct)}</figcaption></figure>`;
  }
  function md(c, s) {
    const ra = []; let mo = null;
    for (const kh of s.trim().split(/\n\s*\n/)) {
      let q = kh.trim(), m;
      if ((m = q.match(/^::(\w+) ?(.*)/))) { mo = [m[1], m[2], []]; q = q.slice(m[0].length).trim(); if (!q) continue; }
      const het = /(^|\n)::$/.test(q); if (het) q = q.replace(/\n?::$/, "").trim();
      const nhet = mo ? mo[2] : ra;
      if (q) nhet.push(khoi(c, q));
      if (het && mo) { ra.push(`<div class="${mo[0]}">${mo[1] ? `<h4>${dong(mo[1])}</h4>` : ""}${mo[2].join("")}</div>`); mo = null; }
    }
    return ra.join("\n");
  }
  let muc = 0;
  function khoi(c, q) {
    if (q[0] === "<") return q;
    let m = q.match(/^(#{2,4}) (.*)$/s);
    if (m) { const t = m[1].length; return t === 2 ? `<h2 id="muc${++muc}">${dong(m[2])}</h2>` : `<h${t}>${dong(m[2])}</h${t}>`; }
    if (q.startsWith("$$")) return `<div class="f">${tex(q.replace(/^\$\$|\$\$$/g, "").trim(), 1)}</div>`;
    if (q[0] === "[") { const h = q.split(/\n(?=\[)/).map(x => hinh(c, x)); return h.length > 1 ? `<div class="two">${h.join("")}</div>` : h[0]; }
    if (q[0] === "|") {
      const h = q.split("\n").map(r => r.trim().replace(/^\||\|$/g, "").split("|").map(x => dong(x.trim()))), so1 = h.slice(1).every(r => r.slice(1).every(x => x.length < 14));
      return `<div class="scroll"><table class="${so1 && h[0].length > 3 ? "num" : "bang"}"><thead><tr>${h[0].map(x => `<th>${x}</th>`).join("")}</tr></thead><tbody>${h.slice(1).map(r => `<tr>${r.map(x => `<td>${x}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    }
    if (/^- /.test(q)) return `<ul>${q.slice(2).split(/\n- /).map(x => `<li>${dong(x)}</li>`).join("")}</ul>`;
    if (/^\d+\. /.test(q)) return `<ol>${q.replace(/^\d+\. /, "").split(/\n\d+\. /).map(x => `<li>${dong(x)}</li>`).join("")}</ol>`;
    return `<p>${dong(q)}</p>`;
  }

  /* ---- Tab Học ---- */
  function hoc(c, o) {
    const H = c.hoc, B = H.buoc, K = c.ma, v = {}, cu = doc(K + ":so", {});
    for (const k in H.so) v[k] = Web.trenThanh(cu?.[k], H.so[k]) ? cu[k] : H.so[k][5];
    let b = Web.soBuoc(doc(K + ":dang", 0), B.length), t = 0, chay = !!H.dong && !itChuyenDong, khung = 0, truoc = 0, song = true, khungCu;
    const xong = doc(K + ":buoc", {});
    luu(K + ":tong", B.length);   // trang chủ đọc để hiện "Đã học n/tổng bước"
    o.innerHTML = `<div class="wrap"><div class="steps" aria-label="Các bước của bài học"></div><div class="lab">
      <div class="box sim"><div class="simhead"><h3>${H.ten}</h3><div class="acts" style="margin:0;gap:8px">${H.dong ? '<button type="button" data-chay></button>' : ""}<button type="button" data-lai>Số ban đầu</button>${NUT_PHONG}</div></div>
      <div class="mp"></div><div class="thanh"></div><div class="live"></div></div><div class="box lesson"></div></div></div>`;
    const q = s => o.querySelector(s), mp = q(".mp"), bai = q(".lesson"), st = q(".steps");
    theoSim(q(".sim")); theoBuoc(st);
    const veHinh = r => { mp.innerHTML = H.ve(v, r, b, t, Ve); };
    const ve = () => {
      const r = H.tinh(v), g = B[b].so(v, r), ds = Array.isArray(g) ? { ct: g } : g;
      veHinh(r);
      // Bước có hình tĩnh ở một số thông số (ví dụ sơ đồ tách nhóm ch.1): nút Chạy/Dừng mờ đi cho khớp với hình
      const nut = q("[data-chay]"), tinh = !!(B[b].tinh && B[b].tinh(v));
      if (nut) { nut.disabled = tinh; nut.title = tinh ? (B[b].goiTinh || "Bước này là hình tĩnh, không có chuyển động") : ""; nut.textContent = tinh ? "Chạy" : chay ? "Dừng" : "Chạy"; }
      q(".live").className = "live" + (ds.xau ? " xau" : "");
      q(".live").innerHTML = (ds.ct || []).map(x => `<div>${Web.dongThaySo(x)}</div>`).join("") + (ds.loi ? `<p><b>${chu(ds.loi)}</b></p>` : "");
      const vb = mp.querySelector("svg")?.getAttribute("viewBox"); if (vb !== khungCu) { khungCu = vb; Web.vua(q(".sim")); }   // khung vẽ cao lên (nhiều đinh, tấm rộng…): tính lại mức thu hình
    };
    const buoc = ts => { khung = 0; if (!song || !chay || o.hidden) return; t += Math.min(ts - truoc, 50) / 1000; truoc = ts; veHinh(H.tinh(v)); khung = requestAnimationFrame(buoc); };
    const tiep = () => { if (song && chay && !o.hidden && !khung) { truoc = performance.now(); khung = requestAnimationFrame(buoc); } };
    function thanh() {
      const ks = B[b].keo || [];
      q(".thanh").innerHTML = ks.map(k => `<label class="sl"><span>${chu(H.so[k][0])}</span><output></output><input type="range" data-k="${k}" min="${H.so[k][2]}" max="${H.so[k][3]}" step="${H.so[k][4]}"></label>`).join("");
      const ghi = () => $$("input", q(".thanh")).forEach(e => { const k = e.dataset.k; e.value = v[k]; e.previousElementSibling.textContent = (H.so[k][6] ? H.so[k][6][v[k]] : so(v[k], 2)) + " " + H.so[k][1]; });
      $$("input", q(".thanh")).forEach(e => { e.oninput = () => { v[e.dataset.k] = +e.value; if (H.chan) H.chan(v, e.dataset.k, b); ghi(); luu(K + ":so", v); ve(); }; });
      ghi();
    }
    function mo(k, cuon) {
      b = k; luu(K + ":dang", b); const x = B[b], n = B.length;
      st.innerHTML = B.map((y, i) => `<button type="button" class="${xong[i] ? "done" : ""}"${i === b ? ' aria-current="step"' : ""}${xong[i] ? ' title="Đã trả lời đúng câu Em thử đoán"' : ""}><i>${i + 1}</i>${y.ten}</button>`).join("");
      [...st.children].forEach((e, i) => { e.onclick = () => mo(i); });
      // Trên điện thoại thanh bước cuộn ngang: đưa bước đang học vào giữa
      if (st.scrollWidth > st.clientWidth) { const e = st.children[b]; st.scrollLeft = e.offsetLeft - st.offsetLeft - (st.clientWidth - e.offsetWidth) / 2; }
      bai.innerHTML = `<h2>${x.ten}</h2>${md(c, x.bai)}<div class="ask"><b>Em thử đoán: ${chu(x.hoi[0])}</b><div class="opt">${x.hoi.slice(1).map(y => `<button type="button"><span>${chu(y[0])}</span></button>`).join("")}</div><p class="fb" aria-live="polite"></p></div>
        <div class="navs"><button type="button" data-lui${b ? "" : " disabled"}>← Trước</button><span class="small">Bước ${b + 1} / ${n}</span>${b < n - 1 ? '<button type="button" class="main" data-toi>Tiếp →</button>' : `<a class="btn main" href="#${K}-lam-bai">Làm bài →</a>`}</div>`;
      const nut = [...q(".lesson .opt").children], fb = q(".lesson .fb");
      nut.forEach((e, i) => { e.onclick = () => {
        const [, dung, loi] = x.hoi[i + 1];
        nut.forEach(y => y.classList.remove("dung", "sai")); e.classList.add(dung ? "dung" : "sai");
        fb.className = "fb " + (dung ? "dung" : "sai"); fb.innerHTML = chu(loi);
        if (dung) { xong[b] = 1; luu(K + ":buoc", xong); st.children[b].classList.add("done"); st.children[b].title = "Đã trả lời đúng câu Em thử đoán"; }
      }; });
      q("[data-lui]").onclick = () => mo(b - 1, 1); if (b < n - 1) q("[data-toi]").onclick = () => mo(b + 1, 1);
      if (H.chan) H.chan(v, "", b);   // số đã kéo ở bước khác có thể chưa hợp với bước này
      thanh(); ve();
      // Bấm Trước/Tiếp ở cuối bài: cuộn lên để thanh bước nằm ngay dưới thanh tab (scroll-margin-top trong web.css)
      if (cuon) st.scrollIntoView({ block: "start", behavior: itChuyenDong ? "auto" : "smooth" });
    }
    const nc = q("[data-chay]"), gn = () => { if (nc) nc.textContent = chay ? "Dừng" : "Chạy"; };
    if (nc) nc.onclick = () => { chay = !chay; gn(); tiep(); };
    q("[data-lai]").onclick = () => { for (const k in H.so) v[k] = H.so[k][5]; luu(K + ":so", v); thanh(); ve(); };
    gn(); mo(b);
    return { tiep, dung() { song = false; } };
  }

  /* ---- Tab Làm bài ---- */
  // Đọc số em nhập (Web.docDapSo): dấu phẩy hay dấu chấm, nhóm nghìn, đơn vị trùng đơn vị của câu ở cuối;
  // "1.772" có thể là 1772 nên thử cả hai cách hiểu
  const gan = (x, y, e = .01) => Math.abs(x - y) <= Math.abs(y) * e + 1e-9;
  /* Một câu: [nhãn, đơn vị, đáp số, số lẻ, vì sao, công thức, [[giá trị sai, lời nhắc]], [[giá trị vẫn nhận, lời nhắc]], sai số, tùy chọn]
     Tùy chọn { gh: "min" } khi đáp số là kích thước (hoặc số đinh, bề dày…) nhỏ nhất phải đạt: nhận đáp số gần đúng do làm tròn,
     nhưng nếu số em nhập nhỏ hơn giá trị tối thiểu thật thì cảnh báo: số đó chưa đủ làm kích thước thiết kế.
     { gh: "max" } khi đáp số là giới hạn trên (tải trọng cho phép, số vòng quay tối đa…): cảnh báo khi số em nhập vượt giới hạn.
     Kết quả: [1 đúng | 0 sai, lời nhắc, 1 nếu đúng nhưng cần lưu ý] */
  const soLe = (x, d) => so(x, Math.max(d ?? 2, 3));
  function cham(c, t) {
    const [, dv, dung, d, , , loi = [], nhan = [], ss = .01, o = {}] = c, dd = Web.docDapSo(t, dv), x = dd.so;
    if (!x) return [0, dd.loi];
    // Lời nhắc riêng cho đúng một trị số (ví dụ số làm tròn của giáo trình) xét trước, kẻo bị sai số chung che mất
    for (const [g, l] of nhan) if (x.some(q => gan(q, g, .0005))) return [1, l];
    const q = x.find(q => gan(q, dung, ss));
    if (q !== undefined) {
      // Nhập đúng số đã làm tròn như in trong lời giải (hoặc làm tròn đúng chiều) thì báo Đúng, chỉ nhắc nhẹ chiều làm tròn;
      // ⚠ chỉ khi số nhập nhỏ hơn (gh: "min") hay lớn hơn (gh: "max") số đã làm tròn in ra (lời giải in d số lẻ, lời nhắc in ít nhất 3 số lẻ). o.nhac: lời nhắc riêng (ví dụ khả năng tải C của ổ)
      const inRa = +dung.toFixed(d ?? 2), in3 = +dung.toFixed(Math.max(d ?? 2, 3)), daIn = Math.abs(q - inRa) < 1e-9 || Math.abs(q - in3) < 1e-9;
      const nhac = o.nhac || (o.gh === "min" ? "Khi chọn kích thước thì lấy tròn lên." : "Khi chọn trị số sử dụng thì lấy tròn xuống.");
      if (o.gh === "min" && q < dung * (1 - 1e-9) && q < Math.min(inRa, in3) - 1e-9) return [1, `Đúng đáp số tính toán (sai lệch do làm tròn). Nhưng ${t.trim()} nhỏ hơn ${soLe(dung, d)} ${dv}. ${o.nhac || "Khi chọn kích thước thiết kế phải lấy tròn lên, nếu không sẽ chưa thỏa điều kiện bền."}`, 1];
      if (o.gh === "max" && q > dung * (1 + 1e-9) && q > Math.max(inRa, in3) + 1e-9) return [1, `Đúng đáp số tính toán (sai lệch do làm tròn). Nhưng ${t.trim()} lớn hơn ${soLe(dung, d)} ${dv}. ${o.nhac || "Khi chọn trị số sử dụng phải lấy tròn xuống, nếu không sẽ chưa thỏa điều kiện bền."}`, 1];
      if (o.gh) return [1, "Đúng. " + nhac];
      return [1, "Đúng."];
    }
    for (const [g, l] of nhan) if (x.some(q => gan(q, g, .006))) return [1, l];
    const nhacLoi = Web.loiGanNhat(loi, x); if (nhacLoi) return [0, nhacLoi];
    if (o.gh === "min" && x.some(q => q > dung && q <= dung * 1.1)) return [0, (o.nhac ? "Lấy tròn lên là đúng hướng" : "Lấy tròn lên là đúng hướng khi chọn kích thước") + ", nhưng ô này cần giá trị tính được, trước khi làm tròn."];
    if (o.gh === "max" && x.some(q => q < dung && q >= dung * .9)) return [0, (o.nhac ? "Lấy tròn xuống là đúng hướng" : "Lấy tròn xuống là đúng hướng khi chọn trị số sử dụng") + ", nhưng ô này cần giá trị tính được, trước khi làm tròn."];
    return [0, x.some(q => gan(q, dung, .05)) ? "Gần đúng nhưng lệch quá 1%. Em kiểm tra lại phép tính, chú ý không làm tròn số trung gian quá sớm." : "Chưa đúng. Em xem lại công thức và đơn vị."];
  }
  // Trắc nghiệm viết thành chữ: "? câu hỏi", "+ đúng | vì sao", "- sai | vì sao"
  const docTN = s => s.trim().split(/\n(?=\? )/).map(k => { const d = k.split("\n").map(x => x.trim()).filter(Boolean); const m = d[0].slice(2).match(/^(?:\{(.+?)\} )?(.*)$/); return { h: m[1], hoi: m[2], pa: d.slice(1).map(x => { const [a, l] = x.slice(2).split(" | "); return { dung: x[0] === "+", a, l: l || "" }; }) }; });
  // Câu trắc nghiệm; các câu liền nhau dùng cùng một hình thì gom thành một nhóm, vẽ hình một lần ở đầu nhóm.
  // Thứ tự và số câu (data-q) giữ nguyên nên bài em đã lưu không bị lệch câu.
  const tnHinh = (c, h) => hinh(c, `[${h}]`).replace(/<figcaption>.*<\/figcaption>/, "").replace(/ alt="[^"]*"/, ' alt="Hình của câu hỏi"');
  const tnCau = (q, i, coHinh, c) => `<div class="ask" data-q="${i}"><b>Câu ${i + 1}. ${chu(q.hoi)}</b>${coHinh && q.h ? tnHinh(c, q.h) : ""}<div class="opt">${q.pa.map((p, j) => `<button type="button">${"abcdef"[j]}.&nbsp;<span>${chu(p.a)}</span></button>`).join("")}</div><p class="fb" aria-live="polite"></p></div>`;
  function tnHtml(c, Q) {
    let s = "";
    for (let i = 0; i < Q.length;) {
      let j = i + 1;
      if (Q[i].h) while (j < Q.length && Q[j].h === Q[i].h) j++;
      if (j - i > 1) s += `<div class="nhom-tn"><div class="nhom-hinh"><p class="small"><b>Câu ${i + 1} ${j - i === 2 ? "và" : "đến"} ${j}</b> dùng chung hình dưới đây.</p>${tnHinh(c, Q[i].h)}</div><div class="mcq">${Q.slice(i, j).map((q, k) => tnCau(q, i + k, 0, c)).join("")}</div></div>`;
      else s += tnCau(Q[i], i, 1, c);
      i = j;
    }
    return s;
  }
  function lam(c, o) {
    const K = c.ma, Q = docTN(c.tn);
    o.innerHTML = `<div class="wrap stack2"><div><h2>Bài tập</h2><p class="small">Nhập số với dấu phẩy, ví dụ 12,5. Đáp số lệch không quá 1% vẫn tính đúng. Với kích thước nhỏ nhất (hoặc tải lớn nhất), số làm tròn chưa đủ điều kiện bền sẽ được nhắc lại. Bài làm lưu trên máy này.</p></div>
      ${c.bai.map((b, i) => `<article class="box ex"><div class="exh"><h3>${b.ten}${b.loai ? ". " + b.loai : ""}</h3><span class="small" data-d></span></div>${b.hinh ? hinh(c, `[${b.hinh}]${b.hinhTen ? " " + b.hinhTen : ""}`) : ""}<p class="de">${dong(b.de)}</p>
      <form>${b.cau.map((q, j) => `<div class="tl"><label for="${K}b${i}-${j}">${chu(q[0])}</label><span class="o"><input id="${K}b${i}-${j}" inputmode="decimal" autocomplete="off"><span>${q[1]}</span></span><div class="r" aria-live="polite"></div></div>`).join("")}
      <div class="exa"><button class="main">Kiểm tra</button><button type="button" data-g aria-expanded="false">Xem lời giải</button><button type="button" data-x>Làm lại</button></div></form><ol class="giai" hidden></ol></article>`).join("")}
      <div class="box"><div class="exh"><h2>Trắc nghiệm</h2><div class="exa" style="margin:0"><span class="small" data-diem></span><button type="button" data-tnlai>Làm lại</button></div></div><div class="mcq">${tnHtml(c, Q)}</div></div></div>`;
    $$(".ex", o).forEach((e, i) => {
      const b = c.bai[i], k = K + ":bai" + i, ip = $$("input", e), r = $$(".r", e), g = $(".giai", e), ng = $("[data-g]", e), dd = $("[data-d]", e);
      const ch = () => { let d = 0, w = 0; ip.forEach((x, j) => { if (!x.value.trim()) { r[j].textContent = ""; return; } const [ok, l, canh] = cham(b.cau[j], x.value); d += ok; w += !!canh; r[j].className = "r " + (canh ? "canh" : ok ? "dung" : "sai"); r[j].innerHTML = (canh ? "⚠ " : ok ? "✔ " : "✘ ") + chu(l.replace(/</g, "&lt;")); }); dd.textContent = `Đúng ${d}/${ip.length} câu` + (w ? `, ${w} câu cần lưu ý` : ""); };
      const cu = doc(k, null); if (cu) { ip.forEach((x, j) => { x.value = cu[j] || ""; }); ch(); }
      ip.forEach(x => { x.oninput = () => luu(k, ip.map(y => y.value)); });
      $("form", e).onsubmit = ev => { ev.preventDefault(); ch(); };
      $("[data-x]", e).onclick = () => { ip.forEach(x => { x.value = ""; }); r.forEach(x => { x.textContent = ""; }); dd.textContent = ""; luu(k, null); g.hidden = true; ng.textContent = "Xem lời giải"; ng.setAttribute("aria-expanded", false); };
      ng.onclick = () => {
        if (!g.innerHTML) g.innerHTML = b.cau.map(q => `<li><b>${chu(q[0])}.</b> ${chu(q[4])}<div class="ct">${tex("\\displaystyle " + q[5])}</div></li>`).join("") + (b.ket ? `<li class="kl">${chu(b.ket)}</li>` : "");
        g.hidden = !g.hidden; ng.setAttribute("aria-expanded", !g.hidden); ng.textContent = g.hidden ? "Xem lời giải" : "Ẩn lời giải";
      };
    });
    let tl = doc(K + ":tn", {});
    for (const i in tl) if (!Q[i]?.pa[tl[i]]) delete tl[i];   // bài đã lưu từ bản cũ có thể trỏ tới câu hoặc phương án không còn
    const dung = i => Q[i].pa[tl[i]]?.dung, diem = () => { const k = Object.keys(tl).filter(i => Q[i]); $("[data-diem]", o).textContent = k.length ? `Đúng ${k.filter(dung).length} trên ${k.length} câu đã làm (${Q.length} câu)` : `${Q.length} câu`; };
    const hien = i => {
      const e = $(`[data-q="${i}"]`, o), j = tl[i], q = Q[i], fb = $(".fb", e), ok = j !== undefined && q.pa[j].dung;
      $$("button", e).forEach((x, k) => { x.className = j === undefined ? "" : k === j ? (ok ? "dung" : "sai") : !ok && q.pa[k].dung ? "dung" : ""; });
      fb.className = "fb " + (ok ? "dung" : "sai");
      const d = q.pa.map((p, k) => p.dung ? k : -1).filter(k => k >= 0);
      fb.innerHTML = j === undefined ? "" : (ok ? "✔ " : "✘ ") + chu(q.pa[j].l) + (ok ? "" : ` Đáp án ${d.map(k => "abcdef"[k]).join(" hoặc ")}. ${chu(q.pa[d[0]].l)}`);
    };
    Q.forEach((_, i) => { $$("button", $(`[data-q="${i}"]`, o)).forEach((x, j) => { x.onclick = () => { tl[i] = j; luu(K + ":tn", tl); hien(i); diem(); }; }); hien(i); });
    $("[data-tnlai]", o).onclick = () => { tl = {}; luu(K + ":tn", tl); Q.forEach((_, i) => hien(i)); diem(); };
    diem();
  }

  /* ---- Tab Tra cứu: mỗi dòng công thức "tên | công thức | đơn vị"; mỗi lỗi "tên | giải thích" ---- */
  const tra = c => `<div class="wrap stack2"><div class="box"><h2>Công thức và đơn vị</h2><table class="stk"><thead><tr><th>Cần tính</th><th>Công thức</th><th>Đơn vị</th></tr></thead><tbody>${c.tra.ct.trim().split("\n").map(d => { const [a, t, u] = d.split(" | "); return `<tr><td><b>${chu(a.trim())}</b></td><td><span class="scroll">${tex("\\displaystyle " + t)}</span></td><td>${chu(u)}</td></tr>`; }).join("")}</tbody></table></div>
    ${c.tra.them ? `<div class="box doc tm">${md(c, c.tra.them)}</div>` : ""}<div class="box"><h2>Lỗi hay gặp</h2><ul class="err">${c.tra.loi.trim().split("\n").map(d => { const [a, t] = d.trim().split(" | "); return `<li><b>${chu(a)}</b>${chu(t)}</li>`; }).join("")}</ul></div></div>`;

  /* ---- Mở chương ---- */
  function dung(c) {
    if (tam) tam.dung();
    dang = c; muc = 0;
    const o = $("#trang-chuong"), K = c.ma;
    o.innerHTML = `<div class="chap"><div class="wrap"><p class="small">Chương ${c.so}</p><h1>${c.ten}</h1><p class="cq">${chu(c.hoi)}</p></div></div>
      <div class="tabs"><div class="wrap" role="tablist" aria-label="Các phần của chương" data-ten="Chương ${c.so} · ${c.ten.replace(/"/g, "&quot;")}">${[["hoc", "Học"], ["gt", "Giáo trình"], ["lam", "Làm bài"], ["tra", "Tra cứu"]].map(([k, t]) => `<button type="button" role="tab" data-tab="${k}">${t}</button>`).join("")}</div></div>
      ${["hoc", "gt", "lam", "tra"].map(k => `<section class="panel" role="tabpanel" data-p="${k}" hidden></section>`).join("")}`;
    const p = k => $(`[data-p="${k}"]`, o);
    p("gt").innerHTML = `<div class="wrap book"><div class="toc"></div><article class="box doc">${md(c, c.gt)}</article></div>`;
    $(".toc", o).innerHTML = $$("h2", p("gt")).map(h => `<a href="#${K}-giao-trinh" data-den="${h.id}">${h.innerHTML}</a>`).join("");
    $$("[data-den]", o).forEach(a => { a.onclick = e => { e.preventDefault(); $("#" + a.dataset.den).scrollIntoView({ behavior: itChuyenDong ? "auto" : "smooth" }); }; });
    lam(c, p("lam")); p("tra").innerHTML = tra(c); tam = hoc(c, p("hoc"));
    const tabs = $$("[role=tab]", o);
    tabs.forEach((b, i) => {
      b.onclick = () => { location.hash = K + Object.keys(DUOI).find(k => DUOI[k] === b.dataset.tab); };
      b.onkeydown = e => { const j = { ArrowRight: i + 1, ArrowLeft: i + 3 }[e.key]; if (j !== undefined) { tabs[j % 4].click(); tabs[j % 4].focus(); } };
    });
  }
  function hienTab(c, tab) {
    if (dang !== c) dung(c);
    const o = $("#trang-chuong");
    $$("[role=tab]", o).forEach(b => { const on = b.dataset.tab === tab; b.setAttribute("aria-selected", on); b.tabIndex = on ? 0 : -1; });
    $$("[data-p]", o).forEach(p => { p.hidden = p.dataset.p !== tab; });
    document.title = `${c.ten} · Nguyên lý - Chi tiết máy`; scrollTo(0, 0); tam.tiep();
  }
  let muon = null;
  function mo(h) {   // trả về true nếu địa chỉ thuộc một chương
    const m = h.match(/^c(\d+)(-giao-trinh|-lam-bai|-tra-cuu|)$/);
    if (!m) { muon = null; return false; }
    const n = +m[1], tab = DUOI[m[2]]; muon = [n, tab];
    if (DS[n]) hienTab(DS[n], tab);
    else {
      dang = null; $("#trang-chuong").innerHTML = '<p class="wrap" style="padding:40px 0">Đang mở chương…</p>';
      const s = document.createElement("script"); s.src = `js/c${n}.js`;
      s.onerror = () => { $("#trang-chuong").innerHTML = '<p class="wrap" style="padding:40px 0">Chưa mở được chương này. Em kiểm tra mạng rồi tải lại trang.</p>'; };
      document.body.append(s);
    }
    return true;
  }
  const nap = c => { c.ma = "c" + c.so; DS[c.so] = c; if (muon && muon[0] === c.so) hienTab(c, muon[1]); };
  return Object.assign(nap, { mo, DS, cham, docTN });
})();
