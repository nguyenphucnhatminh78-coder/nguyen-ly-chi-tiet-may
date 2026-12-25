/* Sinh số liệu có hạt giống: cùng chương, bước, seed luôn ra cùng số liệu.
   Số liệu là một dãy thao tác mà sinh viên làm được trên trang: mở bước, kéo thanh. Trị số luôn nằm trên lưới của thanh kéo,
   và sau mỗi lần kéo đều gọi chan() như trang. */

export const NGUONG_CHAY_HET = 60000;

function boSinh(...hat) { // xmur3 + mulberry32
  let h = 1779033703 ^ hat.length; for (const c of hat.join("|")) { h = Math.imul(h ^ c.charCodeAt(0), 3432918353); h = (h << 13) | (h >>> 19); }
  h = Math.imul(h ^ (h >>> 16), 2246822507); h ^= h >>> 13; let a = h >>> 0;
  const r = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  for (let i = 0; i < 4; i++) r();
  return { r, n: k => Math.floor(r() * k), chon: d => d[Math.floor(r() * d.length)] };
}
export { boSinh };

export const soNac = ([a, z, s]) => Math.round((z - a) / s + 1e-9) + 1;
const tron = x => +x.toFixed(6);
export const nac = ([a, , s], i) => tron(a + s * i);
export const macDinh = mp => Object.fromEntries(Object.entries(mp.so).map(([k, t]) => [k, t[3]]));
export const soToHop = (mp, b) => mp.buoc[b].keo.reduce((p, k) => p * soNac(mp.so[k]), 1);

/* Những cặp thanh có thể bằng nhau: cùng loại đại lượng */
const CAP = { 2: [["r", "l"]], 3: [["z1", "z2"], ["z2", "z3"], ["n", "c"]], 5: [["b", "ld"]], 8: [["D1", "D2"]], 9: [["z", "z2"]], 11: [["z1", "z2"]], 12: [["a", "b"]], 13: [["R", "P"]] };

const cungSo = (N) => { // số nguyên tố cùng nhau với N, để rải các tổ hợp
  const u = (a, b) => b ? u(b, a % b) : a; for (let p = Math.max(1, Math.floor(N * .618)); ; p++) if (u(p, N) === 1) return p;
};

/* Trả về { seed, loai, thaoTac: [{b} mở bước | {k, x} kéo thanh], v: số liệu cuối cùng } */
export function sinhDe(mp, chuong, buoc, seed) {
  const g = boSinh(chuong, buoc + 1, seed), keo = mp.buoc[buoc].keo, N = soToHop(mp, buoc), nho = N < NGUONG_CHAY_HET, tt = [];
  let loai;
  const chonNac = k => nac(mp.so[k], g.n(soNac(mp.so[k])));
  const mut = k => nac(mp.so[k], g.r() < .5 ? 0 : soNac(mp.so[k]) - 1);
  // Bước nhỏ: seed 0 … N−1 đi hết mọi tổ hợp, mỗi tổ hợp đúng một lần, các thanh khác ở số ban đầu.
  // Bước lớn, hoặc seed từ N trở lên: 60 % số ca có kéo thêm thanh ở bước khác trước rồi mới sang bước này (số đó vẫn giữ và có khi được dùng ở bước này).
  const het = nho && seed < N;
  if (!het && g.r() < .6) {
    const ngoai = mp.buoc.flatMap((x, b) => b === buoc ? [] : x.keo.filter(k => !keo.includes(k)).map(k => ({ b, k })));
    if (ngoai.length) for (let i = 1 + g.n(4); i--;) { const { b, k } = g.chon(ngoai); tt.push({ b }, { k, x: chonNac(k) }); }
  }
  tt.push({ b: buoc });
  if (het) {
    loai = "het"; let i = (seed * cungSo(N)) % N;
    for (const k of keo) { const n = soNac(mp.so[k]); tt.push({ k, x: nac(mp.so[k], i % n) }); i = Math.floor(i / n); }
  } else {
    const u = g.r(), x = Object.fromEntries(keo.map(k => [k, chonNac(k)]));
    if (u < .60) loai = "deu";
    else if (u < .85) { loai = "mut"; const c = [...keo]; for (let i = 1 + g.n(Math.max(1, Math.ceil(keo.length / 2))); i-- && c.length;) { const k = c.splice(g.n(c.length), 1)[0]; x[k] = mut(k); } }
    else {
      const cap = (CAP[chuong] || []).filter(([a, b]) => keo.includes(a) && keo.includes(b)), khong = keo.filter(k => mp.so[k][0] <= 0 && mp.so[k][1] >= 0), ds = ["moi-mut"];
      if (cap.length) ds.push("bang-nhau"); if (khong.length) ds.push("bang-0"); if (chuong === 13 && keo.includes("R") && keo.includes("P")) ds.push("doc-truc-lon");
      loai = g.chon(ds);
      if (loai === "moi-mut") for (const k of keo) x[k] = mut(k);
      if (loai === "bang-nhau") { const [a, b] = g.chon(cap), [p, q] = [mp.so[a], mp.so[b]], ch = []; for (let i = 0; i < soNac(p); i++) { const z = nac(p, i); if (z >= q[0] && z <= q[1] && Math.abs((z - q[0]) / q[2] - Math.round((z - q[0]) / q[2])) < 1e-6) ch.push(z); } if (ch.length) x[a] = x[b] = g.chon(ch); }
      if (loai === "bang-0") x[g.chon(khong)] = 0;
      if (loai === "doc-truc-lon") { const [a, b] = [x.R, x.P]; x.R = Math.min(a, b); x.P = Math.max(a, b); if (x.R === x.P) x.R = 0; }
    }
    const tu = [...keo]; while (tu.length) { const k = tu.splice(g.n(tu.length), 1)[0]; tt.push({ k, x: x[k] }); }
  }
  return { chuong, buoc, seed, loai, thaoTac: tt, v: lamTheo(mp, tt) };
}

