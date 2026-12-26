/* Chạy TRONG trang (Playwright nạp bằng addInitScript, web không nạp tệp này).
   Bấm đúng các nút, thanh kéo của trang như sinh viên, rồi đo bố cục. */
window.__DO = (() => {
  const $$ = (s, o = document) => [...o.querySelectorAll(s)], nghi = ms => new Promise(r => setTimeout(r, ms)), khung = () => new Promise(r => requestAnimationFrame(() => r()));
  const dai = () => !document.querySelector("#trang-dai").hidden;   // chương 8 nằm ở khung riêng
  const vung = () => dai() ? { sim: document.querySelector("#mo-phong").closest(".sim"), mp: document.querySelector("#mo-phong"), live: document.querySelector("#ket-qua"), steps: document.querySelector("#buoc"), lai: document.querySelector("#mp-lai"), chay: document.querySelector("#mp-chay"), thanh: k => document.querySelector("#k-" + k), bai: document.querySelector("#bai") }
    : (o => ({ sim: o.querySelector(".sim"), mp: o.querySelector(".mp"), live: o.querySelector(".live"), steps: o.querySelector(".steps"), lai: o.querySelector("[data-lai]"), chay: o.querySelector("[data-chay]"), thanh: k => o.querySelector(`.thanh input[data-k="${k}"]`), bai: o.querySelector(".lesson") }))(document.querySelector('#trang-chuong [data-p="hoc"]'));
  const so1 = x => Math.round(x * 10) / 10;

  function lamTT(tt) {
    const V = vung();
    for (const t of tt) {
      if (t.b !== undefined) V.steps.children[t.b].click();
      else if (t.goc) V.lai.click();
      else if (t.k) { const e = V.thanh(t.k); if (!e) throw new Error("không có thanh kéo " + t.k); e.value = t.x; if (Math.abs(+e.value - t.x) > 1e-9) throw new Error(`thanh ${t.k} không nhận ${t.x}, thành ${e.value}`); e.dispatchEvent(new Event("input", { bubbles: true })); }
    }
  }
  /* Chữ của một khối: mỗi công thức KaTeX đổi lại thành LaTeX gốc */
  const chuGoc = e => { const c = e.cloneNode(true); $$(".katex", c).forEach(k => { k.replaceWith(k.querySelector("annotation")?.textContent || k.textContent); }); return c.textContent.replace(/\{?\\char"([0-9A-F]+)\}?/g, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/\\displaystyle\s*/g, ""); };

  /* ---- Nhãn trong một SVG ---- */
  const DIEM = [[.5, .5], [.2, .35], [.8, .35], [.2, .65], [.8, .65], ...[.27, .34, .42, .58, .66, .73, .05, .12, .19, .81, .88, .95].map(u => [u, .5])];   // sáu điểm cuối nằm sát mép, chỉ dùng cho nhãn dài
  const bac = getComputedStyle, mo = (c, o) => !c || c === "none" || c === "transparent" || /rgba\([^)]*,\s*0\)/.test(c) || +o === 0;
  function doNhan(svg, L, them = {}) {
    const S = svg.getBoundingClientRect(), T = $$("text", svg).filter(t => t.textContent.trim() && bac(t).visibility !== "hidden").map(t => {
      const r = t.getBoundingClientRect(), m = t.getScreenCTM(), tl = Math.sqrt(Math.abs(m.a * m.d - m.b * m.c)), c = parseFloat(bac(t).fontSize) * tl;
      const dem = Math.min(r.height * .16, c * .2);            // hộp chữ của trình duyệt cao hơn mặt chữ, bớt phần trống trên dưới
      return { t, chu: t.textContent.replace(/\u200b/g, "").replace(/\s+/g, " ").trim(), co: c, x: r.left, y: r.top + dem, w: r.width, h: r.height - 2 * dem };
    });
    const bao = (loai, ct, so) => L.push({ loai, chiTiet: ct, ...so, ...them });
    let nho = 1e9;
    for (const a of T) {
      nho = Math.min(nho, a.co);
      if (a.co < 9.5 - .05) bao("chu-nho", `"${a.chu}" hiển thị ${so1(a.co)} px`, { px: so1(a.co) });
      const ra = Math.max(S.left - a.x, S.top - a.y, a.x + a.w - S.right, a.y + a.h - S.bottom);
      if (ra > 1) bao("nhan-ngoai-khung", `"${a.chu}" ra ngoài khung ${so1(ra)} px`);
    }
    for (let i = 0; i < T.length; i++) for (let j = i + 1; j < T.length; j++) {
      const a = T[i], b = T[j], w = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x), h = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
      if (w > 0 && h > 0) { const p = w * h / Math.min(a.w * a.h, b.w * b.h); if (p > .18) bao("nhan-chong", `"${a.chu}" và "${b.chu}" chồng ${Math.round(p * 100)}%`); }
    }
    // Nét gạch qua chữ: 5 điểm trong hộp, thêm 12 điểm rải ngang giữa chữ (nét đứng mảnh hay lọt giữa 5 điểm), đi từ lớp trên xuống
    for (const a of T) {
      const vien = !mo(bac(a.t).stroke, 1) && parseFloat(bac(a.t).strokeWidth) >= 2 && /stroke/.test(bac(a.t).paintOrder);   // chữ có viền trắng che nét bên dưới
      const vm = vien ? parseFloat(bac(a.t).strokeWidth) / 2 * a.co / parseFloat(bac(a.t).fontSize) : 0, dai = a.w > 1.8 * a.co;   // hộp của chữ có viền tính cả viền: bớt phần viền
      for (const [u, k] of dai ? DIEM : DIEM.slice(0, 11)) {
        const x = a.x + vm + (a.w - 2 * vm) * u, y = a.y + a.h * k; let duoi = false, trung = null;
        for (const e of document.elementsFromPoint(x, y)) {
          if (!svg.contains(e) || e === svg) { if (e === svg) break; continue; }
          if (e === a.t || a.t.contains(e)) { duoi = true; if (vien) break; continue; }
          if (e.closest("text") || !e.getScreenCTM) continue;
          const st = bac(e), ma = e.getScreenCTM(), dayNet = parseFloat(st.strokeWidth) * Math.sqrt(Math.abs(ma.a * ma.d - ma.b * ma.c)), p = new DOMPoint(x, y).matrixTransform(e.getScreenCTM().inverse());
          if (!mo(st.stroke, st.strokeOpacity) && parseFloat(st.strokeWidth) > 0 && st.opacity !== "0" && e.isPointInStroke?.(p)) { if (duoi && dayNet >= a.h) break; trung = e; break; }   // nét dày hơn cả nhãn là thân vật (tay gạt, đai) làm nền cho chữ, không phải đường gạch qua
          if (!mo(st.fill, st.fillOpacity) && +st.opacity > .6 && !/rgba/.test(st.fill)) { if (duoi) break; }        // nền đục che mọi thứ bên dưới
        }
        if (trung) { const st = bac(trung); bao("net-qua-chu", `nét ${trung.tagName} màu ${st.stroke}, dày ${so1(parseFloat(st.strokeWidth))} đi qua nhãn "${a.chu}"`, { nhan: a.chu, net: `${trung.tagName} ${st.stroke}` }); break; }
      }
    }
    return { nhan: T.length, nho: nho === 1e9 ? null : so1(nho) };
  }

  /* ---- Khối bị cắt mép ---- */
  const coGoiY = e => { // có dòng "kéo ngang" nhìn thấy được, ở trong khối, ngay trên khối hoặc ở chú thích hình
    const g = [bac(e, "::after").content, bac(e, "::before").content, e.previousElementSibling?.textContent, e.closest("figure")?.querySelector("figcaption") && bac(e.closest("figure").querySelector("figcaption"), "::after").content, ...$$(":scope *", e).slice(0, 40).map(x => bac(x, "::after").content)];
    return g.some(x => /kéo ngang/i.test(x || ""));
  };
  function doCat(goc, L, them = {}) {
    let n = 0;
    for (const e of [goc.matches?.(".live") ? goc : null, ...$$(".live, .f, .scroll, .giai .ct, figure > div", goc)].filter(Boolean)) {
      if (!e.clientWidth || !e.offsetParent) continue; n++;
      if (e.classList.contains("live")) { // dòng thay số: đo từng dòng so với lòng khung (trừ lề), như số đo trong lệnh ("rộng 452 px trong khung 297 px")
        const tran = $$(":scope > div, :scope > p", e).filter(x => x.scrollWidth > x.clientWidth + 1).sort((a, b) => b.scrollWidth - a.scrollWidth)[0];
        if (tran && !coGoiY(e)) L.push({ loai: "cat-mep", chiTiet: `dòng thay số rộng ${tran.scrollWidth} px trong khung ${tran.clientWidth} px, không có gợi ý kéo ngang: ${chuGoc(tran).replace(/\s+/g, " ").slice(0, 130)}`, ...them }); continue;
      }
      if (e.scrollWidth <= e.clientWidth + 1) continue;
      if (coGoiY(e)) continue;
      const con = $$(":scope > *", e).map(x => { const k = x.querySelector(".katex-html, .katex"); return [Math.max(x.scrollWidth, k ? k.getBoundingClientRect().width : 0), x]; }).sort((a, b) => b[0] - a[0])[0];
      L.push({ loai: "cat-mep", chiTiet: `${e.className ? "." + String(e.className).split(" ")[0] : e.tagName.toLowerCase()} rộng ${Math.round(e.scrollWidth)} px trong khung ${e.clientWidth} px, không có gợi ý kéo ngang: ${chuGoc(con ? con[1] : e).replace(/\s+/g, " ").slice(0, 130)}`, ...them });
    }
    // Công thức nằm trong câu chữ: không được thò ra khỏi khung bài
    for (const k of $$(".katex", goc)) {
      if (!k.offsetParent || k.closest(".live, .f, .scroll, .ct, figure, svg, .katex .katex")) continue; const h = k.closest(".box, .panel"), r = k.getBoundingClientRect().right, v = Math.min(h ? h.getBoundingClientRect().right : 1e9, window.__RONG);
      if (r > v + 1) L.push({ loai: "cat-mep", chiTiet: `công thức trong câu thò ra ngoài khung ${Math.round(r - v)} px: ${chuGoc(k.parentElement).replace(/\s+/g, " ").slice(0, 110)}`, ...them });
    }
    return n;
  }
  const cuon = L => { const w = document.documentElement.scrollWidth; if (w > window.__RONG + 1) L.push({ loai: "cuon-ngang", chiTiet: `trang rộng ${w} px, màn hình ${window.__RONG} px` }); };

  /* ---- Một ca ở tab Học ---- */
  async function motCa(c, o) {
    const L = [];
    try {
      const V = vung(); V.lai.click(); lamTT(c.tt);
      if (window.__RONG > 860) { await khung(); await khung(); }        // máy tính: trang thu hình cho vừa màn hình sau một khung hình
      if (V.mp.getBoundingClientRect().top < 0 || V.mp.getBoundingClientRect().bottom > innerHeight) V.mp.scrollIntoView({ block: "center", behavior: "instant" });
      const luu = JSON.parse(localStorage.getItem("nlmctm-v1:" + (dai() ? "dai:so" : "c" + c.chuong + ":so"))), lech = Object.keys(c.v).filter(k => luu?.[k] !== undefined && Math.abs(luu[k] - c.v[k]) > 1e-9 || c.tt.some(t => t.k === k) && luu?.[k] === undefined);
      if (lech.length) L.push({ loai: "phien", chiTiet: `số lưu trong máy khác số đã kéo: ${lech.map(k => `${k} = ${luu?.[k]} (kéo ${c.v[k]})`).join(", ")}` });
      const chu = $$(":scope > div", V.live).map(chuGoc).join(" "), cs = chu.replace(/\D/g, "");   // chỉ so dòng thay số; câu nhận xét đã kiểm trong Node
      if (c.cs !== undefined && cs !== c.cs) L.push({ loai: "phien", chiTiet: `dòng thay số trên trang khác bản kiểm trong Node: ${chu.slice(0, 160)}` });
      const h = V.live.textContent.match(/NaN|undefined|Infinity/); if (h || V.live.querySelector(".katex-error")) L.push({ loai: h ? "chuoi-hong" : "katex", chiTiet: chu.slice(0, 160) });
      let svg = V.mp.querySelector("svg"), kq = {};
      if (!svg) L.push({ loai: "js", chiTiet: "không có hình mô phỏng" });
      else { let N = []; kq = doNhan(svg, N); if (window.__RONG > 860 && N.some(l => l.loai === "chu-nho")) { await nghi(150); svg = V.mp.querySelector("svg"); N = []; kq = doNhan(svg, N); } L.push(...N); }   // máy tính: đo lại khi khung hình đã đứng yên
      if ([V.live, ...V.live.children].some(x => x.scrollWidth > x.clientWidth + 1) && !coGoiY(V.live)) await nghi(60);        // gợi ý kéo ngang do trang thêm sau một khung hình
      doCat(V.live, L); cuon(L);
      if (o.dong && !dai() && V.chay && !V.chay.disabled) { // hoạt hình: 8 thời điểm trong một chu kỳ, gọi đúng hàm vẽ của trang
        const H = Chuong.DS[c.chuong].hoc, r = H.tinh(c.v), cu = V.mp.innerHTML; for (const t of [.4, .9, 1.5, 2.2, 3, 3.9, 4.9, 6]) { V.mp.innerHTML = H.ve(c.v, r, c.buoc, t, Ve); const s = V.mp.querySelector("svg"); if (s) doNhan(s, L, { t }); } V.mp.innerHTML = cu;
      }
      return { L, ...kq };
    } catch (e) { return { L: [...L, { loai: "js", chiTiet: String(e.message || e).slice(0, 200) }] }; }
  }
  return {
    async loat(ds, o) { const R = []; for (const c of ds) R.push(await motCa(c, o)); return R; },
    async mot(c, o) { return motCa(c, o); },
    lamTT, vung, chuGoc,
    trang() { const v = dai() ? "dai:so" : null; return { v: JSON.parse(localStorage.getItem("nlmctm-v1:" + (v || location.hash.slice(1).split("-")[0] + ":so"))), b: [...vung().steps.children].findIndex(e => e.getAttribute("aria-current") === "step"), keo: $$("input[type=range]", vung().sim).map(e => [e.dataset.k || e.id.slice(2), +e.value]) }; },
    /* Các tab đọc: Giáo trình, Làm bài, Tra cứu */
    async tab() {
      const L = []; await khung(); await khung(); await nghi(80);
      if (/lam-bai/.test(location.hash)) $$("[data-g]").filter(e => e.offsetParent).forEach(e => { if (e.getAttribute("aria-expanded") !== "true") e.click(); }); await khung(); await nghi(120);
      const goc = $$("section.panel").find(e => e.offsetParent); const n = doCat(goc, L); cuon(L);
      let nhan = 0; for (const s of $$("svg", goc)) { if (!s.getBoundingClientRect().width || s.closest(".katex")) continue; s.scrollIntoView({ block: "center", behavior: "instant" }); nhan += doNhan(s, L, { hinh: s.closest("figure")?.querySelector("figcaption")?.textContent.slice(0, 60) }).nhan; }
      if ($$(".katex-error", goc).length) L.push({ loai: "katex", chiTiet: $$(".katex-error", goc)[0].textContent.slice(0, 120) });
      return { L, khoi: n, nhan };
    },
    /* Gõ chuỗi có thẻ HTML vào mọi ô, bấm Kiểm tra */
    chenMa() {
      window.__chen = 0; const L = [], goc = $$("section.panel").find(e => e.offsetParent); let n = 0;
      for (const f of $$("form", goc)) for (const t of ['<img src=x onerror="window.__chen=1">', "<b>1</b>", "9".repeat(3000), "$\\href{javascript:alert(1)}{x}$"]) { const ip = $$("input", f); ip.forEach(i => { i.value = t; i.dispatchEvent(new Event("input", { bubbles: true })); n++; }); f.requestSubmit(); $$(".r", f.closest("article")).forEach(r => { if (r.querySelector("img, b, script, a[href^='javascript']")) L.push({ loai: "chen-ma", chiTiet: `thẻ HTML lọt vào trang khi gõ ${t.slice(0, 40)}` }); }); f.closest("article").querySelector("[data-x]").click(); }
      return { L, n };
    },
    chenMaSau() { return window.__chen; },
    async quay() { // chương 8: hai bánh quay cùng chiều kim đồng hồ khi bấm Chạy
      const V = vung(), g = q => parseFloat((document.querySelector(q)?.getAttribute("transform") || "").match(/rotate\(([-\d.]+)/)?.[1]); const a = [g("#s1"), g("#s2")]; V.chay.click(); await nghi(350); const b = [g("#s1"), g("#s2")]; V.chay.click(); return [b[0] - a[0], b[1] - a[1]];
    }
  };
})();
