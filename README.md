# Web học XSTK (MI2020) — cá nhân

Web học để ôn thi cuối kỳ môn Xác suất thống kê. Có đủ **5 chương**: 1 (Xác suất, Bayes), 2 (Biến ngẫu nhiên, phân phối), 3 (Nhiều chiều), 4 (Ước lượng), 5 (Kiểm định); 18 bài học, 259 bài tập.

## Cách mở

- Bấm đúp `site/index.html` (chạy bằng `file://`, không cần cài gì, không cần mạng).
- Muốn học trên điện thoại: đưa thư mục `site/` lên GitHub Pages hoặc bất kỳ nơi nào host file tĩnh.
- Thử với máy chủ cục bộ (tùy chọn): `python -m http.server 8765 --directory site` rồi mở `http://localhost:8765`.

## Dùng thế nào

1. **Lộ trình** → chọn bài (nút *Học tiếp* gợi ý bài kế tiếp, ưu tiên chương 5 → 4 → 3 → 1 → 2).
2. Đọc tóm tắt + bảng công thức (cột *Khi nào dùng* cho biết nhận dạng bài), mở các *Ví dụ mẫu*.
3. Làm bài tập: tự giải trên giấy, nhập đáp án hoặc bấm *Xem lời giải*, rồi tự chọn **Đúng / Sai / Một phần**. Nếu sai phải chọn **lý do sai** (không nhận ra dạng, nhớ sai công thức, tính sai, đọc sai đề, không biết bắt đầu, khác) — dữ liệu này dùng để phân tích điểm yếu sau.
4. **Công cụ**: tra giá trị tới hạn z/t/χ², *máy chạy bài* (nhập số liệu để kiểm tra kết quả tính tay), sơ đồ *Bài này dùng công thức nào?*.
5. **Ôn tập**:
   - *Làm lại bài*: hàng đợi tự xếp từ lịch sử làm bài — bài sai và làm đúng một phần lên đầu, rồi bài mới sửa đúng (nhắc lại sau ≥ 12 giờ), bài đã hơn 7 ngày chưa ôn, bài chưa làm (dạng còn yếu trước). Cùng mức thì theo thứ tự chương 5 → 4 → 3 → 1 → 2. Có bảng *Dạng bài còn yếu* (đã làm ≥ 2 bài, đúng < 60%, kèm lỗi hay gặp nhất), lọc theo lý do / chương / dạng, và nút *Bắt đầu phiên ôn 10 bài* (làm liền các bài, bấm lưu là sang bài kế).
   - *Bảng công thức*: toàn bộ công thức của các bài học, lọc theo chương và tìm theo từ khóa.
6. **Phân tích**: tổng quan (số bài đã làm, đang đúng, thời gian, số ngày học), tiến độ từng chương, bảng dạng bài từ yếu đến mạnh kèm lỗi hay gặp, thống kê lý do sai, độ khó, nhịp học 14 ngày, bài tốn thời gian nhất, mục *Nên làm gì tiếp* và một đoạn tóm tắt để **sao chép gửi Claude** phân tích sâu hơn. "Đang đúng" tính theo lần làm gần nhất của từng bài; "lý do sai" đếm mọi lần sai, kể cả bài sau đó đã sửa.
7. **Dữ liệu**: xuất / nhập file JSON.

## Sao lưu dữ liệu làm bài

Tiến độ lưu trong trình duyệt (`localStorage`, khóa `xstk.v1`). Xóa dữ liệu trình duyệt hoặc đổi máy là mất, nên **thỉnh thoảng vào mục Dữ liệu → Xuất file JSON**. Chế độ riêng tư / bị chặn lưu trữ sẽ hiện dải cảnh báo vàng và dữ liệu chỉ tồn tại trong phiên.

## Độ tin cậy của đáp án

