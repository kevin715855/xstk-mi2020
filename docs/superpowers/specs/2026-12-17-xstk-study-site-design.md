# Web học XSTK (MI2020) cá nhân — Thiết kế

Ngày: 2026-12-17 · Trạng thái: **chờ duyệt**

## 1. Mục đích (vì sao làm)

Người học (1 người, sinh viên Bách Khoa, môn MI2020 Xác suất thống kê) cần
**học nhanh và hiểu** để thi cuối kỳ (50% điểm, đề gồm Q1–Q10).

Hiện trạng do người học nói:
- Các chương **sau giữa kỳ bị "rỗng"** (gần như chưa học).
- Các chương trước giữa kỳ làm được, nhưng **hay sai ở dạng khó**.
- Danh sách bài tập có ~189 bài, quá nhiều để làm tuần tự và **không có đáp án**.
- Sau này muốn **phân tích kết quả làm bài** để biết mình yếu ở đâu.

Web phải giúp người học đi từ "chưa biết" đến "làm được dạng đề thi" trong thời gian ngắn nhất, không phải một thư viện tài liệu đầy đủ.

## 2. Nguồn tài liệu (đã có trong `D:\PROJECT\probWin`)

| File | Nội dung | Ghi chú |
|---|---|---|
| `MI2020 XSTK nam hoc 2025 - 2026.pdf` | Đề cương: 5 chương, ma trận thi (cuối kỳ Q1–Q4 CLO1, Q5–Q8 CLO2, Q9–Q10 CLO3) | Không nói rõ giữa kỳ thi chương nào |
| `2025-MI2020-Baitap.pdf` | Bài tập tham khảo 2025 (TS Nguyễn Thị Thu Thủy), ~189 bài: Ch1 60, Ch2 51, Ch3 18, Ch4 30, Ch5 30; nhiều bài có ý (a), (b)… | Có trắc nghiệm A/B/C/D; **không có đáp án** |
| `2024_MI2020_SlideBaiGiang-….zip` | 18 file slide, 772 trang, trích được text | Slide năm 2024, có thể lệch nhẹ với 2025 |

## 3. Mục tiêu, không phải mục tiêu, điều phải tránh

**Mục tiêu**
1. Mỗi mục trong đề cương có một bài học ngắn: lý thuyết cốt lõi, công thức, "khi nào dùng", ví dụ giải mẫu.
2. Bài tập được **phân loại theo dạng** và độ khó, mỗi bài có lời giải từng bước đã kiểm chứng.
3. Người học tự làm, tự chấm, ghi lại sai/đúng và **loại lỗi sai**.
4. Dữ liệu làm bài lưu dưới dạng có cấu trúc để phân tích sau (giai đoạn 2).

**Không phải mục tiêu (v1)**
- Không có tài khoản, đăng nhập, máy chủ, đồng bộ đám mây.
- Không có AI chấm bài tự do trong web (chỉ chấm theo đáp án đã soạn).
- Không phủ lý thuyết chứng minh sâu ngoài những gì cần cho thi.
- Chưa làm phân tích tự động (giai đoạn 2), chỉ chuẩn bị dữ liệu để làm được.

**Điều phải tránh (anti-goals)**
- **Đáp án sai** mà người học tin: tệ hơn không có đáp án. Mọi đáp án số phải được kiểm chứng bằng code (xem mục 7).
- Một "thư viện PDF" chuyển sang web mà không giúp học nhanh hơn.
- Lý thuyết dài dòng, người học phải đọc hết mới làm được bài.

## 4. Cách tiếp cận đã cân nhắc

| | Mô tả | Đánh đổi |
|---|---|---|
| **A. Web tĩnh (HTML + JS)** ✅ chọn | Không server; nội dung là file dữ liệu; tiến độ lưu trong trình duyệt, có xuất/nhập JSON | Không đồng bộ tự động giữa thiết bị |
| B. React + SQLite | Phân tích về sau mạnh hơn | Phải cài và chạy server, mất thời gian dựng khi gần thi |
| C. Streamlit (Python) | Tính toán/vẽ phân phối tiện | Giao diện kém mượt, khó dùng trên điện thoại, phải bật máy mới học được |

