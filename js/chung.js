/* Dùng chung: định dạng số, công thức KaTeX, chuyển trang theo địa chỉ #, lưu tiến độ, trình chiếu. */
"use strict";
window.Web = (() => {
  const $ = (s, g = document) => g.querySelector(s);
  const $$ = (s, g = document) => [...g.querySelectorAll(s)];

  // Số kiểu Việt Nam: dấu phẩy thập phân, bỏ số 0 thừa ở cuối
  const so = (x, d = 2) => (Math.round(x * 10 ** d) / 10 ** d).toFixed(d).replace(/\.?0+$/, m => m[0] === "." ? "" : m).replace("-", "−").replace(".", ",");
  const soTex = (x, d) => so(x, d).replace("−", "-").replace(",", "{,}");
  // KaTeX tách chữ có dấu (ố = o + ˆ + ´, ắ, ề, ẫ…) thành chữ gốc + dấu toán học, dấu đặt lệch và chồng sai.
  // Đổi mỗi chữ Latin có dấu thành {\char"XXXX} để KaTeX giữ nguyên chữ dựng sẵn, phông Be Vietnam Pro hiện đúng dấu.
  const giuDau = s => s.replace(/[\u00C0-\u024F\u1E00-\u1EFF]/g, c => `{\\char"${c.codePointAt(0).toString(16).toUpperCase()}}`);
  const tex = (s, khoi) => katex.renderToString(giuDau(s), { throwOnError: false, strict: "ignore", displayMode: !!khoi });
  // Trong chuỗi chữ, phần nằm giữa hai dấu $ là công thức
  // Đơn vị viết ngay sau công thức kết thúc bằng số ("$A=720$ mm") đưa vào cùng khối công thức, chữ đứng
  const DV = "kN·m|N·mm|N·m|N/mm²|kN/cm²|mm²|mm³|mm|cm|kN|MPa|kW|m/s²|m/s|rad/s|vòng/phút|giờ|N|m|s";
  const dvTex = u => /^(vòng\/phút|giờ)$/.test(u) ? `\\text{${u}}` : "\\mathrm{" + u.replace(/²/g, "^2").replace(/³/g, "^3").replace(/·/g, "{\\cdot}") + "}";
  const chu = s => s.replace(new RegExp(`\\$([^$]+)\\$(?: (${DV})(?![\\p{L}\\p{N}²³]))?([.,;:)?]*)`, "gu"), (m, t, u, d) => {
    if (u && !/\d\}?$/.test(t.trim())) return m.replace(/\$([^$]+)\$/, (_, x) => tex(x.replace(/&lt;/g, "<").replace(/&gt;/g, ">")));
    const h = tex(t.replace(/&lt;/g, "<").replace(/&gt;/g, ">") + (u ? "\\," + dvTex(u) : ""));
    return d ? `<span class="lien">${h}${d}</span>` : h;
  });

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
  // Bảng rộng hơn màn hình (điện thoại): ghi một dòng nhắc kéo ngang ngay trên bảng, để không bỏ sót cột bị khuất
  const nhacKeo = () => $$("div.scroll").forEach(d => {
    if (!d.querySelector("table") || !d.offsetParent) return;
    const tran = d.scrollWidth > d.clientWidth + 2, p = d.previousElementSibling, co = p && p.classList.contains("keo-ngang");
    if (tran && !co) d.insertAdjacentHTML("beforebegin", '<p class="keo-ngang">Bảng rộng: kéo ngang để xem hết các cột →</p>');
    else if (!tran && co) p.remove();
  });
  let henKeo = 0;
  const henNhac = () => { cancelAnimationFrame(henKeo); henKeo = requestAnimationFrame(nhacKeo); };
  addEventListener("resize", henNhac);
  // Bảng mới vẽ, hoặc thẻ (Giáo trình, Tra cứu…) vừa hiện ra: đo lại
  new MutationObserver(m => { if (m.some(x => x.type === "attributes" || [...x.addedNodes].some(n => n.nodeType === 1 && !n.classList.contains("keo-ngang")))) henNhac(); }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["hidden"] });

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
      } else if ((e.key === "f" || e.key === "F") && !t.closest("button, a")) {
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

  return { $, $$, so, soTex, tex, chu, luu, doc, khiMo: f => nghe.push(f), itChuyenDong, NUT_PHONG, theoSim, theoBuoc, vua, phongTo };
})();
