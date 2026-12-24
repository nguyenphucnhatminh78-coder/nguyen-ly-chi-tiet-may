/* Mục 2.3: kiểm một bộ số liệu ở tầng tính toán (không cần trình duyệt).
   a) tinh() so với đối chứng      b) số in ở dòng thay số và nhãn hình so với đối chứng
   c) bấm máy lại số đã in         d) kết luận khớp số       e) hình khớp số (kiem-hinh.mjs)
   f) chuỗi hỏng, lỗi KaTeX        và cách viết (2.5f) vì chỉ cần chữ, không cần đo trên màn hình */
import { giai, daoHam2 } from "./doi-chung.mjs";
import { kiemSoHoc, tach } from "./tex-so.mjs";
import { kiemHinh } from "./kiem-hinh.mjs";

const NUM = "([−-]?\\d[\\d\\u202f\\u00a0 ]*(?:,\\d+)?)", mauCache = new Map();
const mau = re => { let m = mauCache.get(re.source); if (!m) mauCache.set(re.source, m = new RegExp(re.source.replace(/NUM/g, NUM), "u")); return m; };
const docVN = s => { const t = s.replace(/[\u202f\u00a0 ]/g, "").replace("−", "-"), le = (t.split(",")[1] || "").length; return { v: +t.replace(",", "."), dvc: 10 ** -le }; };
const lay = (o, p) => p.split(".").reduce((x, k) => x == null ? undefined : x[k], o);
const khop = (inRa, dvc, dung) => Math.abs(inRa - dung) <= .5 * dvc * (1 + 1e-6) + 1e-9 * Math.max(1, Math.abs(dung));
const gan = (a, b) => Math.abs(a - b) <= 1e-6 * Math.max(Math.abs(a), Math.abs(b)) + 1e-9;

