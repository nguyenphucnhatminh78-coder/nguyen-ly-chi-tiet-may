/* Trang chủ: hình máy chạy thật theo tỉ số truyền, và danh sách chương. */
"use strict";
{
  const { $, $$, khiMo, itChuyenDong, doc } = Web;

  /* ---- Máy: động cơ → đai → cặp bánh răng → tay quay con trượt (phim dựng 3D, một vòng lặp = một vòng tay quay) ---- */
  // Tỉ số: đai D2/D1 = 2,4 (1.440 → 600 vòng/phút, bỏ qua trượt); bánh răng z2/z1 = 35/14 = 2,5 (600 → 240 vòng/phút); tổng 2,4 · 2,5 = 6
  const LOI = {
    ca: "Bấm từng phần để xem tốc độ giảm ở đâu: bộ truyền đai giảm 2,4 lần, cặp bánh răng giảm 2,5 lần; 2,4 × 2,5 = 6 = 1.440 : 240.",
    dai: "Đường kính bánh đai lớn gấp 2,4 lần bánh đai nhỏ: 1.440 : 2,4 = 600 vòng/phút (bỏ qua trượt). Học ở Chương 8.",
    rang: "Bánh răng nhỏ 14 răng dẫn bánh răng lớn 35 răng, tỉ số 35/14 = 2,5: 600 : 2,5 = 240 vòng/phút. Học ở Chương 3 và Chương 9.",
    co: "Tay quay quay 240 vòng/phút. Thanh truyền đổi chuyển động quay thành chuyển động tịnh tiến qua lại của con trượt: mỗi vòng tay quay là một chu kỳ đi và về, nên con trượt thực hiện 240 chu kỳ mỗi phút. Học ở Chương 1 và Chương 2.",
    truc: "Trục mang bánh đai, bánh răng; ổ trục đỡ cho trục quay. Học ở Chương 12 và Chương 13."
  };
  const SOI = { dai: "24% 40% at 25% 36%", rang: "18% 37% at 55% 33%", co: "20% 22% at 79% 34%", truc: "14% 34% at 50% 58%" };   // vùng sáng của từng phần, tính theo khung phim
  $$("#may-nut button").forEach(b => {
    b.onclick = () => {
      const k = b.dataset.g;
      $$("#may-nut button").forEach(o => o.setAttribute("aria-pressed", o === b));
      $$("#may span").forEach(g => g.classList.toggle("dim", k !== "ca" && g.dataset.g !== k));
      $("#may-roi").style.background = SOI[k] ? `radial-gradient(ellipse ${SOI[k]}, transparent 88%, rgba(252,253,255,.8) 100%)` : "";
      $("#may-loi").textContent = LOI[k];
    };
  });

  const phim = $("#may-phim"), nutChay = $("#may-chay");
  let chay = !itChuyenDong, hien = false;
  const tiep = () => { if (hien && chay) phim.play().catch(() => { chay = false; ghi(); }); else phim.pause(); };
  const ghi = () => { nutChay.textContent = chay ? "Dừng máy" : "Chạy máy"; nutChay.classList.toggle("dung", !chay); };
  nutChay.onclick = () => { chay = !chay; ghi(); tiep(); };
  ghi();

  /* ---- Danh sách chương ---- */
  const CO = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14];   // các chương đã soạn
  // Số bước của phần Học: đọc từ chương khi em đã mở chương (khung chương lưu "cN:tong"); chương 8 đếm thẳng thanh bước #buoc
  const tongBuoc = c => c === 8 ? $$("#buoc > button").length || doc("dai:tong", 0) : doc("c" + c + ":tong", 0);
  const NHOM = [
    ["#ds-1", [[1, "Cấu tạo cơ cấu", "Một cơ cấu có mấy bậc tự do?"], [2, "Động học cơ cấu", "Các khâu chuyển động nhanh, chậm ra sao?"], [3, "Động học hệ bánh răng", "Qua nhiều cặp bánh răng, trục cuối quay bao nhiêu?"]]],
    ["#ds-2", [[4, "Mối ghép đinh tán", "Điều kiện bền nào chi phối mối ghép?"], [5, "Mối ghép hàn", "Đường hàn cần dài bao nhiêu?"], [6, "Mối ghép then và trục then", "Then giữ bánh răng trên trục thế nào?"], [7, "Mối ghép ren", "Siết bu lông bao nhiêu là đủ?"]]],
    ["#ds-3", [[8, "Truyền động đai", "Vì sao đai bị trượt, và khi nào?"], [9, "Truyền động bánh răng", "Răng hỏng vì gãy hay vì tróc rỗ?"], [10, "Trục vít – bánh vít", "Vì sao giảm tốc được rất nhiều?"], [11, "Truyền động xích", "Khi nào chọn xích thay cho đai?"]]],
    ["#ds-4", [[12, "Trục", "Trục cần đường kính bao nhiêu?"], [13, "Ổ trục", "Chọn ổ lăn chạy được bao nhiêu giờ?"], [14, "Khớp nối", "Nối hai trục lệch nhau bằng gì?"]]]
  ];
  for (const [o, ds] of NHOM) $(o).innerHTML = ds.map(([n, ten, hoi]) => {
    const mo = CO.includes(n), T = mo ? "a" : "div";
    return `<li><${T} class="card"${mo ? ` href="#${n === 8 ? "dai" : "c" + n}"` : ""}><img src="hinh/chuong/c${n}.webp" width="640" height="480" alt=""${n > 3 ? ' loading="lazy"' : ""}><span><span class="small">Chương ${n}</span><b>${ten}</b><span>${hoi}</span><span class="st"${mo ? ` data-st="${n}"` : ""}>${mo ? "Vào học →" : "Chưa soạn"}</span></span></${T}></li>`;
  }).join("");

  khiMo(tab => {
    hien = tab === "chu"; tiep();
    $$("[data-st]").forEach(e => {
      const c = +e.dataset.st, tong = tongBuoc(c), xong = doc((c === 8 ? "dai" : "c" + c) + ":buoc", {});
      // chỉ đếm bước còn tồn tại (chương có thể được soạn lại, số bước đổi)
      const n = Object.keys(xong).filter(k => xong[k] && (!tong || +k < tong)).length;
      e.textContent = n ? `Đã học ${n}${tong ? "/" + tong : ""} bước · Học tiếp →` : "Vào học →";
    });
  });
}
