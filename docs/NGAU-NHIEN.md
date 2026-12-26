# Bộ dò lỗi bằng số liệu ngẫu nhiên

Bộ dò kéo các thanh ở tab Học tới rất nhiều bộ số khác nhau, tính lại bằng một lời giải viết riêng, rồi so với những gì trang in ra. Nó cũng gõ hàng chục nghìn đáp số vào tab Làm bài và mở trang thật ở bốn cỡ màn hình để đo bố cục.

Mã nằm trong `tests/ngau-nhien/`. Trang của sinh viên không nạp tệp nào ở đó.

## Chạy trên máy

Cần Node 22 trở lên. Hai tầng đầu không phải cài thêm gì.

```
node tests/ngau-nhien/chay.mjs                                   # 200 số liệu mỗi bước + toàn bộ ô nhập, dưới 1 phút
node tests/ngau-nhien/chay.mjs --chuong 7 --buoc 5 --seed 1689   # chạy lại đúng một ca
node tests/ngau-nhien/chay.mjs --so 2000                         # nhiều số liệu hơn
```

Tầng trình duyệt cần Playwright:

```
cd tests/ngau-nhien && npm ci && npx playwright install chromium && cd ../..
node tests/ngau-nhien/chay.mjs --tang trinh-duyet --so 50 --chuong 12
node tests/ngau-nhien/chup.mjs 12.6@390x844:5                    # chụp chương 12 bước 6, seed 5, để xem bằng mắt
```

| Tham số | Nghĩa |
|---|---|
| `--so N` | số liệu mỗi bước |
| `--chuong`, `--buoc`, `--seed` | chỉ chạy một chương, một bước, một ca |
| `--seed-dau N`, `--ngay` | seed bắt đầu từ N, hoặc lấy theo ngày giờ Việt Nam (ngày 24/12/2026 bắt đầu từ 20261224000000; hai ngày cách nhau một triệu nên số liệu không lặp lại) |
| `--het` | bước có dưới 60 000 tổ hợp thì chạy hết |
| `--tang tinh,nhap,trinh-duyet` | chọn tầng |
| `--co 390x844` | một cỡ màn hình |
| `--goc <thư mục>` | dò một bản khác của web, ví dụ bản cũ mở bằng `git worktree` |

Mã thoát: 0 là xanh, 1 là có lỗi, 2 là không chạy được. Không chạy được thì không được coi là đạt.

## Đọc kết quả

Mỗi lần chạy ghi `tests/ngau-nhien/ket-qua/` (không đưa vào git): `loi.jsonl` mỗi dòng một lỗi gồm chương, bước, seed, cỡ màn hình, loại, chi tiết, số liệu; `tong-hop.json`; `anh/` là ảnh lỗi đầu tiên của mỗi loại.

| Loại | Nghĩa |
|---|---|
| `tinh-lech` | `tinh()` của web khác lời giải đối chứng quá 1e-6 |
| `so-in`, `nhan-hinh` | số in ở dòng thay số, hoặc trong hình, sai quá nửa đơn vị chữ số cuối |
| `so-hoc` | bấm máy theo đúng các số đã in ra kết quả khác số in |
| `bat-dang-thuc`, `ket-luan` | bất đẳng thức in ra không đúng; chữ "thỏa", màu, cỡ được chọn không khớp số |
| `hinh` | tọa độ trong hình không khớp số (tiếp xúc, chiều quay, cân bằng lực…) |
| `chuoi-hong`, `katex`, `js` | NaN, −0, công thức không dựng được, lỗi JavaScript |
| `dung-bi-tu-choi`, `sai-duoc-nhan`, `so-in-bi-canh-bao`, `loi-nhac-khong-hien`, `loi-nhac-mat` | chấm bài và lời nhắc |
| `chu-nho`, `nhan-chong`, `nhan-ngoai-khung`, `net-qua-chu`, `cat-mep`, `cuon-ngang` | bố cục |
| `phien` | kéo thả, đổi bước, tải lại trang mà số lưu trong máy không khớp |
| `cho-thay-quyet` | lời giải đối chứng và web khác nhau do một chỗ của giáo trình. Không tính là lỗi, không tự sửa web |

Dòng nào không tách được để bấm máy lại thì được đếm và liệt kê ở dòng `LIỆT KÊ`, đồng thời làm kết quả đỏ.

## Khi có lỗi

1. Chạy lại đúng ca đó bằng `--chuong --buoc --seed`.
2. Web sai thì sửa web. Đối chứng và web khác nhau về công thức thì **không tự sửa web**: ghi cả hai cách tính và mục trong giáo trình để thầy quyết.
3. Thêm số liệu của ca đó vào `seed-hoi-quy.json` trong chính PR sửa lỗi. Mọi ca trong tệp này được chạy ở mỗi lần đẩy mã, cả tầng tính toán lẫn bốn cỡ màn hình.
4. Đổi hay bỏ một lời nhắc ở tab Làm bài là có chủ ý thì chạy `node tests/ngau-nhien/chay.mjs --ghi-loi-nhac` để duyệt lại danh sách.
5. Nét gạch qua chữ mà cố ý thì thêm vào `ngoai-le.mjs` kèm lý do. Hiện danh sách này trống.

## GitHub Actions

