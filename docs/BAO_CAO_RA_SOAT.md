# Báo cáo rà soát bằng số liệu ngẫu nhiên

Ngày 24/12/2026. Ba bản web được đo bằng cùng một bộ dò, cùng seed:

| Bản | Commit | Ghi chú |
|---|---|---|
| d7 | `e0e9b91` | bản gốc để đối chiếu trong lệnh; sinh viên dùng tới tối 24/12 |
| d8 | `7ff4564` | sinh viên dùng từ tối 24/12 tới trưa 25/12 (PR #7, trên `main` là `686a98a`, cùng nội dung) |
| d10 | nhánh `bo-do-ngau-nhien` | d8 cộng phần sửa trong PR này, cộng ba sửa ở bảng và ghi chú chương 12, 13 của bản `c7a025a` (2026.12.25-d9): ổ 1000915 có D = 105 mm, số tham khảo thép 40X, nguồn của cỡ then 24 × 14 |

Số đo ở cột d10 lấy trên nhánh này lúc còn ghi 2026.12.24-d9, trước khi ghép ba sửa ở chương 12, 13. Ghép xong đã chạy lại: 168 000 số liệu tính toán và 80 483 lần gõ đáp số, 0 lỗi 2.3 và 2.4. Tầng trình duyệt chạy lại ở lần đẩy mã cuối của PR #8, phải xanh mới gộp.

Phép đo nào chưa chạy thì ghi rõ là chưa chạy, không ghi "đạt".

## 1. Tiêu chí nghiệm thu

| # | Tiêu chí | Kết quả |
|---|---|---|
| 1 | Trên `e0e9b91` đỏ cả ba nhóm của Phần 1, gồm đúng các ca bảng 1.1 | **Đạt.** 9/9 ca bảng 1.1 đỏ. Dòng bị cắt: đủ mọi bước đã nêu ở 320 và 390 px. Chữ nhỏ ở 320 px: đúng 11 bước đã nêu, nhỏ nhất 8,6 px ở chương 13 bước 5 |
| 2 | Mục 2.4 trên `b40f8d8`: 11 câu web tự cảnh báo và hai lời nhắc không hiện | **Đạt.** Đủ 11 câu, đủ lời nhắc 1,26 (bài 2.5) và 14 (bài 4.1); bắt thêm 2 câu có số trung gian trong lời giải bị cảnh báo và 6 lời nhắc khác không hiện |
| 3 | Bắt được cả 15 lỗi cài thử | **Đạt.** Cài 27 lỗi, bắt 27: 20 ở tầng tính toán và ô nhập, 7 ở tầng trình duyệt (phụ lục A) |
| 4 | Sau khi sửa: 2 000 số liệu mỗi bước, 0 lỗi nhóm 2.3 và 2.4; nhóm 2.5 liệt kê từng seed | **Đạt.** 168 000 số liệu, 0 lỗi 2.3; 343 câu, 80 483 lần gõ, 0 lỗi 2.4. Nhóm 2.5: 54 072 số liệu ở 4 cỡ màn hình, còn 0 lỗi |
| 5 | Báo cáo trung thực | Báo cáo này |
| 6 | Đối chứng và web lệch nhau thì không tự sửa công thức | **Đạt.** Có một chỗ, ghi ở mục 4, web giữ nguyên |

## 2. Số ca đã chạy, số lỗi trước và sau

### Tầng tính toán và ô nhập (2 000 số liệu mỗi bước, 84 bước, 168 000 số liệu mỗi bản)

| Loại lỗi | d7 | d8 | d10 |
|---|---|---|---|
| 2.3a `tinh()` lệch đối chứng | 0 | 0 | 0 |
| 2.3b số in, số trong hình lệch đối chứng | 0 | 0 | 0 |
| 2.3c bấm máy lại số đã in ra kết quả khác | 14 525 ca, 25 bước | 14 525 ca, 25 bước | 0 |
| 2.3c bất đẳng thức in ra không đúng (0,600 > 0,6) | 2 ca | 2 ca | 0 |
| 2.3e hình không khớp số in (chương 11 bước 6) | 4 ca | 4 ca | 0 |
| 2.3f in "−0" (chương 3 bước 2, n₁ = 0) | 53 ca | 53 ca | 0 |
| 2.5f cách viết ("25–30 m/s"; "80·pt") | 709 ca | 709 ca | 0 |
| 2.4 số in trong lời giải bị web cảnh báo ⚠ | 2 câu | 1 câu | 0 |
| 2.4 lời nhắc không bao giờ hiện | 3 | 3 | 0 |
| **Dòng công thức không tách được để bấm lại** | **0** | **0** | **0** |

Mỗi bản có 298 396 dòng thay số, tách thành 1 023 101 vế có số, 261 951 phép so sánh. 401 705 vế chỉ gồm ký hiệu (ví dụ `P=2M/d`) thì không có gì để bấm máy, được đếm riêng. Mọi số in (350 083) và mọi nhãn hình có số (261 082) đều có trị số đối chứng tương ứng.

d10 được chạy thêm một dải seed khác (từ 700 000), cũng 168 000 số liệu: 0 lỗi 2.3 và 2.4.

**Chạy thử một đêm đủ tải trên GitHub** (2 688 583 số liệu, seed 20261224000 trở đi): tìm thêm 14 ca hiếm mà 2 000 số liệu mỗi bước chưa gặp, gồm 9 ca ở 2.4, 4 ca ở 6.5, 1 ca ở 7.5. Đã sửa, thêm vào danh sách hồi quy, rồi chạy lại đúng dải seed đó: 2 688 583 số liệu và 80 524 lần gõ đáp số, 0 lỗi 2.3 và 2.4. Chạy tiếp một đêm nữa với dải seed mới (từ 20261224000000): 2 688 583 số liệu và 80 481 lần gõ, vẫn 0 lỗi. Các bước có dưới 60 000 tổ hợp thì đêm nào cũng chạy hết, nên phần này trùng nhau giữa hai đêm.

25 bước bị lệch ở mục 1.1: 2.5; 5.6; 6.2, 6.4, 6.6; 7.3, 7.5, 7.6; 8.5, 8.6; 9.4, 9.5, 9.6; 10.4, 10.5; 11.3, 11.5; 12.3 đến 12.6; 13.5, 13.6; 14.2, 14.6.

Dòng "Chương 5 bước 6" của bảng 1.1: số liệu ghi trong bảng (P = 20, M = 2,3, l_d = 90) cho 3,9 + 5,4 in 9,2, bấm máy 9,3. Con số 34,3 + 1,9 → 36,3 ứng với P, M, l_d ban đầu, chỉ đổi b = 280 và δ = 16. Cả hai đều đỏ và đều nằm trong danh sách hồi quy.

### Tầng trình duyệt (200 số liệu mỗi bước mỗi cỡ, 4 cỡ: 53 956 số liệu với d7 và d8, 54 072 với d10 vì có thêm ca hồi quy)

| Loại lỗi | d7 | d8 | d10 |
|---|---|---|---|
| 2.5a trang cuộn ngang | 0 | 0 | 0 |
| 2.5b chữ dưới 9,5 px | 2 589 | 2 652 | 0 |
| 2.5b nhãn chồng nhau quá 18 % | 1 | 1 | 0 |
| 2.5b nhãn ra ngoài khung | 0 | 0 | 0 |
| 2.5c nét gạch qua chữ | 1 033 | 1 033 | 0 |
| 2.5d dòng, hình bị cắt mép không có gợi ý | 946 | 966 | 0 |
| 2.3f lỗi JavaScript | 45 | 45 | 0 |
| 2.1 số lưu trong máy bị hỏng làm trang không mở được | 8 | 8 | 0 |

Con số là số ca (số liệu × cỡ màn hình) có lỗi. Hoạt hình đo ở 8 thời điểm trong một chu kỳ, gõ thẻ HTML vào mọi ô: không có mã nào lọt vào trang ở cả ba bản.

**Nhóm 2.5 sau khi sửa: không còn lỗi nào để liệt kê** ở 200 số liệu mỗi bước mỗi cỡ (seed 320000, 390000, 768000, 1366000 trở đi), cùng 42 tab đọc × 4 cỡ và 29 ca hồi quy × 4 cỡ. Danh sách ngoại lệ đang trống. Hai lần chạy đêm thử với 1 000 số liệu mỗi bước mỗi cỡ (mỗi lần 237 556 số liệu, seed khác nhau): cũng 0 lỗi.

**Lỗi mới của d8 so với d7** (đã sửa luôn trong d10): chữ 12 đơn vị ở chương 13 bước 1, còn 8,6 px trên màn 320; câu mới ở chương 14 bước 3 bị cắt mép; một nhãn nhỏ ở tab Giáo trình chương 1 và một ở chương 9; bốn nhãn chương 9 bị nét gạch qua.

## 3. Đã sửa gì

Không đổi công thức, trị số bảng, đáp số tab Làm bài và nội dung giáo trình.

1. **Mục 1.1.** Một hàm dùng chung `Web.duSo` cho cả 14 chương: giữ số lẻ quen dùng, chỉ in thêm chữ số ở số trung gian nào cần để bấm máy lại ra đúng kết quả đã in. Trị số không đổi, chỉ đổi số chữ số được in. Ví dụ chương 7 bước 5: in P₁ = 83,33 thay cho 83. Đa số ca không thêm chữ số nào hoặc thêm một; thử 3 000 số liệu mỗi bước thì nhiều nhất là bốn.
2. **Mục 1.2.** Câu chữ trong dòng thay số in bằng HTML và tự xuống dòng. Công thức dài xuống dòng trước các dấu =, ≈, ≤, ≥, ⇒. Chỉ hai công thức không ngắt được (chương 9 bước 5, chương 11 bước 4, màn 320) phải kéo ngang, có dòng nhắc.
3. **Mục 1.3.** Chữ trong hình mô phỏng tối thiểu 14 đơn vị vẽ. Hình ở tab Giáo trình và Làm bài không thu nhỏ quá mức làm chữ dưới 9,5 px; máy hẹp thì kéo ngang và có dòng nhắc. Khoảng 390 px trở lên hầu như không đổi.
4. **Lỗi khác bộ dò tìm ra:**
   - Chương 11: gõ 111, 147, 133 mắt xích thì hiện sai lời nhắc. Nay hiện lời nhắc của trị số gần nhất.
   - Bài 13.1 câu 4: lời giải in 40 484,7 trong khi tính ra 40 484,768, nên chép đúng số in lại bị cảnh báo ⚠. Nay in 40 484,8. **Đáp số để chấm không đổi.**
   - Chương 3 bước 2: n₁ = 0 in "−0".
   - Chương 8 bước 5 và chương 11 bước 6: hai số khác nhau in ra trông bằng nhau (0,600 > 0,6; N_t = 0,45 và [N] = 0,45 mà thanh tô đỏ). Nay in đủ chữ số để thấy khác nhau. Khi hai số bằng nhau thật thì tính là đạt.
   - Chương 8 trên màn hẹp: bánh đai rất nhỏ làm hình báo lỗi bán kính âm.
   - Số lưu trong máy bị hỏng làm chương 12 và 13 không mở được. Nay số hỏng thì về số ban đầu.
   - Chương 4, 5, 7 trên máy tính: khung vẽ cao lên theo số liệu mà không tính lại mức thu, chữ còn 8,4 px.
   - Một số nhãn bị nét gạch qua: chừa viền trắng hoặc dời chỗ (1.4, 2.1, 9.2, 9.4, 9.5, 11.1, 12.2, 12.4 và vài hình tĩnh).
   - Chương 2 bước 4: φ = 90° thì v_C bằng đúng v_B mà trang ghi "nhanh hơn cả điểm B".
   - Chương 6 bước 5: cần l ≥ 10,002 mm mà in thành "10 < 10".
   - Chương 10 bước 2: câu trong hình bỏ chữ "mới" cho vừa khung ở cỡ chữ mới.

## 4. Chờ thầy Minh quyết

**Dãy đường kính trục, mục 12.2.** Thầy Minh đã quyết ngày 26/12: thêm 10,5 và 11,5 vào mô phỏng. Đã làm ở bản d11, xem mục 6.

**Lời giải ở tab Làm bài, bấm lại theo số đã in thì lệch chữ số cuối.** Đáp số để chấm vẫn đúng, đây chỉ là cách làm tròn khi in. Chưa sửa vì yêu cầu là không đổi tab Làm bài.

| Bài | Bấm máy theo số đã in | Lời giải in |
|---|---|---|
| Bài tập 5.2 câu 3 | 85,71 + 9,64 = 95,35 | 95,36 |
| Chương 8, bài thứ hai, câu 1 | 1 000·4/12,57 = 318,2 | 318,3 |
| Bài 12.3 câu 6, n_σ | 35,3 | 35,4 |
| Bài 12.3 câu 6, n_τ | 26,2 | 26,3 |
| Chương 13, bài thứ hai, câu 6 | 18 740 | 18 741 |
| Chương 13, bài thứ tư, câu 4 | 25 838 | 25 840 |

## 5. Chưa làm, chưa đo

- **Chưa đo trên Safari (iPhone) và Firefox.** Chỉ đo bằng Chromium, có bật chế độ di động cho hai cỡ điện thoại.
- **Chưa kiểm nội dung tab Giáo trình và Tra cứu** so với bản in; hai tab này chỉ được đo bố cục. Lời giải đối chứng cũng viết theo tab Giáo trình.
- **Hình máy ở trang chủ** không nằm trong 14 chương nên không được dò.
- **Lịch chạy đêm** đã tự chạy lần đầu đêm 26/12 và mở Issue #9, xem mục 6.
- **Quy tắc "đỏ thì không được gộp"** chưa bật, thầy Minh tự bật theo `docs/NGAU-NHIEN.md`.

## 6. Bản 2026.12.26-d11

**Trục 10,5 và 11,5 mm.** Dãy đường kính của mô phỏng chương 12 nay có đủ 47 cỡ như mục 12.2 của giáo trình (bản in trang 159). So cả dãy thì trước đó chỉ thiếu đúng hai cỡ này. Ví dụ N = 1 kW, n = 1 260 vòng/phút, C = 120: d ≥ 11,1 mm nay chọn 11,5 thay cho 12. Chỉ các ca có d tính được từ 10 đến 10,5 hoặc từ 11 đến 11,5 mm mới đổi cỡ chọn. 343 đáp số ở tab Làm bài không đổi.

**Đêm dò đầu tiên (26/12, bản d10):** 2 688 583 số liệu tính toán và 80 506 lần gõ, 0 lỗi; 237 556 số liệu trên trình duyệt, 1 lỗi: ở chương 11 bước 6, đường N_t đi qua chữ "chưa có số liệu". 607 ca "chờ thầy quyết" đều là hai cỡ trục nói trên.

**Số 0 của nhóm 2.5c ở mục 2 là chưa đủ.** Cách đo năm điểm trong mỗi nhãn để lọt nét đứng mảnh, nên lỗi ở chương 11 chỉ bị bắt nhờ may. Nay đo 17 điểm với nhãn dài, 11 điểm với nhãn ngắn. Đo lại bản d10 theo cách mới thì thấy thêm các chỗ dưới đây, đều đã sửa bằng cách dời chữ hoặc đổi tỉ lệ vẽ, trị số không đổi:

| Chỗ | Lỗi |
|---|---|
| Chương 2 bước 1 | số 2 trên thanh truyền chạm điểm M khi r gần bằng l |
| Chương 6 bước 3, 4, 5 | chữ "l = … mm" chạm vành bánh răng khi then ngắn |
| Chương 11 bước 6 | đường N_t đi qua "chưa có số liệu", "không dùng" khi N_t lớn (412 trong 20 000 số liệu) |
| Chương 13 bước 5 | điểm đỏ chạm số trên trục đứng khi Q nhỏ |
| Hình 8.14 | đường tâm đi qua chữ A |

**Chạy thử đủ tải trên bản d11** (cùng seed với đêm 26/12): 2 688 583 số liệu tính toán, 80 506 lần gõ đáp số, 237 564 số liệu ở 4 cỡ màn hình: 0 lỗi, không còn ca nào chờ quyết. 27 lỗi cài thử vẫn bị bắt đủ.

## Phụ lục A. 27 lỗi cài thử

Cài lần lượt vào bản sao tạm trên máy chạy, chạy bộ dò rồi xóa; không lỗi nào được đẩy lên kho. Chạy lại: `node tests/ngau-nhien/cai-loi.mjs --trinh-duyet`.

| # | Lỗi cài | Bộ dò báo |
|---|---|---|
| 1 | Đường kính trục: 0,1d³ thành 0,2d³ | tính lệch, bấm máy lệch |
| 2 | Trục vít: đảo dấu chiều quay và chiều lực | kết luận, hình |
| 3 | Đai: 57° thành 60° | tính lệch |
| 4 | Bảng then: sửa một ô 10 × 8 thành 10 × 9 | tính lệch, kết luận |
| 5 | Xích: số mắt làm tròn không cần chẵn | tính lệch |
| 6 | Willis: sai dấu | tính lệch |
| 7 | Hàn: 0,7δ thành 0,8δ | tính lệch |
| 8 | Ổ bi: số mũ 3 thành 10/3 | tính lệch |
| 9 | Khớp nối: đảo màu xanh, đỏ | kết luận |
| 10 | Đinh tán: nới [τc] từ 140 lên 200 khi kết luận | kết luận |
| 11 | In số bằng cách cắt bớt thay vì làm tròn | số in, bấm máy lệch |
| 12 | Ổ trượt: khe hẹp nhất ở trước điểm thấp nhất | hình |
| 13 | Trục: rãnh then quay ngược chiều trục | hình |
| 14 | Trục vít: v_t = v₁ + v₂ | hình |
| 15 | Xích: đĩa bị dẫn quay ngược chiều | hình |
| 16 | Trục: phản lực vẽ cùng chiều tải | hình |
| 17 | Bu lông: đọc sai tên biến, chia cho không có | NaN |
| 18 | Chấm bài: nới sai số 1 % lên 4 % | số sai được nhận |
| 19 | Chấm bài: không đọc được nhóm nghìn | số đúng bị từ chối |
| 20 | Xóa một lời nhắc (bài 4.1, 14 mm) | mất lời nhắc |
| 21 | Đẩy một nhãn ra ngoài khung | nhãn ngoài khung |
| 22 | Hai nhãn chồng nhau | nhãn chồng |
| 23 | Chữ trong hình thu nhỏ | chữ nhỏ |
| 24 | Vẽ một nét ngang qua nhãn | nét qua chữ |
| 25 | Quên lưu số vừa kéo | phiên kéo thả |
| 26 | Khối trang rộng hơn màn hình | cuộn ngang |
| 27 | Dòng thay số không xuống dòng, mất dòng nhắc | cắt mép |
