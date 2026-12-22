/* Dùng chung: định dạng số, công thức KaTeX, chuyển trang theo địa chỉ #, lưu tiến độ, trình chiếu. */
"use strict";
window.Web = (() => {
  const $ = (s, g = document) => g.querySelector(s);
  const $$ = (s, g = document) => [...g.querySelectorAll(s)];

  // Số kiểu Việt Nam: dấu phẩy thập phân, bỏ số 0 thừa ở cuối
  const so = (x, d = 2) => (Math.round(x * 10 ** d) / 10 ** d).toFixed(d).replace(/\.?0+$/, m => m[0] === "." ? "" : m).replace("-", "−").replace(".", ",");
  const soTex = (x, d) => so(x, d).replace("−", "-").replace(",", "{,}");
  const tex = (s, khoi) => katex.renderToString(s, { throwOnError: false, strict: "ignore", displayMode: !!khoi });
  // Trong chuỗi chữ, phần nằm giữa hai dấu $ là công thức
  const chu = s => s.replace(/\$([^$]+)\$([.,;:)?]*)/g, (_, t, d) => { const h = tex(t.replace(/&lt;/g, "<").replace(/&gt;/g, ">")); return d ? `<span class="lien">${h}${d}</span>` : h; });

  const KHOA = "nlmctm-v1:";
  const luu = (k, v) => { try { localStorage.setItem(KHOA + k, JSON.stringify(v)); } catch (e) { /* trình duyệt chặn lưu: vẫn học bình thường */ } };
  const doc = (k, md) => { try { return JSON.parse(localStorage.getItem(KHOA + k)) ?? md; } catch (e) { return md; } };

  const itChuyenDong = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const nghe = [];
  const TAB = { "dai": "hoc", "dai-giao-trinh": "gt", "dai-lam-bai": "lam", "dai-tra-cuu": "tra" };
  function mo() {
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
    nghe.forEach(f => f(tab || (ch ? "chuong" : "chu")));
    if (ch) return;
    const den = !tab && h && h !== "trang-chu" && document.getElementById(h);
    if (den) den.scrollIntoView(); else scrollTo(0, 0);
  }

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
    const nut = $("#nut-chieu"), chieu = on => {
      document.documentElement.classList.toggle("chieu", on);
      nut.textContent = on ? "Thoát trình chiếu" : "Trình chiếu";
      dispatchEvent(new Event("resize"));
    };
    nut.onclick = () => chieu(!document.documentElement.classList.contains("chieu"));
    addEventListener("keydown", e => { if (e.key === "Escape") chieu(false); });
    addEventListener("hashchange", mo);
    mo();
  });

  return { $, $$, so, soTex, tex, chu, luu, doc, khiMo: f => nghe.push(f), itChuyenDong };
})();
