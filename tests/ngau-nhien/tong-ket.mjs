/* Gộp kết quả của các máy chạy đêm (mỗi máy một thư mục con có tong-hop*.json, loi*.jsonl, anh/) thành một bản tổng kết.
   node tests/ngau-nhien/tong-ket.mjs <thư mục kết quả> <thư mục nhánh ket-qua-do>
   Ghi: tong-ket.json (cho việc mở Issue), và trong thư mục nhánh: bang.csv, README.md (bảng cộng dồn), dem/<ngày>/ (ảnh, danh sách lỗi). */
import fs from "node:fs";
import path from "node:path";
import { soVN } from "./chay.mjs";

const [vao, nhanh] = process.argv.slice(2).map(x => path.resolve(x)), kho = process.env.GITHUB_REPOSITORY || "", lan = process.env.GITHUB_RUN_ID || "";
const GIU_DEM = 60, GIU_ANH = 14;                                  // số đêm giữ trong README, số đêm giữ ảnh
const tep = (d, re) => fs.readdirSync(d, { recursive: true }).map(String).filter(f => re.test(path.basename(f))).map(f => path.join(d, f)).sort();
const TH = tep(vao, /^tong-hop.*\.json$/).map(f => [JSON.parse(fs.readFileSync(f, "utf8")), f]), loi = tep(vao, /^loi.*\.jsonl$/).flatMap(f => fs.readFileSync(f, "utf8").split("\n").filter(Boolean).map(l => ({ ...JSON.parse(l), _dir: path.dirname(f) })));

const so = { tinh: 0, nhap: 0, trinhDuyet: 0, khongTach: 0, choThay: 0, thieu: [] }, loai = {}, giay = {};
for (const [t] of TH) for (const k in t.tang) {
  const x = t.tang[k]; if (x.khongChay) { so.thieu.push("trình duyệt không mở được"); continue; }
  giay[k] = Math.max(giay[k] || 0, x.giay || 0);
  if (k === "tinh") { so.tinh += x.ca; so.khongTach += x.dem.khongTach; so.choThay += x.choThay.reduce((a, b) => a + b.so, 0); for (const l of x.liet || []) (loai["khong-tach"] ??= { muc: "2.3c", ten: "dòng không tách được", so: 0, o: {} }).so += l.so; }
  if (k === "nhap") so.nhap += x.dung + x.sai + x.rac;
  if (k === "trinh-duyet") so.trinhDuyet += x.ca;
  for (const m in x.loai) { const y = loai[m] ??= { muc: x.loai[m].muc, ten: x.loai[m].ten, so: 0, o: {} }, z = x.loai[m]; y.so += z.ca ?? z.so; for (const o in z.o || {}) y.o[o] = (y.o[o] || 0) + z.o[o]; for (const c of z.cau || []) y.o[c] = (y.o[c] || 0) + 1; }
  if (x.hoiQuy?.loi) loai["hoi-quy"] = { muc: "2.7", ten: "ca hồi quy bị lại", so: x.hoiQuy.loi, o: {} };
}
// Máy nào không nộp kết quả thì ghi rõ, không coi là đạt
const canCo = (process.env.CAN_CO || "").split(",").filter(Boolean), coRoi = new Set(TH.map(([, f]) => path.basename(path.dirname(f)))); for (const c of canCo) if (!coRoi.has(c)) so.thieu.push("không có kết quả của " + c);
const ngay = process.env.NGAY || new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 10), phienBan = TH[0]?.[0].phienBan || "?", seedDau = TH[0]?.[0].thamSo.seedDau ?? 0;

/* Ảnh: lỗi đầu tiên của mỗi loại */
const dir = path.join(nhanh, "dem", ngay); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
for (const k in loai) {
  const ds = loi.filter(l => l.loai === k), co = ds.find(l => l.anh && fs.existsSync(path.join(l._dir, l.anh))); loai[k].mau = ds.slice(0, 5).map(l => ({ o: `${l.chuong}.${l.buoc ?? l.tab ?? l.bai + "/" + l.cau}`, seed: l.seed, co: l.coManHinh || null, chiTiet: String(l.chiTiet).slice(0, 200) }));
  if (co) { const ten = path.basename(co.anh); fs.copyFileSync(path.join(co._dir, co.anh), path.join(dir, ten)); loai[k].anh = `dem/${ngay}/${ten}`; }
}
fs.writeFileSync(path.join(dir, "loi.jsonl"), loi.slice(0, 3000).map(({ _dir, ...l }) => JSON.stringify(l)).join("\n") + (loi.length ? "\n" : ""));
const cacDem = fs.readdirSync(path.join(nhanh, "dem")).filter(d => /^\d{4}-\d\d-\d\d$/.test(d)).sort().reverse(); for (const d of cacDem.slice(GIU_ANH)) fs.rmSync(path.join(nhanh, "dem", d), { recursive: true, force: true });

