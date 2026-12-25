/* Đọc dòng LaTeX thay số, tách theo =, ≈, ≤, ≥, <, > rồi bấm máy lại đúng những con số đã in (mục 2.3c).
   Không dùng hàm nào của web. Kết quả của mỗi vế:
     so     vế toàn số (hoặc toàn ký hiệu đã có số in ở dòng trên): tính được
     chu    vế còn ký hiệu chưa có số trên trang: không tính được, chỉ đếm
     loi    không tách được: đếm và liệt kê, không bỏ qua */

const DON_VI = /^(kN·m|N·mm|N·m|N\/mm²?|N\/mm\^2|kN\/cm²|mm²|mm³|mm|cm|kN|MPa|kW|m\/s²|m\/s|rad\/s|vòng\/phút|vòng\/giây|giờ|N|m|s|mắt|triệu vòng|răng|độ|kN\\cdot m|N\\cdot mm|N\/mm\^2|mm\/s\^2|mm\/s|m\/s|mm\^2|mm\^3|mắt \(số chẵn gần nhất\)|m\/s \(vận tốc trung bình\))$/;
const HAM = new Set(["sin", "cos", "tg", "tan", "arctg", "arcsin", "arccos", "cotg"]);
const QH = { "=": "=", "\\approx": "≈", "\\le": "≤", "\\leq": "≤", "\\ge": "≥", "\\geq": "≥", "<": "<", ">": ">" };

