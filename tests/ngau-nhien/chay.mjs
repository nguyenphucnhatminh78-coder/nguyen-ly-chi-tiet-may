#!/usr/bin/env node
/* Bộ dò lỗi bằng số liệu ngẫu nhiên. Cách dùng đầy đủ: docs/NGAU-NHIEN.md

   node tests/ngau-nhien/chay.mjs                              200 số liệu mỗi bước, seed cố định, toàn bộ ô nhập, các ca hồi quy
   node tests/ngau-nhien/chay.mjs --chuong 7 --buoc 5 --seed 1689     chạy lại đúng một ca và in từng dòng
   node tests/ngau-nhien/chay.mjs --so 2000 --het              2 000 số liệu mỗi bước; bước dưới 60 000 tổ hợp thì chạy hết
   node tests/ngau-nhien/chay.mjs --tang trinh-duyet --so 5    tầng trình duyệt (cần Playwright, thường chạy trên GitHub Actions)
   node tests/ngau-nhien/chay.mjs --goc /duong/dan/ban-khac    kiểm một bản khác của web

   Mã thoát: 0 không lỗi, 1 có lỗi, 2 không chạy được. */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Worker, isMainThread, parentPort, workerData } from "node:worker_threads";
import { napWeb } from "./nap-web.mjs";
import { sinhDe, soToHop, macDinh, loiLuoi, NGUONG_CHAY_HET } from "./sinh-de.mjs";
import { kiemCa } from "./kiem-khoa-hoc.mjs";
import { kiemMoiCau, dsCau, maCau, TEP_LOI_NHAC } from "./kiem-o-nhap.mjs";
import { kiemSoHoc } from "./tex-so.mjs";

const DAY = path.dirname(fileURLToPath(import.meta.url)), GOC = path.resolve(DAY, "../..");
export const NHOM = {   // loại lỗi → mục trong lệnh
  "tinh-lech": "2.3a", "so-in": "2.3b", "nhan-hinh": "2.3b", "dau-bang": "2.3b", "so-hoc": "2.3c", "bat-dang-thuc": "2.3c", "ket-luan": "2.3d", "hinh": "2.3e", "chuoi-hong": "2.3f", "katex": "2.3f", "js": "2.3f",
  "so-in-bi-canh-bao": "2.4", "so-in-bi-tu-choi": "2.4", "dung-bi-tu-choi": "2.4", "sai-duoc-nhan": "2.4", "loi-nhac-khong-hien": "2.4", "loi-nhac-mat": "2.4", "cham-hong": "2.4", "chen-ma": "2.4",
  "cuon-ngang": "2.5a", "nhan-chong": "2.5b", "nhan-ngoai-khung": "2.5b", "chu-nho": "2.5b", "net-qua-chu": "2.5c", "cat-mep": "2.5d", "cach-viet": "2.5f", "phien": "2.1"
};
const TEN = { "tinh-lech": "tinh() lệch đối chứng", "so-in": "số in lệch đối chứng", "nhan-hinh": "số trong hình lệch đối chứng", "dau-bang": "dấu = cho số đã làm tròn", "so-hoc": "bấm máy lại số in ra kết quả khác", "bat-dang-thuc": "bất đẳng thức in ra không đúng", "ket-luan": "kết luận không khớp số", "hinh": "hình không khớp số", "chuoi-hong": "NaN, undefined, −0", "katex": "lỗi KaTeX", "js": "lỗi JavaScript", "cach-viet": "cách viết", "so-in-bi-canh-bao": "số in bị web cảnh báo ⚠", "so-in-bi-tu-choi": "số in bị chấm sai", "dung-bi-tu-choi": "đáp số đúng bị chấm sai", "sai-duoc-nhan": "số sai được chấm đúng", "loi-nhac-khong-hien": "lời nhắc riêng không bao giờ hiện", "loi-nhac-mat": "lời nhắc riêng bị xóa", "cham-hong": "hàm chấm hỏng", "chen-ma": "chèn được thẻ HTML", "cuon-ngang": "trang cuộn ngang", "nhan-chong": "nhãn chồng nhau", "nhan-ngoai-khung": "nhãn ra ngoài khung", "chu-nho": "chữ trong hình dưới 9,5 px", "net-qua-chu": "nét gạch qua chữ", "cat-mep": "dòng bị cắt mép, không có gợi ý", "phien": "phiên kéo thả không khớp số đã lưu" };