/* Làm lại dãy thao tác trên một bộ số, đúng thứ tự trang làm (mở bước rồi chan, kéo rồi chan) */
export function lamTheo(mp, tt, v = macDinh(mp), b = 0) {
  for (const t of tt) if (t.b !== undefined) { b = t.b; mp.chan(v, "", b); } else { v[t.k] = t.x; mp.chan(v, t.k, b); }
  return v;
}

/* Thao tác để đưa trang tới đúng số liệu của một ca hồi quy: kéo từng thanh ở bước có thanh đó, cuối cùng về bước cần xem */
export function thaoTacTu(mp, buoc, soLieu) { const tt = []; for (const [k, x] of Object.entries(soLieu)) { const b = mp.buoc[buoc].keo.includes(k) ? buoc : mp.buoc.findIndex(y => y.keo.includes(k)); if (b >= 0) tt.push({ b }, { k, x }); } return [...tt, { b: buoc }]; }
/* Số seed cần chạy cho một bước khi muốn ít nhất `so` ca: bước nhỏ thì chạy hết mọi tổ hợp */
export const soSeed = (mp, b, so) => { const N = soToHop(mp, b); return N < NGUONG_CHAY_HET ? Math.max(N, so) : so; };
/* Thanh nào có trị số ngoài khoảng hoặc không nằm trên nấc (sinh viên không kéo tới được)? "" nghĩa là hợp lệ */
export const loiLuoi = (mp, v) => Object.entries(mp.so).filter(([k, [a, z, s]]) => !(v[k] >= a - 1e-9 && v[k] <= z + 1e-9 && Math.abs((v[k] - a) / s - Math.round((v[k] - a) / s)) < 1e-6)).map(([k]) => `${k} = ${v[k]}`).join(", ");

/* Phiên kéo thả: n thao tác liên tiếp trên trang (mục 2.1). Trả về các thao tác và trạng thái phải có ở cuối.
   {b} mở bước, {k, x} kéo thanh k, {goc} bấm "Số ban đầu", {tai} tải lại trang */
export function phienKeo(mp, chuong, seed, n = 20) {
  const g = boSinh("phien", chuong, seed), v = macDinh(mp), tt = []; let b = 0; mp.chan(v, "", 0);
  for (let i = 0; i < n; i++) {
    const r = g.r(), keo = mp.buoc[b].keo;
    if (r < .25 || !keo.length) { b = g.r() < .5 && b ? b - 1 : g.n(mp.buoc.length); tt.push({ b }); mp.chan(v, "", b); }
    else if (r < .33) { Object.assign(v, macDinh(mp)); tt.push({ goc: 1 }); }
    else if (r < .43) { tt.push({ tai: 1 }); mp.chan(v, "", b); }
    else { const k = g.chon(keo), x = nac(mp.so[k], g.n(soNac(mp.so[k]))); v[k] = x; mp.chan(v, k, b); tt.push({ k, x }); }
  }
  return { thaoTac: tt, v, b };
}
