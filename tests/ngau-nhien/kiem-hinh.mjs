/* Mục 2.3e: hình có khớp số không. Đo trên toạ độ SVG đã nhân hết transform, không đọc mã vẽ.
   Toạ độ web làm tròn 0,1 đơn vị nên sai lệch cho phép là vài phần mười đơn vị hoặc nửa độ. */
import { docSvg, tamCung } from "./svg-nho.mjs";

const PI = Math.PI, DO = 180 / PI;
const cach = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), huong = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]) * DO;
const lechGoc = (a, b) => { const d = ((a - b) % 360 + 540) % 360 - 180; return d; };          // về −180…180
const net = (E, mau, rong) => E.filter(e => e.d && (mau === null || e.ke.stroke === mau) && (rong === undefined || Math.abs(parseFloat(e.ke["stroke-width"]) - rong) < 1e-6));
const mt = (E, id) => E.filter(e => e.d && (e.a["marker-end"] || "").includes(id));
const veLai = (web, n, b, v, t) => docSvg(web.MP[n].chay({ ...v }, b, t, true).svg);
const TAM = "#2b3442";                                       // màu nét chính
const thanh = E => net(E, null, 3.4).filter(e => !e.a["marker-end"]);     // các khâu: nét 3,4
const dai = E => thanh(E).flatMap(e => e.d.slice(1).map((s, i) => cach(e.d[i].p, s.p)));
const T8 = [.35, .8, 1.3, 1.9, 2.6, 3.4, 4.3];

const H = {};