/* ---------- Tầng tính toán: chia việc cho các luồng ---------- */
const GIU = 40;    // mỗi bước, mỗi loại lỗi giữ chi tiết 40 ca đầu; các ca sau chỉ đếm
function chayDoan(web, { chuong, buoc, tu, den, dong }) {
  const mp = web.MP[chuong], R = { chuong, buoc, ca: 0, dem: {}, loi: [], soLoi: {}, soCaLoi: {}, liet: {}, choThay: [0, null] };
  for (let s = tu; s < den; s++) {
    const de = sinhDe(mp, chuong, buoc, s), r = kiemCa(web, de, { dong: s % dong === 0 }); R.ca++;
    const lech = loiLuoi(mp, de.v); if (lech) r.L.push({ loai: "phien", chiTiet: "số liệu không nằm trên lưới thanh kéo: " + lech });
    for (const k in r.dem) R.dem[k] = (R.dem[k] || 0) + r.dem[k];
    const co = new Set();
    for (const l of r.L) { R.soLoi[l.loai] = (R.soLoi[l.loai] || 0) + 1; co.add(l.loai); if (R.soLoi[l.loai] <= GIU) R.loi.push({ chuong, buoc: buoc + 1, seed: s, coManHinh: null, loai: l.loai, chiTiet: l.chiTiet, tex: l.tex, soLieu: de.v }); }
    for (const k of co) R.soCaLoi[k] = (R.soCaLoi[k] || 0) + 1;
    if (r.choThay) { R.choThay[0]++; R.choThay[1] ??= { chuong, buoc: buoc + 1, seed: s, chiTiet: r.choThay[0].chiTiet, soLieu: de.v }; }
    for (const l of r.liet) { const k = l.loai + "|" + l.chiTiet.replace(/[\d.,]+/g, "#"); (R.liet[k] ??= [0, { chuong, buoc: buoc + 1, seed: s, ...l }])[0]++; }
  }
  return R;
}
if (!isMainThread && workerData?.boDo) {
  const web = napWeb(workerData.goc);
  parentPort.on("message", v => { if (v === null) return parentPort.close(); try { parentPort.postMessage(chayDoan(web, v)); } catch (e) { parentPort.postMessage({ hong: e.stack, ...v }); } });
  parentPort.postMessage(null);
}

function gop(A, R) {
  const k = R.chuong + "." + (R.buoc + 1), B = A[k] ??= { chuong: R.chuong, buoc: R.buoc + 1, ca: 0, dem: {}, soLoi: {}, soCaLoi: {}, liet: {}, choThay: [0, null], loi: [] };
  B.ca += R.ca; for (const t of ["dem", "soLoi", "soCaLoi"]) for (const x in R[t]) B[t][x] = (B[t][x] || 0) + R[t][x];
  for (const x in R.liet) { (B.liet[x] ??= [0, R.liet[x][1]])[0] += R.liet[x][0]; }
  B.choThay[0] += R.choThay[0]; B.choThay[1] ??= R.choThay[1];
  B.loi.push(...R.loi); const d = {}; B.loi = B.loi.sort((a, b) => a.seed - b.seed).filter(l => (d[l.loai] = (d[l.loai] || 0) + 1) <= GIU);
}
export async function tangTinh(goc, o) {
  const web = napWeb(goc), viec = [], A = {};
  for (let n = 1; n <= 14; n++) for (let b = 0; b < web.MP[n].buoc.length; b++) {
    if (o.chuong && o.chuong !== n || o.buoc && o.buoc !== b + 1) continue;
    // Bước nhỏ: seed 0 … N−1 là mọi tổ hợp của các thanh ở bước đó; seed từ N trở lên có kéo thêm thanh ở bước khác.
    // Chạy hết (--het) thì đi hết N tổ hợp rồi thêm một phần tư số ca kiểu sau; không chạy hết thì chia đôi hai kiểu.
    const N = soToHop(web.MP[n], b), nho = N < NGUONG_CHAY_HET, khuc = n === 2 ? 400 : 4000, d = o.seedDau, them = Math.max(100, Math.ceil(o.so / 4));
    const doan = nho && o.het ? [[0, N], [N + d, N + d + them]] : nho && N > o.so ? [[0, o.so / 2 | 0], [N + d, N + d + (o.so - (o.so / 2 | 0))]] : nho ? [[0, N], [N + d, N + d + o.so - N]] : [[d, d + o.so]];
    for (const [tu, den] of doan) for (let i = tu; i < den; i += khuc) viec.push({ chuong: n, buoc: b, tu: i, den: Math.min(den, i + khuc), dong: o.dong });
  }
  viec.sort((a, b) => (b.chuong === 2) - (a.chuong === 2));   // chương 2 vẽ lâu nhất nên làm trước
  const so = Math.min(o.luong, viec.length);
  if (so <= 1) for (const v of viec) gop(A, chayDoan(web, v));
  else await new Promise((ok, hong) => {
    let i = 0, xong = 0;
    for (let k = 0; k < so; k++) {
      const w = new Worker(fileURLToPath(import.meta.url), { workerData: { boDo: 1, goc } });
      w.on("message", m => { if (m) { if (m.hong) return hong(new Error(`${m.chuong}.${m.buoc + 1} seed ${m.tu}…: ${m.hong}`)); gop(A, m); } w.postMessage(i < viec.length ? viec[i++] : null); });
      w.on("error", hong); w.on("exit", () => { if (++xong === so) ok(); });
    }
  });
  return A;
}

