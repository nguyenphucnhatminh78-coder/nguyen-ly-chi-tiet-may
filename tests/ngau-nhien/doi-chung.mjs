/* Lời giải đối chứng. Viết riêng theo công thức ở tab Giáo trình (số trong ngoặc là số công thức),
   KHÔNG gọi hàm nào trong js/ và không chép tinh(). Bảng tra chép riêng từ bảng ở tab Giáo trình.

   giai(chuong, buoc, v) trả về:
     tinh  { tên trường của tinh() : trị số đối chứng }         → so với web, sai số tương đối 1e-6
     ky    { ký hiệu LaTeX : trị số }                            → so với số in sau "=" hoặc "≈"
     khac  [ trị số in ra không có ký hiệu đứng trước ]
     trong [ trị số được phép nằm bên trong phép thay số ]
     nhan  [ [mẫu chữ trong hình, [trị số]] ]
     ket   (bối cảnh) => [ lỗi kết luận ]                        → mục 2.3d
   Thanh kéo của web chỉ cho số thứ tự (ví dụ m = 4 là môđun 4 mm); việc đổi số thứ tự ra trị số cũng làm lại ở đây. */

const PI = Math.PI, RAD = PI / 180;
const tg = d => Math.tan(d * RAD), cosd = d => Math.cos(d * RAD);

/* ================= Bảng tra (chép từ tab Giáo trình) ================= */
// Bảng 6.1: [d đến, b, h, t1, t2]
export const BANG_THEN = [[8, 2, 2, 1.2, 1], [10, 3, 3, 1.8, 1.4], [12, 4, 4, 2.5, 1.8], [17, 5, 5, 3, 2.3], [22, 6, 6, 3.5, 2.8], [30, 8, 7, 4, 3.3], [38, 10, 8, 5, 3.3], [44, 12, 8, 5, 3.3], [50, 14, 9, 5.5, 3.8], [58, 16, 10, 6, 4.3], [65, 18, 11, 7, 4.4], [75, 20, 12, 7.5, 4.9], [85, 22, 14, 9, 5.4], [95, 25, 14, 9, 5.4], [110, 28, 16, 10, 6.4]];
// Mục 6.2.3: dãy chiều dài then
export const DAY_THEN = [6, 8, 10, 12, 14, 18, 20, 22, 25, 28, 32, 36, 40, 45, 50, 56, 63, 70, 80, 90, 100, 110, 125, 140, 160, 180, 200];
// Bảng 7.1: [d, d2, d1, p]
export const BANG_REN = [[3.5, 3.11, 2.85, .6], [4, 3.546, 3.242, .7], [4.5, 4.013, 3.688, .75], [5, 4.48, 4.134, .8], [6, 5.35, 4.918, 1], [7, 6.35, 5.918, 1], [8, 7.188, 6.647, 1.25], [9, 8.188, 7.647, 1.25], [10, 9.026, 8.376, 1.5], [11, 10.026, 9.376, 1.5], [12, 10.863, 10.106, 1.75], [14, 12.701, 11.835, 2], [16, 14.701, 13.835, 2], [18, 16.376, 15.294, 2.5], [20, 18.376, 17.294, 2.5], [22, 20.376, 19.294, 2.5], [24, 22.051, 20.752, 3], [27, 25.051, 23.752, 3], [30, 27.727, 26.211, 3.5], [33, 30.727, 29.211, 3.5], [36, 33.402, 31.67, 4]];
// Bảng 9.8, cột ξ = 0
export const BANG_Y = [[16, .338], [17, .357], [20, .392], [25, .429], [30, .451], [40, .476], [50, .490], [60, .499], [80, .511], [100, .517]];
// Bảng 10.1 (các cặp dùng trong mô phỏng)
const BANG_MQ = [[2, 13], [3, 12], [4, 11], [5, 10], [6, 9], [8, 8]];
// Bảng 11.2: công suất cho phép của xích một dãy; null là ô để trống
const COT_XICH = [50, 200, 400, 600, 800, 1000, 1200, 1600];
export const BANG_XICH = [[12.7, 21.2, .2, .7, 1.3, 1.75, 2.15, 2.5, 2.8, 3.3], [12.7, 39.6, .35, 1.3, 2.4, 3.3, 4, 4.7, 5.3, 6.2], [12.7, 50.3, .45, 1.7, 3, 4.1, 5.1, 6, 6.7, 7.9], [15.875, 51.3, .6, 2.1, 3.9, 5.3, 6.5, 7.6, 8.5, 10], [15.875, 67.5, .8, 2.8, 5.1, 7, 8.6, 10, 11.2, 13.2], [19.05, 105.8, 1.45, 5, 8.7, 11.8, 14.1, 16, 17.6, 20.1], [25.4, 179.7, 3.3, 11.4, 19.8, 26.8, 32, 36.1, 39.9, 45.6], [31.75, 262.2, 6.1, 20.1, 33.3, 43.7, 51.3, null, 62.4, null], [38.1, 394.3, 11, 36.3, 60.1, 78.8, 92.6, 103.3, 112.7, null], [44.45, 473, 15.3, 45.5, 73.6, 92, 105.1, null, null, null], [50.8, 646, 23.9, 71.1, 114.8, 143.6, 164.1, null, null, null]];
const BUOC_XICH = [12.7, 15.875, 19.05, 25.4, 31.75, 38.1];
// Bảng 12.1: [σ₋₁]u theo giới hạn bền; mục 12.4: C45 lấy 600, CT5 lấy 500, 40X lấy 800 N/mm², gang xám 400
export const UNG_SUAT_TRUC = [55, 45, 75, 25];
// Mục 12.2: dãy đường kính tiêu chuẩn chỗ lắp bánh răng, bánh đai…
export const DAY_TRUC = [10, 10.5, 11, 11.5, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 24, 25, 26, 28, 30, 32, 34, 36, 38, 40, 42, 45, 48, 50, 52, 55, 60, 63, 65, 70, 80, 85, 95, 100, 105, 110, 120, 125, 130, 140, 150, 160];
// Bảng 12.2: Wx của mặt cắt có một rãnh then
export const BANG_WX = [[28, 1855], [30, 2320], [32, 2730], [35, 3660], [36, 4010], [38, 4660], [40, 5510], [42, 6450], [45, 7800], [48, 9620], [50, 10650], [55, 14150], [60, 18760], [65, 24300], [70, 30200], [75, 37600], [80, 44700], [85, 54300], [90, 65100], [95, 75300], [100, 88700]];
// Bảng 12.4, thép cacbon
export const BANG_EPS = [[15, .95], [20, .92], [30, .88], [40, .86], [50, .81], [70, .76], [100, .70], [200, .61]];
// Bảng 12.3, cột 500: trơn; góc lượn D/d = 2,5, r/D = 0,10; rãnh then; góc lượn D/d = 2,5, r/D = 0,02
const K_SIGMA = [1, 1.58, 1.5, 2.42], K_RD = [undefined, .1, undefined, .02];
// Bảng 13.11: ổ bi đỡ một dãy, [ký hiệu, C (kN)] theo đường kính trong
export const BANG_O = { 20: [["104", 7.36], ["204", 10], ["304", 12.5]], 25: [["105", 7.9], ["205", 11], ["305", 17.6], ["405", 29.2]], 30: [["106", 10.4], ["206", 15.3], ["306", 22], ["406", 37.2]], 35: [["107", 12.5], ["207", 20.1], ["307", 26.2], ["407", 43.6]], 40: [["108", 13.2], ["208", 25.6], ["308", 31.9], ["408", 50.3]], 45: [["109", 16.5], ["209", 25.7], ["309", 37.8], ["409", 60.4]], 50: [["110", 16.5], ["210", 27.5], ["310", 48.5], ["410", 68.5]] };

