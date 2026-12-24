/* Nạp mã của web (js/*.js) vào Node, không cần trình duyệt, để bộ dò gọi được đúng những hàm mà trang đang dùng.
   Chỉ tệp này được đọc js/. Lời giải đối chứng (doi-chung.mjs) KHÔNG dùng tệp này. */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const CHUONG = [1, 2, 3, 4, 5, 6, 7, 9, 10, 11, 12, 13, 14];

// Phần tử giả: đủ để các tệp js/ chạy phần khai báo; không vẽ gì
function phanTuGia() {
  const ham = () => p;
  const p = new Proxy(function () {}, {
    get(_, k) {
      if (k === Symbol.toPrimitive) return () => "";
      if (k === Symbol.iterator) return function* () {};
      if (k === "length" || k === "clientWidth" || k === "offsetWidth") return 0;
      if (k === "innerHTML" || k === "textContent" || k === "value" || k === "className") return "";
      if (k === "children" || k === "childNodes") return new Proxy([], { get: (a, i) => typeof i === "string" && /^\d+$/.test(i) ? p : a[i] });
      if (k === "then") return undefined;
      return p;
    },
    set: () => true, apply: ham, construct: ham, has: () => true
  });
  return p;
}

export function napWeb(goc) {
  const doc = f => fs.readFileSync(path.join(goc, f), "utf8");
  const nho = new Map(), gia = phanTuGia();
  // Hai phần tử chương 8 ghi kết quả vào: giữ lại nội dung để đọc
  const hop = () => ({ innerHTML: "", clientWidth: 600, _lop: new Set(), classList: { toggle(c, on) { on ? this._s.add(c) : this._s.delete(c); }, contains(c) { return this._s.has(c); }, _s: new Set() }, closest: () => null });
  const moPhong = hop(), ketQua = hop(), thanh = hop();
  const sb = {
    console: { log() {}, info() {}, debug() {}, warn() {}, error() {} }, performance,
    localStorage: { getItem: k => nho.has(k) ? nho.get(k) : null, setItem: (k, v) => nho.set(k, String(v)), removeItem: k => nho.delete(k), clear: () => nho.clear() },
    location: { hash: "" }, history: { replaceState() {} },
    matchMedia: () => ({ matches: false, addEventListener() {} }),
    requestAnimationFrame: () => 0, cancelAnimationFrame() {}, setTimeout, clearTimeout,
    ResizeObserver: class { observe() {} disconnect() {} }, MutationObserver: class { observe() {} disconnect() {} },
    Element: class {}, Event: class {}, addEventListener() {}, removeEventListener() {}, dispatchEvent() {}, scrollTo() {},
    getComputedStyle: () => gia, innerHeight: 800, innerWidth: 1200, scrollY: 0,
    document: {
      querySelector: q => q === "#mo-phong" ? moPhong : q === "#ket-qua" ? ketQua : q === "#thanh-truot" ? thanh : gia, querySelectorAll: () => [], getElementById: () => null, createElement: () => gia,
      addEventListener() {}, documentElement: gia, body: gia, title: ""
    }
  };
  sb.window = sb; sb.self = sb; sb.globalThis = sb;
  const ctx = vm.createContext(sb);
  const chay = f => vm.runInContext(doc(f), ctx, { filename: f });
  // Khai lại các đối tượng có sẵn thành hằng của tầng kịch bản: tra tên nhanh hơn hẳn trong ngữ cảnh vm
  vm.runInContext(["Math", "JSON", "Object", "Array", "Number", "String", "Set", "Map", "isFinite", "parseFloat"].map(k => `const ${k} = globalThis.${k};`).join(""), ctx);
  chay("vendor/katex/katex.min.js");
  chay("js/chung.js"); chay("js/ve.js"); chay("js/chuong.js");
  for (const f of ["js/hinh-dai.js", "js/dai-mo-phong.js", "js/dai-bai-tap.js", "js/ky-hieu.js"]) chay(f);
  for (const n of CHUONG) chay(`js/c${n}.js`);
  const lay = bt => vm.runInContext(bt, ctx);
  const web = { goc, ctx, lay, Web: lay("Web"), Ve: lay("Ve"), Chuong: lay("Chuong"), DS: lay("Chuong.DS"), dai: lay("window.DAI_MP"), chamDai: lay("window.CHAM_DAI"), baiDai: lay("window.BAI_DAI"), katex: lay("katex"), index: doc("index.html") };
  const kx = web.katex.renderToString;
  web.katexThat = t => kx.call(web.katex, "\\displaystyle " + t.replace(/(\d)[\u202F\u00A0\u2009](?=\d)/g, "$1\\,").replace(/[\u00C0-\u024F\u1E00-\u1EFF]/g, c => `{\\char"${c.codePointAt(0).toString(16).toUpperCase()}}`), { throwOnError: true, strict: "ignore" });
  web.MP = {};
  for (const n of CHUONG) web.MP[n] = moPhongThuong(web, n);
  web.MP[8] = moPhongDai(web, moPhong, ketQua, thanh);
  return web;
}