/* ---- Tách từ ---- */
export function tach(s0) {
  // Khoảng hẹp nhóm nghìn (U+202F, U+00A0, U+2009) giữa hai chữ số: web đổi thành \\, trước khi đưa cho KaTeX
  const s = s0.replace(/(\d)[\u202F\u00A0\u2009](?=\d)/g, "$1\\,"), T = []; let i = 0;
  const nhom = () => { // đọc nhóm {...} bắt đầu tại i
    if (s[i] !== "{") { const c = s[i] === "\\" ? s.slice(i).match(/^\\[a-zA-Z]+/)?.[0] ?? s.slice(i, i + 2) : s[i]; i += c.length; return c; }
    let d = 0, j = i; for (; j < s.length; j++) { if (s[j] === "\\") { j++; continue; } if (s[j] === "{") d++; else if (s[j] === "}" && !--d) break; }
    const r = s.slice(i + 1, j); i = j + 1; return r;
  };
  while (i < s.length) {
    const c = s[i], con = s.slice(i);
    let m;
    if ((m = con.match(/^\d+(?:\\,\d{3}(?!\d))*(?:\{,\}\d+)?/))) {
      const t = m[0].replace(/\\,/g, ""), [a, b = ""] = t.split("{,}");
      T.push({ k: "so", v: +(a + (b ? "." + b : "")), le: b.length, tho: m[0] }); i += m[0].length; continue;
    }
    if (/[\s~]/.test(c)) { i++; continue; }
    if (con.startsWith("{}")) { i += 2; continue; }
    if (c === "\\") {
      if (/^\\[,;:! ]/.test(con)) { T.push({ k: "cach" }); i += 2; continue; }
      if (con.startsWith("\\%")) { T.push({ k: "%" }); i += 2; continue; }
      const l = con.match(/^\\([a-zA-Z]+)/)?.[1];
      if (!l) { T.push({ k: "la", t: con.slice(0, 2) }); i += 2; continue; }
      i += l.length + 1;
      const L = "\\" + l;
      if (QH[L]) { T.push({ k: "qh", t: QH[L] }); continue; }
      if (l === "displaystyle" || l === "left" || l === "right" || l === "limits") continue;
      if (l === "phantom") { nhom(); continue; }
      if (l === "quad" || l === "qquad" || l === "Rightarrow") { T.push({ k: "ngat", t: L }); continue; }
      if (l === "cdot") { T.push({ k: "*" }); continue; }
      if (l === "times") { T.push({ k: "x" }); continue; }
      if (l === "div") { T.push({ k: "khoang" }); continue; }
      if (l === "pi") { T.push({ k: "so", v: Math.PI, hang: 1 }); continue; }
      if (l === "text" || l === "mathrm") {
        const t = nhom().trim();
        if (T.at(-1)?.k === "_") { T.pop(); T.at(-1).t += "_" + t; continue; }
        T.push(DON_VI.test(t) || DON_VI.test(t.replace(/\{\\cdot\}/g, "\\cdot ")) || /^[A-Za-z/]+\\cdot ?[a-z]+$/.test(t) ? { k: "dv", t } : { k: "chu", t }); continue;
      }
      if (l === "operatorname") { const t = nhom(); T.push(HAM.has(t) ? { k: "ham", t } : { k: "kh", t }); continue; }
      if (HAM.has(l)) { T.push({ k: "ham", t: l }); continue; }
      if (l === "frac" || l === "dfrac" || l === "tfrac") { while (s[i] === " ") i++; const a = nhom(); while (s[i] === " ") i++; T.push({ k: "phan", a, b: nhom() }); continue; }
      if (l === "sqrt") { let n = "2"; if (s[i] === "[") { const j = s.indexOf("]", i); n = s.slice(i + 1, j); i = j + 1; } T.push({ k: "can", n: +n, a: nhom() }); continue; }
      if (l === "vec" || l === "overline") { T.push({ k: "kh", t: L + nhom() }); continue; }
      if (l === "circ") { T.push({ k: "do" }); continue; }
      if (/^(alpha|beta|gamma|delta|varphi|phi|psi|chi|sigma|tau|lambda|rho|mu|omega|eta|xi|varepsilon|epsilon|theta|Sigma|Delta)$/.test(l)) { T.push({ k: "kh", t: L }); continue; }
      T.push({ k: "la", t: L }); continue;
    }
    if (c === "_") {
      i++; const t = nhom().replace(/\\text\{([^}]*)\}|\\mathrm\{([^}]*)\}/g, "$1$2").replace(/\\,/g, "").replace(/\\min/g, "min").replace(/\s/g, "");
      const q = T.at(-1); if (q && q.k === "kh") q.t += "_" + t; else T.push({ k: "la", t: "_" + t }); continue;
    }
    if (c === "^") {
      i++; while (s[i] === " ") i++;
      if (con.replace(/^\^\s*/, "").startsWith("\\circ")) { i += 5; T.push({ k: "do" }); continue; }
      const a = nhom(); if (a === "\\circ") { T.push({ k: "do" }); continue; }
      if (T.at(-1)?.k === "dv") continue;          // N/mm^2
      if (T.at(-1)?.k === "kh" && !/^\d+$/.test(a)) { T.at(-1).t += "^" + a; continue; }   // \tau_c^t là một ký hiệu
      T.push({ k: "mu", a }); continue;
    }
    if (c === "'") { // 9^\circ26' là 9 độ 26 phút
      if (T.at(-1)?.k === "kh") T.at(-1).t += "'"; else if (T.at(-1)?.k === "so" && T.at(-2)?.k === "do" && T.at(-3)?.k === "so") { const p = T.pop(); T.at(-2).v += p.v / 60; } i++; continue; }
    if (QH[c]) { T.push({ k: "qh", t: QH[c] }); i++; continue; }
    if ("+-/()[]|".includes(c)) { T.push({ k: c }); i++; continue; }
    if (c === "{") { const a = nhom(); T.push({ k: "nhom", a }); continue; }
    if (c === "," || c === ";" || c === ":") { T.push({ k: "ngat", t: c }); i++; continue; }
    if (/[A-Za-z]/.test(c)) { T.push({ k: "kh", t: c }); i++; continue; }
    if (/[À-ỹ]/.test(c)) { const m2 = con.match(/^[\p{L}\s]+/u)[0]; T.push({ k: "chu", t: m2 }); i += m2.length; continue; }
    T.push({ k: "la", t: c }); i++;
  }
  return T;
}