Người học chọn **A**. Lý do: cần tốc độ, học ở đâu cũng được (kể cả điện thoại nếu đưa lên GitHub Pages), và file JSON xuất ra đủ cho việc phân tích sau. Phần tính toán thống kê vẫn dùng Python ở **bước soạn nội dung** (không nằm trong web).

## 5. Thiết kế

### 5.1 Cấu trúc nội dung

```
5 chương → 18 bài (theo đề cương, 1.1 … 5.3)
              └─ mỗi bài có: Tóm tắt · Công thức · "Khi nào dùng" · Ví dụ mẫu · Bài tập theo dạng
```

Mỗi **bài tập** (đơn vị nhỏ nhất, tách theo ý a/b/c khi cần) có các trường:
`id` (vd `5.17a`), `chương`, `bài`, `dạng` (tag, vd "kiểm định 1 kỳ vọng, σ chưa biết"), `độ khó` (1–3), `đề`, `kiểu trả lời` (trắc nghiệm / số / tự luận), `đáp án`, `lời giải từng bước`, `lỗi hay gặp`, `kiểm chứng` (đã chạy code hay chưa).

### 5.2 Màn hình chính

- **Lộ trình**: danh sách 5 chương → bài, hiện % đã làm / % đúng; gợi ý "học tiếp bài này".
- **Trang bài học**: lý thuyết ngắn + công thức (KaTeX) + ví dụ; bên dưới là các dạng bài.
- **Làm bài**: hiện đề → người học nhập đáp án / chọn đáp án → xem lời giải → tự đánh dấu đúng/sai và chọn lý do sai.
- **Công cụ** (chương 4–5): sơ đồ chọn công thức ("bài này là khoảng tin cậy hay kiểm định? σ biết hay chưa? mẫu lớn hay nhỏ?"), máy tính tra z/t/χ² và tính khoảng tin cậy/kiểm định.
- **Ôn tập**: lọc bài theo dạng/độ khó/đã sai; chế độ "chỉ dạng khó".

Giao diện tiếng Việt, đọc tốt trên điện thoại, có chế độ tối.

### 5.3 Dữ liệu làm bài (chuẩn bị cho phân tích)

Mỗi lần làm bài ghi một bản ghi:
`{ exerciseId, timestamp, correct(true/false/partial), timeSpentSec, errorType, note }`

`errorType` chọn từ danh sách cố định: *không nhận ra dạng · nhớ sai công thức · tính sai · đọc sai đề · không biết bắt đầu · khác*. Danh sách này là thứ giúp giai đoạn 2 cho kết luận có nghĩa ("bạn sai nhiều nhất do nhớ sai công thức ở chương 5").

Lưu trong `localStorage`, có nút **Xuất JSON / Nhập JSON** (sao lưu và để mình phân tích sau).

### 5.4 Công nghệ (quyết định của mình, người học không yêu cầu)

- HTML + CSS + JavaScript thuần (ES modules), không build step, mở file là chạy.
- KaTeX cho công thức (tải từ cdnjs, có thể tải về để dùng offline).
- Nội dung ở dạng file JSON/Markdown trong thư mục `content/`; trang web đọc và hiển thị.
- Tính z/t/χ² viết bằng JS (hoặc bảng tra), **được đối chiếu với SciPy** khi soạn.

### 5.5 Quy trình soạn nội dung và kiểm chứng

