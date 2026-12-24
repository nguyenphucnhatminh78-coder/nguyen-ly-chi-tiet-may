/* Mục 2.4: kiểm ô nhập đáp số của mọi câu số ở tab Làm bài (13 chương dùng Chuong.cham, chương 8 dùng CHAM_DAI).
   Mỗi câu 200 kiểu gõ sinh theo seed, cộng các kiểu cố định (chép số in, lời nhắc riêng, chuỗi vô nghĩa). */
import fs from "node:fs";
import { boSinh } from "./sinh-de.mjs";
import { kiemSoHoc } from "./tex-so.mjs";

/* Đưa câu hỏi của hai kiểu viết về một dạng chung */
export function dsCau(web) {
  const R = [], goc = (c, i, j, q, giai) => {
    const [loi = [], nhan = [], ss = .01, o = {}] = q.slice(giai === "dai" ? 5 : 6);
    R.push({ chuong: c, bai: i, cau: j, ten: q[0], dv: q[1], dung: q[2], d: q[3] ?? 2, tex: giai === "dai" ? q[4][1] : q[5], loi, nhan, ss, o, cham: t => (giai === "dai" ? web.chamDai : web.Chuong.cham)(q, t) });
  };
  for (let n = 1; n <= 14; n++) (n === 8 ? web.baiDai : web.DS[n].bai).forEach((b, i) => b.cau.forEach((q, j) => goc(n, i, j, q, n === 8 ? "dai" : "")));
  return R;
}
const tenBai = (web, q) => `${(q.chuong === 8 ? web.baiDai : web.DS[q.chuong].bai)[q.bai].ten}, câu ${q.cau + 1}`;
const VN = (x, k, nhom = "", phay = ",") => { let [a, b] = Math.abs(x).toFixed(k).split("."); if (nhom) a = a.replace(/\B(?=(\d{3})+$)/g, nhom); return (x < 0 ? "-" : "") + a + (b ? phay + b : ""); };
// Số lời nhắc riêng (loi, nhan) của từng câu đã được duyệt: câu nào ít hơn là có lời nhắc bị xóa. Cập nhật: chay.mjs --ghi-loi-nhac
export const TEP_LOI_NHAC = new URL("./so-loi-nhac.json", import.meta.url);
const DA_DUYET = fs.existsSync(TEP_LOI_NHAC) ? JSON.parse(fs.readFileSync(TEP_LOI_NHAC, "utf8")) : {};
export const maCau = q => `${q.chuong}.${q.bai + 1}.${q.cau + 1}`;
const saiSo = (x, y) => Math.abs(x - y) <= Math.abs(y) * .0062 + 1e-9;
const RAC = ["", " ", "abc", "12-3", "1,5e3", "--5", "1,2,3", "1.2.3.", "NaN", "Infinity", "undefined", "9".repeat(5000), "1 ".repeat(3000), "a".repeat(20000), "<img src=x onerror=alert(1)>", "12<b>x</b>", "<script>alert(1)</script>", "1/2", "=", "≈", "-", "+", ",5", "5,", "1 2", "12 345 6", "0x1F", "１２", "\u0000", "🙂", "5 mm mm", "$\\frac{1}{2}$", "&lt;i&gt;", "null", "[object Object]"];
/* Cách viết đơn vị mà sinh viên hay gõ */
const DON_VI = { "N/mm²": ["N/mm²", "N/mm2", "MPa"], "mm": ["mm", "MM"], "N·mm": ["N·mm", "N.mm", "Nmm"], "vòng/phút": ["vòng/phút", "v/ph"], "°": ["°", "độ"] };

