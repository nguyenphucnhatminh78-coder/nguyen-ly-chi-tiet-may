/* Trang chủ: hình máy chạy thật theo tỉ số truyền, và danh sách chương. */
"use strict";
{
  const { $, $$, khiMo, itChuyenDong, doc } = Web;

  /* ---- Máy: động cơ → đai → cặp bánh răng → tay quay con trượt (phim dựng 3D, một vòng lặp = một vòng tay quay) ---- */
  const LOI = {
    ca: "Động cơ quay 1440 vg/ph, con trượt chỉ đi về 240 lần mỗi phút. Bấm từng phần để xem tốc độ giảm ở đâu.",
    dai: "Bánh đai lớn có đường kính gấp 2,4 lần bánh nhỏ: 1440 : 2,4 = 600 vg/ph (bỏ qua trượt). Học ở Chương 8.",
    rang: "Bánh răng 14 răng kéo bánh răng 35 răng: 600 : 2,5 = 240 vg/ph. Học ở Chương 3 và Chương 9.",
    co: "Tay quay quay tròn, thanh truyền đổi thành chuyển động thẳng đi về của con trượt. Học ở Chương 1 và Chương 2.",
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
  const ghi = () => { nutChay.textContent = chay ? "Dừng máy" : "Chạy máy"; };
  nutChay.onclick = () => { chay = !chay; ghi(); tiep(); };
  ghi();

  /* ---- Danh sách chương ---- */
  const CO = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14];   // các chương đã soạn
  const BUOC = { 8: 6 };   // số bước của phần Học
  const NHOM = [
    ["#ds-1", [[1, "Cấu tạo cơ cấu", "Một cơ cấu có mấy bậc tự do?"], [2, "Động học cơ cấu", "Các khâu chuyển động nhanh, chậm ra sao?"], [3, "Động học hệ bánh răng", "Qua nhiều cặp bánh răng, trục cuối quay bao nhiêu?"]]],
    ["#ds-2", [[4, "Mối ghép đinh tán", "Đinh bị cắt hay tấm bị dập trước?"], [5, "Mối ghép hàn", "Đường hàn cần dài bao nhiêu?"], [6, "Mối ghép then và trục then", "Then giữ bánh răng trên trục thế nào?"], [7, "Mối ghép ren", "Siết bu lông bao nhiêu là đủ?"]]],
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
      const c = +e.dataset.st, n = Object.keys(doc((c === 8 ? "dai" : "c" + c) + ":buoc", {})).length;
      e.textContent = n ? `Đã học ${n}/${BUOC[c] || 6} bước · Học tiếp →` : "Vào học →";
    });
  });
}