/* ---- Tính một dãy từ ---- */
class Chu extends Error {}
class Loi extends Error {}
const DEG = 180 / Math.PI;
function tinhVe(T0, env) {
  const T = T0.filter(t => t.k !== "cach"); let i = 0, thay = false;
  const nhin = () => T[i], het = () => i >= T.length;
  const V = (v, g = 0) => ({ v, g });   // g = 1: góc tính bằng độ
  const con = s => { const r = tinhVe(tach(s), env); if (r.thay) thay = true; return V(r.v, r.g); };
  function tong() {
    let dau = 1; if (nhin()?.k === "-") { dau = -1; i++; } else if (nhin()?.k === "+") i++;
    let a = tich(); a = V(dau * a.v, a.g);
    while (!het() && (nhin().k === "+" || nhin().k === "-")) { const p = T[i++].k; const b = tich(); a = V(p === "+" ? a.v + b.v : a.v - b.v, a.g || b.g); }
    return a;
  }
  const batDau = t => t && ["so", "kh", "phan", "can", "ham", "(", "[", "nhom"].includes(t.k);
  function tich() {
    let a = luyThua();
    for (;;) {
      const t = nhin(); if (!t) return a;
      if (t.k === "*") { i++; const b = luyThua(); a = V(a.v * b.v, a.g || b.g); }
      else if (t.k === "/") { i++; const b = luyThua(); a = V(a.v / b.v, a.g && !b.g); }
      else if (t.k === "dv") i++;
      else if (batDau(t)) { const b = luyThua(); a = V(a.v * b.v, a.g || b.g); }
      else return a;
    }
  }
  function luyThua() {
    let a = goc();
    while (!het()) {
      const t = nhin();
      if (t.k === "do") { i++; a = V(a.v, 1); }
      else if (t.k === "%") { i++; a = V(a.v / 100); }
      else if (t.k === "mu") { i++; a = V(Math.pow(a.v, con(t.a).v)); }
      else break;
    }
    return a;
  }
  function goc() {
    const t = T[i++]; if (!t) throw new Loi("thiếu số hạng");
    if (t.k === "so") return V(t.v);
    if (t.k === "phan") { const a = con(t.a), b = con(t.b); return V(a.v / b.v, a.g && !b.g); }
    if (t.k === "can") { const a = con(t.a); return V(t.n === 3 ? Math.cbrt(a.v) : Math.pow(a.v, 1 / t.n)); }
    if (t.k === "nhom") return con(t.a);
    if (t.k === "|") { const a = tong(); if (T[i]?.k !== "|") throw new Loi("thiếu |"); i++; return V(Math.abs(a.v), a.g); }
    if (t.k === "(" || t.k === "[") {
      // [σ_k] là một ký hiệu, không phải dấu ngoặc
      if (t.k === "[" && T[i]?.k === "kh" && T[i + 1]?.k === "]") { const ten = "[" + T[i].t + "]"; i += 2; if (ten in env) { thay = true; return V(env[ten]); } throw new Chu(ten); }
      const dong = t.k === "(" ? ")" : "]"; const a = tong(); if (T[i]?.k !== dong) throw new Loi("thiếu " + dong); i++; return a;
    }
    if (t.k === "ham") {
      let mu = null; if (nhin()?.k === "mu") mu = con(T[i++].a).v;
      const a = luyThua(), x = a.g ? a.v / DEG : a.v;
      const f = { sin: Math.sin, cos: Math.cos, tg: Math.tan, tan: Math.tan, cotg: z => 1 / Math.tan(z) }[t.t];
      if (f) { const r = f(x); return V(mu === null ? r : r ** mu); }
      return V({ arctg: Math.atan, arcsin: Math.asin, arccos: Math.acos }[t.t](a.v) * DEG, 1);
    }
    if (t.k === "kh") { if (t.t in env) { thay = true; const e = env[t.t]; return typeof e === "object" ? V(e.v, e.g) : V(e); } throw new Chu(t.t); }
    if (t.k === "-") { const a = luyThua(); return V(-a.v, a.g); }
    throw new Loi("không hiểu " + (t.t || t.k));
  }
  const r = tong(); if (i < T.length) throw new Loi("thừa " + (T[i].t || T[i].k));
  return { v: r.v, g: r.g, thay };
}

