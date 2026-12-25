/* Đêm có lỗi: mở một Issue, hoặc cập nhật Issue đang mở (không mở trùng). Đêm sạch: ghi một dòng vào Issue đang mở, không tự đóng.
   node tests/ngau-nhien/bao-issue.mjs <tong-ket.json> [--thu]     (--thu: chỉ in ra, không ghi gì lên GitHub)
   Cần GITHUB_TOKEN có quyền issues: write và GITHUB_REPOSITORY. */
import fs from "node:fs";

const [tep] = process.argv.slice(2), thu = process.argv.includes("--thu"), T = JSON.parse(fs.readFileSync(tep, "utf8")), kho = process.env.GITHUB_REPOSITORY, DAU = "<!-- bo-do-ngau-nhien -->";
const goi = async (duong, method = "GET", body) => { const r = await fetch(`${process.env.GITHUB_API_URL || "https://api.github.com"}/repos/${kho}/${duong}`, { method, headers: { authorization: `Bearer ${process.env.GITHUB_TOKEN}`, accept: "application/vnd.github+json", "x-github-api-version": "2022-11-28" }, body: body && JSON.stringify(body) }); if (!r.ok) throw new Error(`${method} ${duong}: ${r.status} ${(await r.text()).slice(0, 200)}`); return r.json(); };

// Tìm Issue đang mở do bộ dò tạo: nhận ra bằng dòng đánh dấu ẩn, nên đổi tiêu đề cũng không mở trùng
async function dangMo() { for (let p = 1; p < 20; p++) { const ds = await goi(`issues?state=open&per_page=100&page=${p}`), i = ds.find(x => !x.pull_request && (x.body || "").includes(DAU) && x.user?.type === "Bot"); if (i || ds.length < 100) return i; } }

const cu = process.env.GITHUB_TOKEN ? await dangMo() : null, than = `${DAU}\n${T.than}`;
if (!T.do) { if (!cu) console.log("Đêm sạch, không có Issue nào đang mở: không ghi gì."); else if (thu) console.log(`[thử] sẽ ghi vào Issue #${cu.number}: đêm ${T.ngay} không có lỗi`); else { await goi(`issues/${cu.number}/comments`, "POST", { body: `Đêm ${T.ngay}: 0 lỗi. Nếu đã sửa xong thì đóng Issue này.` }); console.log(`Đã ghi đêm sạch vào Issue #${cu.number}`); } }
else if (thu) console.log(`[thử] ${cu ? `sẽ cập nhật Issue #${cu.number}` : "sẽ mở Issue mới"}: ${T.tieuDe}\n\n${than}`);
else if (cu) { // nội dung Issue luôn là đêm mới nhất; mỗi đêm thêm một dòng ghi chú để còn dấu vết
  await goi(`issues/${cu.number}`, "PATCH", { body: than });
  await goi(`issues/${cu.number}/comments`, "POST", { body: `Đêm ${T.ngay}: ${Object.entries(T.loai).map(([k, x]) => `${k} ${x.so} ca`).join(", ") || "thiếu kết quả của một số máy"}.` }); console.log(`Đã cập nhật Issue #${cu.number}`);
} else { const i = await goi("issues", "POST", { title: T.tieuDe, body: than }); console.log(`Đã mở Issue #${i.number}`); }