- Mọi đáp án số của Chương 1–5 được **tính lại độc lập** (`verify/ch1.py` … `ch5.py` → `verify/results/ch1.json` … `ch5.json`; Chương 1 dùng phân số + liệt kê + Monte Carlo, Chương 2–5 dùng SciPy/SymPy) và một test so khớp với nội dung web. Bài nào chưa kiểm chứng sẽ có nhãn "chưa kiểm chứng" (hiện chỉ còn 2 câu khái niệm `2.1`, `2.2`).
- Các câu khái niệm (`k5.1`–`k5.5`) được đối chiếu với slide 5.1; riêng `k5.2` còn kiểm tra bằng số.
- Bài có đề in sai/mơ hồ được gắn nhãn **"đề mơ hồ"** kèm giả định đã dùng: `5.6`, `5.7`, `5.9`, `5.10`, `5.30d`.
- Slide 5.2, Ví dụ 8 ghi sai $s$ (3,038); với đúng 16 số liệu thì $s \approx 2{,}7999$. Web dùng số đúng và ghi chú lại.
- Hướng dẫn bấm Casio fx-580VN X đều gắn nhãn **"chưa thử trên máy"**: hãy tự thử trước khi tin.
- Chương 4: `5.30a`, `5.30c` (khoảng tin cậy) nằm ở bài 4.3. Bài `4.17`, `4.19` có đề bị in lệch (đã gắn nhãn "đề mơ hồ"). Bài `4.29` (câu hỏi mô tả) không có phép tính; cách làm nằm trong lời giải bài `4.22`.
- Slide chương 4 ghi sai số ở: Ví dụ 16/19/20 (slide 4.2: $s^2=4{,}8783$, đúng là $3{,}8716$) và Ví dụ 22 ($ar x=21{,}747$, đúng là $21{,}647$). Web dùng số đúng và ghi chú trong bài học.
- Chương 3: bảng đồng thời của bài `3.1`–`3.4` bị vỡ khi trích chữ nên được dựng lại từ ảnh trang PDF (tổng xác suất đều bằng 1). Bài `3.4`(b) ghi "giá thành bằng 8" trong khi giá thành chỉ nhận 30, 50, 80, 100 (mình giả định $Y=80$); `3.10`(b) ghi một "hình chữ nhật" có 4 đỉnh không tạo hình chữ nhật (mình đọc là $[0,2]\times[0,1]$); `3.18` không có hình (mình đặt góc vuông ở góc đông-nam). Cả ba có nhãn "đề mơ hồ".
- Chương 1: dấu gạch ngang (bù) bị mất khi trích chữ nên bài 1.2, 1.4, 1.5, 1.24–1.26 được đọc lại từ ảnh trang. Kiểm chứng bắt được lỗi của chính mình ở `1.7`(b): bàn tròn có 6 cặp ghế cạnh nhau, đáp số **432** (không phải 480). Đề `1.4` (A và E) và `1.5` (A và F) in ra có **hai** biểu thức sai thay vì một: đã gắn nhãn "đề mơ hồ".
- Chương 2: slide dùng $F_X(x)=P(X<x)$ (bất đẳng thức **ngặt**), web theo đúng quy ước đó. `2.33` đọc từ ảnh (mất dấu căn): đáp án D. `2.37`(b) trả lời 50 (= 1/p, như slide Ví dụ 9), `2.38`(a) hiểu là $P(X\ge4)$ — cả hai gắn nhãn "đề mơ hồ". Hai bài trong slide in sai: `k2.16` (mật độ $32/(x+4)^3$ trên $x>4$ không chuẩn hóa) và `k2.17` ($E(X)=1/4$ cho $A=2,B=-3$ làm $f<0$).
- Bài có cả đáp số chính xác và xấp xỉ (`1.47`, `2.46`, `2.48`b, `k2.23`, `k2.24`, `k2.28`, `k2.29`) nhận cả hai qua dung sai.
- Slide làm tròn bảng ($z_{0{,}005}=2{,}58$), web dùng giá trị chính xác ($2{,}5758$), nên cận có thể lệch chữ số thứ 2–3 so với lời giải trong lớp.

## Chạy kiểm tra

```bash
node --test "site/tests/*.test.js"   # logic, lược đồ nội dung, đáp án đã kiểm chứng, tương thích file://
python verify/ch1.py                  # tính lại đáp án Chương 1 (phân số, liệt kê, mô phỏng)
python verify/ch2.py                  # tính lại đáp án Chương 2
python verify/ch5.py                  # tính lại đáp án Chương 5 bằng SciPy (cần: pip install scipy numpy sympy)
python verify/ch4.py                  # tính lại đáp án Chương 4
python verify/ch3.py                  # tính lại đáp án Chương 3 (SymPy + tích phân số SciPy)
python verify/gen_stats_fixtures.py   # sinh lại số liệu chuẩn cho test z/t/χ²
```

## Cấu trúc

```
site/index.html            trang chính (script thường, không ES module → chạy được bằng file://)
site/js/core/              stats, inference, solvers, decision-tree, grader, store, progress, review, analysis, registry
site/js/ui/                router, DOM helper, các trang (roadmap, lesson, practice, review, analysis, tools, data)
site/content/              nội dung: tags.js, ch1/1.1.js … 1.4.js, ch2/2.1.js … 2.4-cont.js, ch3/3.1.js … 3.4.js, ch4/4.1.js, 4.2.js, 4.3.js, ch5/5.1.js, 5.2-mean.js, 5.2-prop.js, 5.3.js
site/vendor/katex/         KaTeX 0.16.11 đặt cục bộ
site/tests/                test Node (node:test)
verify/                    script SciPy tính lại đáp án và kết quả (results/)
source/                    (chỉ có trên máy, không đưa lên GitHub) chữ trích từ PDF bài tập 2025 và slide 2024 dùng để soạn bài
docs/superpowers/          thiết kế và kế hoạch
```

Thêm bài mới: tạo file trong `site/content/<chương>/`, gọi `XSTK.registry.addLesson / addExercises`, thêm `<script>` vào `site/index.html`, thêm phần tính trong `verify/chN.py`, rồi chạy test.
