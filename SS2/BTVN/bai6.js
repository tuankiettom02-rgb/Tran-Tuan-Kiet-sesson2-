let tenSach = prompt("Nhập tên sách:");
  let tenNguoiMuon = prompt("Nhập tên người mượn:");
  let trangThai = prompt("Nhập tình trạng sách (có sẵn/đã mượn/không có sẵn):");
  let soNgayMuon = parseInt(prompt("Nhập số ngày mượn:"), 10);
  let coTheThuVien = prompt("Bạn có thẻ thư viện không? (có/không):");
  trangThai = trangThai.toLowerCase();
  coTheThuVien = coTheThuVien.toLowerCase();
  let ketQua = "";
  if (trangThai === "có sẵn") {
    if (coTheThuVien === "có") {
      ketQua = "Chúc mừng, bạn có thể mượn sách này";
    } else {
      ketQua = "Bạn cần có thẻ thư viện để mượn sách";
    }
  } else if (trangThai === "đã mượn") {
    if (soNgayMuon < 30) {
      if (coTheThuVien === "có") {
        ketQua = "Sách đang được mượn, vui lòng đợi đến khi trả lại";
      } else {
        ketQua = "Bạn không thể mượn sách nếu không có thẻ thư viện";
      }
    } else {
      ketQua = "Thông tin không hợp lệ, vui lòng nhập lại";
    }
  } else if (trangThai === "không có sẵn") {
    ketQua = "Sách này hiện tại không có sẵn trong thư viện, bạn có thể đăng ký mượn sau";
  } else {
    ketQua = "Thông tin không hợp lệ, vui lòng nhập lại";
  }
  document.getElementById("ketQua").innerText = ketQua;