/* ---------- Các ca hồi quy: số liệu ghi sẵn trong seed-hoi-quy.json ---------- */
export function hoiQuy(web) {
  const ds = JSON.parse(fs.readFileSync(path.join(DAY, "seed-hoi-quy.json"), "utf8")).ca, L = [];
  for (const c of ds) {
    const mp = web.MP[c.chuong], v = Object.keys(c.soLieu).length || c.seed === undefined ? { ...macDinh(mp), ...c.soLieu } : sinhDe(mp, c.chuong, c.buoc - 1, c.seed).v; mp.chan(v, undefined, c.buoc - 1);
    const de = { chuong: c.chuong, buoc: c.buoc - 1, v }, lech = loiLuoi(mp, v), r = lech ? { L: [{ loai: "phien", chiTiet: "số liệu hồi quy không còn nằm trên lưới: " + lech }] } : kiemCa(web, de, { dong: true });
    L.push(...r.L.map(l => ({ chuong: c.chuong, buoc: c.buoc, seed: c.seed ?? "hồi quy", coManHinh: null, loai: l.loai, chiTiet: l.chiTiet, tex: l.tex, soLieu: v, hoiQuy: c.vi })));
  }
  return { so: ds.length, L };
}

/* ---------- Lời giải tab Làm bài: chỉ liệt kê, đáp số do thầy quyết ---------- */
export function lietKeLoiGiai(web) {
  return dsCau(web).flatMap(q => { const r = kiemSoHoc([q.tex]); return r.loi.map(l => ({ chuong: q.chuong, bai: q.bai + 1, cau: q.cau + 1, chiTiet: l.loai === "so-hoc" ? `bấm máy ${+l.bam.toPrecision(7)}, lời giải in ${l.in}` : `${l.trai} ${l.dau} ${l.phai} sai`, tex: q.tex })).concat(r.kt.map(k => ({ chuong: q.chuong, bai: q.bai + 1, cau: q.cau + 1, chiTiet: "không tách được: " + k.vi, tex: k.tex }))); });
}

/* ---------- Tổng hợp ---------- */
export const soVN = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, "\u202f");
export function tongLoai(ds) { const M = {}; for (const b of ds) for (const k in b.soLoi) { const x = M[k] ??= { muc: NHOM[k] || "?", ten: TEN[k] || k, so: 0, ca: 0, o: {}, dau: null }; x.so += b.soLoi[k]; x.ca += b.soCaLoi[k]; x.o[b.chuong + "." + b.buoc] = b.soCaLoi[k]; x.dau ??= b.loi.find(l => l.loai === k); } return M; }