/* Cơ cấu: chiều dài mọi khâu không đổi khi chạy một vòng */
function khauKhongDoi(web, n, b, v, E, L, bo = () => false) {
  const d0 = dai(E); if (!d0.length) return;
  for (const t of T8) {
    const d = dai(veLai(web, n, b, v, t)); if (d.length !== d0.length) return void L.push(`số khâu vẽ ra thay đổi khi chạy (t = ${t})`);
    const i = d.findIndex((x, k) => !bo(k) && Math.abs(x - d0[k]) > .35); if (i >= 0) return void L.push(`khâu thứ ${i + 1} dài ${d0[i].toFixed(1)} rồi thành ${d[i].toFixed(1)} khi chạy (t = ${t})`);
  }
}
H[1] = (web, b, v, kq, q, E, L, tuy) => {
  if (b === 3) {
    const noi = !/không lắp được/.test(kq.loi || ""), k = net(E, "#D97706", 3.4), g = net(E, "#6366F1", 3.4);
    k.forEach(e => { if (Math.abs(cach(e.d[0].p, e.d[1].p) - 66) > .3) L.push("khâu dẫn vẽ không đủ 66 đơn vị"); });
    if (noi && g[0]) g[0].d.slice(1).forEach((s, i) => { if (Math.abs(cach(g[0].d[i].p, s.p) - 126) > .3) L.push("khâu 2 hoặc 3 vẽ không đủ 126 đơn vị"); });
  }
  // bước 5: con trượt chạy trên khâu (cam), bước 6: tương tự; chỉ xét các thanh nối hai khớp cố định trên khâu
  if (tuy.dong && b === 2) khauKhongDoi(web, 1, b, v, E, L);
};
H[2] = (web, b, v, kq, q, E, L, tuy) => {
  const f = v.a, cam = net(E, "#D97706").filter(e => [3.4, 5].includes(+e.ke["stroke-width"]))[0], xanh = net(E, "#6366F1", 3.4)[0];
  if (!cam) return void L.push("không thấy tay quay AB");
  const A = cam.d[0].p, B = cam.d[1].p, r = cach(A, B);
  if (b && Math.abs(lechGoc(-huong(A, B), f)) > .8) L.push(`tay quay vẽ ở góc ${(-huong(A, B)).toFixed(1)}°, số liệu là ${f}°`);
  if (xanh) {
    const C = xanh.d[1].p, l = cach(xanh.d[0].p, C);
    if (Math.abs(l / r - v.l / v.r) > .02 * v.l / v.r) L.push(`tỉ lệ BC : AB trên hình ${(l / r).toFixed(3)}, số liệu ${(v.l / v.r).toFixed(3)}`);
    if (Math.abs(C[1] - A[1]) > .3) L.push("C không nằm trên phương trượt qua A");
  }
  if (tuy.dong && b !== 4) khauKhongDoi(web, 2, b, v, E, L);
  if (b === 4) { // culit: B phải nằm trên khâu 3
    const c = net(E, "#2563EB", 3.4)[0], [P, Q] = [c.d[0].p, c.d[1].p]; const x = Math.abs((Q[0] - P[0]) * (B[1] - P[1]) - (Q[1] - P[1]) * (B[0] - P[0])) / cach(P, Q); if (x > .4) L.push("con trượt không nằm trên culit");
  }
  // hoạ đồ: ba véctơ khép kín, tỉ lệ đúng trị số
  const hv = b === 2 || b === 3 ? net(E, "#047857").filter(e => [2.2, 3.2].includes(+e.ke["stroke-width"]) || (e.ke["stroke-width"] === "2.4" && e.d[1].k === "L")) : [];
  if (b === 2 || b === 3) {
    const [vb, , vc] = hv, R = q.ky; if (!vb || !vc) return;
    const pb = cach(vb.d[0].p, vb.d[1].p), pc = cach(vc.d[0].p, vc.d[1].p), dung = R.v_C / R.v_B;
    if (pb > 5 && Math.abs(pc / pb - dung) > .012) L.push(`hoạ đồ vận tốc: pc/pb = ${(pc / pb).toFixed(3)}, v_C/v_B = ${dung.toFixed(3)}`);
    if (Math.abs(Math.abs(lechGoc(huong(vb.d[0].p, vb.d[1].p), huong(A, B))) - 90) > 1) L.push("véctơ v_B không vuông góc với AB");
  }
};
/* Hệ bánh răng: vạch trắng trên từng bánh quay đúng tỉ số và đúng chiều */
H[3] = (web, b, v, kq, q, E, L, tuy) => {
  if (!tuy.dong || b > 3) return;
  const vach = X => net(X, "#fff", 3).map(e => huong(e.d[0].p, e.d[1].p)), a = vach(E), t = .02, c = vach(veLai(web, 3, b, v, t));
  const n2 = b === 1 ? v.n / q.ky.i_12 : -v.n * v.z1 / v.z2, n = b === 1 && v.k ? [n2, v.n] : b < 2 ? [v.n, n2] : b === 2 ? [v.n, n2, v.n / q.ky.i_13, n2] : v.o ? [v.n - v.c, q.ky.n_2 - v.c] : [v.n, q.ky.n_2];
  n.forEach((x, i) => { const d = lechGoc(c[i], a[i]), dung = x * t * .05 * DO; if (Math.abs(d - dung) > .9 + .04 * Math.abs(dung)) L.push(`bánh vẽ thứ ${i + 1} quay ${d.toFixed(1)}°, theo số vòng quay phải là ${dung.toFixed(1)}°`); });
};
/* Đai: đường tâm dây tiếp xúc hai bánh */
H[8] = (web, b, v, kq, q, E, L) => {
  const day = net(E, "#fff", 2)[0]; if (!day) return void L.push("không thấy đường tâm dây đai");
  const [p1, p2, p3, p4] = day.d.map(s => s.p), O = E.filter(e => e.ten === "circle").map(e => e.p).filter((p, i, D) => D.findIndex(x => cach(x, p) < .1) === i).sort((a, c) => a[0] - c[0]), [O1, O2] = [O[0], O.at(-1)];
  const vuong = (O, P, Q) => Math.abs(Math.abs(lechGoc(huong(O, P), huong(P, Q))) - 90), R1 = cach(O1, p1), R2 = cach(O2, p2), cho = r => .35 + .1 / r * DO;   // toạ độ làm tròn 0,1
  const chung = q.ky.S_2 <= 0;                                 // nhánh chùng mất căng thì vẽ võng, không xét tiếp xúc
  if ((!chung && (vuong(O1, p1, p2) > cho(R1) || vuong(O2, p2, p1) > cho(R2))) || vuong(O2, p3, p4) > cho(R2) || vuong(O1, p4, p3) > cho(R1)) L.push("nhánh đai không tiếp xúc với bánh");
  if (Math.abs(R1 - cach(O1, p4)) > .3 || Math.abs(R2 - cach(O2, p3)) > .3) L.push("hai nhánh đai không đối xứng quanh bánh");
  const k = cach(O1, O2) / v.A; if (Math.abs(2 * R1 - v.D1 * k) > .4 || Math.abs(2 * R2 - v.D2 * k) > .4) L.push(`bánh vẽ ${(2 * R1 / k).toFixed(0)} và ${(2 * R2 / k).toFixed(0)} mm, số liệu ${v.D1} và ${v.D2} mm`);
};
/* Trục vít */
H[10] = (web, b, v, kq, q, E, L) => {
  if (b === 3) {
    const v1 = mt(E, "dan")[0]?.d, v2 = mt(E, "bd")[0]?.d, vt = mt(E, "vt").find(e => e.d[1].k === "L")?.d; if (!v1 || !v2 || !vt) return void L.push("thiếu véctơ vận tốc");
    const V = d => [d[1].p[0] - d[0].p[0], d[1].p[1] - d[0].p[1]], a = V(v1), c = V(v2), t = V(vt);
    if (Math.hypot(a[0] - c[0] - t[0], a[1] - c[1] - t[1]) > .4) L.push("v_t trên hình không bằng v₁ − v₂");
    const g = Math.abs(lechGoc(huong([0, 0], a), huong([0, 0], t))); if (Math.abs(g - q.ky["\\lambda"]) > .7) L.push(`v_t nghiêng ${g.toFixed(1)}° so với v₁, góc nâng ren λ = ${q.ky["\\lambda"].toFixed(1)}°`);
  }
  if (b === 5) {
    const { fVit, fBanh, thuan } = q.chieu, ngang = (id, y) => mt(E, id).filter(e => e.d[1].k === "L" && Math.abs(e.d[1].p[1] - e.d[0].p[1]) < .1)[0]?.d, a = ngang("luc"), p = ngang("phan");
    if (!a || !p) return void L.push("thiếu mũi tên P_a1 hoặc P₂");
    const da = Math.sign(a[1].p[0] - a[0].p[0]), dp = Math.sign(p[1].p[0] - p[0].p[0]);
    if (da !== fVit) L.push(`P_a1 vẽ ${da > 0 ? "sang phải" : "sang trái"}, phải là ${fVit > 0 ? "sang phải" : "sang trái"}`);
    if (dp !== fBanh || dp === da) L.push("P₂ trên hình không ngược chiều P_a1");
    const cung = mt(E, "vt").find(e => e.d[1].k === "A"); if (cung && (cung.d[1].quet === 1) !== thuan) L.push(`mũi tên n₂ phải ${thuan ? "cùng" : "ngược"} chiều kim đồng hồ`);
    const n1 = mt(E, "vt").find(e => e.d[1].k === "Q"); if (n1 && (n1.d[1].p[1] > n1.d[0].p[1]) !== !!v.q) L.push("mũi tên n₁ không khớp chiều quay đã chọn");
    // ren phải nhìn từ trước: vạch ren đi từ trên trái xuống dưới phải
    const ren = net(E, "#334155", 1.8).filter(e => e.d.length === 2 && Math.abs(Math.abs(e.d[1].p[1] - e.d[0].p[1]) - 26) < .5)[0]?.d; if (ren && Math.sign((ren[1].p[0] - ren[0].p[0]) * (ren[1].p[1] - ren[0].p[1])) !== (v.tay ? 1 : -1)) L.push("chiều nghiêng của ren không khớp ren phải, ren trái");
    const dau = E.filter(e => e.ten === "circle" && Math.abs(e.r - 8) < .01 && /C62828|0369A1/.test(e.ke.stroke)), cham = c => E.some(e => e.ten === "circle" && Math.abs(e.r - 2.6) < .01 && cach(e.p, c.p) < .1);
    if (dau.length === 2 && cham(dau[0]) === cham(dau[1])) L.push("P₁ và P_a2 phải ngược chiều nhau (một ra phía trước, một vào trong)");
  }
};
/* Xích: con lăn nằm trên hai vòng chia và hai tiếp tuyến chung; hai đĩa quay cùng chiều */
H[11] = (web, b, v, kq, q, E, L, tuy) => {
  if (b < 2 || b === 2 || b === 3) {
    const lan = X => X.filter(e => e.ten === "circle" && e.ke.fill === "#6d7c93").map(e => e.p), P = lan(E); if (P.length < 6 || P.length !== (b === 3 ? P.length : P.length)) return;
    const trucs = E.filter(e => e.ten === "circle" && e.ke.fill === "#fff" && e.ke.stroke === TAM).slice(0, 2).map(e => e.p); if (trucs.length < 2) return;
    const [O1, O2] = trucs, R1 = Math.min(...P.map(p => cach(p, O1))), R2 = Math.min(...P.map(p => cach(p, O2))), C = cach(O1, O2), s = (R2 - R1) / C, k = Math.sqrt(1 - s * s);
    // khoảng cách tới đường xích lý thuyết: hai cung và hai tiếp tuyến chung ngoài
    const lech = P.map(([x, y]) => { const ux = (x - O1[0]) / 1, uy = Math.abs(y - O1[1]); const n = -s * ux + k * uy, doc = k * ux + s * uy; return doc < 0 ? cach([x, y], O1) - R1 : doc > C * k ? cach([x, y], O2) - R2 : n - R1; });
    const xa = Math.max(...lech.map(Math.abs)); if (xa > .6) L.push(`có con lăn lệch ${xa.toFixed(1)} đơn vị khỏi đường xích tiếp xúc hai đĩa`);
    const buoc = P.map((p, i) => cach(p, P[(i + 1) % P.length])), tb = buoc.reduce((a, c) => a + c) / buoc.length; if (Math.max(...buoc) - Math.min(...buoc) > .05 * tb + .45) L.push("bước xích trên hình không đều");
    if (Math.abs(R1 / R2 - Math.sin(PI / v.z2) / Math.sin(PI / v.z1)) > .02) L.push("tỉ lệ hai đĩa xích không khớp Z₁, Z₂");
    if (tuy.dong) { // quay cùng chiều: đỉnh đầu tiên của đường viền hai đĩa
      const dia = X => net(X, null, 1.3).filter(e => /fbe2c0|d5e3fb/.test(e.ke.fill)).map((e, i) => huong(trucs[i], e.d[0].p)), t = .02, a = dia(E), X = veLai(web, 11, b, v, t), c = dia(X), g = a.map((x, i) => lechGoc(c[i], x));
      if (Math.abs(g[0]) > .3 && Math.sign(g[0]) !== Math.sign(g[1])) L.push("hai đĩa xích quay ngược chiều nhau");
      if (Math.abs(g[0]) > 2 && Math.abs(g[1] / g[0] - v.z1 / v.z2) > .12) L.push(`hai đĩa xích quay tỉ lệ ${(g[1] / g[0]).toFixed(2)}, phải là Z₁/Z₂ = ${(v.z1 / v.z2).toFixed(2)}`);
    }
  }
  if (b === 5) {
    thanhChon(E, String(q.tinh["h.0"] ?? "").replace(".", ","), L);
    const Nt = parseFloat(E.find(e => /^Nt\s/.test(e.chu || ""))?.chu.replace(/^\D+/, "").replace(",", "."));
    for (const e of E.filter(e => e.ten === "rect")) { const c = E.find(t => t.chu !== undefined && t.p[1] > e.y && t.p[1] < e.y + e.h + 2 && t.p[0] > e.x + e.w), x = parseFloat(c?.chu.replace(",", ".")), dat = e.ke.stroke === "#008246"; if (x > 0 && (dat ? x < Nt : x >= Nt)) L.push(`thanh tô ${dat ? "đạt" : "không đạt"} nhưng số in là [N] = ${c.chu}, Nt = ${Nt}`); }
    // Đường N_t: đứng đúng phía của từng thanh, và dừng bên trái các dòng chữ ở cột phải (bề rộng chữ cỡ 14 đo trên trình duyệt: 107 và 87 đơn vị)
    const X = E.find(e => e.ten === "path" && e.d?.length === 2 && e.d[0].p[1] === 28 && e.d[1].p[1] === 228)?.d[0].p[0]; if (X === undefined) return void L.push("không thấy đường N_t trên hình");
    for (const e of E.filter(e => e.ten === "rect" && e.w > 3)) if (e.ke.stroke === "#008246" ? X > e.x + e.w + .15 : X < e.x + e.w - .15) L.push(`đường N_t ở x = ${X} không đúng phía của thanh dài tới ${(e.x + e.w).toFixed(1)}`);
    for (const e of E) { const w = { "chưa có số liệu": 107, "không dùng": 87 }[e.chu]; if (w && X + 1.2 > e.p[0] - w) L.push(`đường N_t (x = ${X}) đi vào chữ "${e.chu}"`); }
  }
};
/* Biểu đồ thanh ngang: thanh tô đậm (#8fd0ab) phải ở đúng hàng của cỡ được chọn; độ dài tỉ lệ với số ghi bên phải */
function thanhChon(E, ten, L) {
  const cot = E.filter(e => e.ten === "rect"), dam = cot.filter(e => e.ke.fill === "#8fd0ab"), hang = e => E.filter(t => t.chu !== undefined && t.p[1] > e.y && t.p[1] < e.y + e.h + 2);
  if (!ten) { if (dam.length) L.push("tô đậm một cỡ dù không cỡ nào đạt"); return; }
  if (dam.length !== 1) return void L.push(`phải tô đậm đúng một cỡ, đang tô ${dam.length}`);
  const t = hang(dam[0]).filter(t => t.p[0] < dam[0].x)[0]; if (t?.chu !== ten) L.push(`tô đậm cỡ ${t?.chu}, cỡ được chọn là ${ten}`);
  // mỗi thanh cho một khoảng tỉ lệ (số ghi đã làm tròn); các khoảng phải có phần chung
  const kh = cot.map(e => { const c = hang(e).find(t => t.p[0] > e.x + e.w)?.chu.replace(/\s/g, "").replace(",", "."), x = parseFloat(c), n = .55 * 10 ** -((c || "").split(".")[1] || "").length; return [e.w, x, n]; }).filter(x => x[1] > 0 && x[0] > 10).map(([w, x, n]) => [(w - .1) / (x + n), (w + .1) / (x - n)]);
  if (kh.length > 1 && Math.max(...kh.map(x => x[0])) > Math.min(...kh.map(x => x[1])) * 1.005) L.push("độ dài các thanh không tỉ lệ với trị số ghi bên phải");
}
/* Trục */
H[12] = (web, b, v, kq, q, E, L, tuy) => {
  if (b === 2) {
    const luc = mt(E, "luc").map(e => e.d), pl = mt(E, "phan").map(e => e.d); if (luc.length !== 2 || pl.length !== 4) return void L.push(`phải có 2 tải và 4 phản lực, hình có ${luc.length} và ${pl.length}`);
    luc.forEach((d, i) => { const s = Math.sign(d[1].p[1] - d[0].p[1]), X = pl.slice(2 * i, 2 * i + 2); if (X.some(p => Math.sign(p[1].p[1] - p[0].p[1]) !== -s)) L.push(`phản lực không ngược chiều tải (${i ? "nhìn từ trên" : "nhìn ngang"})`);
      const [xa, xc] = X.map(p => p[0].p[0]), tl = (d[0].p[0] - xa) / (xc - xa); if (Math.abs(tl - v.a / (v.a + v.b)) > .01) L.push("vị trí lực trên hình không đúng tỉ lệ AB : BC"); });
    const so = t => { const m = E.find(e => e.chu?.split(/\s/)[0] === t); return m ? parseFloat(m.chu.replace(/^\S+\s*[≈=]\s*/, "").replace(/[\u202f\s]/g, "").replace(",", ".")) : NaN; };
    for (const [a, c, p] of [["YA", "YC", "Pr"], ["XA", "XC", "P"]]) { const s = so(a) + so(c) - so(p); if (!(Math.abs(s) <= 1.5)) L.push(`${a} + ${c} ghi trên hình lệch tải ${p} ${s} N`); }
  }
  if (b === 3) {
    const bd = E.filter(e => e.d && /^rgba/.test(e.ke.fill)), xs = net(E, "#b8c2d2").map(e => e.d[0].p[0]), [xA, xB, xC] = xs; if (bd.length !== 3) return void L.push("phải có ba biểu đồ Mx, My, Mz");
    const [mx, my] = bd.slice(0, 2).map((e, i) => { const y0 = e.d[0].p[1], o = x => e.d.filter(s => Math.abs(s.p[0] - x) < .15).map(s => s.p[1] - y0), hA = Math.max(...o(xA).map(Math.abs)), hC = Math.max(...o(xC).map(Math.abs)); if (hA > .15 || hC > .15) L.push(`biểu đồ ${i ? "My" : "Mx"} không bằng 0 ở gối`); return Math.max(...o(xB).map(Math.abs)); });
    if (Math.min(mx, my) > 6.5 && Math.abs(mx / my - q.ky.M_x / q.ky.M_y) > .02) L.push(`tung độ Mx : My trên hình ${(mx / my).toFixed(3)}, theo số ${(q.ky.M_x / q.ky.M_y).toFixed(3)}`);
    const mz = bd[2].d.filter(s => Math.abs(s.p[1] - bd[2].d[0].p[1]) > 5).map(s => s.p[0]); if (Math.abs(Math.min(...mz) - xB) > .2 || Math.abs(Math.max(...mz) - xs[3]) > .2) L.push("biểu đồ Mz phải kéo từ B đến D");
  }
  if (b === 5 && v.ks === 2 && tuy.dong) for (const t of [0, .5, 1.1, 1.9, 2.7]) {
    const X = t ? veLai(web, 12, b, v, t) : E, O = X.filter(e => e.ten === "circle").sort((a, c) => c.r - a.r)[0], r = X.find(e => e.goc && e.ke.fill === "#fff"), c = X.find(e => e.ten === "circle" && Math.abs(e.r - 7) < .01); if (!r || !c) { L.push("không thấy rãnh then hoặc dấu quay"); break; }
    const G = [0, 1].map(k => r.goc.reduce((s, g) => s + g[k], 0) / 4), d = Math.abs(lechGoc(huong(O.p, G), huong(O.p, c.p))); if (d > 1.5) { L.push(`rãnh then lệch ${d.toFixed(0)}° so với trục khi quay (t = ${t})`); break; }
  }
};
/* Ổ trục */
H[13] = (web, b, v, kq, q, E, L, tuy) => {
  if (b === 0 && !v.k) {
    const C = E.filter(e => e.ten === "circle"), lot = C.find(e => e.ke.fill === "#f6c65b"), truc = C.find(e => /thep/.test(e.ke.fill)), tim = X => net(X, "#6d7c93", 3)[0]?.d, a = tim(E), c = tim(veLai(web, 13, b, v, .02));
    const quay = Math.sign(lechGoc(huong(c[0].p, c[1].p), huong(a[0].p, a[1].p))) || 1;          // +1: cùng chiều kim đồng hồ (trục y hướng xuống)
    const khe = huong(lot.p, truc.p), sau = lechGoc(khe, 90) * quay;                                // góc của khe hẹp nhất kể từ điểm thấp nhất, theo chiều quay
    const ap = E.find(e => e.d && /^rgba\(205/.test(e.ke.fill));
    if (lot.r - truc.r - cach(lot.p, truc.p) < -.2) L.push("trục đè ra ngoài lót ổ");
    if (ap) {
      if (!(sau > 2 && sau < 90)) L.push(`khe hẹp nhất phải ở sau điểm thấp nhất theo chiều quay, hình vẽ ở ${sau.toFixed(0)}°`);
      const n = ap.d.length >> 1, ngoai = ap.d.slice(0, n).map(s => [lechGoc(huong(lot.p, s.p), khe) * quay, cach(s.p, lot.p) - lot.r - 4]), tong = ngoai.reduce((s, x) => s + Math.max(0, x[1]), 0), truoc = ngoai.filter(x => x[0] < 2).reduce((s, x) => s + Math.max(0, x[1]), 0), dinh = ngoai.reduce((m, x) => x[1] > m[1] ? x : m);
      if (dinh[0] > 0) L.push("áp suất lớn nhất nằm sau khe hẹp nhất"); if (tong > 0 && truoc / tong < .75) L.push(`chỉ ${(100 * truoc / tong).toFixed(0)}% áp suất nằm ở đoạn khe hẹp dần`);
    }
  }
  if (b === 0 && v.k && tuy.dong) {
    const g = X => { const O = X.filter(e => e.ten === "circle").sort((a, c) => c.r - a.r)[0].p, V = net(X, "#005ac8", 4)[0].d, l = X.find(e => e.ten === "circle" && e.ke.fill === "#ffd9e6"), k = net(X, "#b8436e", 2)[0].d; return { truc: huong(V[0].p, V[1].p), cach: huong(O, l.p), lan: huong(k[1].p, k[0].p) }; }, t = .02, a = g(E), c = g(veLai(web, 13, 0, v, t)), d = k => lechGoc(c[k], a[k]);
    if (d("truc") > 2) { if (!(d("cach") > 0 && d("cach") < d("truc"))) L.push("vòng cách phải quay cùng chiều và chậm hơn trục"); if (!(d("lan") < 0)) L.push("con lăn phải tự quay ngược chiều trục"); }
  }
  if (b === 5) {
    thanhChon(E, q.tinh["chon.0"] ?? "", L);
    const C = E.filter(e => e.ten === "rect"), k = C[0].w / (BO_KN(E, C[0]) || 1), vach = net(E, "#005ac8", 2.4)[0], x = (vach.d[0].p[0] - C[0].x) / k; if (Math.abs(x - q.ky["C_tt"] / 1000) > .02 * x + .1) L.push(`vạch C_tt đặt ở ${x.toFixed(1)} kN, phải là ${(q.ky["C_tt"] / 1000).toFixed(1)}`);
  }
};
const BO_KN = (E, r) => parseFloat(E.find(t => t.chu !== undefined && t.p[1] > r.y && t.p[1] < r.y + r.h && t.p[0] > r.x + r.w)?.chu.replace(",", "."));

export function kiemHinh(web, chuong, buoc, v, kq, q, tuy = {}) {
  if (!H[chuong]) return [];
  const L = []; try { H[chuong](web, buoc, v, kq, q, docSvg(kq.svg), L, tuy); } catch (e) { L.push("không đo được hình: " + e.message); }
  return L;
}
