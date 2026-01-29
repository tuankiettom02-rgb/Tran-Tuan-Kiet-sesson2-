let tenNguoiDung = prompt("Nhập tên người dùng:");
  let vaiTro = prompt("Nhập vai trò (admin/student/guest):");
  let soDu = parseInt(prompt("Nhập số dư tài khoản thẻ:"), 10) || 0;
  let trangThaiThe = prompt("Nhập trạng thái thẻ (true nếu hoạt động):");
  let soNgayQuaHan = parseInt(prompt("Nhập số ngày quá hạn:"), 10) || 0;
  vaiTro = vaiTro ? vaiTro.toLowerCase() : "";
  let theHoatDong = (trangThaiThe === "true");
  let quyenHan = "";
  switch (vaiTro) {
    case "admin":
      quyenHan = "Chào Admin, bạn có toàn quyền hệ thống";
      break;
    case "student":
      quyenHan = "Chào sinh viên, bạn có thể mượn sách";
      break;
    case "guest":
      quyenHan = "Chào khách, bạn chỉ có thể đọc tại chỗ";
      break;
    default:
      quyenHan = "Lỗi: Vai trò không hợp lệ!";
  }
  let ketQuaMuon = "";
  if (tenNguoiDung && (vaiTro === "student" || vaiTro === "admin") && soDu > 0 && theHoatDong) {
    ketQuaMuon = "ĐƯỢC PHÉP MƯỢN SÁCH";
  } else {
    ketQuaMuon = "YÊU CẦU BỊ TỪ CHỐI";
    if (!tenNguoiDung) ketQuaMuon += " - Lý do: Tên người dùng trống";
    else if (!(vaiTro === "student" || vaiTro === "admin")) ketQuaMuon += " - Lý do: Vai trò không hợp lệ";
    else if (soDu <= 0) ketQuaMuon += " - Lý do: Số dư không đủ";
    else if (!theHoatDong) ketQuaMuon += " - Lý do: Thẻ thư viện bị khóa";
  }
  let tienPhat = 0;
  let tinhTrangTraSach = "";
  if (soNgayQuaHan <= 0) {
    tinhTrangTraSach = "Trả đúng hạn";
    tienPhat = 0;
  } else if (soNgayQuaHan >= 1 && soNgayQuaHan <= 5) {
    tinhTrangTraSach = `Quá hạn ${soNgayQuaHan} ngày`;
    tienPhat = soNgayQuaHan * 5000;
  } else if (soNgayQuaHan >= 6 && soNgayQuaHan <= 10) {
    tinhTrangTraSach = `Quá hạn ${soNgayQuaHan} ngày`;
    tienPhat = soNgayQuaHan * 10000;
  } else {
    tinhTrangTraSach = `Quá hạn ${soNgayQuaHan} ngày - TÀI KHOẢN BỊ KHÓA`;
    tienPhat = 200000;
  }
  console.log(`
        --- HỆ THỐNG MƯỢN TRẢ ---
Người dùng: ${tenNguoiDung ? tenNguoiDung.toUpperCase() : "N/A"}
Quyền hạn: ${quyenHan}
Kết quả mượn: ${ketQuaMuon}
Tình trạng trả sách: ${tinhTrangTraSach}
Tiền phạt: ${tienPhat} VNĐ
  `);