| | Mỗi lần đẩy mã, mỗi PR | Mỗi đêm (01:17 giờ Việt Nam) |
|---|---|---|
| Tệp | `.github/workflows/bo-do.yml` | `.github/workflows/bo-do-dem.yml` |
| Tính toán | 200 số liệu mỗi bước, seed cố định | 50 000 số liệu mỗi bước, bước nhỏ chạy hết, seed theo ngày |
| Trình duyệt | 200 số liệu mỗi bước, 4 cỡ, 8 máy | 1 000 số liệu mỗi bước, 4 cỡ, 8 máy |
| Ô nhập | toàn bộ | toàn bộ, chuỗi gõ khác theo ngày |
| Thêm | mọi ca trong `seed-hoi-quy.json` | cài 27 lỗi thử để chắc bộ dò còn bắt được |
| Thời gian đo được | 4 phút 45 giây | 17 phút rưỡi và 19 phút ở hai lần đo (tính toán 12 đến 18 phút; mỗi máy trình duyệt 7 đến 17 phút) |

**Vì sao chọn hai con số ban đêm** (đo ngày 24/12/2026, máy `ubuntu-latest` của GitHub):

- **Tính toán 50 000:** cả 84 bước là 2 688 583 số liệu, vì 57 bước có ít tổ hợp hơn 50 000 nên chạy hết. Mức này đủ gặp lỗi rất hiếm: đêm thử đầu tìm ra 14 ca, có lỗi chỉ gặp 1 lần trong 50 000, mà 2 000 số liệu mỗi bước chưa gặp lần nào.
- **Trình duyệt 1 000:** bắt đầu từ 300 thì mỗi máy chỉ mất 3,5 đến 5 phút, nên tăng lên 1 000 (237 556 số liệu ở 4 cỡ) để hai phần xong gần cùng lúc. Tăng nữa thì phần trình duyệt kéo dài cả lần chạy.

Muốn đổi thì sửa hai dòng `SO_TINH` và `SO_TRINH_DUYET` ở đầu tệp `bo-do-dem.yml`.

**Đêm có lỗi:** mở một Issue; đêm sau còn lỗi thì cập nhật chính Issue đó, không mở thêm. Issue ghi loại lỗi, số ca, seed và ảnh. Đêm sạch thì ghi một dòng vào Issue đang mở; việc đóng để thầy làm.

**Bảng cộng dồn** nằm ở nhánh `ket-qua-do` (tệp `README.md`, `bang.csv`, thư mục `dem/<ngày>`). Nhánh này không gộp vào `main`, nên trang của sinh viên không bị dựng lại mỗi đêm. Chạy lại trong cùng một ngày thì dùng đúng seed của ngày đó, nên dòng của ngày đó được thay chứ không cộng hai lần; bản cũ vẫn còn trong lịch sử của nhánh.

**Thử đủ tải trước khi gộp:** ghi `[chay-dem]` trong lời ghi commit cuối của một nhánh rồi đẩy lên. Lần chạy đó giống một đêm nhưng không ghi vào bảng cộng dồn và không mở Issue.

**Quyền:** mặc định chỉ đọc. Riêng việc ghi nhánh `ket-qua-do` có `contents: write`, riêng việc báo Issue có `issues: write`.

**Lịch đêm chỉ chạy khi tệp `bo-do-dem.yml` đã nằm trên nhánh `main`.** Muốn chạy ngay: tab **Actions** → **Bộ dò hằng đêm** → **Run workflow**.

### Bật quy tắc "đỏ thì không được gộp" (thầy Minh tự bật)

1. Vào kho trên GitHub, bấm **Settings** → **Rules** → **Rulesets**.
2. Bấm **New ruleset** → **New branch ruleset**, đặt tên, ví dụ `main phải xanh`.
3. **Enforcement status**: chọn **Active**.
4. **Target branches** → **Add target** → chọn nhánh mặc định (`main`).
5. Đánh dấu **Require status checks to pass**, thêm một mục tên **Bộ dò**. Chỉ cần mục này: nó xanh khi cả tầng tính toán, ô nhập và 8 máy trình duyệt cùng xanh.
6. Bấm **Create**.

Tên mục có thể khác đôi chút tùy phiên bản giao diện GitHub. Bật xong thì đẩy thẳng lên `main` cũng bị chặn nếu bộ dò chưa xanh, kể cả khi đẩy từ Claude Code. Muốn có lối đi riêng cho mình lúc gấp thì thêm tài khoản của thầy vào **Bypass list**.

### Lịch chạy có thể tự tắt

Kho công khai không có hoạt động trong 60 ngày thì GitHub tự tắt các lịch chạy. Tài liệu của GitHub không nói rõ việc bộ dò tự ghi lên nhánh `ket-qua-do` có được tính là hoạt động hay không, nên đầu mỗi học kỳ thầy nên ghé tab **Actions** xem một lần. Bị tắt thì chọn **Bộ dò hằng đêm** → **Enable workflow**.

Nguồn: [Disabling and enabling a workflow](https://docs.github.com/actions/managing-workflow-runs/disabling-and-enabling-a-workflow), [Creating rulesets for a repository](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/creating-rulesets-for-a-repository).

## Bộ dò không làm được gì

- Lời giải đối chứng viết từ tab Giáo trình của web, nên chỗ nào tab Giáo trình chép sai bản in thì bộ dò không biết.
- Không đánh giá được câu chữ, hình ảnh đẹp hay xấu; chỉ đo những gì có số.
- Tab Giáo trình và Tra cứu chỉ được đo bố cục, không được kiểm nội dung.
- Chỉ dùng Chromium. Safari trên iPhone chưa được đo.
