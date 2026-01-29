 let tenSach = prompt("Nhập tên sách:");
  let trangThai = prompt("Nhập trạng thái sách (có sẵn/đã mượn):");
  let namXuatBan = parseInt(prompt("Nhập năm xuất bản:"), 10);
  let namHienTai = new Date().getFullYear();
  let soNam = namHienTai - namXuatBan;
  let ketQua = "";
  if (trangThai.toLowerCase() === "có sẵn") {
    if (soNam <= 5) {
      ketQua = "Sách này mới và có sẵn để mượn";
    } else {
      ketQua = "Sách này có sẵn nhưng đã lâu năm";
    }
  } else if (trangThai.toLowerCase() === "đã mượn") {
    if (soNam <= 10) {
      ketQua = "Sách này đã mượn nhưng khá mới, có thể mượn lại sau";
    } else {
      ketQua = "Sách này đã mượn và khá cũ";
    }
  } else {
    ketQua = "Trạng thái sách không hợp lệ";
  }
  document.getElementById("ketQua").innerText = ketQua;