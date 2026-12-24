/* Tầng trình duyệt (mục 2.5, phiên kéo thả 2.1, chèn mã 2.4). Mở trang thật bằng Playwright ở bốn cỡ màn hình.
   Bấm đúng nút, kéo đúng thanh như sinh viên; phần đo nằm trong do-trang.browser.js. */
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { napWeb } from "./nap-web.mjs";
import { sinhDe, phienKeo, soToHop, macDinh, loiLuoi, thaoTacTu, lamTheo } from "./sinh-de.mjs";
import { laNgoaiLe, NGOAI_LE } from "./ngoai-le.mjs";

const DAY = path.dirname(fileURLToPath(import.meta.url));
export const CO = [[320, 568, 1], [390, 844, 1], [768, 1024, 2], [1366, 768, 0]];       // 1: điện thoại, 2: máy tính bảng (chạm, không giả lập di động), 0: máy tính
const KIEU = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".woff2": "font/woff2", ".woff": "font/woff", ".ttf": "font/ttf", ".glb": "model/gltf-binary" };
export const mayChu = goc => new Promise(ok => { const s = http.createServer((q, r) => { let f = path.normalize(path.join(goc, decodeURIComponent(new URL(q.url, "http://x").pathname))); if (!f.startsWith(goc)) { r.writeHead(403); return r.end(); } if (f.endsWith(path.sep)) f += "index.html"; fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { "content-type": KIEU[path.extname(f)] || "application/octet-stream", "cache-control": "max-age=600" }); r.end(d); }); }).listen(0, "127.0.0.1", () => ok(s)); });
const HOI_QUY = JSON.parse(fs.readFileSync(path.join(DAY, "seed-hoi-quy.json"), "utf8")).ca;
const chuSo = ct => ct.join(" ").replace(/\D/g, "");