1. Trích text từ slide + bài tập (đã làm được).
2. Với mỗi bài học: viết tóm tắt từ slide, lọc những gì liên quan tới dạng đề thi.
3. Với mỗi bài tập: phân loại dạng, tự giải từng bước, **chạy code Python (SciPy/NumPy/SymPy) để kiểm tra mọi đáp án số**, ghi `kiểm chứng = true`.
4. Bài nào đề mơ hồ hoặc có vẻ in sai (ví dụ bài 5.9 ghi khoảng "10-20", bài 5.10 thiếu khoảng 33–37) thì đánh dấu ở lời giải và nêu giả định mình dùng, không tự im lặng sửa.
5. Bài nào không kiểm chứng được thì hiện nhãn "chưa kiểm chứng" trên web.

### 5.6 Thứ tự làm (theo mức độ cần của người học)

| Đợt | Nội dung | Vì sao |
|---|---|---|
| 0 | Khung web + công cụ tra bảng + chế độ làm bài/ghi dữ liệu | Có chỗ để học ngay |
| 1 | **Chương 5** (kiểm định) | Phần "rỗng", nhiều điểm thi, 30 bài |
| 2 | **Chương 4** (ước lượng) | Cùng bộ công cụ với chương 5, 30 bài |
| 3 | **Chương 3** (nhiều chiều) | 18 bài, nhưng nặng tính toán |
| 4 | **Chương 1–2**, chỉ dạng khó (Bayes, xác suất đầy đủ, liên tục, phân phối thông dụng) | Làm được cơ bản, sai dạng khó |
| 5 | Phần còn lại của chương 1–2, ôn tập tổng hợp, đề thử | |

Mỗi đợt giao được một phần web dùng được; không chờ làm xong hết mới dùng.

## 6. Giả định (cần người học xác nhận)

1. ✅ *Người học xác nhận 2026-12-18:* giữa kỳ (tuần 9) thi **chương 1–2**. Vậy chương 3, 4, 5 đều là phần "rỗng".
2. Cuối kỳ thi **toàn bộ 5 chương**, nhưng chương 4–5 chiếm nhiều điểm nhất. (Đề cương không nói rõ tỉ lệ; mình chưa thấy đề thi mẫu.)
3. ✅ *Người học xác nhận 2026-12-18:* **được dùng Casio** trong thi, nên lời giải ghi cách bấm máy khi hữu ích. (Mình chưa biết model cụ thể: fx-570/580 hay dòng khác; ghi theo dòng fx-570VN PLUS/fx-580VN X và sẽ hỏi lại nếu cần.)
4. Slide 2024 vẫn đúng cho năm học này; nếu bài tập 2025 dùng ký hiệu hoặc quy ước khác, **bài tập 2025 được ưu tiên**.

## 7. Rủi ro và cách xử lý

| Rủi ro | Xử lý |
|---|---|
| Đáp án sai | Kiểm chứng bằng code; nhãn "đã kiểm chứng/chưa" hiển thị |
| Đề in sai/mơ hồ | Đánh dấu bài, nêu giả định, giữ lời giải theo giả định đó |
| Khối lượng soạn lớn (~189 bài) | Chia đợt; ưu tiên dạng đại diện trước, không cần giải hết mọi bài tương tự |
| Dữ liệu mất khi xóa trình duyệt | Nút xuất JSON + nhắc sao lưu định kỳ |
| Mất công thức khi trích PDF | Kiểm tra lại công thức quan trọng trực tiếp từ trang slide, không tin trích text mù |

## 8. Việc để người xây tự quyết

Bố cục chi tiết, màu sắc, chi tiết nhỏ về cách hiển thị danh sách bài tập, cách đặt tên file, thư viện nhỏ cho biểu đồ (nếu cần ở đợt sau).

## 9. Giai đoạn 2 (chưa làm, chỉ để định hướng)

Đọc file JSON xuất ra và cho: tỉ lệ đúng theo chương/dạng, dạng sai lặp lại, loại lỗi chiếm nhiều nhất, danh sách "ôn lại hôm nay", dự đoán điểm yếu theo ma trận thi (Q1–Q10). Có thể làm ngay trong web (trang "Phân tích") hoặc để mình đọc file trong một phiên riêng.