/* Chữ trong hình: bỏ thẻ, giữ cả bản thô để xét chỉ số dưới viết liền */
export function docNhan(svg) {
  return [...svg.matchAll(/<text([^>]*)>(.*?)<\/text>/gs)].map(m => ({ thuoc: m[1], tho: m[2], chu: m[2].replace(/<tspan[^>]*font-size=.1.[^>]*> <\/tspan>/g, "").replace(/<[^>]+>/g, "").replace(/\u200b/g, "").replace(/&nbsp;|\u00a0/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").trim() }));
}
const soTrong = (tex, ra = []) => { for (const t of tach(tex)) { if (t.k === "so" && !t.hang) ra.push(t); for (const q of [t.a, t.b]) if (typeof q === "string") soTrong(q, ra); } return ra; };

const LIEN = /(?<![\p{L}\d_])(P[nra]|M[ztxy]|vt|Lh|Nt|pt|nC|σ[uckdt]|τ[ctk]|d[abf]|Pa[12]|Pr[12])(?![\p{L}\d])/u;
const khungKatex = new Map();   // mỗi khuôn LaTeX (thay mọi số bằng 1) chỉ dựng thử một lần
function katexHong(web, tex) {
  const k = tex.replace(/\d+/g, "1"); if (khungKatex.has(k)) return khungKatex.get(k);
  let loi = null; try { const h = web.katexThat(tex); if (/katex-error/.test(h)) loi = "katex-error"; } catch (e) { loi = e.message.slice(0, 120); }
  khungKatex.set(k, loi ||= tachDong(web, tex)); return loi;
}
/* Web cắt mỗi dòng thay số thành câu chữ và từng khối công thức (Web.dongThaySo): từng khối phải dựng được, và ghép lại phải đủ chữ, đủ số như dòng gốc. */
function tachDong(web, tex) {
  if (!web.Web.dongThaySo) return null;
  const K = web.katex, cu = K.renderToString, khoi = []; K.renderToString = s => { khoi.push(s); return `@#${khoi.length - 1}#@`; };
  let h; try { h = web.Web.dongThaySo(tex); } catch (e) { return "dongThaySo: " + e.message.slice(0, 100); } finally { K.renderToString = cu; }
  const goc = khoi.map(s => s.replace(/^\\displaystyle /, "").replace(/\{\\char"([0-9A-F]+)\}/g, (_, x) => String.fromCodePoint(parseInt(x, 16))));
  for (const s of goc) try { if (/katex-error/.test(web.katexThat(s))) return "katex-error ở khối " + s; } catch (e) { return `khối ${s}: ${e.message.slice(0, 80)}`; }
  const gon = s => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/\\(?:text|mathrm|q?quad|nobreak)\b|\\[;,: ]|[{}\s]/g, "");
  const ghep = gon(h.replace(/<[^>]*>/g, "").replace(/@#(\d+)#@/g, (_, i) => goc[i]));
  return ghep === gon(tex) ? null : `dòng cắt ra không còn đủ như dòng gốc: ${ghep.slice(0, 120)}`;
}

export function kiemCa(web, de, tuy = {}) {
  const q = giai(de.chuong, de.buoc, de.v), A = kiemMot(web, de, tuy, q);
  // Đối chứng và web khác nhau vì một chỗ đã biết trong giáo trình: ghi riêng cho thầy quyết, không sửa web
  if (!A.L.length || !q.khacBiet) return A;
  const B = kiemMot(web, de, tuy, q.khacBiet.q()); if (B.L.length >= A.L.length) return A;
  B.choThay = [{ loai: "cho-thay-quyet", chiTiet: `mục ${q.khacBiet.muc}: ${q.khacBiet.vi}` }]; return B;
}
function kiemMot(web, de, tuy, q) {
  const { chuong, buoc, v } = de, mp = web.MP[chuong], L = [], bao = (loai, ct, them = {}) => L.push({ loai, chiTiet: ct, ...them });
  const dem = { dong: 0, ve: 0, so: 0, thay: 0, chu: 0, khongTach: 0, soSanh: 0, soIn: 0, soTrong: 0, nhan: 0, nhanChua: 0, inChua: 0 }, liet = [];
  let kq;
  try { kq = mp.chay({ ...v }, buoc, tuy.t || 0, tuy.hinh !== false); } catch (e) { bao("js", e.message.slice(0, 200)); return { L, dem, liet }; }

  // a) tinh() so với đối chứng
  for (const [p, dung] of Object.entries(q.tinh)) {
    const x = lay(kq.r, p);
    if (typeof dung === "number" && typeof x === "number" ? !gan(x, dung) : x !== dung) bao("tinh-lech", `${p}: web ${x}, đối chứng ${dung}`, { dai: p });
  }
  if (chuong === 2) { const d = daoHam2(v), S = v.r * v.w; if (Math.abs(d.v - lay(kq.r, "q.vC.0")) > 1e-6 * S || Math.abs(d.a - lay(kq.r, "q.aC.0")) > 1e-5 * S * v.w) bao("tinh-lech", `đạo hàm số: v ${d.v}, a ${d.a}; web v ${lay(kq.r, "q.vC.0")}, a ${lay(kq.r, "q.aC.0")}`, { dai: "đạo hàm" }); }

  // c) số học của dòng thay số
  const c = kiemSoHoc(kq.ct, { ...(q.hang || {}) });
  for (const k in c.dem) dem[k] += c.dem[k];
  for (const k of c.kt) liet.push({ loai: "khong-tach", chiTiet: k.vi, tex: k.tex });
  for (const l of c.loi) bao(l.loai, l.loai === "so-hoc" ? `bấm máy ${+l.bam.toPrecision(7)}, trang in ${l.in}` : `${l.trai} ${l.dau} ${l.phai} sai`, { tex: l.tex, dong: l.dong });

  // b) số in so với đối chứng
  const duoc = [...Object.values(q.ky).flat(), ...q.khac].filter(x => typeof x === "number" && isFinite(x)), trong = [...duoc, ...q.trong, ...Object.values(v)];
  kq.ct.forEach((tex, i) => {
    for (const x of c.in[i]) {
      dem.soIn++;
      const d = x.kh && x.kh in q.ky ? [q.ky[x.kh]].flat() : q.khac.concat(x.kh ? [] : duoc).concat(q.loiSo || []);
      if (!d.length) { dem.inChua++; liet.push({ loai: "so-in-chua-doi-chung", chiTiet: `${x.kh || "(không ký hiệu)"} = ${x.v}`, tex }); continue; }
      const dung = d.find(z => z === x.v) ?? d.find(z => typeof z === "number" && khop(x.v, x.dvc, z));
      if (dung === undefined) bao("so-in", `${x.kh || "số"} in ${x.v}, đối chứng ${d.filter(z => typeof z === "number").slice(0, 4).map(z => +z.toPrecision(7)).join(" hoặc ")}`, { tex, dong: i + 1 });
      else if (x.qh === "=" && Math.abs(x.v - dung) > 1e-9 * Math.max(1, Math.abs(dung)) * 10) bao("dau-bang", `dùng dấu = cho số đã làm tròn: ${x.v} (đúng ${+dung.toPrecision(9)})`, { tex, dong: i + 1 });
    }
    for (const x of soTrong(tex)) { dem.soTrong++; if (!trong.some(z => typeof z === "number" && khop(x.v, 10 ** -x.le, Math.abs(z))) && !duoc.some(z => khop(x.v / 100, 10 ** -x.le / 100, Math.abs(z)))) bao("so-in", `số ${x.tho} trong phép thay không có trong lời giải đối chứng`, { tex, dong: i + 1 }); }
  });

  // nhãn trong hình
  const nhan = docNhan(kq.svg), chu = nhan.map(n => n.chu);
  if (tuy.hinh !== false) for (const n of nhan) {
    if (!/\d/.test(n.chu) || q.boNhan?.some(r => mau(r).test(n.chu))) continue;
    dem.nhan++; let co = false, sai = "";
    for (const [re, ds] of q.nhan) {
      const m = n.chu.match(mau(re)); if (!m) continue; co = true;
      const lech = ds.map((d, i) => { const x = docVN(m[i + 1]), thu = Array.isArray(d) ? d : [d]; return thu.some(z => z && z.tren !== undefined ? x.v >= z.tren - 1e-9 && x.v <= z.tren + x.dvc : khop(x.v, x.dvc, z)) ? "" : `in ${m[i + 1]}, đối chứng ${thu.slice(0, 4).map(z => +(z?.tren ?? z)?.toPrecision?.(7)).join(" hoặc ")}`; }).filter(Boolean);
      sai = lech.join("; "); if (!sai) break;
    }
    if (!co) { dem.nhanChua++; liet.push({ loai: "nhan-chua-doi-chung", chiTiet: n.chu }); } else if (sai) bao("nhan-hinh", `"${n.chu}": ${sai}`);
  }

  // d) kết luận
  for (const x of q.ket({ ...kq, nhan: chu })) bao("ket-luan", x);

  // e) hình khớp số
  if (tuy.hinh !== false) for (const x of kiemHinh(web, chuong, buoc, v, kq, q, tuy)) bao("hinh", x);

  // f) chuỗi hỏng, KaTeX; 2.5f) cách viết
  const moi = [...kq.ct, kq.loi, ...chu];
  for (const s of moi) { const m = s.match(/NaN|undefined|Infinity|−0(?![,\d])|(?<![\d,}])-0(?![\d{,])/); if (m) bao("chuoi-hong", `"${m[0]}" trong "${s.slice(0, 100)}"`); }
  if (/NaN|undefined|Infinity/.test(kq.svg)) bao("chuoi-hong", "NaN, undefined hoặc Infinity trong SVG");
  for (const t of kq.ct) { const e = katexHong(web, t); if (e) bao("katex", e, { tex: t }); }
  const ngoai = kq.loi.replace(/\$[^$]*\$/g, " ");
  for (const [s, noi] of [...kq.ct.map(t => [t, "công thức"]), [kq.loi, "câu nhận xét"], ...chu.map(t => [t, "nhãn hình"])]) {
    if (/\+\s*[−-]\s*\d/.test(s)) bao("cach-viet", `"+ −" ở ${noi}: ${s.slice(0, 90)}`);
    if (/\d\.\d/.test(s) && !/(bảng|hình|mục|\()\s*\d+\.\d/i.test(s)) bao("cach-viet", `dấu chấm thập phân ở ${noi}: ${s.slice(0, 90)}`);
    if (/\d\s*[–-]\s*\d/.test(noi === "công thức" ? "" : s) && !/\d\s*[−-]\s*\d+\s*=/.test(s)) bao("cach-viet", `khoảng số dùng "–" ở ${noi}: ${s.match(/.{0,14}\d\s*[–-]\s*\d.{0,10}/)[0]}`);
  }
  for (const n of nhan) for (const manh of n.tho.split(/<[^>]+>/)) if (LIEN.test(manh)) bao("cach-viet", `chỉ số dưới viết liền trong hình: "${n.chu}"`);
  if (LIEN.test(ngoai)) bao("cach-viet", `chỉ số dưới viết liền: "${ngoai.match(LIEN)[0]}" trong "${ngoai.slice(0, 80)}"`);
  for (const t of kq.ct) { const s = t.replace(/\\(text|mathrm|operatorname)\{[^}]*\}/g, ""); const m = s.match(/\d(?:\\[,; ]|\s)*(mm|kN|MPa|kW|N|m\/s)(?![\w_{])/); if (m) bao("cach-viet", `đơn vị in nghiêng: ${m[0]}`, { tex: t }); }
  return { L, dem, liet, kq };
}