/* ---- Một dòng: danh sách chuỗi, mỗi chuỗi là các vế nối bằng =, ≈, ≤… ---- */
export function docDong(tex) {
  // "≈ 1 810 (= P_r)" viết lại thành "≈ 1 810 = P_r"
  const T = tach(tex), chuoi = []; let q = [[]], ds = [q];
  const doi = [], day = () => { q = [[]]; ds.push(q); };
  for (let i = 0; i < T.length; i++) {
    const t = T[i];
    if (t.k === "(") { // chú thích trong ngoặc có chữ hoặc có dấu quan hệ: tách ra thành chuỗi riêng
      let d = 0, j = i; for (; j < T.length; j++) { if (T[j].k === "(") d++; if (T[j].k === ")" && !--d) break; }
      const tr = T.slice(i + 1, j);
      if (tr[0]?.k === "qh") { for (const z of tr) z.k === "qh" ? q.push(z, []) : q.at(-1).push(z); i = j; continue; }
      if (tr.some(z => z.k === "qh" || z.k === "chu" || z.k === "ngat")) { doi.push(tr); i = j; continue; }
    }
    if (t.k === "ngat" || t.k === "chu") { if (t.k === "chu") q.chu = (q.chu || "") + t.t; day(); q.truoc = t.t; continue; }
    if (t.k === "qh") { q.push(t, []); continue; }
    q.at(-1).push(t);
  }
  for (const d of doi) { day(); for (const t of d) { if (t.k === "ngat" || t.k === "chu") { day(); continue; } if (t.k === "qh") q.push(t, []); else q.at(-1).push(t); } }
  for (const c of ds) if (c.some(x => Array.isArray(x) && x.some(z => z.k !== "cach"))) chuoi.push(c);
  return chuoi;
}
const nguyenSo = T0 => { // vế chỉ là một con số in ra (có thể kèm dấu, độ, %, đơn vị)
  const T = T0.filter(t => t.k !== "cach" && t.k !== "dv"); let i = 0, d = 1, g = 0, tl = 1;
  if (T[i]?.k === "-") { d = -1; i++; } else if (T[i]?.k === "+") i++;
  if (T[i]?.k !== "so" || T[i].hang) return null; const s = T[i++];
  if (T[i]?.k === "do") { g = 1; i++; } if (T[i]?.k === "%") { tl = .01; i++; }
  return i === T.length ? { v: d * s.v * tl, g, dvc: 10 ** -s.le * tl, le: s.le } : null;
};

// Đổi đơn vị trong một dãy: 86 400 N = 86,4 kN. Vế không ghi đơn vị thì tính theo đơn vị của vế ngay sau nó
const HE = { "N": ["F", 1], "kN": ["F", 1000], "N·mm": ["M", 1], "N·m": ["M", 1000], "N\\cdot mm": ["M", 1], "N\\cdot m": ["M", 1000], "kN·m": ["M", 1e6], "mm": ["l", 1], "cm": ["l", 10], "m": ["l", 1000], "mm/s": ["v", 1], "m/s": ["v", 1000] };
const dvCua = T => HE[T.findLast(t => t.k === "dv")?.t];

/* Kiểm số học của một bước. dong: các dòng LaTeX; env0: ký hiệu đã biết (thanh kéo, hằng số của giáo trình).
   Trả về { loi: [...], dem: {ve, so, thay, chu, khongTach}, kt: [...liệt kê vế không tách được], in: số in cuối mỗi chuỗi } */