export function kiemCau(web, q, seed, soKieu = 200) {
  const L = [], { r: g, chon } = boSinh("o-nhap", seed, q.chuong, q.bai, q.cau), ten = tenBai(web, q), bao = (loai, ct, go) => L.push({ loai, chiTiet: `${ten}: ${ct}`, go: go === undefined ? undefined : String(go).slice(0, 80) });
  const thu = t => { try { const r = q.cham(t); if (!Array.isArray(r) || typeof r[1] !== "string") { bao("cham-hong", "không trả về câu trả lời", t); return [0, ""]; } return r; } catch (e) { bao("cham-hong", "lỗi JavaScript: " + e.message.slice(0, 100), t); return [0, ""]; } };
  const { dung, d, ss } = q, dem = { dung: 0, sai: 0, boQua: 0, rac: 0, loiNhac: 0 };
  const trongDung = x => Math.abs(x - dung) <= Math.abs(dung) * ss + 1e-9, trongNhan = x => q.nhan.some(([v]) => saiSo(x, v));

  // 1. Số in trong lời giải: "Đúng", không có ⚠
  //    gồm số ở dòng lời giải và đáp số viết theo số lẻ của câu (chính số trang dùng khi nhắc "nhỏ hơn giá trị tối thiểu …")
  const c = kiemSoHoc([q.tex]), so = c.in[0] || [], sat = x => Math.abs(x.v - dung) <= .5 * x.dvc * (1 + 1e-6) + 1e-9 * Math.max(1, Math.abs(dung));
  const chep = new Map(so.filter((x, i) => sat(x) || (i === so.length - 1 && trongDung(x.v))).map(x => [x.v + "|" + x.le, { ...x, o: "lời giải" }]));
  if (!chep.size && !c.phanSo.some(x => Math.abs(x - dung) < 1e-9) && !(new RegExp(`(^|[^\\d{,}])${VN(dung, 0)}($|[^\\d{,}])`).test(q.tex))) L.push({ loai: "khong-thay-dap-so", liet: 1, chiTiet: `${ten}: đáp số ${+dung.toPrecision(6)} không viết thành số trong dòng công thức của lời giải`, tex: q.tex });
  const lam = +dung.toFixed(d); if (trongDung(lam) && !chep.has(lam + "|" + d)) chep.set(lam + "|" + d, { v: lam, le: d, o: "đáp số làm tròn" });
  for (const x of chep.values()) for (const t of new Set([VN(x.v, x.le), VN(x.v, x.le, "\u202f"), VN(x.v, x.le, " ")])) {
    const [ok, l, canh] = thu(t); dem.dung++;
    if (!ok) bao("so-in-bi-tu-choi", `${x.o} ${t} bị chấm sai: "${l.slice(0, 90)}"`, t); else if (canh) bao("so-in-bi-canh-bao", `${x.o} ${t} bị cảnh báo ⚠: "${l.slice(0, 90)}"`, t);
  }
  // 2. Đáp số đúng, đủ kiểu viết
  const kieu = Math.round(soKieu * .55);
  for (let i = 0; i < kieu; i++) {
    let x, k;
    if (g() < .5) { k = 2 + Math.floor(g() * 4); x = +dung.toFixed(k); }                                              // 2 – 5 số lẻ
    else { const cs = 2 + Math.floor(g() * 4); x = +dung.toPrecision(cs); k = Math.max(0, cs - 1 - Math.floor(Math.log10(Math.abs(dung) || 1))); }   // 2 – 5 chữ số có nghĩa
    if (!trongDung(x)) { dem.boQua++; continue; }                                                                       // làm tròn thô quá sai số cho phép của câu
    if (g() < .3) k = (String(x).split(".")[1] || "").length;
    k = Math.min(k, 12);
    const phay = g() < .5 ? "," : ".", nhom = g() < .35 ? chon(["\u202f", "\u00a0", " ", phay === "," ? "." : " "]) : "", u = g() < .4 ? chon(["", " ", "  "]) + chon(DON_VI[q.dv] || [q.dv]) : "";
    const t = (g() < .1 ? chon(["= ", "≈ ", "="]) : "") + chon(["", "", " ", "  "]) + VN(x, k, nhom, phay) + u + chon(["", "", " "]);
    const [ok, l] = thu(t); dem.dung++; if (!ok) bao("dung-bi-tu-choi", `đáp số đúng "${t}" bị chấm sai: "${l.slice(0, 90)}"`, t);
  }
  // 3. Số sai: lệch 3, 10, 50 %, sai dấu, lệch 1 000 lần, sai đơn vị
  for (let i = kieu; i < soKieu; i++) {
    const s = g() < .5 ? 1 : -1, m = dung === 0 ? [s, s * 3, s * 10][i % 3] : [dung * (1 + .03 * s), dung * (1 + .1 * s), dung * (1 + .5 * s), -dung, dung * 1000, dung / 1000][i % 6], k = Math.min(12, Math.max(0, 4 - Math.floor(Math.log10(Math.abs(m) || 1)))), x = +m.toFixed(k);
    if (trongDung(x) || trongNhan(x)) { dem.boQua++; continue; }
    const t = VN(x, k), [ok, l] = thu(t); dem.sai++; if (ok) bao("sai-duoc-nhan", `số sai "${t}" (đáp số ${+dung.toPrecision(6)}) được chấm đúng: "${l.slice(0, 90)}"`, t);
  }
  if (q.dv && dung) for (const u of ["kg", "giây", "lít"]) { const t = VN(dung, Math.min(d + 2, 8)) + " " + u, [ok] = thu(t); dem.sai++; if (ok && u !== q.dv) bao("sai-duoc-nhan", `đơn vị sai "${t}" được chấm đúng`, t); }
  // 4. Mọi lời nhắc riêng phải hiện ra được
  for (const [ds, loai] of [[q.loi, "loi"], [q.nhan, "nhan"]]) for (const [v, l] of ds) {
    dem.loiNhac++;
    const k0 = (String(+v.toPrecision(12)).split(".")[1] || "").length, ks = [...new Set([Math.min(k0, 10), 3, 2, 1, 0, 4, 5])], hien = ks.some(k => { const x = +v.toFixed(k); return saiSo(x, v) && thu(VN(x, k))[1] === l; });
    if (!hien) bao("loi-nhac-khong-hien", `lời nhắc cho ${+v.toPrecision(6)} không bao giờ hiện: "${l.slice(0, 90)}" (gõ ${VN(+v.toPrecision(6), Math.min(k0, 5))} thì nhận "${thu(VN(v, Math.min(k0, 5)))[1].slice(0, 60)}")`, VN(v, Math.min(k0, 5)));
  }
  const cu = DA_DUYET[maCau(q)]; if (cu && (q.loi.length < cu[0] || q.nhan.length < cu[1])) bao("loi-nhac-mat", `còn ${q.loi.length} lời nhắc lỗi và ${q.nhan.length} lời nhắc "vẫn nhận", bản đã duyệt có ${cu[0]} và ${cu[1]}`);
  // 5. Chuỗi vô nghĩa: không lỗi, không được chấm đúng, không trả lại thẻ HTML
  for (const t of RAC) { const [ok, l] = thu(t); dem.rac++; if (ok && !trongDung(parseFloat(t))) bao("sai-duoc-nhan", `chuỗi vô nghĩa "${t.slice(0, 30)}" được chấm đúng`, t); if (/<(img|script|b)\b/i.test(l)) bao("chen-ma", `câu trả lời chép lại thẻ HTML của "${t.slice(0, 40)}"`, t); }
  return { L, dem };
}
export function kiemMoiCau(web, seed = 1, soKieu = 200, loc = () => true) {
  const L = [], liet = [], dem = { cau: 0, dung: 0, sai: 0, boQua: 0, rac: 0, loiNhac: 0 };
  const Q = dsCau(web), co = new Set(Q.map(maCau));
  for (const k in DA_DUYET) if (!co.has(k) && loc({ chuong: +k.split(".")[0] })) { const [c, b, j] = k.split(".").map(Number); L.push({ chuong: c, bai: b, cau: j, loai: "loi-nhac-mat", chiTiet: `câu ${k} có trong bản đã duyệt nhưng không còn trên web` }); }
  for (const q of Q) { if (!loc(q)) continue; dem.cau++; const r = kiemCau(web, q, seed, soKieu); for (const k in r.dem) dem[k] += r.dem[k]; for (const l of r.L) (l.liet ? liet : L).push({ chuong: q.chuong, bai: q.bai + 1, cau: q.cau + 1, ...l }); }
  return { L, liet, dem };
}