/* Bảng cộng dồn */
const csv = path.join(nhanh, "bang.csv"), DAU = "ngay,phien_ban,seed_dau,ca_tinh_toan,lan_go,ca_trinh_duyet,loi_2_3,loi_2_4,loi_2_5,khong_tach,cho_thay_quyet,thieu,lan_chay";
const nhom = m => Object.values(loai).filter(x => x.muc.startsWith(m)).reduce((a, x) => a + x.so, 0), dong = [ngay, phienBan, seedDau, so.tinh, so.nhap, so.trinhDuyet, nhom("2.3") + nhom("2.7") + nhom("2.1"), nhom("2.4"), nhom("2.5"), so.khongTach, so.choThay, so.thieu.length, lan];
const cu = fs.existsSync(csv) ? fs.readFileSync(csv, "utf8").trim().split("\n").slice(1).filter(l => l && !l.startsWith(ngay + ",")) : [], B = [...cu, dong.join(",")]; fs.writeFileSync(csv, DAU + "\n" + B.join("\n") + "\n");
const H = B.map(l => l.split(",")), tong = i => H.reduce((a, r) => a + (+r[i] || 0), 0), hop = l => `| ${l.join(" | ")} |`;
const doDem = Object.keys(loai).length > 0 || so.thieu.length > 0;
fs.writeFileSync(path.join(nhanh, "README.md"), `# Kết quả bộ dò ngẫu nhiên chạy đêm

Nhánh này do GitHub Actions ghi, không gộp vào \`main\` và không ảnh hưởng trang của sinh viên. Cách đọc: \`docs/NGAU-NHIEN.md\` ở nhánh \`main\`.

**Cộng dồn ${H.length} đêm:** ${soVN(tong(3))} số liệu tầng tính toán, ${soVN(tong(4))} lần gõ đáp số, ${soVN(tong(5))} số liệu tầng trình duyệt; ${soVN(tong(6))} lỗi khoa học (2.3), ${soVN(tong(7))} lỗi ô nhập (2.4), ${soVN(tong(8))} lỗi hiển thị (2.5).

| Đêm | Bản | Tính toán | Lần gõ | Trình duyệt | Lỗi 2.3 | Lỗi 2.4 | Lỗi 2.5 | Không tách được | Chờ thầy quyết | Máy không nộp kết quả |
|---|---|---|---|---|---|---|---|---|---|---|
${H.slice(-GIU_DEM).reverse().map(r => hop([lan && kho ? `[${r[0]}](https://github.com/${kho}/actions/runs/${r[12]})` : r[0], r[1], ...r.slice(3, 12).map(x => soVN(+x))])).join("\n")}
`);

/* Nội dung Issue */
const goc = kho ? `https://github.com/${kho}` : "", K = Object.keys(loai).sort((a, b) => loai[a].muc.localeCompare(loai[b].muc) || loai[b].so - loai[a].so), sach = s => String(s).replace(/@/g, "@\u200b").replace(/[|\n\r]/g, " ").replace(/</g, "&lt;");
const than = `Đêm ${ngay}, bản ${phienBan}, seed từ ${seedDau}. ${soVN(so.tinh)} số liệu tầng tính toán, ${soVN(so.nhap)} lần gõ, ${soVN(so.trinhDuyet)} số liệu tầng trình duyệt.
${so.thieu.length ? `\n**Chưa đủ kết quả:** ${so.thieu.join("; ")}. Phần thiếu không được coi là đạt.\n` : ""}
| Nhóm | Loại lỗi | Số ca | Chương.bước | Seed ví dụ |
|---|---|---|---|---|
${K.map(k => hop([loai[k].muc, `${k} (${loai[k].ten})`, soVN(loai[k].so), Object.entries(loai[k].o).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([o, n]) => `${o} ×${soVN(n)}`).join(", ") || "", (loai[k].mau || []).slice(0, 3).map(m => `${m.o}: ${m.seed}${m.co ? ` (${m.co})` : ""}`).join("; ")].map(sach))).join("\n")}
${K.filter(k => loai[k].mau?.length).map(k => `\n**${k}:** \`${sach(loai[k].mau[0].chiTiet).replace(/`/g, "'").replace(/&lt;/g, "<")}\`${loai[k].anh ? `\n\n![Ảnh lỗi đầu tiên loại ${k}](${goc}/raw/ket-qua-do/${loai[k].anh})` : ""}`).join("\n")}

Chạy lại một ca: \`node tests/ngau-nhien/chay.mjs --chuong 7 --buoc 5 --seed 1689\` (thay số theo bảng). [Lần chạy này](${goc}/actions/runs/${lan}) · [Bảng cộng dồn và danh sách lỗi](${goc}/tree/ket-qua-do).`;
fs.writeFileSync(path.join(vao, "tong-ket.json"), JSON.stringify({ do: doDem, ngay, tieuDe: "Bộ dò ngẫu nhiên: đêm có lỗi", than, loai, so, giay }, null, 1));
console.log(than); console.log("\nThời gian máy chậm nhất mỗi tầng:", JSON.stringify(giay)); console.log(doDem ? "ĐỎ" : "XANH");