const noiSuy = (B, x) => { // nội suy bậc nhất trong bảng
  if (x <= B[0][0]) return B[0][1]; const c = B.at(-1); if (x >= c[0]) return c[1];
  const i = B.findIndex(h => h[0] >= x); const [a, p] = B[i - 1], [b, q] = B[i]; return p + (q - p) * (x - a) / (b - a);
};
const thenTheoTruc = d => BANG_THEN.find(h => d <= h[0]);
const SG = x => +x.toPrecision(12);                         // bỏ đuôi sai số dấu phẩy động trước khi so sánh, để 3,3 không thành 3,3000000000000003
const nhoNhat = (day, x) => day.find(k => k >= SG(x));      // cỡ tiêu chuẩn nhỏ nhất đạt
const N955 = 9.55e6;                                        // (6.1)

/* ================= Kết luận: dùng chung ================= */
// ds: [điều kiện sai?, mẫu phải có khi thỏa, mẫu phải có khi không thỏa]
const ketLuan = (c, sai, thoa, khong) => {
  const L = []; const t = c.loi || "";
  if (!!c.xau !== sai) L.push(`màu ${c.xau ? "đỏ" : "xanh"} nhưng bất đẳng thức ${sai ? "không thỏa" : "thỏa"}`);
  if (sai ? !khong.test(t) : (!thoa.test(t) || khong.test(t))) L.push(`câu kết luận không khớp: "${t.slice(0, 90)}"`);
  return L;
};
const KO = /không thỏa|chưa thỏa|Không thỏa/, CO = /[Tt]hỏa/;
const coChu = (c, re, ten) => re.test(c.loi || "") ? [] : [`thiếu ý "${ten}" trong câu kết luận: "${(c.loi || "").slice(0, 90)}"`];

/* ================= Từng chương ================= */
const G = {};

/* Chương 1. Cấu tạo cơ cấu */
G[1] = (b, v) => {
  // mục 1.1: khớp loại k hạn chế k bậc tự do. Đếm bậc tự do còn lại của từng khớp rồi suy ra loại
  const conLai = [5, 4, 3, 3, 2, 2, 1, 1, 1][v.k], loai = 6 - conLai;
  // [khâu động, số khớp loại 5] của bốn khâu, tay quay con trượt, ba thanh, năm khâu
  const [n, p5] = [[3, 4], [3, 4], [2, 3], [4, 5]][v.c], W = 3 * n - 2 * p5;
  // Bước 4: B, D cách A(80,190), E(270,190) 66 đơn vị; hai thanh 126 nối được khi BD không quá 252
  const B = [80 + 66 * cosd(v.a), 190 - 66 * Math.sin(v.a * RAD)], D = [270 - 66 * cosd(v.b), 190 - 66 * Math.sin(v.b * RAD)], noi = Math.hypot(B[0] - D[0], B[1] - D[1]) <= 252;
  return {
    tinh: { lk: loai, n, p5, W },
    ky: { W: [0, 0, W, 2, 1, 1][b] }, khac: [[], [conLai], [], [], [], [0]][b],
    trong: [n, p5, loai, 6, 4, 5, 3, 2, 1, 0],
    nhan: b === 1 ? [[/^Khớp loại NUM: khóa NUM, còn NUM$/, [loai, loai, conLai]]] : [],
    boNhan: [/^\d( \(giá\))?$/, /^\d (cam|con lăn|cần đẩy)$/, /^hai khâu dẫn: 1 và 4$/, /^Khâu 2 và 3 không nối được với nhau$/, /^nhóm \(\d, \d\)$/, /^khâu dẫn 1$/, /^Cơ cấu nguyên vẹn: W = 1$/],
    ket: c => b === 2 ? [...(!!c.xau !== W < 1 ? ["màu không khớp W"] : []), ...coChu(c, W < 1 ? /giàn/ : W === 1 ? /một khâu dẫn/ : /hai khâu dẫn/, ["giàn", "một khâu dẫn", "hai khâu dẫn"][W])]
      : b === 3 ? [...(!!c.xau === noi ? ["màu không khớp với việc lắp được hay không"] : []), ...(noi === /không lắp được/.test(c.loi) ? ["câu báo lắp được không khớp"] : []), ...(noi === c.nhan.some(t => /không nối được/.test(t)) ? ["nhãn hình báo nối được không khớp"] : [])] : []
  };
};

/* Chương 2. Tay quay con trượt chính tâm: x = r·cosφ + √(l² − r²sin²φ), lấy đạo hàm theo φ = ωt.
   Culit: tay quay AB = r, gối P cách A 350 mm về phía dưới; θ là góc của PB */
