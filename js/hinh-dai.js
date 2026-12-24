/* Hình vẽ mới của Chương 8 (thay các hình cũ trong giáo trình). Mỗi hình đặt vào thẻ có data-h="số hình". */
"use strict";
{
  // Màu kỹ thuật chung (js/ve.js): lực luc, phản lực phan, chuyển động vt, khâu dẫn dan, bị dẫn bd, kích thước và góc phu
  const M = { ink: "#2b3442", blue: "#005ac8", red: "#cd1e1e", green: "#008246", steel: "#dfe5ee", mid: "#9aa7ba", rub: "#3b4454", org: "#e88b3a", cord: "#f2b632", soft: "#eaf1fd", luc: Ve.M.luc, phan: Ve.M.phan, vt: Ve.M.vt, dan: Ve.M.dan, bd: Ve.M.bd, phu: Ve.M.phu, gia: Ve.M.gia };
  let dem = 0;
  const f = x => (+x).toFixed(1);
  const T = (x, y, s, o = {}) => `<text x="${f(x)}" y="${f(y)}" text-anchor="${o.a || "middle"}" fill="${o.c || M.ink}"${o.i ? ' font-style="italic"' : ""}${o.b ? ' font-weight="700"' : ""}>${s}</text>`;
  const sub = (a, b) => `${a}<tspan dy="4" font-size="11">${b}</tspan><tspan dy="-4" font-size="1"> </tspan>`;
  const L = (d, o = {}) => `<path d="${d}" fill="${o.f || "none"}" stroke="${o.s || M.ink}" stroke-width="${o.w || 1.5}"${o.d ? ` stroke-dasharray="${o.d}"` : ""}${o.m || ""} stroke-linejoin="round" stroke-linecap="round"/>`;
  const R = (x, y, w, h, o = {}) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${o.r || 0}" fill="${o.f || "none"}" stroke="${o.s || M.ink}" stroke-width="${o.w || 1.5}"/>`;
  const C = (x, y, r, o = {}) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${o.f || "none"}" stroke="${o.s || M.ink}" stroke-width="${o.w || 1.5}"${o.d ? ` stroke-dasharray="${o.d}"` : ""}/>`;
  const P = (cx, cy, r, a) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  const S = p => f(p[0]) + " " + f(p[1]);
  // Nền trắng dưới chữ (viền trắng vẽ trước nét chữ) để chữ không lẫn vào nét vẽ phía sau
  const nen = s => s.replace("<text ", '<text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" ');

  // Khung hình: có sẵn đầu mũi tên và nét gạch mặt cắt, mã riêng cho từng hình
  function khung(w, h, ten, ve, ox = 0) {
    const id = "hd" + ++dem, mt = {};
    for (const c of ["ink", "blue", "red", "green", "luc", "phan", "vt", "dan", "phu"]) mt[c] = ` marker-end="url(#${id}${c})"`;
    mt.hai = ` marker-start="url(#${id}ink)" marker-end="url(#${id}ink)"`;
    mt.gach = `url(#${id}g)`; mt.gachx = `url(#${id}x)`;
    const than = ve(mt), chuNho = Math.min(14, ...[...than.matchAll(/font-size:([\d.]+)px/g)].map(q => +q[1])), hepNhat = Math.min(w, Math.ceil(Math.max(w > 400 ? w * .86 : 0, w * 9.6 / chuNho)));   // chữ nhỏ nhất trong hình không dưới 9,5 px, như js/ve.js
    return `<svg viewBox="${ox} 0 ${w} ${h}" style="width:min(100%,${Math.round(w * 1.12)}px);min-width:${hepNhat}px"${w > 400 ? ' class="rong"' : ""} role="img" aria-label="${ten}"><defs>${["ink", "blue", "red", "green", "luc", "phan", "vt", "dan", "phu"].map(c => `<marker id="${id}${c}" viewBox="0 0 10 8" refX="9" refY="4" markerWidth="10" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path d="M10 4 0 0 3 4 0 8Z" fill="${M[c]}"/></marker>`).join("")}
      <pattern id="${id}g" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#e9f0fb"/><path d="M0 0V6" stroke="#6f8fc4" stroke-width="1.3"/></pattern>
      <pattern id="${id}x" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="5" height="5" fill="#e5e9f0"/><path d="M0 0V5M0 0H5" stroke="#8b97a9" stroke-width=".9"/></pattern></defs>${than}</svg>`;
  }

  // Tiếp tuyến ngoài của hai bánh đai, dùng cho mọi hình có dây đai
  function dai(x1, y1, r1, x2, y2, r2) {
    const t = Math.atan2(y2 - y1, x2 - x1), b = Math.asin((r2 - r1) / Math.hypot(x2 - x1, y2 - y1)), u = t - Math.PI / 2 - b, d = t + Math.PI / 2 + b;
    const p = { b, u, d, a1: P(x1, y1, r1, u), a2: P(x2, y2, r2, u), b1: P(x1, y1, r1, d), b2: P(x2, y2, r2, d) };
    p.path = `M${S(p.a1)}L${S(p.a2)}A${r2} ${r2} 0 ${b > 0 ? 1 : 0} 1 ${S(p.b2)}L${S(p.b1)}A${r1} ${r1} 0 ${b < 0 ? 1 : 0} 1 ${S(p.a1)}Z`;
    return p;
  }
  const banh = (x, y, r, n = 5, mau = M.steel) => C(x, y, r, { f: mau }) + C(x, y, r * .8, { f: "#fff", w: 1 }) + Array.from({ length: n }, (_, k) => L(`M${S(P(x, y, r * .2, k * 2 * Math.PI / n))}L${S(P(x, y, r * .8, k * 2 * Math.PI / n))}`, { s: M.mid, w: Math.max(3, r * .1) })).join("") + C(x, y, r * .2, { f: "#fff" }) + C(x, y, 2, { f: M.ink });
  const cung = (x, y, r, a, b, o) => L(`M${S(P(x, y, r, a))}A${r} ${r} 0 ${Math.abs(b - a) > Math.PI ? 1 : 0} ${b > a ? 1 : 0} ${S(P(x, y, r, b))}`, o);
  const truc = d => L(d, { s: "#7a869a", w: 1, d: "12 3 2 3" });
  const dan = (d) => L(d, { w: 1 });

  // Ảnh kết xuất từ mô hình 3D, đặt nền cho nhãn chữ và mũi tên
  const anh = (ten, x, y, w, h) => `<image href="hinh/dai/3d/${ten}.webp" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
  const nhan = (x0, y0, x1, y1, s, a = "start", o = {}) => L(`M${x0} ${y0}L${x1} ${y1}`, { w: 1.2 }) + C(x0, y0, 2.2, { f: M.ink, w: 1 }) + T(x1 + (a === "start" ? 5 : a === "end" ? -5 : 0), y1 + (a === "middle" ? -6 : 5), s, { a, ...o });

  const H = {
    /* Ảnh chụp của giáo trình: số 1, 2, 3 và mũi tên in sẵn trên ảnh bằng phông có chân. Đặt lên ảnh các mảng vá nhỏ
       (tô lại nền từ các điểm ảnh xung quanh, ảnh webp) để xóa số, gạch ngang, mũi tên cũ, rồi đánh số lại bằng Ve.nhan
       như các hình khác. Tọa độ mảng vá và điểm chỉ theo điểm ảnh của ảnh gốc 782 × 787, thu về rộng 360. */
    "8.1": () => khung(360, 362, "Ảnh bộ truyền đai thang: bánh dẫn nhỏ số 1, bánh bị dẫn lớn số 2, dây đai số 3", () => {
      const k = 360 / 782, q = (x, y) => [x * k, y * k];
      const va = [
        [218, 584, 36, 36, "UklGRmIDAABXRUJQVlA4TFUDAAAvI8AIEA0obNu2gWx3t/8fnB4R0f8JAPCccxp8emnYpL7nl8T1Dfjs/WtSyV2SYvteSRooSNuAiX/fOxIEAikOYYQFAkn+lCOM0H+FSRsw3X0FHwUP7ThEiSImGCRo29u2zQcSIKXu3Vvsdf8D7V3bIp46iuTcAEDQtm2c6fwhvwrbtm2o/n/ysIG0bVLnv/IxcNtIUZrFY3wEFBfkxXtLcPMUODtwN0c3igbMwe7GfYWhDxkA/gLe3t0o0HW8CAoqFCOWWDb7jkGRqOaaRwwUFIOwEWAW7G7yDYeNlhoFEquTyTyhbmopABUFETtAP3HcWFFTQsRj4KqzwIsVRTUiZqz0uIOdYccowxSRUkYRwnG2oix1KEw6piGlQDdWtocf724ydcimoKKULIbCcDPBQosNQ0MvHQUVio7n2B4bCgQFFYpaqikiUcaEvlhp6IgZ0MwKFA0P4hG2LUOGlCJns6JGj47oY8IMMCEEFWZu4xZ2dlKRZrqZxEJh0LDRYNDSAaCGakSKQaxUc9qAnSi6zMXQjMGkQcOgAeL+mAQRiAgqGAeB9phxJ8wYTAwafTTMAHdwe0wDEMFG4Bhmib3mTtyPVqIbg4lGB9RlxoQgBIBCeLhZyk7zJw5YwJBSi0EHEFbD0NGiAaziAAObnsy/OJoFMurG0KNDASq0tBEGEAxARGyz4B/+czKlQBNux90xbxrMGCJseMPwAOHFhbFF5o/N3zgEBDIz78i0NFgYNGyIcXgALwDjMbDtEbHKbdwyvTRpw6ChQhFkEjIEMczmMGPFrWbGNPqwMNjQUFAygSAJyhjbrjC0yAYTg4YidRCyoSQBKMRAjLHHgJQqGorMKllDASjJOCsYGGYpO2TZSCMoUVBRDQIcFBcQRCAJBiKW2NGHg40gCkqAdRAxZ8/42ORf/MW/OMWAgxAjxUsAIhzrRQPhm3DZ3PEn/MRZFyCG4QV4cTBAEBFxxZDtHR9wQgIBEBAZMhggMOBahgyzvcCKwAEEiItfiHRgNm/zMHs7CdmfdwgAAoLhApCNyoGA2OsEQXEhHCBjjUuM4qBAIC6YiBCUIQZgHMGGAYKB4Q+4LFCmALiwAYlh+IJxDPA3EJdPDHEAl8QwfKz+SzeZyPRBYCAAAA=="],
        [420, 394, 35, 31, "UklGRrgCAABXRUJQVlA4TKsCAAAvIoAHEA0gaNs2Wtvl/DF/5RDRf7VpGzDJ1v/wFD+upUwFIkqCe/CAPYbEbmekgaK2bSDzRzkg+90QFLRtw2LvAAmZtE38q6yMXaP/E6B76AUAKy01CbaBNIQAvxoJzra3bUPN7H28otfvCbKH3GXJucEXL3b9clC5i1Czh9j1gXAFdRoK27Zt6I7/TxbDtm0jUftP3N5jAUGR/6NNgCIAD/7/bBDH3YoFFMvgMT3CNtawMlbLBngsHnaxN9ZiFTdERp+Z6uE7zw4Vh/i7gvcbYLqQkYBpinh4m6Ox1CyNlXj5kmnmMlqjJcowBaPix9GmWIrFsYiFmAPbxUhOBq1loMRf2A70wRmeXPyaRQTD53lLCKhN3kKeIA0Afv0aL0UvkW3hM70wagzRKoNkyZkK5K+PkeQHY2chMD9m0AsHSiAHMgBcbCKDJPZxKODnGL36GTV0NsAky+gAPy/LaMRNrx7cKEDU4g3DTPh0GCZAZQDXqIBF44cJNh3AHnxjjD8AaQBIY4Lm/BWzAeZiIiLT50yqcJkxHfCzLxfGAE5yiGc86Vf1abZeaG6UUQFoVwyslvFF/895jxk4DswAuRO4ooQ48cP0q79ZXlRVbh0gDgCsV/6LD/PDMNVpXf0AAKvFKTNUYb2ASGOqVFIO4GCtc6IbPXZjoBzqQiq2KwVDWGgtDqKdaEGO4U1Ztpp2HAlu7AAO4got0No6YPg+iaNxFClYlyUESmwj1hNoZ5VxQJ40h8vdfmwLnwfAx0gFREQa45sLIFeNwOVlsiTmCJtLGpKi8Vb8MGbqHIZiAaDEDrbBdgBIwpNpfWUAZZJFLdo1jbhiF9N0AEgyGF4j3lJcTguRZiruzaf7LM8n/5aFCjFm0nxU5vVJZwCQ9E3dO/fDjk7YMQAk2dycEAA="],
        [516, 159, 33, 32, "UklGRroBAABXRUJQVlA4TK0BAAAvIMAHEA0obts2giMhv+w/cHqsENH/CchdDV+Vo/BAeinOHBTIQiCQhLC/8AoDMfj9z8BRgEaOtG2K3PTC2SXZPgDDMXwAh8zMDLmYYaDKB3gNPcJ/emvFUoemjr6ayKWMQNLGvX/nCwiK/B9NQFDk/2gT4IhJFiV7QKV4FqoMOV6AcvRQhmJ7gMpZVF8pZUNFIHplofJyKo/KQ+UVqTy9PMPxEu+QK/OzeITH4/n3BZ3S/dpHxdwfd3DP7mMiWmhJGx072HJWwJu4jhtxMyaAtcxsy9pmNoNpKNs1Ozmu2sfijjNcOME2zcyV1sdMiRnG43KciIFxyT6jdYAaNpc3l5c3l5N3ZzqW0EU7Y1dsBu3T39tcBveRWN5c3qRhfSbizNFiiv3GEuCpccZyotmDKoawGJI70Xug9hXOapYTDd6do/BnCUBTCJFNOIphWmakgoZlqjB9pkJLgWZsGZguMYTKO9DspdpZjJYJJHMnhskyZTE1rTBL/cpX5EBSCpNn0qBVWmL/Sb+cUag0EmMxYd8i9M0AKwCQvtFGY3ZgBArWQjswAxW0UNKBRQAA"],
        [18, 394, 155, 158, "UklGRmgCAABXRUJQVlA4TFwCAAAvmkAnENfBtJEkRz35x3nwqHk3TT8Etm0jOdL0X+elF7o3I7VtGzny77/ml9/moPnvQXsLQIgfJQghRRJJJJHE/UwKkAZ8CAFIAWqlQohArVT6ve8lUqkU7XPdba0O1Mp+Y1RzNgbZkiSrjnM9ozN7zh75apnNzIz6/y+7V35SjNnuiuj/BKx/2NrW/e+///7777/fdgb5VvnW7bDe1luBHzEOJVY5cSiKSkYcSQpkGZGkQHLLSQCSk5GowIQhIU2qUeTGkAgJimLZaXUGtsxWXK76piEd0KP4DJ4PbNZBsnQwcSRF7elgIilqG6/SwUxU2nK1nw7wqNNO83zQNYEoTjrokwCpjumgUuZpPR1sihqWDjAcTbEhHcjwOYZ0IHOKJAxPB8aMAKUDQ4EkB0sH1EbMDaSDsUWRHAPSQSszGJAOzGcAKR1YTCSpjumA4khS1L6q6WDY0HolHcQcIEsHIZeCGpKlAwcUIMnSAYOXqASSlA4s6sa+nw6apArq4/7NdNBpAhj3j67SwVj7dKnV2NMBS9FhSa9u6eBg7NNWi1s66FSaIAo9HVQxDag9HaCmGrOeD8ZegyJQ7emgh+apLR2YA0VSyNLBIHPKFNIBg8Mc+cC/0UgHMjYN6cDAiyaQDoxFkRyDIR1QAmnCkA96jeLY9Fo66OGbLR24gbMoAZ4OBpkvyk7d7Yp0wGCLndbH/UOW+cAWO7vXD2/cuXf36iQdXF7s7t24/+jZ86e3j9PB5fnprYcvXr9782Cd0IuzG09evf/0eZ3TvcdvP35ZZ/Xeyw9f08KD56QX"],
        [186, 162, 170, 179, "UklGRj4DAABXRUJQVlA4TDEDAAAvqYAsEM/BOJKkNgMBkn8Q8DeSduSCYNBIUqQGgfgXgQG4pxi0bSQpA3D5g9gD8J/nX23aBsyYnjvyvwkLYiCE5UPfhZ+PQCzAQiiCQCwEoYFffgyhCP2u76UgAZGf83nMcxL5GXvr+3B+n7aWMkadw0DR2va2bUMAPwwGCp299x7du9X93xnJDJn8utv3i+j/BBz/oB62/X///e+/v0Gkef5IMRLgTy9CAp/g7iXwye5YAp/4LiXwhdybBL64e5LAF3svEvji70ICb+L2JfBWblwCvJ2blgBv6ZYlwBolwDpZKFRCKUjoREInEjpBEookFAmdIAlFEookFEkoklAkoUhCoRRKJaFQCqWSUCiVhOKPKX7XFNs7lU6uOMD7xOnF3CLVFqCRx0OUtjkfuRkcd/DTpZNjxzg9ZLJdZCp2DFLAJyvzjBCswYcALg6w87Bp2zi4BDWws9XBbrZrFGerAx2aaxQbebgy9VZjXrM6XDmsQFWH6UNQh1oWA5zVAbssZ8uDvZBty0NZzrYHdbDXHOowuNjOdnGoQ66xYqsD4byS5WFgKdtWh4EFZ9vqMLgsZtvq4JhhO1sdKHYsj/IwrNQ2ykM01wBqZKvDNLYa82yrQ2+VWcm2OtSoBGVmdaDVKPNsy0MriwFNHobs4oDmbnUYmNXmsaEOQwlqs8d+uK4OJdp87NPVO+pAn5npynXkoQXVY5/Or9DVIQe1dSYb1CGXaO6AXdQhO5pHN1OyOlDavEbJgzx0mmtQsgd5mFoNSrYHUIcodl5Vh8GrxaEOw0KxA9SBbBc75vKQY7W2SR3qUm1jn9ShfcgVdYhcDAt31CHbJZr7dH4FdWDIUdvYD9OhycOCO26R1cFtuQZZHfrYKhCA1aHXWK2oA0NZgiwPXitZHmaVgJKtDq0uxlwdAtt1WR1K63Y9a+6HK+rAdKmdtbFfvnLjnjyMlbOxn1+7eQerQy51PFy5fufe/bu31GGIdrhy897DJ08f/aIOpfYrtx88f/maF7+qQ7Qrdx6/fPfF1++f/aYO9DtP33z57Xd+cRT45vO333z/409HiZ+8+eqHn48iP3/15ijzPeQGAA=="],
        [367, 0, 164, 173, "UklGRuICAABXRUJQVlA4TNYCAAAvowArEC/CKpKkVrPy8G8EvsILS0YDo7aRJKUH3fJHsvu71wzaRnKUwXf8eXzvP5l/hUkbMN19xX+TWgDuj6oFEtDSng2glgAKK1KjBqRGDaD//zVq1Aiw+t7Pe79M/svfLx6TtC/yeQjboAlNaIGkggGFwv4YGCRa2562TTqlSpWoKzNzO+aQg4X7v6ZYvwd2v/H2fRH9Z+S2jSNb02d2b1N/8PB5176d9Yj833/9v1L/5Der4Z9mOUno5FJXX06l57xC5eWdpLKDVHkFX6IKgqt+lCTlhkBVXq58BcYOsMimcan6ikl1yVKnXfmCyteMJblHMC+XrBz6WuXXtwpAydWwSUGSnARqn5Cr0BHUXiYtWDGi2m8F+egLfuOgnXMKRGhYgaNA0AgkARLNEiJhQyYrj4ylFEnQIA3gGq3A4RWID+cDSXiEKPNJIqMTJYDEJUsNWlZGDhqflsxPvbD91BgbTvJQTwTggNiY3klQ5BK03Zd1BEc0EBpLBmwDFD3C876cEB6lxRwnSdBIAj6M0PVywoqg/ZcYMbsvB+8sLWG8zssTgCBcRTwp4fvYkhG4Y2qRhHEREUZ+/PYMxIgXxAGJ0jdshPc7IULDhNzYlmNjOXiPmiS6A3/A+DbjzCP2j+DLaycaYWv0koTwUVNBkgP4sQV8LJmHV3QEyxy0xnSpQ/c8LDK2SJLYiE8lJd2h0dFSVDOwIWi0Z7SaoeHrDhpLi7k0j+2/i7FJLuTJE2S0Zho3pDq2xvGwKU0aup2vIyMbcpxkJiNsJBlplCGDA3I4yj1FRj9TwmR6j4weMw1z3UFjpZsKHJkGI45nEBq5yKQXMoYTjUcckiMi4246GWXq9khBYzLs91bX1skeNLLl1fXNnd293U1kzGq3dg9Ozs6Pt5GxIR6cXt08v94fQstuH148e/Xm9dEDNG8fXL58+/7DAzjvnr549/FB+Lh5AOiecFo="]
      ].map(([x, y, w, h, d]) => `<image href="data:image/webp;base64,${d}" x="${f(x * k)}" y="${f(y * k)}" width="${f(w * k)}" height="${f(h * k)}"/>`).join("");
      // [điểm chỉ vào chi tiết, đầu dây dẫn phía ngoài (chỗ gạch ngang cũ), số]
      const so = [[q(251.7, 616.7), q(92, 484), "1"], [q(453.3, 422.7), q(263.5, 261.5), "2"], [q(546.7, 188), q(432, 76.5), "3"]];
      return `<image href="hinh/dai/8-1.jpg" x="0" y="0" width="360" height="362.3"/>` + va + so.map(([t, b, s]) => Ve.nhan(t[0], t[1], b[0], b[1], s, "middle", { b: 1 })).join("");
    }),
    "8.2b": () => khung(440, 290, "Các lớp của đai dẹt: lớp trên, lớp lõi chịu kéo, lớp dưới", () => anh("h2b", 0, 28, 440, 240)
      + nhan(115, 85, 140, 28, "lớp trên (bảo vệ)", "middle") + nhan(262, 128, 300, 62, "lớp lõi chịu kéo", "middle") + nhan(366, 172, 366, 232, "", "middle") + T(432, 250, "lớp dưới, phủ cao su", { a: "end" }) + T(432, 268, "đặc biệt để tăng ma sát", { a: "end" })),
    "8.2c": () => khung(350, 270, "Bánh đai dẹt cắt một phần tư: vành lồi ở giữa, trên có dây đai", () => anh("h2c", 10, 0, 360, 270)
      + nhan(166, 11, 112, 20, "đai", "end") + nhan(170, 34, 112, 56, "vành", "end") + nhan(212, 17, 292, 26, "chiều cao lồi") + T(297, 46, "0,3 ÷ 1,2 mm", { a: "start", b: 1 }) + nhan(212, 107, 292, 86, "mayơ") + nhan(262, 134, 300, 150, "trục"), 58),
    "8.3a": () => khung(400, 280, "Cấu tạo đai thang: vỏ bọc, sợi chịu kéo, lõi cao su", () => anh("h3a", 0, 14, 400, 260)
      + nhan(210, 48, 262, 22, "vỏ bọc") + nhan(316, 150, 340, 70, "sợi chịu kéo", "middle") + nhan(236, 218, 318, 250, "lõi cao su")),
    "8.3b": () => khung(400, 330, "Đai thang trong rãnh bánh đai và các lực pháp tuyến ở hai mặt bên", m => anh("h3b", 0, 44, 400, 260)
      + L("M200 8V50", { s: M.luc, w: 3, m: m.luc }) + T(212, 24, sub("F", "b"), { a: "start", c: M.luc, b: 1 }) + L("M76 136 143 112", { s: M.phan, w: 3, m: m.phan }) + L("M324 136 257 112", { s: M.phan, w: 3, m: m.phan }) + nen(T(68, 144, sub("F", "n"), { a: "end", c: M.phan, b: 1 })) + nen(T(332, 144, sub("F", "n"), { a: "start", c: M.phan, b: 1 }))
      + L("M165.400 167.500 200 262.500 234.600 167.500", { s: "#7fe0a8", w: 1.6, d: "4 3" }) + cung(200, 262.5, 66, -Math.PI / 2 - .349, -Math.PI / 2 + .349, { s: "#7fe0a8", w: 2.2 }) + T(200, 190, "α", { c: "#fff", b: 1 })
      + T(200, 324, "Đai chỉ tì vào hai mặt bên, không chạm đáy")),
    "8.3c": () => khung(400, 250, "Các lớp vật liệu trong đai thang", m => {
      const w = y => 90 - (y - 50) * .364;   // góc đỉnh 40°
      const lop = (a, b, mau) => L(`M${200 - w(a)} ${a}H${200 + w(a)}L${200 + w(b)} ${b}H${200 - w(b)}Z`, { f: mau, w: 1 });
      const s1 = Array.from({ length: 11 }, (_, k) => C(140 + k * 12, 90, 4.6, { f: "#cfe0fb", s: M.blue, w: 1.2 })).join("");
      return `<g>${lop(50, 170, M.rub)}</g><g transform="translate(200 108) scale(.9) translate(-200 -108)">${lop(50, 78, "#f5c79c")}${lop(78, 102, "#fff")}${lop(102, 170, "#f0a463")}</g>${s1}`
        + truc("M200 26V196") + L("M110 30H290", { w: 1, m: m.hai }) + T(212, 22, "b", { i: 1, a: "start" }) + dan("M110 25V48M290 25V48") + L("M70 50V170", { w: 1, m: m.hai }) + T(60, 114, "h", { i: 1 }) + dan("M65 50H106M65 170H152")
        + dan("M302 90H362M294 50H362") + L("M352 50V90", { w: 1, m: m.hai }) + T(362, 75, sub("y", "0"), { a: "start", i: 1 })
        + dan("M260 90 300 112") + T(310, 118, "1", { b: 1 }) + dan("M170 66 122 12") + T(116, 14, "2", { b: 1 }) + dan("M230 140 290 152") + T(300, 157, "3", { b: 1 }) + dan("M147 158 112 190") + T(104, 200, "4", { b: 1 })
        + L("M156 170 176 225M244 170 224 225", { w: 1, d: "4 3" }) + cung(200, 291, 88, -Math.PI / 2 - .35, -Math.PI / 2 + .35, { s: M.green, w: 1.5 }) + T(200, 220, "40°", { c: M.green });
    }),
    "8.7": () => khung(800, 640, "Bốn kiểu truyền động đai: thường, chéo, nửa chéo, góc", m => {
      const tr = (a, b) => L(`M${a}L${b}`, { s: M.green, w: 1.6, d: "10 3 2 3" });
      return anh("h7a", 0, 0, 400, 240) + anh("h7b", 400, 0, 400, 240) + anh("h7c", 50, 290, 300, 300) + anh("h7d", 400, 290, 400, 300)
        + T(200, 264, "a) Truyền động thường", { b: 1 }) + T(600, 264, "b) Truyền động chéo", { b: 1 }) + T(200, 612, "c) Truyền động nửa chéo", { b: 1 }) + T(200, 631, "nhánh đai lệch không quá 25°") + T(600, 612, "d) Truyền động góc", { b: 1 })
        + tr("546.3 365.700", "612.700 346.800") + tr("661.200 374.500", "612.700 346.800") + C(612.7, 346.8, 4, { f: M.green, s: M.green }) + T(612, 330, "hai trục cắt nhau", { c: M.green, b: 1 }) + nhan(572, 505, 520, 566, "bánh phụ", "end");
    }),
    "8.8a": () => khung(440, 270, "Căng đai bằng đế động cơ quay quanh tâm", m => anh("h8a", 0, 6, 440, 260)
      + nhan(124, 164, 172, 160, "tâm quay của đế") + cung(124, 166, 104, 3.75, 2.95, { s: M.vt, w: 3, m: m.vt })),
    "8.8b": () => khung(440, 270, "Căng đai bằng đế trượt và vít điều chỉnh", m => anh("h8b", 0, 6, 440, 260)
      + nhan(268, 160, 330, 236, "vít điều chỉnh", "middle").replace(/(<text[^>]*y=")[^"]*/, "$1254.0") + L("M112 212H46", { s: M.vt, w: 3, m: m.vt }) + T(120, 217, "tăng A", { a: "start", c: "#fff", b: 1 })),
    "8.9": () => khung(460, 276, "Bánh căng phụ đặt trên nhánh chùng", m => anh("h9", 0, 24, 460, 230)
      + L("M120 24 150 66", { s: M.luc, w: 3, m: m.luc }) + T(126, 16, "bánh căng phụ ép vào nhánh chùng", { c: M.luc, b: 1 }) + T(224, 268, "nhánh căng", { c: M.luc, b: 1 }) + cung(66, 199, 27, -2.5, -.6, { s: M.dan, w: 2.5, m: m.dan })),
    "8.10": () => khung(520, 130, "Ba cách xếp lớp vải trong đai dẹt", () => {
      const o = [0, 1, 2, 3, 4].map(k => L(`M20 ${22 + k * 14}H140`, { s: M.blue, w: 3 })).join("");
      const v = [0, 1, 2, 3].map(k => R(196 + k * 8, 20 + k * 8, 128 - k * 16, 62 - k * 16, { s: M.blue, w: 3, r: 5 })).join("");
      return o + v + L("M382 82H500V20H372V74H490V30H382V64H480V40H392V54H470", { s: M.blue, w: 3 }) + T(80, 114, "a) xếp lớp", { b: 1 }) + T(260, 114, "b) vòng kín", { b: 1 }) + T(436, 114, "c) xoắn ốc", { b: 1 });
    }),
    "8.11a": () => khung(560, 120, "Dán đai da theo mặt vát, dán đai vải cao su theo bậc", m =>
      R(10, 24, 230, 34, { f: m.gachx }) + L("M80 58 170 24", { s: M.red, w: 3 }) + R(310, 24, 230, 34, { f: m.gachx }) + L("M375 24V35H410V47H445V58", { s: M.red, w: 3 }) + T(125, 88, "đai da: mặt dán vát") + T(425, 88, "đai vải cao su: mặt dán bậc") + L("M254 24V58", { w: 1, m: m.hai }) + dan("M242 24H260M242 58H260") + T(266, 46, "δ", { a: "start", i: 1 })),
    "8.11b": () => khung(560, 130, "Khâu đai: đường khâu thẳng và đường khâu chéo", m => {
      const mui = (x0, dx) => Array.from({ length: 9 }, (_, k) => { const y = 22 + k * 7, x = x0 + dx * k; return L(`M${x - 9} ${y}L${x + 9} ${y + 5}M${x + 9} ${y}L${x - 9} ${y + 5}`, { s: M.red, w: 1.8 }); }).join("");
      return R(10, 18, 230, 68, { f: m.gachx }) + L("M125 18V86", { w: 1.5 }) + mui(125, 0) + R(310, 18, 230, 68, { f: m.gachx }) + L("M385 18 465 86", { w: 1.5 }) + mui(389, 9.2) + T(125, 114, "khâu thẳng") + T(425, 114, "khâu chéo") + L("M256 18V86", { w: 1, m: m.hai }) + T(266, 57, "b", { a: "start", i: 1 });
    }),
    "8.12": () => khung(620, 440, "Bốn kiểu nối đai bằng vật nối", () => anh("h12a", 5, 0, 300, 180) + anh("h12b", 315, 0, 300, 180) + anh("h12c", 5, 220, 300, 180) + anh("h12d", 315, 220, 300, 180)
      + T(155, 200, "móc dây", { b: 1 }) + T(465, 200, "bản lề (móc cá sấu)", { b: 1 }) + T(155, 420, "miếng kẹp và đinh tán hoặc vít", { b: 1 }) + T(465, 420, "bu lông – đai ốc", { b: 1 })),
    "8.14": () => khung(680, 330, "Thông số hình học của bộ truyền đai", m => {
      const x1 = 220, x2 = 480, y = 148, r1 = 46, r2 = 112, d = dai(x1, y, r1, x2, y, r2), dinh = x1 - r1 / Math.sin(d.b);
      const ang = (x, r, o) => L(`M${x} ${y}L${S(o)}`, { s: M.phu, w: 1.3 });
      return banh(x1, y, r1, 3, "#fbe7cc") + banh(x2, y, r2, 5, "#dfe8fb") + L(d.path, { s: M.rub, w: 7 }) + truc(`M20 ${y}H640`) + truc(`M${x1} 60V292`) + truc(`M${x2} 14V292`)
        + L(`M${S(d.a1)}L${dinh} ${y}L${S(d.b1)}`, { w: 1, d: "5 4" }) + cung(dinh, y, 74, -d.b, d.b, { w: 1.2 }) + T(dinh + 84, y - 5, "γ", { b: 1, a: "start" })
        + ang(x1, r1, d.a1) + ang(x1, r1, d.b1) + ang(x2, r2, d.a2) + ang(x2, r2, d.b2) + cung(x1, y, r1 + 16, d.d, d.u + 2 * Math.PI, { s: M.gia, w: 2.2, m: m.ink }) + T(x1 - r1 - 28, y + 58, sub("α", "1"), { c: M.gia, b: 1 })
        + cung(x2, y, r2 + 16, d.u, d.d, { s: M.gia, w: 2.2, m: m.ink }) + T(x2 + r2 + 34, y - 26, sub("α", "2"), { c: M.gia, b: 1 })
        + L(`M${x1} ${y}L${x2} ${y - (r2 - r1) / Math.cos(d.b)}`, { s: M.phu, w: 1.3, d: "5 4" }) + cung(x1, y, 120, -d.b, 0, { s: M.phu, w: 1.6 }) + T(x1 + 134, y - 10, "β", { c: M.phu, b: 1 })
        + T(d.a1[0] + 14, d.a1[1] - 16, "A") + T(d.a2[0] - 22, d.a2[1] - 6, "B") + T(d.b2[0] - 22, d.b2[1] + 18, "C") + T(d.b1[0] + 14, d.b1[1] + 26, "D")
        + L(`M${x1} 284H${x2}`, { w: 1.2, m: m.hai }) + T((x1 + x2) / 2, 304, "khoảng cách trục A", { b: 1 }) + nen(T(x1 + 9, y + 24, sub("D", "1"), { b: 1 })) + T(x2 + 40, y + 46, sub("D", "2"), { a: "start", b: 1 });
    }),
    "8.15": () => khung(500, 250, "Lực trên hai nhánh đai tại bánh dẫn", m => {
      const x = 160, y = 125, r = 62, d = dai(x, y, r, 560, y, 122), v = (p, k) => { const dx = Math.cos(d.b), dy = Math.sin(d.b) * (p === "a" ? -1 : 1), q = p === "a" ? d.a1 : d.b1; return [q[0] + dx * k, q[1] + dy * k]; };
      return banh(x, y, r, 5, "#fbe7cc") + L(`M${S(v("b", 120))}L${S(d.b1)}A${r} ${r} 0 0 1 ${S(d.a1)}L${S(v("a", 120))}`, { s: M.rub, w: 8 })
        + L(`M${S(v("a", 126))}L${S(v("a", 178))}`, { s: M.luc, w: 3, m: m.luc }) + L(`M${S(v("b", 126))}L${S(v("b", 258))}`, { s: M.luc, w: 3, m: m.luc })
        + T(v("a", 190)[0], v("a", 190)[1] - 2, sub("S", "2"), { a: "start", b: 1, c: M.luc }) + T(v("b", 268)[0], v("b", 268)[1] + 2, sub("S", "1"), { a: "start", b: 1, c: M.luc }) + T(236, 84, "nhánh chùng", { a: "start", c: M.phu }) + T(236, 178, "nhánh căng", { a: "start", c: M.luc })
        + cung(x, y, 38, -2.6, -.5, { s: M.dan, w: 2.2, m: m.dan }) + T(x + 72, y + 6, sub("M", "z"), { a: "start", b: 1, c: M.dan }) + cung(x, y, r + 20, d.d, d.u + 2 * Math.PI, { s: M.gia, w: 2, m: m.ink }) + T(x - r - 38, y + 5, sub("α", "1"), { c: M.gia, b: 1 });
    }),
    "8.16": () => khung(700, 380, "Phân bố ứng suất trên dây đai khi làm việc", m => {
      const x1 = 190, x2 = 470, y = 185, r1 = 50, r2 = 98, d = dai(x1, y, r1, x2, y, r2), t2 = 14, t1 = 28, u1 = 34, u2 = 16, N = 26;
      const ngoai = [], trong = [], vach = [];
      const them = (p, n, h) => { const q = [p[0] + n[0] * h, p[1] + n[1] * h]; trong.push(p); ngoai.push(q); vach.push(`M${S(p)}L${S(q)}`); };
      const nu = [Math.cos(d.u), Math.sin(d.u)], nd = [Math.cos(d.d), Math.sin(d.d)], mix = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
      for (let k = 0; k <= 18; k++) them(mix(d.a1, d.a2, k / 18), nu, t2);
      for (let k = 0; k <= N; k++) { const a = d.u + (d.d - d.u) * k / N; them(P(x2, y, r2, a), [Math.cos(a), Math.sin(a)], t2 + (t1 - t2) * k / N + u2); }
      for (let k = 0; k <= 18; k++) them(mix(d.b2, d.b1, k / 18), nd, t1);
      for (let k = 0; k <= N; k++) { const a = d.d + (d.u + 2 * Math.PI - d.d) * k / N; them(P(x1, y, r1, a), [Math.cos(a), Math.sin(a)], t1 + (t2 - t1) * k / N + u1); }
      const mx = P(x1, y, r1 + t1 + u1, d.d);
      return L(`M${ngoai.map(S).join("L")}Z M${trong.map(S).join("L")}Z`, { f: "#dfeafc", s: M.blue, w: 1.6 }).replace("<path", '<path fill-rule="evenodd"') + L(vach.join(""), { s: M.blue, w: .9 }) + C(x1, y, r1 - 1, { f: "#fff", w: 1 }) + C(x2, y, r2 - 1, { f: "#fff", w: 1 }) + truc(`M70 ${y}H610`) + T(x1, y + 24, sub("O", "1")) + T(x2, y + 24, sub("O", "2")) + C(x1, y, 3, { f: M.ink }) + C(x2, y, 3, { f: M.ink })
        + T(296, 84, sub("σ", "k2"), { b: 1 }) + T(300, 60, "nhánh chùng") + T(322, 306, sub("σ", "k1"), { b: 1 }) + T(330, 330, "nhánh căng") + dan("M112 158 60 118") + T(56, 112, sub("σ", "u1"), { b: 1 }) + dan("M588 158 632 118") + T(640, 112, sub("σ", "u2"), { b: 1 })
        + dan(`M${S(mx)}L142 338`) + C(mx[0], mx[1], 4, { f: M.red, s: M.red }) + T(130, 354, sub("σ", "max") + ": đai bắt đầu vào bánh nhỏ", { b: 1, c: M.red, a: "middle" }) + cung(x1, y, 30, -2.5, -.6, { w: 1.8, m: m.ink });
    }),
    "8.17": () => khung(440, 300, "Thí nghiệm trượt đai: đai vắt qua bánh, hai đầu treo vật nặng", m =>
      L("M130 112A90 90 0 0 1 310 112", { s: M.rub, w: 7 }) + L("M130 112V214M310 112V214", { s: M.rub, w: 7 }) + banh(220, 112, 86, 5) + truc("M106 112H336") + truc("M220 10V206") + R(98, 214, 64, 30, { f: "#cfe0fb" }) + T(130, 234, "G", { b: 1 }) + R(98, 244, 64, 30, { f: M.org }) + T(130, 264, sub("G", "1"), { b: 1 }) + R(278, 214, 64, 30, { f: "#cfe0fb" }) + T(310, 234, "G", { b: 1 }) + cung(220, 112, 48, -2.5, -.6, { s: M.dan, w: 2.4, m: m.dan }) + T(176, 264, "tải thêm: kéo căng một nhánh", { a: "start" })),
    "8.18": () => khung(560, 360, "Đường cong trượt và đường cong hiệu suất", m => {
      const X = v => 60 + v * 430, Y = v => 300 - v * 2.5, p0 = .6, pm = .85, xi = [], eta = [];
      for (let k = 0; k <= 60; k++) { const p = .825 * k / 60; xi.push([X(p), Y(p <= p0 ? 26 * p / p0 : 26 + 43 * (p - p0) + 3.6 * (1 / (pm + .012 - p) - 1 / (pm + .012 - p0)))]); }
      for (let k = 0; k <= 50; k++) { const p = .08 + .72 * k / 50; eta.push([X(p), Y(p <= p0 ? 98 - 44 * ((p0 - p) / (p0 - .08)) ** 2 : 98 - 620 * (p - p0) ** 2.05)]); }
      const v = xi.filter(p => p[1] > 40);
      return R(X(0), 30, X(p0) - X(0), 270, { f: "#eaf6ef", s: "none" }) + R(X(p0), 30, X(pm) - X(p0), 270, { f: "#fff3e6", s: "none" }) + R(X(pm), 30, 76, 270, { f: "#fdeeee", s: "none" })
        + L("M60 300H540", { m: m.ink }) + L("M60 300V14", { m: m.ink }) + T(534, 322, "φ", { b: 1 }) + T(52, 22, "η, %", { a: "end", b: 1, c: M.blue }) + [20, 40, 60, 80, 100].map(k => L(`M56 ${Y(k)}H64`, { w: 1 }) + T(50, Y(k) + 5, k, { a: "end" })).join("")
        + L(`M${X(p0)} 300V30M${X(pm)} 300V30`, { w: 1.2, d: "5 4" }) + T(X(p0), 320, sub("φ", "0"), { b: 1 }) + T(X(pm), 320, sub("φ", "max"), { b: 1 }) + L("M" + v.map(S).join("L"), { s: M.red, w: 3 }) + L("M" + eta.map(S).join("L"), { s: M.blue, w: 3 }) + T(X(.17), Y(90), "hiệu suất η", { c: M.blue, b: 1 }) + T(X(.3), Y(22), "hệ số trượt ξ", { c: M.red, b: 1 }) + `<text x="70" y="200" text-anchor="start" fill="${M.red}" style="font-size:12px">đường ξ vẽ phóng đại,</text><text x="70" y="215" text-anchor="start" fill="${M.red}" style="font-size:12px">không theo thang bên trái</text>`
        + T(X(.3), 346, "trượt đàn hồi", { c: M.green }) + T(X(.725), 346, "trượt từng phần", { c: "#b84f00" }) + T(X(pm) + 38, 180, "trượt", { c: M.red }) + T(X(pm) + 38, 196, "toàn phần", { c: M.red });
    }),
    "8.19": () => khung(835, 262, "Kết cấu bánh đai: dạng đĩa, nan hoa thẳng, nan hoa cong; tên các bộ phận", () => anh("h19a", 0, 20, 180, 180) + anh("h19b", 188, 20, 180, 180) + anh("h19c", 376, 20, 180, 180) + anh("h19d", 562, 14, 224, 192)
      + T(90, 226, "dạng đĩa (cắt một phần)", { b: 1 }) + T(278, 226, "nan hoa thẳng", { b: 1 }) + T(466, 226, "nan hoa cong", { b: 1 }) + T(660, 252, "tên các bộ phận", { b: 1 })
      + nhan(742, 49, 762, 24, "vành", "middle") + nhan(725, 81, 772, 100, "nan hoa") + nhan(684, 97, 640, 12, "then", "end") + nhan(699, 136, 762, 200, "mayơ", "middle").replace(/(<text[^>]*y=")[^"]*/, "$1218.0"))
  };
  document.addEventListener("DOMContentLoaded", () => document.querySelectorAll("[data-h]").forEach(e => { e.innerHTML = H[e.dataset.h](); }));
}