async function chinh() {
  const a = process.argv.slice(2), o = { so: 200, seedDau: 0, luong: Math.max(1, os.availableParallelism?.() ?? os.cpus().length), dong: 10, tang: "tinh,nhap" };
  const TEN_O = { "--goc": "goc", "--so": "so", "--chuong": "chuong", "--buoc": "buoc", "--seed": "seed", "--seed-dau": "seedDau", "--luong": "luong", "--dong": "dong", "--tang": "tang", "--ra": "ra", "--co": "co", "--phan": "phan", "--phien": "phienKeo", "--so-trinh-duyet": "soTrinhDuyet" };
  for (let i = 0; i < a.length; i++) { if (a[i] === "--het") o.het = 1; else if (a[i] === "--ghi-loi-nhac") o.ghiLoiNhac = 1; else if (a[i] === "--ngay") o.seedDau = +new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 10).replace(/-/g, "") * 1e6; /* ngày giờ Việt Nam; cách nhau một triệu để đêm sau không lặp số liệu đêm trước */ else if (TEN_O[a[i]]) { const v = a[++i]; o[TEN_O[a[i - 1]]] = /^-?\d+$/.test(v) ? +v : v; } else { console.error("Không hiểu tham số " + a[i]); process.exit(2); } }
  const goc = path.resolve(o.goc || GOC), ra = path.resolve(o.ra || path.join(DAY, "ket-qua"));
  if (o.ghiLoiNhac) { fs.writeFileSync(TEP_LOI_NHAC, "{\n" + dsCau(napWeb(goc)).map(q => ` "${maCau(q)}": [${q.loi.length}, ${q.nhan.length}]`).join(",\n") + "\n}\n"); return console.log("Đã ghi so-loi-nhac.json"); }
  if (o.seed !== undefined) return motCa(goc, o);
  fs.mkdirSync(ra, { recursive: true });
  const t0 = performance.now(), TH = { luc: new Date().toISOString(), phienBan: phienBan(goc), thamSo: { so: o.so, het: !!o.het, seedDau: o.seedDau }, tang: {} }, ghi = []; let hong = 0;
  const duoi = o.phan ? "-" + String(o.phan).replace("/", "-") : "";
  const tang = o.tang === "tat-ca" ? ["tinh", "nhap", "trinh-duyet"] : o.tang.split(",");

  if (tang.includes("tinh")) {
    const t = performance.now(), A = await tangTinh(goc, o), ds = Object.values(A).sort((x, y) => x.chuong - y.chuong || x.buoc - y.buoc), M = tongLoai(ds), dem = {};
    for (const b of ds) for (const k in b.dem) dem[k] = (dem[k] || 0) + b.dem[k];
    const web = napWeb(goc), hq = hoiQuy(web), ca = ds.reduce((s, b) => s + b.ca, 0), liet = ds.flatMap(b => Object.values(b.liet).map(([n, l]) => ({ so: n, ...l }))), ct = ds.filter(b => b.choThay[0]).map(b => ({ so: b.choThay[0], ...b.choThay[1] })), lg = lietKeLoiGiai(web);
    ghi.push(...ds.flatMap(b => b.loi.map(l => ({ tang: "tinh", ...l }))), ...hq.L.map(l => ({ tang: "hoi-quy", ...l })));
    TH.tang.tinh = { ca, giay: +((performance.now() - t) / 1000).toFixed(1), dem, loai: M, hoiQuy: { so: hq.so, loi: hq.L.length }, liet, choThay: ct, loiGiai: lg, tungBuoc: Object.fromEntries(ds.map(b => [b.chuong + "." + b.buoc, b.ca])) };
    console.log(`\nTẦNG TÍNH TOÁN: ${soVN(ca)} số liệu ở ${ds.length} bước, ${TH.tang.tinh.giay} giây, ${o.luong} luồng`);
    console.log(`  Dòng thay số ${soVN(dem.dong || 0)}; vế tách được ${soVN(dem.ve - dem.khongTach)}; vế không tách được ${dem.khongTach}; vế chỉ có ký hiệu ${soVN(dem.chu)}; phép so sánh ${soVN(dem.soSanh)}`);
    console.log(`  Số in đã đối chứng ${soVN(dem.soIn - dem.inChua)}/${soVN(dem.soIn)}; nhãn hình có số đã đối chứng ${soVN(dem.nhan - dem.nhanChua)}/${soVN(dem.nhan)}`);
    inLoai(M, ds.flatMap(b => b.loi));
    for (const l of liet.slice(0, 30)) console.log(`  LIỆT KÊ ×${l.so} [${l.chuong}.${l.buoc} seed ${l.seed}] ${l.loai}: ${l.chiTiet}${l.tex ? "  " + l.tex.slice(0, 120) : ""}`);
    for (const c of ct) console.log(`  CHỜ THẦY QUYẾT ×${c.so} [${c.chuong}.${c.buoc} seed ${c.seed}] ${c.chiTiet}`);
    console.log(`  Hồi quy: ${hq.so} ca, ${hq.L.length} lỗi`); for (const l of hq.L.slice(0, 40)) console.log(`    [${l.chuong}.${l.buoc}] ${l.loai}: ${l.chiTiet}  (${l.hoiQuy})`);
    if (lg.length) { console.log(`  Lời giải tab Làm bài (chỉ liệt kê): ${lg.length} chỗ`); for (const l of lg) console.log(`    [chương ${l.chuong}, bài ${l.bai}, câu ${l.cau}] ${l.chiTiet}`); }
    if (Object.keys(M).length || hq.L.length || liet.length) hong = 1;
  }
  if (tang.includes("nhap") && !o.buoc) {
    const t = performance.now(), r = kiemMoiCau(napWeb(goc), 1 + (o.seedDau || 0), 200, q => !o.chuong || q.chuong === o.chuong), M = {};
    for (const l of r.L) { const x = M[l.loai] ??= { muc: "2.4", ten: TEN[l.loai], so: 0, cau: new Set(), dau: l }; x.so++; x.cau.add(`${l.chuong}.${l.bai}.${l.cau}`); }
    for (const k in M) M[k].cau = [...M[k].cau];
    ghi.push(...r.L.map(l => ({ tang: "nhap", chuong: l.chuong, bai: l.bai, cau: l.cau, seed: 1 + (o.seedDau || 0), coManHinh: null, loai: l.loai, chiTiet: l.chiTiet, go: l.go })));
    TH.tang.nhap = { ...r.dem, giay: +((performance.now() - t) / 1000).toFixed(1), loai: M, liet: r.liet };
    console.log(`\nÔ NHẬP ĐÁP SỐ: ${r.dem.cau} câu, ${soVN(r.dem.dung + r.dem.sai + r.dem.rac)} lần gõ (${soVN(r.dem.dung)} đúng, ${soVN(r.dem.sai)} sai, ${soVN(r.dem.rac)} vô nghĩa; bỏ qua ${soVN(r.dem.boQua)} lần làm tròn quá sai số cho phép), ${r.dem.loiNhac} lời nhắc riêng`);
    for (const k in M) { console.log(`  ĐỎ ${k} (${TEN[k]}): ${M[k].cau.length} câu, ${M[k].so} lần`); for (const c of M[k].cau.slice(0, 30)) console.log("     " + r.L.find(l => l.loai === k && `${l.chuong}.${l.bai}.${l.cau}` === c).chiTiet.slice(0, 200)); }
    if (!r.L.length) console.log("  0 lỗi");
    if (r.L.length) hong = 1;
  }
  if (tang.includes("trinh-duyet")) {
    const { tangTrinhDuyet } = await import("./trinh-duyet.mjs"), r = await tangTrinhDuyet(goc, { ...o, ra });
    if (!r) { console.log("\nTẦNG TRÌNH DUYỆT: KHÔNG CHẠY (chưa có Playwright hoặc trình duyệt). Không có kết quả để kết luận."); TH.tang["trinh-duyet"] = { khongChay: true }; if (o.tang !== "tat-ca") hong = 2; }
    else {
      ghi.push(...r.loi.map(l => ({ tang: "trinh-duyet", ...l }))); TH.tang["trinh-duyet"] = { ca: r.ca, giay: r.giay, co: r.co, loai: r.loai, ngoaiLe: r.ngoaiLe, dem: r.dem, nhoNhat: r.nhoNhat };
      console.log(`\nTẦNG TRÌNH DUYỆT: ${soVN(r.ca)} số liệu, ${r.co.join(", ")}, ${r.giay} giây; ${soVN(r.dem.nhan)} nhãn, ${soVN(r.dem.hoatHinh)} thời điểm hoạt hình, ${r.dem.phien} phiên kéo thả, ${r.dem.tab} tab đọc, ${soVN(r.dem.go)} lần gõ chèn mã`);
      for (const k in r.loai) { r.loai[k].muc = NHOM[k] || "?"; r.loai[k].ten = TEN[k] || k; } inLoai(r.loai, r.loi); for (const n of r.ngoaiLe) console.log(`  Ngoại lệ có lý do ×${n.so}: ${n.loai} ${n.mau}: ${n.vi}`); if (Object.keys(r.loai).length) hong = 1;
    }
  }
  fs.writeFileSync(path.join(ra, `loi${duoi}.jsonl`), ghi.map(x => JSON.stringify(x)).join("\n") + (ghi.length ? "\n" : ""));
  TH.giay = +((performance.now() - t0) / 1000).toFixed(1); fs.writeFileSync(path.join(ra, `tong-hop${duoi}.json`), JSON.stringify(TH, null, 1));
  console.log(`\n${hong ? "ĐỎ" : "XANH"} · phiên bản ${TH.phienBan} · ${TH.giay} giây · chi tiết ở ${path.relative(process.cwd(), ra) || "."}`);
  process.exitCode = hong;
}
function inLoai(M, loi = []) {
  const k = Object.keys(M).sort((a, b) => (M[a].muc || "").localeCompare(M[b].muc || "") || M[b].ca - M[a].ca); if (!k.length) return console.log("  0 lỗi");
  for (const x of k) {
    console.log(`  ĐỎ ${M[x].muc} ${x} (${M[x].ten}): ${soVN(M[x].ca)} ca ở ${Object.keys(M[x].o).length} bước: ${Object.entries(M[x].o).map(([a, b]) => `${a} ×${soVN(b)}`).join(", ")}`);
    const daIn = new Set(), ds = loi.filter(l => l.loai === x); if (!ds.length && M[x].dau) ds.push(M[x].dau);
    for (const l of ds) { const m = `${l.chuong}.${l.buoc ?? l.tab}`; if (daIn.has(m) && !(l.tab && ds.length < 25)) continue; daIn.add(m); console.log(`     [${m} seed ${l.seed}${l.coManHinh ? " " + l.coManHinh : ""}] ${l.chiTiet}${l.tex ? "  " + l.tex.slice(0, 170) : ""}${l.t ? " (t = " + l.t + ")" : ""}`); }
  }
}
export const phienBan = goc => (fs.readFileSync(path.join(goc, "index.html"), "utf8").match(/20\d\d\.\d\d\.\d\d-d\d+/) || ["?"])[0];