export function kiemSoHoc(dong, env0 = {}) {
  const env = { ...env0 }, loi = [], kt = [], dem = { dong: dong.length, ve: 0, so: 0, thay: 0, chu: 0, khongTach: 0, soSanh: 0 }, inRa = [], phanSo = [];
  dong.forEach((tex, iD) => {
    const ra = []; inRa.push(ra);
    for (const c of docDong(tex)) {
      const ve = [], qh = [];
      for (const x of c) {
        if (!Array.isArray(x)) { qh.push(x.t); continue; }
        const T = x.filter(t => t.k !== "cach"), n = nguyenSo(x), r = { T, n };
        dem.ve++;
        if (!T.some(t => !"+-".includes(t.k))) { r.loai = "trong"; dem.ve--; }
        else if (n) { r.loai = "so"; r.v = n.v; r.g = n.g; dem.so++; }
        else if (T.some(t => t.k === "x" || t.k === "khoang")) { r.loai = "chu"; dem.chu++; }   // b × h, khoảng ÷
        else if (!ve.length && T.length === 1 && T[0].k === "kh") { r.loai = "chu"; dem.chu++; }   // ký hiệu đứng đầu dãy: chỗ khai báo
        else try { const a = tinhVe(x, env); r.loai = "so"; r.v = a.v; r.g = a.g; r.thay = a.thay; a.thay ? dem.thay++ : dem.so++; }
        catch (e) {
          if (e instanceof Chu) { r.loai = "chu"; dem.chu++; }
          else { r.loai = "loi"; dem.khongTach++; kt.push({ dong: iD + 1, tex, vi: e.message }); }
        }
        ve.push(r);
      }
      // Dãy vế bằng nhau (chỉ nối bằng = và ≈): mọi vế tính được phải ra đúng số in cuối dãy
      let dau = 0;
      const dong1 = (a, b) => { // ve[a..b] bằng nhau
        let cuoi = -1; for (let i = b; i >= a; i--) if (ve[i].n) { cuoi = i; break; }
        if (cuoi < 0) { const s = ve.slice(a, b + 1).filter(x => x.loai === "so"); if (s.length) phanSo.push(s.at(-1).v); for (let i = 1; i < s.length; i++) { dem.soSanh++; if (Math.abs(s[i].v - s[0].v) > 1e-6 * Math.max(1, Math.abs(s[0].v))) loi.push({ loai: "so-hoc", dong: iD + 1, tex, bam: s[0].v, in: s[i].v }); } return; }
        const p = ve[cuoi].n; ra.push({ v: p.v, le: p.le, dvc: p.dvc, g: p.g, qh: cuoi > a ? qh[cuoi - 1] : "", kh: ve[a].T.length === 1 && ve[a].T[0].k === "kh" ? ve[a].T[0].t : "" });
        // vế toàn số được ưu tiên; vế ký hiệu (thay bằng số đã in) chỉ dùng khi dãy không có vế toàn số nào
        const coSo = ve.slice(a, cuoi).some(x => x.loai === "so" && !x.thay);
        const uc = dvCua(ve[cuoi].T); let u = uc; const doiDv = [];
        for (let i = cuoi - 1; i >= a; i--) { u = dvCua(ve[i].T) || u; doiDv[i] = u && uc && u[0] === uc[0] ? u[1] / uc[1] : 1; }
        for (let i = a; i < cuoi; i++) if (ve[i].loai === "so" && !(coSo && ve[i].thay)) {
          dem.soSanh++;
          // hai số in kề nhau (≈ 25 840 N ≈ 25,84 kN): số trước cũng đã làm tròn nên cộng nửa đơn vị của nó
          const l = Math.max(0, Math.abs(ve[i].v * doiDv[i] - p.v) - (doiDv[i] !== 1 && ve[i].n ? .5 * ve[i].n.dvc * doiDv[i] : 0));
          if (!(l <= .5 * p.dvc * (1 + 1e-6) + 1e-9 * Math.max(1, Math.abs(p.v)))) loi.push({ loai: "so-hoc", dong: iD + 1, tex, bam: ve[i].v * doiDv[i], in: p.v, dvc: p.dvc });
        }
        // ký hiệu đứng riêng ở đầu dãy nhận số vừa in (không đè số của thanh kéo)
        for (let i = a; i < cuoi; i++) if (ve[i].T.length === 1 && ve[i].T[0].k === "kh") env[ve[i].T[0].t] = { v: p.v, g: p.g };
      };
      for (let i = 0; i < qh.length; i++) if (!"=≈".includes(qh[i])) {
        dong1(dau, i); dau = i + 1;
        // bất đẳng thức: so hai số in kề nhau
        const lay = (a, b) => { for (let j = b; j >= a; j--) if (ve[j].loai === "so") return ve[j].v; return null; };
        let d0 = i; while (d0 > 0 && "=≈".includes(qh[d0 - 1])) d0--;
        let c1 = i + 1; while (c1 < qh.length && "=≈".includes(qh[c1])) c1++;
        const x = lay(d0, i), y = lay(i + 1, c1);
        if (x !== null && y !== null) { dem.soSanh++; const ok = { "≤": x <= y + 1e-12, "≥": x >= y - 1e-12, "<": x < y, ">": x > y }[qh[i]]; if (!ok) loi.push({ loai: "bat-dang-thuc", dong: iD + 1, tex, trai: x, phai: y, dau: qh[i] }); }
      }
      dong1(dau, ve.length - 1);
    }
  });
  return { loi, dem, kt, in: inRa, phanSo, env };
}
