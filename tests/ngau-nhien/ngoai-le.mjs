/* Ngoại lệ cố ý của mục 2.5c (nét đi qua nhãn) và 2.5b. Mỗi dòng phải có lý do; thêm dòng mới chỉ khi đã xem ảnh.
   loai: loại lỗi; chuong, buoc (bỏ trống nghĩa là mọi bước); mau: mẫu chữ phải khớp phần chi tiết; vi: lý do */
export const NGOAI_LE = [
];
export const laNgoaiLe = l => NGOAI_LE.find(n => n.loai === l.loai && (!n.chuong || n.chuong === l.chuong) && (!n.buoc || n.buoc === l.buoc) && (!n.tab || n.tab === l.tab) && n.mau.test(l.chiTiet));