export const viTri2 = (r, l, f) => r * Math.cos(f) + Math.sqrt(l * l - (r * Math.sin(f)) ** 2);
G[2] = (b, v) => {
  const f = v.a * RAD, { r, l, w } = v, S = Math.sin(f), K = Math.cos(f), g = Math.sqrt(l * l - r * r * S * S);
  const vC = w * (-r * S - r * r * S * K / g), aC = w * w * (-r * K - (r * r * (K * K - S * S)) / g - (r * r * S * K) ** 2 / g ** 3), w2 = -r * w * K / g;
  const e = 350, L2 = r * r + e * e + 2 * r * e * S, L = Math.sqrt(L2), w3 = w * r * (r + e * S) / L2, vB = r * w, pc = Math.abs(vC) / vB * 20;
  return {
    tinh: { vB, vC: Math.abs(vC), "q.C.0": viTri2(r, l, f), "q.vC.0": vC, "q.aC.0": aC, "q.w2": w2, "c.l": L, "c.w3": w3 },
    ky: { v_B: vB, "\\mu_v": vB / 20, v_C: Math.abs(vC), v_B3: Math.abs(w3) * L, "\\omega_3": Math.abs(w3), a_B: w * w * r, a_C: Math.abs(aC) },
    khac: b === 0 ? [2 * r] : b === 3 ? [pc] : [], trong: [r, w, 2, 20, vB, L, Math.abs(w3) * L],
    nhan: b === 0 ? [[/^con trượt chạy một đoạn 2 · AB = NUM mm$/, [2 * r]]] : [], boNhan: [/^\d$/, /^b[₂₃]/],
    ket: c => b === 3 ? (Math.abs(vC) < .2 * vB ? coChu(c, /điểm chết/, "gần điểm chết") : Math.abs(vC) > vB * (1 + 1e-9) ? coChu(c, /nhanh hơn/, "nhanh hơn B") : c.loi ? ["có câu nhận xét thừa"] : []) : []
  };
};
/* So thêm với đạo hàm số (sai phân trung tâm bậc 4) */
export const daoHam2 = v => { const f = v.a * RAD, h = 1e-3, x = t => viTri2(v.r, v.l, f + v.w * t), d1 = (x(-2 * h) - 8 * x(-h) + 8 * x(h) - x(2 * h)) / (12 * h), d2 = (-x(-2 * h) + 16 * x(-h) - 30 * x(0) + 16 * x(h) - x(2 * h)) / (12 * h * h); return { v: d1, a: d2 }; };

/* Chương 3. Hệ bánh răng */
G[3] = (b, v) => {
  const dau = v.k ? 1 : -1, i12 = dau * v.z2 / v.z1, i13 = v.z2 / v.z1 * (v.z3 / v.zp);
  // Willis: (n1 − nC)/(n2 − nC) = −Z2/Z1
  const n2 = v.c - (v.n - v.c) / (v.z2 / v.z1);
  // Hành tinh Z1 = 18, Z3 = 48: (n1 − nC)/(n3 − nC) = −Z3/Z1; giữ vành, giữ bánh trung tâm, giữ cần
  const k = -48 / 18, g = [{ n1: 40, n3: 0, nC: (40 - 0 * k) / (1 - k) }, { n1: 0, n3: 40, nC: (0 - 40 * k) / (1 - k) }, { n1: 40, nC: 0, n3: 40 / k }][v.g];
  const n4 = 400, n3x = 2 * n4 - v.x, tr = Math.abs;
  return {
    tinh: { i: i12, i3: i13, nv: n2 },
    ky: b === 0 ? { i_12: tr(i12) } : { i_12: i12, n_2: b === 1 ? v.n / i12 : n2, i_13: i13, n_3: b === 2 ? v.n / i13 : b === 4 ? g.n3 : n3x, n_C: g.nC },
    khac: b === 0 ? [tr(v.n / i12)] : [], trong: [v.z1, v.z2, v.zp, v.z3, tr(v.n), v.n, v.c, tr(v.c), tr(v.n - v.c), v.x, 400, 2, 1, 40, 18, 48, 0],
    nhan: [[/^n₁ [=≈] NUM$/, [b === 4 ? g.n1 : b === 5 ? v.x : v.n]], [/^n₂ [=≈] NUM$/, [b === 0 || b === 2 ? -v.n * v.z1 / v.z2 : b === 1 ? v.n / i12 : n2]], [/^n₃ [=≈] NUM$/, [b === 2 ? v.n / i13 : b === 4 ? g.n3 : n3x]], [/^nC [=≈] NUM$/, [b === 4 ? g.nC : v.c]], [/^n₁ − nC [=≈] NUM$/, [v.n - v.c]], [/^n₂ − nC [=≈] NUM$/, [n2 - v.c]], [/^cần [=≈] NUM$/, [0]], [/^n₄ = NUM$/, [400]]], boNhan: [/^2 và 2′ liền trục$/],
    ket: c => b === 1 && v.n ? coChu(c, v.k ? /cùng chiều/ : /ngược chiều/, v.k ? "cùng chiều" : "ngược chiều") : b === 5 ? (c.nhan.some(t => v.x === n3x ? /chạy thẳng/.test(t) : v.x > n3x ? /rẽ phải/.test(t) : /rẽ trái/.test(t)) ? [] : ["câu xe rẽ không khớp"]) : []
  };
};

/* Chương 4. Đinh tán, một mặt cắt (i = 1): (4.1) – (4.5) */
G[4] = (b, v) => {
  const F = v.P * 1000 / v.n, tc = SG(F / (PI * v.d ** 2 / 4)), sd = SG(F / (v.d * v.de)), sk = SG(v.P * 1000 / (v.de * (v.b - v.n * v.d))), tt = SG(F / (2 * v.de * (v.e - v.d / 2)));
  const ty = { "cắt đinh": tc / 140, "dập": sd / 320, "kéo tấm": sk / 160, "cắt mép": tt / 100 }, mx = Math.max(...Object.values(ty)), ten = Object.keys(ty).filter(k => ty[k] >= mx * (1 - 1e-10));
  return {
    tinh: { tc, sd, sk, tt }, ky: { P_n: v.P / v.n, "\\tau_c": tc, "\\sigma_d": sd, "\\sigma_k": sk, "\\tau_c^t": tt }, khac: b === 5 ? Object.values(ty) : [],
    trong: [v.P, v.P * 1000, v.n, v.d, v.de, v.b, v.e, 4, 2, 1], nhan: [],
    ket: c => [() => [], () => ketLuan(c, tc > 140, CO, KO), () => ketLuan(c, sd > 320, CO, KO), () => ketLuan(c, sk > 160, CO, KO), () => ketLuan(c, tt > 100, CO, KO), () => [...ketLuan(c, mx > 1, CO, KO), ...(ten.some(t => c.loi.includes(t)) ? [] : [`điều kiện chi phối phải là ${ten}`])]][b]()
  };
};

