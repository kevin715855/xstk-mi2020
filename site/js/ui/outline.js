/* Đề cương môn học: 5 chương, 18 bài; thứ tự ưu tiên học theo kế hoạch ôn thi. */
(function (root) {
  const X = (root.XSTK = root.XSTK || {});
  X.outline = {
    priority: [5, 4, 3, 1, 2],
    chapters: [
      { n: 1, title: 'Sự kiện ngẫu nhiên và phép tính xác suất', lessons: [
        ['1.1', 'Phép thử. Sự kiện'], ['1.2', 'Định nghĩa xác suất'],
        ['1.3', 'Công thức cộng và nhân xác suất'], ['1.4', 'Xác suất đầy đủ. Công thức Bayes']] },
      { n: 2, title: 'Biến ngẫu nhiên và phân phối xác suất', lessons: [
        ['2.1', 'Biến ngẫu nhiên'], ['2.2', 'Phân phối xác suất của biến ngẫu nhiên'],
        ['2.3', 'Các số đặc trưng'], ['2.4', 'Một số phân phối thông dụng']] },
      { n: 3, title: 'Biến ngẫu nhiên nhiều chiều', lessons: [
        ['3.1', 'Biến ngẫu nhiên nhiều chiều'], ['3.2', 'Phân phối xác suất của biến ngẫu nhiên hai chiều'],
        ['3.3', 'Hiệp phương sai. Hệ số tương quan'], ['3.4', 'Luật số lớn (giới thiệu)']] },
      { n: 4, title: 'Ước lượng tham số', lessons: [
        ['4.1', 'Mẫu ngẫu nhiên và phân phối mẫu'], ['4.2', 'Ước lượng điểm'], ['4.3', 'Khoảng tin cậy']] },
      { n: 5, title: 'Kiểm định giả thuyết thống kê', lessons: [
        ['5.1', 'Giả thuyết thống kê và quy tắc kiểm định'],
        ['5.2', 'Kiểm định giả thuyết cho một tổng thể'], ['5.3', 'So sánh tham số của hai tổng thể']] },
    ],
  };
})(typeof self !== 'undefined' ? self : this);