/* Một mô phỏng = { so: {thanh: [nhỏ nhất, lớn nhất, bước, mặc định]}, buoc: [{ten, keo}], chan(v, k, b), chay(v, b, t, coHinh) }.
   chay trả về { r: kết quả tinh(), ct: dòng LaTeX, loi, xau, svg } đúng như trang sẽ hiện. */
function moPhongThuong(web, n) {
  const H = web.DS[n].hoc, so = {};
  for (const k in H.so) so[k] = H.so[k].slice(2, 6);
  return {
    so, buoc: H.buoc.map(b => ({ ten: b.ten, keo: b.keo || [] })), chan: (v, k, b) => { if (H.chan) H.chan(v, k, b); },
    chay(v, b, t = 0, coHinh = true) {
      const r = H.tinh(v), g = H.buoc[b].so(v, r), d = Array.isArray(g) ? { ct: g } : g;
      return { r, ct: d.ct || [], loi: d.loi || "", xau: !!d.xau, svg: coHinh ? H.ve(v, r, b, t, web.Ve) : "" };
    }
  };
}
function moPhongDai(web, moPhong, ketQua, thanh) {
  const D = web.dai, so = {}, buoc = [], K = web.katex, that = K.renderToString; let ghi = null, dang = -1;
  const macDinh = { ...D.v };
  // Ghi lại chuỗi LaTeX đưa cho KaTeX (chữ có dấu đã bị đổi thành \\char: đổi lại)
  K.renderToString = (s, o) => { if (!ghi) return that.call(K, s, o); ghi.push(s.replace(/\{\\char"([0-9A-F]+)\}/g, (_, h) => String.fromCodePoint(parseInt(h, 16)))); return "\u0001"; };
  ghi = [];
  for (let b = 0; b < 6; b++) {
    D.mo(b); const keo = [];
    for (const m of thanh.innerHTML.matchAll(/id="k-(\w+)" min="([\d.]+)" max="([\d.]+)" step="([\d.]+)"/g)) { keo.push(m[1]); so[m[1]] = [+m[2], +m[3], +m[4], macDinh[m[1]]]; }
    buoc.push({ ten: ["Đai truyền chuyển động", "Tỉ số truyền i", "Góc ôm", "Chiều dài đai L", "Lực và sự trượt", "Số vòng chạy u"][b], keo });
  }
  // Trang bắt A không nhỏ hơn mức hai bánh chạm nhau mỗi khi kéo: cùng quy tắc với dòng aMin trong js/dai-mo-phong.js
  // (bộ dò trình duyệt so lại với thanh kéo thật)
  const chan = v => { v.A = Math.max(v.A, Math.ceil(Math.max((v.D1 + v.D2) / 2 + 30, Math.abs(v.D2 - v.D1)) / 10) * 10); };
  return {
    so, buoc, chan,
    chay(v, b) {
      if (dang !== b) { ghi = []; D.mo(b); dang = b; }
      ghi = []; D.dat(v);
      const ct = D.dongSo ? [...D.dongSo()] : ghi.filter(s => s.startsWith("\\displaystyle ")).map(s => s.slice(14));   // bản web cũ không có dongSo
      return { r: D.tinh(), ct, loi: ketQua.innerHTML.replace(/<div>.*?<\/div>/gs, "").replace(/\u0001/g, "…").replace(/<[^>]+>/g, " ").trim(), xau: ketQua.classList.contains("xau"), svg: moPhong.innerHTML };
    },
    ngungGhi() { ghi = null; }
  };
}
export { CHUONG };