/* Chương 5. Hàn: (5.1), (5.4), (5.7), (5.10); [τc] = 96 */
G[5] = (b, v) => {
  const P = v.P * 1000, M = v.M * 1e6, k = .7 * v.de, sk = SG(P / (v.de * v.b)), td = SG(P / (2 * k * v.ld)), tn = SG(P / (2 * k * v.b)), tP = P / (k * (2 * v.ld + v.b)), tM = M / (k * (v.ld * v.b + v.b ** 2 / 6)), t = SG(tP + tM);
  // l_d nhỏ nhất: (5.10) = 96 là phương trình bậc hai theo l
  const T = 96 * k, B = v.b; // T·(2l+B)(lB+B²/6) = P(lB+B²/6) + M(2l+B)
  const a2 = 2 * T * B, a1 = T * (B * B + B * B / 3) - P * B - 2 * M, a0 = T * B ** 3 / 6 - P * B * B / 6 - M * B, ld0 = Math.max(0, (-a1 + Math.sqrt(a1 * a1 - 4 * a2 * a0)) / (2 * a2)), lm = SG(P / (k * B) + M / (k * B * B / 6)) <= 96 ? 0 : ld0, dai = v.ld > 50 * v.de;
  const kd = c => dai ? [...(c.xau ? [] : ["vượt 50δ mà không tô đỏ"]), ...coChu(c, /vượt giới hạn/, "vượt 50δ")] : /vượt giới hạn/.test(c.loi) ? ["báo vượt 50δ sai"] : [];
  const kl = (c, x) => { const L = []; if (!!c.xau !== (x > 96 || dai)) L.push("màu không khớp bất đẳng thức"); if (KO.test(c.loi) !== x > 96) L.push("câu kết luận không khớp bất đẳng thức"); return [...L, ...kd(c)]; };
  return {
    tinh: { k, sk, su: 6 * M / (v.b * v.de ** 2), td, tn, hP: tP, hM: tM }, ky: { "\\sigma_k": sk, k, "\\tau_c": b === 3 ? td : b === 4 ? tn : t, "\\tau_P": tP, "\\tau_M": tM, "l_d,min": lm }, khac: [],
    trong: [P, v.b, v.de, v.ld, .7, 2], nhan: [], boNhan: [/^k = 0,7δ$/, /0,7δ/],
    ket: c => b === 1 ? ketLuan(c, sk > 160, CO, KO) : b === 3 ? kl(c, td) : b === 4 ? ketLuan(c, tn > 96, CO, KO) : b === 5 ? kl(c, t) : []
  };
};

/* Chương 6. Then bằng (6.1) – (6.3), trục then (6.7) */
G[6] = (b, v) => {
  const [, bb, h, t1, t2] = thenTheoTruc(v.d), l = DAY_THEN[v.l], Mz = N955 * v.N / v.n, tc = SG(2 * Mz / (bb * l * v.d)), sd = SG(4 * Mz / (h * l * v.d)), lc = 2 * Mz / (bb * v.d * 80), ld = 4 * Mz / (h * v.d * 100), can = SG(Math.max(lc, ld)), chon = nhoNhat(DAY_THEN, can);
  const D = 1.16 * v.d, Fd = (D - v.d) / 2 * l, dtb = (D + v.d) / 2, sh = 2 * Mz / (dtb * .75 * v.Z * Fd);
  return {
    tinh: { b: bb, h, t1, t2, M: Mz, l, P: 2 * Mz / v.d, tc, sd, lc, ld, D },
    ky: { d: v.d, M_z: Mz, P: 2 * Mz / v.d, "\\tau_c": tc, "\\sigma_d": b === 5 ? sh : sd, l, Z: v.Z, D, F_d: Fd }, khac: b === 4 ? [lc, ld, can] : [], loiSo: b === 5 ? [sd, 1.16] : b === 4 ? [l, chon ?? 200, 200] : [80, 100],
    trong: [N955, v.N, v.n, 2, 4, Mz, v.d, bb, l, h, 80, 100, 1.16, D, Fd],
    nhan: [[/^NUM × NUM mm$/, [bb, h]], [/^l = NUM mm$/, [l]], [/^NUM răng$/, [v.Z]]],
    ket: c => b === 0 ? (c.ct[0].includes(`b\\times h=${bb}\\times ${h}`) ? [] : [`then theo d = ${v.d} phải là ${bb} × ${h}`]) : b === 2 ? ketLuan(c, tc > 80, CO, KO) : b === 3 ? ketLuan(c, sd > 100, CO, KO)
      : b === 4 ? [...ketLuan(c, l < can, CO, KO), ...(chon ? (new RegExp(`(^|[^\\d])${chon} mm`).test(c.loi) || (l === chon && /nhỏ nhất thỏa\./.test(c.loi)) ? [] : [`chiều dài tiêu chuẩn nhỏ nhất đạt phải là ${chon} mm`]) : /dài hơn 200/.test(c.loi) ? [] : ["không báo cần dài hơn 200 mm"])] : []
  };
};

/* Chương 7. Ghép ren: (7.3) – (7.13); hệ số an toàn chống trượt k = 1,5, χ = 0,25 */
G[7] = (b, v) => {
  const [d, d2, d1, p] = BANG_REN[v.d], P = v.P * 1000, P1 = P / v.n, F1 = PI * d1 * d1 / 4, k = 1.5, chi = .25;
  const lam = Math.atan2(p, PI * d2) / RAD, ro = Math.atan(v.f / cosd(30)) / RAD, s1 = SG(P / F1), tc = SG(P1 / (PI * d * d / 4)), sd = SG(P1 / (d * v.de)), sv = SG(1.3 * v.V * 1000 / F1), V = k * P1 / v.f, sn = SG(1.3 * V / F1), V6 = k * (1 - chi) * P1, Ps = 1.3 * V6 + chi * P1, sb = SG(Ps / F1);
  const hai = (c, sai) => ketLuan(c, sai, CO, KO);
  return {
    tinh: { A: F1, s1, tc, sd, sv, V, sn, Ps, sb, P1, "q.0": d, "q.1": d2, "q.2": d1, "q.3": p },
    ky: { p, d_2: d2, "\\lambda": lam, "\\rho'": ro, d_1: d1, "\\sigma_k": b === 5 ? sb : s1, P_1: P1, "\\tau_c": tc, "\\sigma_d": sd, "\\sigma_td": b === 3 ? sv : sn, V: b === 5 ? V6 : V, "P_\\Sigma": Ps, S: p },
    khac: b === 0 ? [d] : b === 5 ? [chi * P1] : [], trong: [d, d1, d2, p, v.f, 30, 4, P, P1, v.n, v.de, 1.3, 1.5, .75, 1, 2, v.V * 1000, V, V6, Ps],
    hang: { "\\chi": .25, d_1: d1 }, nhan: [[/^P = NUM kN$/, [v.P]], [/^P₁ = P\/n [=≈] NUM kN$/, [v.P / v.n]]],
    // ren tiêu chuẩn nhỏ nhất đạt [σk] = 160 (7.4b)
    renNhoNhat: { 1: BANG_REN.find(r => r[2] >= SG(Math.sqrt(4 * P / (PI * 160)))), 4: BANG_REN.find(r => r[2] >= SG(Math.sqrt(1.3 * 4 * V / (PI * 160)))) }[b],
    ket: c => b === 0 ? [...(!!c.xau !== lam > ro ? ["màu không khớp λ và ρ'"] : []), ...(lam <= ro !== /thỏa điều kiện tự hãm/.test(c.loi) ? ["câu tự hãm không khớp"] : [])]
      : b === 1 ? hai(c, s1 > 160) : b === 2 ? [...(!!c.xau !== (tc > 100 || sd > 200) ? ["màu không khớp"] : []), ...(tc > 100 && sd > 200 ? coChu(c, /cả điều kiện bền cắt và bền dập/, "không thỏa cả hai") : tc > 100 ? coChu(c, /không thỏa điều kiện bền cắt/, "không thỏa cắt") : sd > 200 ? coChu(c, /không thỏa điều kiện bền dập/, "không thỏa dập") : KO.test(c.loi) ? ["báo không thỏa sai"] : [])]
      : b === 3 ? hai(c, sv > 160) : b === 4 ? hai(c, sn > 160) : hai(c, sb > 160)
  };
};

