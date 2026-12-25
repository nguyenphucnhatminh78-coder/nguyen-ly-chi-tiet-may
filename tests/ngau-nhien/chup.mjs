/* Chụp ảnh một bước hay một hình để xem bằng mắt (không kiểm tra gì).
   node tests/ngau-nhien/chup.mjs 12.6@390x844:5 7.5@320x568 9.giao-trinh@320x568#3
   chương.bước@cỡ:seed (không ghi seed: số ban đầu); chương.tab@cỡ#thứ tự hình (không ghi: chụp cả màn hình đầu). Ảnh ở ket-qua/xem/. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { napWeb } from "./nap-web.mjs";
import { sinhDe } from "./sinh-de.mjs";
import { mayChu, CO } from "./trinh-duyet.mjs";

const DAY = path.dirname(fileURLToPath(import.meta.url)), a = process.argv.slice(2), i = a.indexOf("--goc"), goc = path.resolve(i >= 0 ? a.splice(i, 2)[1] : path.join(DAY, "../.."));
const ra = path.join(DAY, "ket-qua/xem"); fs.mkdirSync(ra, { recursive: true });
const web = napWeb(goc), may = await mayChu(goc), td = await chromium.launch();
for (const x of a) {
  const m = x.match(/^(\d+)\.(\d|giao-trinh|lam-bai|tra-cuu)@(\d+)x(\d+)(?::(\d+))?(?:#(\d+))?$/); if (!m) { console.error("Không hiểu " + x); process.exitCode = 2; continue; }
  const [, n, b, w, h, seed, hinh] = m, kieu = CO.find(c => c[0] === +w)?.[2] ?? (w < 600 ? 1 : 0);
  const ctx = await td.newContext({ viewport: { width: +w, height: +h }, isMobile: kieu === 1, hasTouch: kieu > 0, deviceScaleFactor: w < 1000 ? 2 : 1, reducedMotion: "reduce", locale: "vi-VN" });
  await ctx.addInitScript({ path: path.join(DAY, "do-trang.browser.js") });
  const t = await ctx.newPage(), tep = path.join(ra, x.replace(/[@:#]/g, "-") + ".jpg"), chup = async e => (e || t).screenshot({ path: tep, type: "jpeg", quality: 70 });
  await t.goto(`http://127.0.0.1:${may.address().port}/index.html#${+n === 8 ? "dai" : "c" + n}${/\d/.test(b) ? "" : "-" + b}`); await t.waitForTimeout(500); await t.evaluate(() => document.fonts.ready);
  if (/\d/.test(b)) {
    const de = seed === undefined ? { thaoTac: [{ b: b - 1 }] } : sinhDe(web.MP[n], +n, b - 1, +seed);
    await t.evaluate(tt => window.__DO.lamTT(tt), [{ b: 0 }, { goc: 1 }, ...de.thaoTac]); await t.waitForTimeout(250);
    await chup(await t.evaluateHandle(() => window.__DO.vung().sim));
  } else if (hinh) { const f = t.locator("section.panel:visible figure").nth(hinh - 1); await f.scrollIntoViewIfNeeded(); await t.waitForTimeout(150); await chup(f); } else await chup();
  console.log(path.relative(process.cwd(), tep)); await ctx.close();
}
await td.close(); may.close();