/* ---------- Chạy lại đúng một ca ---------- */
async function motCa(goc, o) {
  if (!o.chuong || !o.buoc) { console.error("Cần --chuong và --buoc cùng với --seed"); process.exit(2); }
  const web = napWeb(goc), mp = web.MP[o.chuong], de = sinhDe(mp, o.chuong, o.buoc - 1, o.seed), r = kiemCa(web, de, { dong: true });
  console.log(`Chương ${o.chuong}, bước ${o.buoc} (${mp.buoc[o.buoc - 1].ten}), seed ${o.seed}, kiểu ${de.loai}, bản ${phienBan(goc)}`);
  console.log("Số liệu:", JSON.stringify(de.v)); console.log("Thao tác:", de.thaoTac.map(t => t.k ? `${t.k} = ${t.x}` : `bước ${t.b + 1}`).join(" → "));
  for (const t of r.kq?.ct || []) console.log("  " + t); if (r.kq?.loi) console.log("  → " + r.kq.loi);
  for (const l of r.L) console.log(`ĐỎ ${NHOM[l.loai]} ${l.loai}: ${l.chiTiet}`); for (const l of r.choThay || []) console.log("CHỜ THẦY QUYẾT: " + l.chiTiet); for (const l of r.liet) console.log("LIỆT KÊ " + l.loai + ": " + l.chiTiet);
  if (o.tang.includes("trinh-duyet")) { const { tangTrinhDuyet } = await import("./trinh-duyet.mjs"), k = await tangTrinhDuyet(goc, { ...o, ra: path.resolve(o.ra || path.join(DAY, "ket-qua")) }); if (!k) console.log("Tầng trình duyệt: không chạy được ở máy này."); else for (const l of k.loi) { console.log(`ĐỎ ${NHOM[l.loai]} ${l.loai} [${l.coManHinh}]: ${l.chiTiet}`); r.L.push(l); } }
  if (!r.L.length) console.log("Không có lỗi."); process.exitCode = r.L.length ? 1 : 0;
}
if (isMainThread && process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) chinh().catch(e => { console.error(e); process.exit(2); });