/* Chương 8. Truyền động đai: (8.1) – (8.6), ξ = 0,02, φ₀ = 0,6 */
G[8] = (b, v) => {
  const { D1, D2, A, n1, N, S0 } = v, xi = .02, v1 = PI * D1 * n1 / 60000, P = 1000 * N / v1, i = D2 / (D1 * (1 - xi)), n2 = n1 / i, a1 = 180 - (D2 - D1) * 57 / A;
  const L = 2 * A + PI * (D1 + D2) / 2 + (D2 - D1) ** 2 / (4 * A), be = Math.asin((D2 - D1) / (2 * A)), a1x = 180 - 2 * be / RAD;
  // chiều dài chính xác: hai đoạn thẳng √(A² − (R2−R1)²) và hai cung ôm
  const dt = Math.sqrt(A * A - ((D2 - D1) / 2) ** 2), Lx = 2 * dt + D1 / 2 * (PI - 2 * be) + D2 / 2 * (PI + 2 * be), S1 = S0 + P / 2, S2 = SG(S0 - P / 2), phi = SG(P / (2 * S0)), u = SG(v1 / (L / 1000));
  return {
    tinh: { v1, P, L, i, n2, a1, a1x, Lx, S1, S2, phi, u, be },
    ky: { v_1: v1, i, n_2: n2, "\\alpha_1": [a1, a1x], L: Lx, P, S_1: S1, S_2: S2, "\\varphi": phi, u, "\\varphi_0": .6 }, khac: [P / 2, L, a1, 0],
    trong: [PI, D1, D2, n1, A, 60, 1000, 2, 4, 1, .02, .98, 180, 57, v1, P, P / 2, N, S0, L / 1000, 8.1, 8.2],
    loiSo: [v1, S2, P / 1.2, .6, 8.4, 2, 3, 5, 0], nhan: [[/^nhánh chùng NUM N · nhánh căng NUM N$/, [S2, S1]], [/^nhánh chùng NUM N$/, [S2]], [/^nhánh căng NUM N$/, [S1]], [/^α₁ [=≈] NUM° \(đo trên hình\) · theo \(8\.1\) ≈ NUM°$/, [a1x, a1]], [/^NUM vòng\/phút$/, [[n1, n2]]], [/^n₁ = NUM vòng\/phút · n₂ ≈ NUM vòng\/phút$/, [n1, n2]], [/^A = NUM mm$/, [A]]], boNhan: [/S₂ ≤ 0/, /nhánh (căng|chùng)( · |$)/],
    ket: c => b === 4 ? [...(!!c.xau !== phi > .6 ? ["màu không khớp φ và φ₀"] : []), ...(S2 <= 0 ? coChu(c, /Không khả thi/, "không khả thi") : phi > .6 ? coChu(c, /quá tải/, "quá tải") : coChu(c, /làm việc bình thường/, "làm việc bình thường"))]
      : b === 5 ? [...(!!c.xau !== (S2 <= 0 || u > 10) ? ["màu không khớp u và [u]"] : []), ...coChu(c, u > 10 ? /Vượt \[u\]/ : u > 5 ? /không đạt với đai dẹt/ : /Đạt với đai thang; với đai dẹt/, "so u với [u]")] : []
  };
};

/* Chương 9. Bánh răng: (9.1), (9.10), (9.13), (9.16) – (9.18); K = 1,4, ψA = 0,4, coi N₂ ≈ N */
G[9] = (b, v) => {
  const m = [1.5, 2, 2.5, 3, 4, 5, 6][v.m], d = m * v.z, i = v.z2 / v.z, cb = cosd(v.be), d1 = d / cb, M1 = N955 * v.N / v.n, P = 2 * M1 / d1, Pr = P * tg(20) / cb, Pa = P * tg(v.be), A0 = m / 2 * (v.z + v.z2), n2 = v.n / i;
  const A = (i + 1) * ((1.05e6 / (v.s * i)) ** 2 * 1.4 * v.N / (.4 * n2)) ** (1 / 3), y = noiSuy(BANG_Y, v.z), bw = Math.max(10, Math.round(.4 * A0)), su = SG(19.1e6 * 1.4 * v.N / (m ** 2 * bw * y * v.z * v.n));
  return {
    tinh: { m, cb, i, M1, d1n: d1, P, Pr, Pa, A, y, At: A0, b: bw, su },
    ky: { d, d_a: d + 2 * m, d_f: d - 2.5 * m, A: b === 4 ? A : A0, i, d_1: d1, M_1: M1, P, P_r: Pr, P_a: Pa, n_2: n2, y, b: bw, "\\sigma_u": su }, khac: b === 4 ? [A] : [],
    trong: [m, v.z, v.z2, d, 2, 2.5, v.be, N955, v.N, v.n, 20, 1, 3, 1.05, 10, 6, v.s, 1.4, .4, 19.1, A0, bw, y, n2, M1, d1, P, .4 * A0, 9.8, i], loiSo: [110],
    nhan: [[/^d = NUM; +đỉnh NUM; +chân NUM mm$/, [d, d + 2 * m, d - 2.5 * m]], [/^A = NUM mm$/, [A0]], [/^β = NUM°$/, [v.be]], [/^d₁ [=≈] NUM mm$/, [d1]], [/^thẳng: NUM mm$/, [d]], [/^P ≈ NUM N$/, [P]], [/^Pr ≈ NUM N$/, [Pr]], [/^Pa [=≈] NUM N$/, [Pa]], [/^A ≥ NUM mm$/, [{ tren: A }]], [/^σu ≈ NUM N\/mm² [≤>] \[σ\]u = NUM N\/mm²$/, [su, 110]]], boNhan: [/^NUM mm$/, /thường dùng 8° đến 20°/, /dùng 30° đến 40°/, /^Pa = 0$/],
    ket: c => b === 5 ? [...ketLuan(c, su > 110, CO, KO), ...(c.nhan.some(t => t.startsWith("σu") && t.includes(su > 110 ? ">" : "≤")) ? [] : ["dấu so sánh σu trên hình không khớp"])] : b === 2 && !!c.xau !== (v.be > 20 && v.be < 30) ? ["màu không khớp khoảng β 20° ÷ 30°"] : []
  };
};

