#!/usr/bin/env node
/* Mục 2.6: thử chính bộ dò. Cài lần lượt từng lỗi vào một BẢN SAO TẠM của web rồi chạy bộ dò trên bản sao đó.
   Bộ dò phải báo thêm lỗi so với bản chưa cài. Bản sao nằm trong thư mục tạm của máy và bị xóa ngay sau khi thử, không lỗi nào vào kho.

   node tests/ngau-nhien/cai-loi.mjs                    các lỗi ở tầng tính toán và ô nhập
   node tests/ngau-nhien/cai-loi.mjs --trinh-duyet      thêm các lỗi chỉ thấy trên trình duyệt (cần Playwright) */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const DAY = path.dirname(fileURLToPath(import.meta.url)), a = process.argv.slice(2), GOC = path.resolve(a.includes("--goc") ? a[a.indexOf("--goc") + 1] : path.join(DAY, "../..")), CO_TD = a.includes("--trinh-duyet");
// [tên lỗi cài, tệp, chuỗi gốc, chuỗi thay, chương, bước (0: mọi bước), tầng, loại lỗi chờ đợi]
const T = "tinh", N = "nhap", D = "trinh-duyet";
export const LOI_CAI = [
  ["Đường kính trục: đổi 0,1d³ thành 0,2d³", "js/c12.js", "dB = can3(Mt / (.1 * s))", "dB = can3(Mt / (.2 * s))", 12, 5, T, ["tinh-lech"]],
  ["Trục vít: đảo dấu chiều quay và chiều lực", "js/c10.js", "pa1 = tay * w,", "pa1 = -tay * w,", 10, 6, T, ["ket-luan", "hinh"]],
  ["Đai: đổi 57° thành 60° trong công thức góc ôm", "js/dai-mo-phong.js", "/ v.A * 57,", "/ v.A * 60,", 8, 3, T, ["tinh-lech"]],
  ["Bảng then: sửa một ô (then 10 × 8 thành 10 × 9)", "js/c6.js", "[38, 10, 8, 5, 3.3]", "[38, 10, 9, 5, 3.3]", 6, 1, T, ["tinh-lech", "ket-luan"]],
  ["Xích: làm tròn số mắt về số nguyên gần nhất, không cần chẵn", "js/c11.js", "Xc = 2 * Math.round(X / 2)", "Xc = Math.round(X)", 11, 4, T, ["tinh-lech"]],
  ["Hệ bánh răng: sai dấu công thức Willis", "js/c3.js", "nv: v.c - (v.n - v.c)", "nv: v.c + (v.n - v.c)", 3, 4, T, ["tinh-lech"]],
  ["Hàn: đổi 0,7δ thành 0,8δ", "js/c5.js", "k = .7 * v.de; return { k", "k = .8 * v.de; return { k", 5, 4, T, ["tinh-lech"]],
  ["Ổ lăn: đổi số mũ 3 của ổ bi thành 10/3", "js/c13.js", "L = (C / v.Q) ** 3", "L = (C / v.Q) ** (10 / 3)", 13, 5, T, ["tinh-lech"]],
  ["Khớp nối: đảo màu xanh, đỏ của điều kiện bền", "js/c14.js", "ok: tau <= 100 && sig <= 120", "ok: !(tau <= 100 && sig <= 120)", 14, 6, T, ["ket-luan"]],
  ["Đinh tán: nới [τc] từ 140 lên 200 khi kết luận", "js/c4.js", "r.tc > 140", "r.tc > 200", 4, 2, T, ["ket-luan"]],
  ["Cách in số: cắt bớt thay vì làm tròn", "js/chung.js", "nhom((Math.round(x * 10 ** d) / 10 ** d)", "nhom((Math.floor(x * 10 ** d) / 10 ** d)", 12, 3, T, ["nhan-hinh", "so-in"]],
  ["Ổ trượt: khe hẹp nhất nằm trước điểm thấp nhất", "js/c13.js", /sx = x \+ \((p > \.02|uot) \? -1 : 1\)/, "sx = x + (p > .02 ? 1 : -1)", 13, 1, T, ["hinh"]],
  ["Trục: rãnh then quay ngược chiều trục", "js/c12.js", "V.G(x, y, a * 180 / PI", "V.G(x, y, -a * 180 / PI", 12, 6, T, ["hinh"]],
  ["Trục vít: vẽ v_t bằng v₁ + v₂", "js/c10.js", "M${x} ${y}l${V.f(h)} ${V.f(a)}", "M${x} ${y}l${V.f(-h)} ${V.f(a)}", 10, 4, T, ["hinh"]],
  ["Xích: đĩa bị dẫn quay ngược chiều", "js/c11.js", "dia(V, x + g.C, y, p, z2, g.p2(off)", "dia(V, x + g.C, y, p, z2, -g.p2(off)", 11, 1, T, ["hinh"]],
  ["Trục: phản lực vẽ cùng chiều tải", "js/c12.js", "dn ? -PI / 2 : PI / 2, Math.max(20, f * kv)", "dn ? PI / 2 : -PI / 2, Math.max(20, f * kv)", 12, 3, T, ["hinh"]],
  ["Bu lông: chia cho f = 0 vì đọc sai tên biến", "js/c7.js", "V: k * P1 / v.f, sn:", "V: k * P1 / v.F, sn:", 7, 5, T, ["tinh-lech", "chuoi-hong"]],
  ["Ô nhập: nới sai số chấm từ 1 % lên 4 %", "js/chuong.js", "x.find(q => gan(q, dung, ss))", "x.find(q => gan(q, dung, ss * 4))", 9, 0, N, ["sai-duoc-nhan"]],
  ["Ô nhập: không đọc được nhóm nghìn", "js/chung.js", `so = so.replace(/[\\s\\u00A0\\u202F]/g, "");`, `return { loi: KHONG_SO };`, 12, 0, N, ["so-in-bi-tu-choi", "dung-bi-tu-choi"]],
  ["Xóa một lời nhắc riêng (bài 4.1, 14 mm)", "js/c4.js", /\[\[14, "Đúng, 14 mm[^\]]*\]\]/, "[]", 4, 0, N, ["loi-nhac-mat"]],
  ["Đẩy một nhãn ra ngoài khung", "js/c13.js", "T(180, 258, `${V.sub(\"L\", \"h\")}", "T(330, 258, `${V.sub(\"L\", \"h\")}", 13, 5, D, ["nhan-ngoai-khung"]],
  ["Hai nhãn chồng lên nhau", "js/c12.js", "T(180, 256, `d ≥", "T(180, 230, `d ≥", 12, 2, D, ["nhan-chong"]],
  ["Chữ trong hình thu còn 8 px", "css/web.css", "@media (max-width: 860px) {\n  .sim .mp svg text { font-size: 14px; }", "@media (max-width: 860px) {\n  .sim .mp svg text { font-size: 8px !important; }", 3, 1, D, ["chu-nho"]],
  ["Nét gạch ngang qua nhãn", "js/c14.js", "T(180, 212, `nhân K", "V.L(\"M20 207H340\", { w: 1.4 }) + T(180, 212, `nhân K", 14, 2, D, ["net-qua-chu"]],
  ["Quên lưu số vừa kéo", "js/chuong.js", "ghi(); luu(K + \":so\", v); ve(); }; });", "ghi(); ve(); }; });", 5, 2, D, ["phien"]],
  ["Khối trang rộng hơn màn hình điện thoại", "css/web.css", ".live:empty { display: none; }", ".live:empty { display: none; } .sim { min-width: 700px; } body { overflow-x: visible !important; }", 6, 1, D, ["cuon-ngang"]],
  ["Dòng thay số không xuống dòng, mất lời nhắc kéo ngang", [["js/chung.js", "function dongThaySo(x) {", "function dongThaySo(x) { return tex(\"\\\\displaystyle \" + x);"], ["css/web.css", ", .live.keo::after {", " {"]], "", "", 14, 3, D, ["cat-mep"]]
];

function thu(goc, chuong, buoc, tang) {
  const ra = fs.mkdtempSync(path.join(os.tmpdir(), "kq-")), k = ["--goc", goc, "--chuong", chuong, "--so", tang === D ? 6 : 400, "--dong", 2, "--tang", tang, "--ra", ra, ...(buoc ? ["--buoc", buoc] : []), ...(tang === D ? ["--co", "390x844"] : [])].map(String);
  const p = spawnSync(process.execPath, [path.join(DAY, "chay.mjs"), ...k], { encoding: "utf8", maxBuffer: 1 << 28 }); let L = null;
  try { const T_ = JSON.parse(fs.readFileSync(path.join(ra, "tong-hop.json"), "utf8")).tang[tang]; if (!T_.khongChay) L = Object.fromEntries(Object.entries(T_.loai).map(([x, y]) => [x, { so: y.so, vd: y.dau?.chiTiet || "" }])); } catch { /* chạy hỏng */ }
  fs.rmSync(ra, { recursive: true, force: true }); return { L, dong: (p.stderr || p.stdout || "").trim().split("\n").slice(-2).join(" ") };
}
const goc0 = new Map(), KQ = []; let sai = 0;
for (const [ten, tep, tu, thanh, chuong, buoc, tang, cho] of LOI_CAI) {
  if (tang === D && !CO_TD) continue;
  const khoa = [chuong, buoc, tang].join(); if (!goc0.has(khoa)) goc0.set(khoa, thu(GOC, chuong, buoc, tang).L);
  const tam = fs.mkdtempSync(path.join(os.tmpdir(), "ban-sao-")); fs.cpSync(GOC, tam, { recursive: true, filter: f => !/[\\/](\.git|tests|node_modules)$/.test(f) });
  let kq, vi = "", caiDuoc = true;
  for (const [t, x, y] of Array.isArray(tep) ? tep : [[tep, tu, thanh]]) { const f = path.join(tam, t), s = fs.readFileSync(f, "utf8"), m = s.replace(x, () => y); if (m === s) caiDuoc = false; else fs.writeFileSync(f, m); }
  if (!caiDuoc) { kq = "KHÔNG CÀI ĐƯỢC"; vi = "không tìm thấy đoạn mã cần đổi"; }
  else {
    const A = goc0.get(khoa), B = thu(tam, chuong, buoc, tang);
    if (!A || !B.L) { kq = "KHÔNG CHẠY"; vi = B.dong.slice(0, 160); }
    else { const them = Object.keys(B.L).filter(x => B.L[x].so > (A[x]?.so || 0)), dung = them.filter(x => cho.includes(x)); kq = dung.length ? "ĐỎ" : them.length ? "ĐỎ (loại khác)" : "LỌT"; const x = dung[0] || them[0]; vi = x ? `${them.join(", ")}: ${B.L[x].vd.slice(0, 120)}` : ""; }
  }
  fs.rmSync(tam, { recursive: true, force: true });
  if (!kq.startsWith("ĐỎ")) sai++; KQ.push({ ten, chuong, buoc, tang, kq, vi }); console.log(`${String(KQ.length).padStart(2)}. ${kq.padEnd(6)} ${ten} [chương ${chuong}${buoc ? ", bước " + buoc : ""}] ${vi}`);
}
console.log(`\nBắt được ${KQ.length - sai}/${KQ.length} lỗi cài thử.`); fs.mkdirSync(path.join(DAY, "ket-qua"), { recursive: true }); fs.writeFileSync(path.join(DAY, "ket-qua", "cai-loi.json"), JSON.stringify(KQ, null, 1)); process.exitCode = sai ? 1 : 0;