export async function tangTrinhDuyet(goc, o) {
  let chromium; try { ({ chromium } = await import("playwright")); } catch { return null; }
  let td; try { td = await chromium.launch({ channel: process.env.TRINH_DUYET || undefined }); } catch (e) { console.error("Không mở được trình duyệt: " + e.message.split("\n")[0]); return null; }
  const web = napWeb(goc), may = await mayChu(goc), url = `http://127.0.0.1:${may.address().port}/index.html`, t0 = performance.now(), anhDir = path.join(o.ra, "anh"); fs.mkdirSync(anhDir, { recursive: true });
  const cos = CO.filter(c => !o.co || `${c[0]}x${c[1]}` === o.co), viec = [], KQ = { ca: 0, loi: [], loai: {}, co: cos.map(c => `${c[0]}×${c[1]}`), dem: { nhan: 0, phien: 0, tab: 0, khoi: 0, go: 0, hoatHinh: 0 }, ngoaiLe: {}, nhoNhat: {} }, daAnh = new Set();
  const so = o.seed !== undefined ? 1 : o.soTrinhDuyet || o.so;
  for (let n = 1; n <= 14; n++) if (!o.chuong || o.chuong === n) for (const co of cos) viec.push({ n, co });
  // Việc nặng làm trước để các luồng xong gần cùng lúc; --phan 2/4 chỉ làm một phần tư số việc
  const [ph, tong] = String(o.phan || "1/1").split(/[/-]/).map(Number), cuaToi = viec.filter((_, i) => i % (tong || 1) === ph - 1);

  const ghi = async (trang, l, c) => {
    const ng = laNgoaiLe(l); if (ng) { const k = NGOAI_LE.indexOf(ng); KQ.ngoaiLe[k] = (KQ.ngoaiLe[k] || 0) + 1; return; }
    const M = KQ.loai[l.loai] ??= { muc: "", ten: l.loai, so: 0, ca: 0, o: {}, dau: null }, khoa = `${l.chuong}.${l.buoc ?? l.tab}`; M.so++; M.o[khoa] = (M.o[khoa] || 0) + 1; M._ca ??= new Set(); M._ca.add(`${khoa}|${l.seed}|${l.coManHinh}`); M.ca = M._ca.size; M.dau ??= l;
    if (M.o[khoa] <= 40) KQ.loi.push(l);
    if (!daAnh.has(l.loai) && trang) { // ảnh lỗi đầu tiên của mỗi loại
      daAnh.add(l.loai); const ten = `${l.loai}-c${l.chuong}-${l.buoc ? "b" + l.buoc : l.tab}-${l.coManHinh.replace("×", "x")}-seed${l.seed}.png`;
      try { if (c) await trang.evaluate(([c, o]) => window.__DO.mot(c, o), [c, {}]); const h = c ? await trang.evaluateHandle(() => window.__DO.vung().sim) : null; if (h) await h.asElement().screenshot({ path: path.join(anhDir, ten) }); else await trang.screenshot({ path: path.join(anhDir, ten) }); l.anh = "anh/" + ten; M.anh = l.anh; } catch (e) { l.anhHong = e.message.slice(0, 100); }
    }
  };

  async function mot({ n, co: [w, h, kieu] }) {
    const ctx = await td.newContext({ viewport: { width: w, height: h }, isMobile: kieu === 1, hasTouch: kieu > 0, deviceScaleFactor: kieu ? 2 : 1, reducedMotion: "reduce", locale: "vi-VN" });
    await ctx.addInitScript({ path: path.join(DAY, "do-trang.browser.js") }); await ctx.addInitScript(r => { window.__RONG = r; }, w);
    const trang = await ctx.newPage(), coT = `${w}×${h}`, mp = web.MP[n], ma = n === 8 ? "dai" : "c" + n; let cho = [];
    trang.on("pageerror", e => cho.push("lỗi JavaScript: " + e.message.slice(0, 160))); trang.on("console", m => { if (m.type() === "error" && !/favicon/.test(m.text() + (m.location()?.url || ""))) cho.push("console: " + m.text().slice(0, 160)); });
    const mo = async (duoi = "") => { await trang.goto(url + "#" + ma + duoi); await trang.reload(); await trang.waitForFunction(() => { const v = window.__DO.vung(); return v.live && v.live.children.length && v.mp.querySelector("svg"); }, null, { timeout: 20000 }); await trang.evaluate(() => document.fonts.ready); };
    const xaJs = async (them) => { for (const m of cho.splice(0)) await ghi(trang, { chuong: n, coManHinh: coT, loai: "js", chiTiet: m, ...them }); };
    await mo();
    for (let b = 0; b < mp.buoc.length; b++) {
      if (o.buoc && o.buoc !== b + 1) continue;
      // Tầng này lấy seed riêng theo bước và cỡ để bốn cỡ không lặp lại cùng số liệu; ca đầu luôn là số ban đầu
      const N = soToHop(mp, b), ds = [], goc0 = o.seed ?? (o.seedDau || 0) + 1000 * w; const seeds = o.seed !== undefined ? [o.seed] : Array.from({ length: Math.min(so, Math.max(N, 1)) }, (_, i) => N <= so ? i : goc0 + i);
      for (const s of seeds) { const de = sinhDe(mp, n, b, s), r = mp.chay({ ...de.v }, b, 0, false); ds.push({ chuong: n, buoc: b, seed: s, v: de.v, tt: [{ b: 0 }, { goc: 1 }, ...de.thaoTac], cs: chuSo(r.ct) }); }
      if (o.seed === undefined) { const v = macDinh(mp); mp.chan(v, "", b); const r = mp.chay({ ...v }, b, 0, false); ds.unshift({ chuong: n, buoc: b, seed: "ban đầu", v, tt: [{ b: 0 }, { goc: 1 }, { b }], cs: chuSo(r.ct) }); }
      if (o.seed === undefined) for (const c of HOI_QUY) if (c.chuong === n && c.buoc === b + 1) { const tt = thaoTacTu(mp, b, c.soLieu), v = lamTheo(mp, tt), r = mp.chay({ ...v }, b, 0, false); ds.splice(1, 0, { chuong: n, buoc: b, seed: "hồi quy", v, tt: [{ b: 0 }, { goc: 1 }, ...tt], cs: chuSo(r.ct) }); }   // mọi ca hồi quy, ở mọi cỡ màn hình
      for (let i = 0; i < ds.length; i += 20) {
        const lo = ds.slice(i, i + 20), dong = i === 0 || o.seed !== undefined, R = await trang.evaluate(([d, o]) => window.__DO.loat(d, o), [lo, { dong }]);
        for (let j = 0; j < lo.length; j++) { KQ.ca++; KQ.dem.nhan += R[j].nhan || 0; if (dong) KQ.dem.hoatHinh += 8; if (R[j].nho) { const k = `${n}.${b + 1} ${w}`; KQ.nhoNhat[k] = Math.min(KQ.nhoNhat[k] ?? 99, R[j].nho); } for (const l of R[j].L) await ghi(trang, { chuong: n, buoc: b + 1, seed: lo[j].seed, coManHinh: coT, soLieu: lo[j].v, ...l }, lo[j]); }
        await xaJs({ buoc: b + 1, seed: lo[0].seed + "…" });
      }
    }
    if (o.seed === undefined && !o.buoc) {
      if (n === 8) { const q = await trang.evaluate(() => { window.__DO.vung().steps.children[0].click(); window.__DO.vung().lai.click(); return window.__DO.quay(); }); if (!(q[0] > 0 && q[1] > 0)) await ghi(trang, { chuong: 8, buoc: 1, seed: "ban đầu", coManHinh: coT, loai: "hinh", chiTiet: `hai bánh đai phải cùng quay theo chiều kim đồng hồ, góc quay đo được ${q.map(x => x.toFixed(1)).join(" và ")}` }); }
      // Phiên kéo thả 20 thao tác, có tải lại trang; rồi số lưu hỏng
      for (let i = 0; i < (o.phienKeo ?? 2); i++) {
        const s = (o.seedDau || 0) + w * 10 + i, P = phienKeo(mp, n, s); KQ.dem.phien++;
        await trang.evaluate(k => { for (const x of Object.keys(localStorage)) if (x.startsWith(k)) localStorage.removeItem(x); }, `nlmctm-v1:${ma}:`); await mo();
        let doan = []; const chay = async () => { if (doan.length) await trang.evaluate(d => window.__DO.lamTT(d), doan); doan = []; };
        try { for (const t of P.thaoTac) if (t.tai) { await chay(); await mo(); } else doan.push(t); await chay(); await trang.evaluate(() => window.__DO.vung().steps.children.length);
          const T = await trang.evaluate(() => window.__DO.trang()), lech = Object.keys(P.v).filter(k => T.v?.[k] !== undefined && Math.abs(T.v[k] - P.v[k]) > 1e-9), xau = loiLuoi(mp, { ...macDinh(mp), ...T.v }), keo = T.keo.filter(([k, x]) => T.v && Math.abs(T.v[k] - x) > 1e-9);
          if (T.b !== P.b || lech.length || xau || keo.length) await ghi(trang, { chuong: n, buoc: P.b + 1, seed: s, coManHinh: coT, loai: "phien", chiTiet: `sau 20 thao tác: ${T.b !== P.b ? `đang ở bước ${T.b + 1}, phải là ${P.b + 1}; ` : ""}${lech.map(k => `${k} = ${T.v[k]}, phải là ${P.v[k]}`).join(", ")}${xau ? "; số lưu không hợp lệ " + xau : ""}${keo.length ? "; thanh kéo khác số lưu " + keo.join(" ") : ""}`, soLieu: P.v });
        } catch (e) { await ghi(trang, { chuong: n, buoc: P.b + 1, seed: s, coManHinh: coT, loai: "phien", chiTiet: "phiên kéo thả hỏng: " + e.message.slice(0, 160) }); }
        await xaJs({ buoc: P.b + 1, seed: s });
      }
      await trang.evaluate(([ma, k]) => { const x = {}; k.forEach((t, i) => { x[t] = [1e9, "abc", null, -5, {}][i % 5]; }); localStorage.setItem(`nlmctm-v1:${ma}:so`, JSON.stringify(x)); localStorage.setItem(`nlmctm-v1:${ma}:dang`, "99"); localStorage.setItem(`nlmctm-v1:${ma}:tn`, '{"999":7}'); localStorage.setItem(`nlmctm-v1:${ma}:bai0`, '[1,null,"<b>x</b>"]'); }, [ma, Object.keys(mp.so)]);
      try { await mo(); const T = await trang.evaluate(() => window.__DO.trang()), xau = T.keo.filter(([k, x]) => loiLuoi({ so: { [k]: mp.so[k] } }, { [k]: x })); if (xau.length) await ghi(trang, { chuong: n, buoc: T.b + 1, seed: "số lưu hỏng", coManHinh: coT, loai: "phien", chiTiet: "số lưu hỏng làm thanh kéo sai: " + xau.join(" ") }); } catch (e) { await ghi(trang, { chuong: n, buoc: 1, seed: "số lưu hỏng", coManHinh: coT, loai: "phien", chiTiet: "số lưu hỏng làm trang không mở được: " + e.message.slice(0, 120) }); }
      await xaJs({ buoc: 1, seed: "số lưu hỏng" });
      // Ba tab đọc và chèn mã
      for (const duoi of ["-giao-trinh", "-lam-bai", "-tra-cuu"]) {
        await trang.goto(url + "#" + ma + duoi); await trang.waitForTimeout(60); const r = await trang.evaluate(() => window.__DO.tab()); KQ.dem.tab++; KQ.dem.khoi += r.khoi; KQ.dem.nhan += r.nhan;
        for (const l of r.L) await ghi(trang, { chuong: n, tab: duoi.slice(1), seed: "tĩnh", coManHinh: coT, ...l });
        if (duoi === "-lam-bai") { const x = await trang.evaluate(() => window.__DO.chenMa()); KQ.dem.go += x.n; await trang.waitForTimeout(150); if (await trang.evaluate(() => window.__DO.chenMaSau())) x.L.push({ loai: "chen-ma", chiTiet: "mã trong thẻ img đã chạy" }); for (const l of x.L) await ghi(trang, { chuong: n, tab: "lam-bai", seed: "chèn mã", coManHinh: coT, ...l }); }
        await xaJs({ tab: duoi.slice(1), seed: "tĩnh" });
      }
    }
    await ctx.close(); console.error(`  xong chương ${n} ở ${coT}, ${Math.round((performance.now() - t0) / 1000)} giây`);
  }
  let i = 0; const lam = async () => { while (i < cuaToi.length) { const v = cuaToi[i++]; try { await mot(v); } catch (e) { await ghi(null, { chuong: v.n, buoc: 0, seed: "?", coManHinh: `${v.co[0]}×${v.co[1]}`, loai: "js", chiTiet: "bộ dò dừng giữa chừng: " + e.message.slice(0, 300) }); } } };
  await Promise.all(Array.from({ length: Math.min(o.luong || 2, cuaToi.length) }, lam));
  await td.close(); may.close(); for (const k in KQ.loai) delete KQ.loai[k]._ca;
  KQ.ngoaiLe = Object.entries(KQ.ngoaiLe).map(([k, so]) => ({ so, ...NGOAI_LE[k], mau: String(NGOAI_LE[k].mau) })); KQ.giay = +((performance.now() - t0) / 1000).toFixed(1);
  return KQ;
}