/* Chương 10. Trục vít: (10.1) – (10.5), hiệu suất mục 10.8.1. Chiều lực: suy từ tích có hướng, xem dưới */
G[10] = (b, v) => {
  const [m, q] = BANG_MQ[v.m], d1 = m * q, d2 = m * v.z2, lam = Math.atan2(v.z1, q) / RAD, f = .02 + .01 * v.f, ro = Math.atan(f) / RAD, v1 = v.n * PI * d1 / 60000, n2 = v.n * v.z1 / v.z2, v2 = n2 * PI * d2 / 60000, vt = SG(Math.hypot(v1, v2)), eta = tg(lam) / tg(lam + ro), eta2 = tg(lam - ro) / tg(lam), ham = SG(lam) <= SG(ro);
  // Trục vít nằm theo trục x (sang phải), người xem nhìn từ +z, y hướng lên. Mặt trước (z = +1) đi xuống ⇒ ωx = +1 vì ω×r = (0, −ωx, 0).
  // Ren phải: quay +ωx thì trục vít muốn tiến về +x so với bánh vít, nên đẩy răng bánh vít về −x; phản lực dọc trục lên trục vít là +x.
  const wx = v.q ? 1 : -1, ren = v.tay ? 1 : -1, fBanh = -wx * ren, fVit = -fBanh;
  // Răng bánh vít tại chỗ ăn khớp chạy theo fBanh; trục vít nằm dưới thì chỗ ăn khớp ở đáy bánh vít: đáy sang trái ⇔ quay cùng chiều kim đồng hồ
  const thuan = v.tr ? fBanh > 0 : fBanh < 0;
  return {
    tinh: { m, q, lam: lam * RAD, f, ro: ro * RAD, d1, d: d2, A: (d1 + d2) / 2, i: v.z2 / v.z1, n2, v1, v2, vt, S: v.z1 * PI * m, p: PI * m, eta, eta2, ham },
    ky: { d_1: d1, d_2: d2, A: (d1 + d2) / 2, i: v.z2 / v.z1, n_2: n2, "\\lambda": lam, v_1: v1, v_t: vt, "\\rho": ro, "\\eta": eta, "\\eta'": eta2 }, khac: b === 2 ? [v.z1 / q] : b === 4 && ham ? [0] : [],
    trong: [m, q, v.z1, v.z2, v.n, 2, d1, 60000, v1, lam, ro, f, 0], chieu: { fVit, fBanh, thuan },
    nhan: [[/^d₁ = NUM; +d₂ = NUM; +A = NUM mm$/, [d1, d2, (d1 + d2) / 2]], [/^NUM$/, [v.n]], [/^trục vít quay NUM vòng, bánh vít (?:mới )?quay 1 vòng$/, [v.z2 / v.z1]], [/^một vòng: π·d₁ ≈ NUM mm$/, [PI * d1]], [/λ ≈ NUM°$/, [lam]], [/^S = \d·p ≈ NUM mm$/, [v.z1 * PI * m]], [/^v₁ ≈ NUM$/, [v1]], [/^v₂ ≈ NUM$/, [v2]], [/^vt ≈ NUM m\/s$/, [vt]], [/^có ích NUM%$/, [eta * 100]], [/^thành nhiệt NUM%$/, [100 - eta * 100]], [/^bánh vít dẫn ngược: η′ ≈ NUM%$/, [eta2 * 100]], [/^λ ≈ NUM° [≤>] ρ ≈ NUM°/, [lam, ro]]], boNhan: [/^trục vít dẫn: 100% công suất vào$/, /^(n1|n2|P1|P2|Pa1|Pa2|Pr1|Pr2)$/, /^P.*:/, /^−v₂$/],
    ket: c => {
      if (b === 4) { const L = []; if (/tự hãm/.test(c.ct[2]) !== ham || /dẫn ngược được/.test(c.ct[2]) === ham) L.push("dòng tự hãm không khớp λ và ρ"); if (!c.nhan.some(t => ham ? /≤ ρ.*: tự hãm/.test(t) : /> ρ.*không tự hãm/.test(t))) L.push("nhãn tự hãm không khớp"); return L; }
      if (b === 5) { const L = []; if (!c.ct[0].includes(`P_{a1}\\;\\text{${fVit > 0 ? "sang phải" : "sang trái"}}`)) L.push(`P_a1 phải hướng ${fVit > 0 ? "sang phải" : "sang trái"}`); if (!c.ct[0].includes(`P_2\\;\\text{${fBanh > 0 ? "sang phải" : "sang trái"}}`)) L.push("P_2 phải ngược chiều P_a1"); if (/ngược chiều kim/.test(c.ct[1]) === thuan) L.push(`bánh vít phải quay ${thuan ? "cùng" : "ngược"} chiều kim đồng hồ`); return L; }
      if (b === 3) return c.nhan.some(t => vt >= 5 ? /Trượt nhanh/.test(t) : vt >= 2 ? /Trượt vừa/.test(t) : /Trượt chậm/.test(t)) ? [] : ["câu chọn vật liệu theo v_t không khớp"];
      return [];
    }
  };
};

/* Chương 11. Xích: (11.1), (11.6) – (11.10), (11.15); Z₀₁ = 25 */
G[11] = (b, v) => {
  const p = BUOC_XICH[v.p], { z1, z2, n, N } = v, K = v.k / 10, D1 = p / Math.sin(PI / z1), D2 = p / Math.sin(PI / z2), V = SG(z1 * n * p / 60000), P = 1000 * N / V, i = z2 / z1, c = ((z2 - z1) / (2 * PI)) ** 2, X = (z1 + z2) / 2 + 2 * v.a / p + c * p / v.a, Xc = 2 * Math.round(X / 2), a = Xc - (z1 + z2) / 2, Ac = p / 4 * (a + Math.sqrt(a * a - 8 * c));
  let j = 0; COT_XICH.forEach((x, k) => { if (Math.abs(x - n) < Math.abs(COT_XICH[j] - n)) j = k; });   // cột gần n₁ nhất; ở giữa hai cột thì lấy cột nhỏ
  const n0 = COT_XICH[j], KZ = 25 / z1, Kn = n0 / n, Nt = SG(N * K * KZ * Kn), hang = BANG_XICH.find(h => h[2 + j] !== null && h[2 + j] >= Nt), vmax = PI * D1 * n / 60000, vmin = vmax * Math.cos(PI / z1), dl = 1 - Math.cos(PI / z1);
  return {
    tinh: { p, V, X, Xc, Ac, D1, D2, i, P, n0, Kz: KZ, Kn, Nt, dl, Vmax: vmax, Vmin: vmin, "h.0": hang?.[0] },
    ky: { i, n_2: n / i, D_1: D1, V, P, X: b === 3 ? [X, Xc] : X, a, A: Ac, V_max: vmax, V_min: vmin, V_tb: V, K_Z: KZ, K_n: Kn, N_t: Nt }, khac: b === 4 ? [dl] : [],
    trong: [z1, z2, n, p, 60000, 1000, N, 2, v.a, 4, 8, 180, 1, 25, n0, K], loiSo: [15, 30, 35, 80 * p, 80], hang: { Z_1: z1, Z_2: z2, n_1: n, p_t: p, "\\omega_1": 2 * PI * n / 60 },
    nhan: [[/^NUM vòng\/phút$/, [[n, n / i]]], [/^D₁ [=≈] NUM mm$/, [D1]], [/^V = NUM m\/s[,;] lực kéo P = NUM N$/, [V, P]], [/^A = NUM mm$/, [v.a]], [/^cần NUM mắt, lấy NUM mắt/, [X, Xc]], [/^vận tốc xích dao động NUM%$/, [dl * 100]], [/^Công suất cho phép \[N\] khi quay NUM vòng\/phút$/, [n0]], [/^Nt = NUM kW$/, [Nt]], [/^chọn pt = NUM mm$/, [hang?.[0]]], [/^NUM$/, [BANG_XICH.map(h => h[0]).concat(BANG_XICH.map(h => h[2 + j]).filter(x => x !== null))]]],
    ket: c => b === 5 ? [...(!!c.xau !== !hang ? ["màu không khớp với việc có cỡ xích đạt"] : []), ...(hang ? (c.nhan.some(t => t === `chọn pt = ${String(hang[0]).replace(".", ",")} mm`) ? [] : [`bước xích nhỏ nhất đạt phải là ${hang[0]} mm`]) : /nhiều dãy/.test(c.loi) ? [] : ["không báo dùng xích nhiều dãy"])]
      : b === 2 ? (!!c.xau !== V > 15 || /V > 15/.test(c.loi) !== V > 15 ? ["cảnh báo V > 15 không khớp"] : []) : b === 3 ? (!!c.xau !== v.a > 80 * p ? ["cảnh báo A > 80pt không khớp"] : []) : []
  };
};

/* Chương 12. Trục: (12.2), (12.4), (12.5), (12.7); chỗ rãnh then thêm 7%; σ₋₁ = 240 */
G[12] = (b, v, day = DAY_TRUC) => {
  const Mz = N955 * v.N / v.n, P = 2 * Mz / v.d, Pr = P * tg(20), l = v.a + v.b;
  const YC = Pr * v.a / l, YA = Pr - YC, XC = P * v.a / l, XA = P - XC, Mx = YA * v.a, My = XA * v.a, Mu = Math.sqrt(Mx * Mx + My * My), Mtd = Math.sqrt(Mu * Mu + .75 * Mz * Mz), us = UNG_SUAT_TRUC[v.vl], dB = (Mtd / (.1 * us)) ** (1 / 3), dT = dB * 1.07, dSo = v.C * (v.N / v.n) ** (1 / 3);
  const trongBang = BANG_WX.some(h => h[0] === v.D), W = v.ks === 2 ? noiSuy(BANG_WX, v.D) : .1 * v.D ** 3, sb = Mu / W, eps = noiSuy(BANG_EPS, v.D), ks = K_SIGMA[v.ks], ns = SG(240 / (ks / eps * sb));
  const cSo = nhoNhat(day, dSo) ?? 160, cB = nhoNhat(day, dT) ?? 160;
  // Web bỏ 10,5 và 11,5 khỏi dãy khi chọn d, còn tab Giáo trình (mục 12.2) có hai số này: để thầy Minh quyết, không tính là lỗi tính toán
  const dayWeb = day.filter(x => x !== 10.5 && x !== 11.5), khacBiet = day === DAY_TRUC && (nhoNhat(dayWeb, dSo) !== cSo || nhoNhat(dayWeb, dT) !== cB) ? { muc: "12.2", q: () => G[12](b, v, dayWeb), vi: `dãy đường kính ở mục 12.2 có 10,5 và 11,5; theo dãy đó d sơ bộ chọn ${cSo} mm, d_B chọn ${cB} mm; web bỏ hai số này nên chọn ${nhoNhat(dayWeb, dSo) ?? 160} mm và ${nhoNhat(dayWeb, dT) ?? 160} mm` } : undefined;
  return {
    khacBiet,
    tinh: { Mu, eps, W, M: Mz, P, Pr, YA, YC, XA, XC, Mx, My, Mt: Mtd, s: us, dB, dT, dC: cB, so: dSo, ks, sb, ns },
    ky: { M_z: b === 0 && v.kieu !== 2 ? 0 : Mz, P, P_r: Pr, Y_A: YA, Y_C: YC, X_A: XA, X_C: XC, M_x: Mx, M_y: My, M_u: Mu, "M_tđ": Mtd, d: b === 1 ? cSo : v.D, d_B: cB, "\\varepsilon_\\sigma": eps, "k_\\sigma": ks, "\\sigma_bđ": sb, "n_\\sigma": ns, W_x: W },
    khac: b === 1 ? [dSo, cSo] : b === 2 ? [Pr, 0] : b === 4 ? [dB, dT, cB] : b === 5 ? [1.5, 2.5, K_RD[v.ks]] : [],
    trong: [N955, v.N, v.n, v.C, 2, Mz, v.d, 20, Pr, P, v.a, v.b, l, YA, XA, YC, Mx, My, .75, Mtd, .1, us, dB, 1.07, Mu, W, v.D, sb, 240, ks, eps, 3, 0, 12.2, 12.3, 12.4, 2.5, .1, .02],
    hang: { AB: v.a, AC: l }, nhan: [[/^Mz = NUM N·mm$/, [Mz]], [/^d ≥ NUM mm, chọn NUM mm$/, [dSo, cSo]], [/^Pr ≈ NUM N$/, [Pr]], [/^P ≈ NUM N$/, [P]], [/^YA ≈ NUM$/, [YA]], [/^YC ≈ NUM$/, [YC]], [/^XA ≈ NUM$/, [XA]], [/^XC ≈ NUM$/, [XC]], [/^NUM$/, [[Mx, My, Mz]]], [/^cần tối thiểu NUM mm$/, [dB]], [/^rãnh then: thêm 7% thành NUM mm$/, [dT]], [/^chọn tiêu chuẩn NUM mm$/, [cB]], [/^σ ≈ ±NUM N\/mm²$/, [sb]], [/^hệ số an toàn khi uốn: ≈ NUM$/, [ns]]], boNhan: [/^(1,5|2,5)$/, /rất lớn/],
    ket: c => b === 5 ? [...(!!c.xau !== ns < 1.5 ? ["màu không khớp n_σ và 1,5"] : []), ...(/không thỏa/.test(c.ct.join(" ")) !== ns < 1.5 ? ["chữ không thỏa không khớp n_σ"] : []), ...(v.ks === 2 && /nội suy/.test(c.ct.join(" ")) === trongBang ? ["ghi nội suy hay tra bảng 12.2 không khớp"] : [])]
      : b === 0 ? (c.ct[0].includes(v.kieu === 2 ? "uốn + xoắn" : "chỉ uốn") ? [] : ["loại tải của trục không khớp"])
      : b === 1 ? (new RegExp(`chọn\\}\\\\;${String(cSo).replace(".", "\\{,\\}")}\\\\;`).test(c.ct[1]) ? [] : [`đường kính tiêu chuẩn nhỏ nhất đạt (dãy ở mục 12.2) phải là ${String(cSo).replace(".", ",")} mm`]) : []
  };
};

/* Chương 13. Ổ trục: (13.4), (13.6) – (13.8); ổ bi đỡ chặn α = 26°: e = 0,68, X = 0,41, Y = 0,87 */
G[13] = (b, v) => {
  const ty = v.R ? SG(v.P / v.R) : Infinity, nang = ty > .68, X = nang ? .41 : 1, Y = nang ? .87 : 0, Q = (X * v.R + Y * v.P) * v.Kt / 10, C = BANG_O[30][v.C][1] * 1000, L = (C / v.Q) ** 3, Lh = L * 1e6 / (60 * v.n), Lc = 60 * v.n * v.Lh / 1e6, Ctt = SG(v.Q * Lc ** (1 / 3)), chon = BANG_O[v.d].find(o => o[1] * 1000 >= Ctt), d = v.m < 4 ? [10, 12, 15, 17][v.m] : 5 * v.m;
  return {
    tinh: { ...(v.R ? { k: ty } : {}), X, Y, Qq: Q, C, L, h: Lh, Lc, Ct: Ctt, dd: d, "chon.0": chon?.[0] },
    ky: { d, Q, L: b === 5 ? Lc : L, L_h: Lh, C_tt: Ctt, C: (chon ?? BANG_O[v.d].at(-1))[1] * 1000, R: 0 }, khac: b === 2 ? [ty] : b === 5 ? [Ctt] : [],
    trong: [v.m, 5, v.P, v.R, X, Y, v.Kt / 10, C, v.Q, 3, 10, 6, L, 60, v.n, v.Lh, Lc, .0012, .006, .01, .03, .001, .008],
    nhan: [[/^d = NUM × 5 = NUM mm$/, [v.m, d]], [/^d = NUM mm \(nhớ riêng\)$/, [d]], [/^Pa\/R ≈ NUM$/, [ty]], [/^NUM N$/, [[v.R, v.P, Q]]], [/^Pa\/R ≈ NUM [≤>] e = NUM$/, [ty, .68]], [/^Lh ≈ NUM giờ/, [Lh]], [/^Ổ bi đỡ lắp trục NUM mm/, [v.d]], [/^Ctt ≈ NUM kN$/, [Ctt / 1000]], [/^NUM$/, [b === 4 ? [1, 10, 100, 1000, 10000] : BANG_O[v.d].flatMap(o => [+o[0], o[1]])]], [/^chọn ổ NUM$/, [+chon?.[0]]]], boNhan: [/^\d là: /, /^L₁₀ \(triệu vòng\), ổ bi m = 3$/, /^\d$/, /Nếu là mã/],
    ket: c => b === 5 ? [...(!!c.xau !== !chon ? ["màu không khớp với việc có ổ đạt"] : []), ...(chon ? (c.nhan.includes(`chọn ổ ${chon[0]}`) && c.ct[1].includes(`ổ ${chon[0]}`) ? [] : [`ổ nhỏ nhất đạt phải là ${chon[0]}`]) : /không ổ nào đủ/.test(c.ct[1]) ? [] : ["không báo không ổ nào đủ"])]
      : b === 3 && v.R + v.P > 0 ? (c.nhan.some(t => nang ? /phải tính vào/.test(t) : /bỏ qua được/.test(t)) ? [] : ["câu nhận xét lực dọc trục không khớp e"]) : []
  };
};

/* Chương 14. Khớp nối: M_t = K·M_z; then bằng (6.2), (6.3) với [τc] = 100, [σd] = 120 */
G[14] = (b, v) => {
  const Mz = N955 * v.N / v.n, Mt = Mz * v.K / 10, [, bb, h] = thenTheoTruc(v.d), tau = SG(2 * Mt / (v.d * bb * v.lt)), sig = SG(4 * Mt / (v.d * h * v.lt)), ok = tau <= 100 && sig <= 120;
  const lech = v.l === 0 && v.e > 0 || v.l === 2 && v.e > 5, chon = v.b ? 2 : v.a ? 1 : 0;
  return {
    tinh: { Mz, Mt, b: bb, h, tau, sig, ok, xau: lech, chon },
    ky: { "n_I": v.n, "n_đc": v.n, M_z: Mz, M_t: Mt, "\\tau_c": tau, "\\sigma_d": sig, "[\\tau_c]": 100, "[\\sigma_d]": 120 }, khac: b === 0 ? [v.n] : [100, 120],
    trong: [N955, v.N, v.n, v.K / 10, Mz, 2, 4, Mt, v.d, bb, h, v.lt],
    nhan: [[/^cả hai trục cùng quay NUM vòng\/phút$/, [v.n]], [/^NUM N·mm$/, [[Mz, Mt]]], [/^nhân K = NUM để/, [v.K / 10]], [/^Mt ≈ NUM N·m$/, [Mt / 1000]], [/^d = NUM mm$/, [v.d]], [/^NUM × NUM × NUM$/, [bb, h, v.lt]], [/^cắt: NUM \/ NUM$/, [tau, 100]], [/^dập: NUM \/ NUM$/, [sig, 120]]],
    ket: c => b === 5 ? [...(!!c.xau === ok ? ["màu không khớp điều kiện bền"] : []), ...(c.nhan.includes(ok ? "Then thỏa điều kiện bền" : "Then không thỏa điều kiện bền") ? [] : ["câu kết luận trên hình không khớp"])]
      : b === 2 ? (!!c.xau !== lech ? ["màu không khớp với độ lệch"] : []) : b === 4 ? (c.ct[0].includes(["nối trục chặt", "nối trục bù", "nối trục đàn hồi"][chon]) ? [] : ["loại nối trục được chọn không khớp"]) : []
  };
};

export const giai = (chuong, buoc, v) => G[chuong](buoc, v);
