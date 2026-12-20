/* Bài 1.2 — Định nghĩa xác suất: cổ điển, hình học, thống kê (slide 1.2; bài tập 2025 mục 1.3).
   Bài tập: 1.12–1.23; slide: k1.11 (Bài 11), k1.12 (Bài 12). Số liệu kiểm chứng: verify/ch1.py → verify/results/ch1.json. */
(function () {
  const P = (s) => '<p>' + s + '</p>';
  const tbl = (head, rows) => '<div class="table-wrap"><table><thead><tr>' + head.map((c) => '<th>' + c + '</th>').join('') +
    '</tr></thead><tbody>' + rows.map((r) => '<tr>' + r.map((c) => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
  const ck = (pairs) => pairs.map(([key, value, tol]) => ({ key, value, tolerance: tol === undefined ? 0.0005 : tol }));
  const ex = (o) => Object.assign({ chapter: 1, lesson: '1.2', tag: 'classical', kind: 'open', verified: true, pitfalls: [] }, o);
  const num = (value, tolerance) => ({ kind: 'number', answer: { value, tolerance } });
  const CASIO = { tested: false, text: String.raw`<p><em>Casio fx-580VN X (tên phím có thể khác đôi chút):</em> $\binom nk$ = <strong>n</strong> SHIFT ÷ <strong>k</strong>. Với tỉ số lớn, nhập cả phân số $\dfrac{\binom{14}3\binom81}{\binom{24}4}$ trong một lần (dùng phím phân số) rồi bấm = ; đổi sang số thập phân bằng S⇔D. Chưa thử trên máy.</p>` };

  XSTK.registry.addLesson({
    id: '1.2', chapter: 1, title: 'Định nghĩa xác suất',
    summary: String.raw`
<p>Xác suất $P(A)\in[0;1]$ đo khả năng xảy ra của $A$. Ba cách xác định trong chương trình:</p>
<ul>
<li><strong>Cổ điển</strong> (hữu hạn kết cục <em>đồng khả năng</em>): $P(A)=\dfrac mn=\dfrac{\text{số kết cục thuận lợi cho }A}{\text{tổng số kết cục}}$.</li>
<li><strong>Hình học</strong> (vô hạn kết cục đồng khả năng, biểu diễn bởi miền $G$): $P(A)=\dfrac{\text{độ đo}(H)}{\text{độ đo}(G)}$, độ đo là độ dài / diện tích / thể tích.</li>
<li><strong>Thống kê</strong>: $P(A)\approx f_n(A)=\dfrac xn$ (tần suất) khi $n$ đủ lớn; chỉ cho giá trị gần đúng.</li>
</ul>
<p>Tính chất: $0\le P(A)\le1$, $P(S)=1$, $P(\varnothing)=0$, $A\subset B\Rightarrow P(A)\le P(B)$.</p>
<h3>Quy trình làm bài xác suất cổ điển</h3>
<ol>
<li><strong>Xác định phép thử và "kết cục đồng khả năng"</strong>: lấy không hoàn lại chọn nhóm → tổ hợp $\binom{N}{k}$; gán người/vật vào ô → mỗi cách gán là một kết cục ($n^k$ nếu mỗi vật chọn ô độc lập).</li>
<li><strong>Đếm mẫu số $n$</strong> và <strong>tử số $m$</strong> theo <em>cùng một cách</em> (cùng có thứ tự hoặc cùng không thứ tự).</li>
<li>Tử số "đúng $k$ loại này, $j$ loại kia": <em>quy tắc nhân các tổ hợp</em>, ví dụ $\binom{14}3\binom81$.</li>
<li>"Ít nhất một…": thường dùng phần bù $1-P(\text{không có})$.</li>
</ol>
<h3>Phân biệt vật giống và khác nhau</h3>
<p>Khi nói "4 chiếc chén <em>khác nhau</em> bị vỡ" hay "3 khách du lịch" (mỗi người phân biệt được), phải đếm theo từng cá thể: mỗi cách phân công là một kết cục đồng khả năng. Đếm "số chén của mỗi người" (3,1,0 …) <strong>không</strong> đồng khả năng.</p>`,
    formulas: [
      { name: 'Xác suất cổ điển', tex: String.raw`P(A)=\dfrac mn=\dfrac{\text{thuận lợi}}{\text{tổng}}`, when: 'Hữu hạn kết cục đồng khả năng (rút bài, lấy bi, chọn thẻ…).' },
      { name: 'Xác suất hình học', tex: String.raw`P(A)=\dfrac{\text{độ đo}(H)}{\text{độ đo}(G)}`, when: '"Điểm rơi ngẫu nhiên", "hẹn gặp trong khoảng thời gian", "bẻ que": vô hạn kết cục.' },
      { name: 'Tần suất', tex: String.raw`f_n(A)=\dfrac xn\xrightarrow[n\to\infty]{}P(A)`, when: 'Đề cho số liệu thực nghiệm (bảng số người mắc / tử vong, tung đồng xu…).' },
      { name: 'Phần bù', tex: String.raw`P(\overline A)=1-P(A)`, when: 'Bài có "ít nhất một", "không phải tất cả".' },
    ],
    examples: [
      { title: 'Ví dụ 20 (slide): rút hai quân bài',
        problem: String.raw`<p>Rút 2 quân từ bộ 52 quân. Tính xác suất (a) cả hai là J; (b) có một J và một K.</p>`,
        solution: String.raw`<p>$n=\binom{52}2=1326$. (a) $m=\binom42=6$ ⇒ $\dfrac1{221}$. (b) $m=\binom41\binom41=16$ ⇒ $\dfrac8{663}$.</p>` },
      { title: 'Ví dụ 21 (slide) = bài 1.18: bốn chén vỡ',
        problem: String.raw`<p>Ba nhân viên A, B, C rửa chén, một tháng vỡ 4 chiếc chén <em>khác nhau</em>. Xác suất (a) A vỡ 3 chén, B vỡ 1 chén; (b) một người vỡ 3 chén; (c) một người vỡ cả 4?</p>`,
        solution: String.raw`<p>Mỗi chén do ai làm vỡ: $3^4=81$ kết cục. (a) chọn 3 chén của A: $\binom43=4$ ⇒ $\dfrac4{81}$. (b) chọn người vỡ 3 chén (3), chọn 3 chén ($\binom43$), chén còn lại thuộc 1 trong 2 người kia (2): $24$ ⇒ $\dfrac{24}{81}$. (c) $3$ ⇒ $\dfrac3{81}$.</p>` },
      { title: 'Ví dụ 22 (slide) = bài 1.21: hẹn gặp',
        problem: String.raw`<p>Hai người đến điểm hẹn ngẫu nhiên trong 60 phút, ai đến trước chờ tối đa 10 phút. Xác suất gặp nhau?</p>`,
        solution: String.raw`<p>$G=[0,60]^2$ (diện tích $3600$); gặp nhau khi $|x-y|\le10$. Phần không gặp gồm hai tam giác vuông cạnh 50: diện tích $2\cdot\frac12\cdot50^2=2500$. $P=\dfrac{3600-2500}{3600}=\dfrac{11}{36}\approx0{,}3056$.</p>` },
    ],
  });

  XSTK.registry.addExercises([
    ex({ id: '1.12', source: { ref: 'Bài tập 1.12' }, difficulty: 1,
      prompt: P('Nhân viên công ty A theo tuổi và giới tính:') + tbl(['Tuổi \\ Giới', 'Nam', 'Nữ'], [['Dưới 30', '120', '170'], ['Từ 30 − 40', '260', '420'], ['Trên 40', '400', '230']]) +
        P('Lấy ngẫu nhiên một người. Tìm xác suất được: (a) một nhân viên trong độ tuổi 30–40; (b) một nam nhân viên trên 40 tuổi; (c) một nữ nhân viên từ 40 tuổi trở xuống.'),
      answer: { final: P(String.raw`Tổng $1600$ người. (a) $\dfrac{260+420}{1600}=0{,}425$. (b) $\dfrac{400}{1600}=0{,}25$. (c) $\dfrac{170+420}{1600}=0{,}36875$.`), checks: ck([['a', 0.425], ['b', 0.25], ['c', 0.36875]]) },
      steps: [P(String.raw`Tổng: $120+170+260+420+400+230=1600$. Mỗi người có cùng khả năng được chọn ⇒ xác suất = số người thỏa / 1600. (c) "từ 40 tuổi trở xuống" = dưới 30 + từ 30–40, chỉ lấy cột Nữ.`)] }),

    ex({ id: '1.13', source: { ref: 'Bài tập 1.13' }, difficulty: 2, casio: CASIO,
      prompt: P('Kiện hàng 24 sản phẩm: 14 loại I, 8 loại II, 2 loại III. Chọn ngẫu nhiên 4 sản phẩm. Tính xác suất trong 4 sản phẩm đó: (a) có 3 sản phẩm loại I, 1 loại II; (b) có ít nhất 3 sản phẩm loại I; (c) có ít nhất 1 sản phẩm loại III.'),
      answer: { final: P(String.raw`$n=\binom{24}4=10\,626$. (a) $\dfrac{\binom{14}3\binom81}{n}=\dfrac{2912}{10626}\approx0{,}2740$. (b) $\dfrac{\binom{14}3\binom{10}1+\binom{14}4}{n}=\dfrac{4641}{10626}\approx0{,}4368$. (c) $1-\dfrac{\binom{22}4}{n}\approx0{,}3116$.`), checks: ck([['a', 0.2740], ['b', 0.4368], ['c', 0.3116]]) },
      steps: [P(String.raw`(a) $3$ loại I và $1$ loại II (không có loại III): $\binom{14}3\binom81=364\cdot8=2912$.`),
        P(String.raw`(b) Ít nhất 3 loại I = đúng 3 loại I (sản phẩm còn lại là loại II hoặc III: $8+2=10$ cách) hoặc đúng 4 loại I: $364\cdot10+1001=4641$.`),
        P(String.raw`(c) Phần bù: không có loại III, chọn 4 trong 22: $\binom{22}4=7315$ ⇒ $1-\dfrac{7315}{10626}$.`)],
      pitfalls: [P('(b) Quên rằng sản phẩm thứ 4 có thể là loại II <em>hoặc</em> loại III (10 cách), chỉ tính 8 cách.')] }),

    ex({ id: '1.14', source: { ref: 'Bài tập 1.14' }, difficulty: 3, casio: CASIO,
      prompt: P('Có 30 tấm thẻ đánh số 1…30. Chọn ngẫu nhiên 10 tấm. Tính xác suất: (a) tất cả đều mang số chẵn; (b) có đúng 5 số chia hết cho 3; (c) có 5 thẻ mang số lẻ, 5 thẻ mang số chẵn trong đó chỉ có một số chia hết cho 10.'),
      answer: { final: P(String.raw`$n=\binom{30}{10}=30\,045\,015$. (a) $\dfrac{\binom{15}{10}}{n}\approx9{,}995\cdot10^{-5}$. (b) $\dfrac{\binom{10}5\binom{20}5}{n}\approx0{,}1300$. (c) $\dfrac{\binom{15}5\binom31\binom{12}4}{n}\approx0{,}1484$.`), checks: ck([['a', 0.00009995, 0.000001], ['b', 0.1300], ['c', 0.1484]]) },
      steps: [P(String.raw`Phân nhóm các số: 15 số chẵn, 15 số lẻ; 10 số chia hết cho 3 (và 20 số không); trong 15 số chẵn có 3 số chia hết cho 10 (10, 20, 30) và 12 số chẵn không chia hết cho 10.`),
        P(String.raw`(a) Chọn 10 trong 15 số chẵn. (b) Chọn 5 trong 10 số chia hết cho 3 và 5 trong 20 số còn lại. (c) 5 số lẻ: $\binom{15}5$; trong 5 số chẵn: đúng 1 số chia hết cho 10: $\binom31$, 4 số chẵn còn lại không chia hết cho 10: $\binom{12}4$.`)],
      pitfalls: [P('Ở (c) phải tách các số chẵn thành hai nhóm (chia hết cho 10 / không) rồi dùng quy tắc nhân.')] }),

    ex({ id: '1.15', source: { ref: 'Bài tập 1.15' }, difficulty: 3,
      prompt: P('Một đoàn tàu có 4 toa I, II, III, IV; 6 hành khách mỗi người độc lập chọn ngẫu nhiên một toa. Tính xác suất: (a) toa I có 3 người, toa II có 2 người, toa III có 1 người; (b) một toa có 3 người, một toa 2 người, một toa 1 người; (c) mỗi toa có ít nhất 1 người.'),
      answer: { final: P(String.raw`$n=4^6=4096$. (a) $\dfrac{\binom63\binom32\binom11}{4096}=\dfrac{60}{4096}\approx0{,}01465$. (b) $\dfrac{4\cdot3\cdot2\cdot60}{4096}=\dfrac{1440}{4096}\approx0{,}3516$. (c) $\dfrac{4!\,S(6,4)}{4096}=\dfrac{1560}{4096}\approx0{,}3809$.`), checks: ck([['a', 0.01465], ['b', 0.3516], ['c', 0.3809]]) },
      steps: [P(String.raw`Mỗi hành khách chọn 1 trong 4 toa, độc lập ⇒ $4^6$ kết cục đồng khả năng (hành khách phân biệt).`),
        P(String.raw`(a) Chọn 3 người vào toa I ($\binom63$), 2 trong 3 người còn lại vào toa II ($\binom32$), người cuối vào toa III: $20\cdot3\cdot1=60$.`),
        P(String.raw`(b) Chọn <em>có thứ tự</em> toa nào chứa 3, toa nào chứa 2, toa nào chứa 1: $4\cdot3\cdot2=24$ cách (toa còn lại rỗng); mỗi cách có 60 phân công ⇒ $24\cdot60=1440$.`),
        P(String.raw`(c) Mỗi toa ≥1 người: các dạng $(3,1,1,1)$ và $(2,2,1,1)$. Dạng $(3,1,1,1)$: chọn toa đông (4), chọn 3 người ($\binom63=20$), xếp 3 người còn lại vào 3 toa ($3!$): $480$. Dạng $(2,2,1,1)$: chọn 2 toa có 2 người ($\binom42=6$), chia 6 người: $\binom62\binom42\cdot2!=180$ (xếp 2 người đơn vào 2 toa còn lại): $6\cdot180=1080$. Tổng $480+1080=1560$.`)],
      pitfalls: [P('Dùng hoàn vị lặp $\\frac{6!}{3!2!1!}$ rồi nhân thiếu số cách chọn toa. Cách đơn giản: chọn người cho từng toa bằng tổ hợp.')] }),

    ex({ id: '1.16', source: { ref: 'Bài tập 1.16' }, difficulty: 2,
      prompt: P('Gieo hai con xúc xắc cân đối: con thứ nhất có các mặt 1, 2, 3, 4, 5, 6; con thứ hai có các mặt 2, 3, 4, 5, 6, 6. Tính xác suất: (a) có đúng 1 con ra mặt 6 chấm; (b) có ít nhất 1 con ra mặt 6 chấm; (c) tổng số chấm bằng 7.'),
      answer: { final: P(String.raw`36 kết cục (đếm cả hai mặt 6 của con thứ hai). (a) $\dfrac{14}{36}\approx0{,}3889$. (b) $\dfrac{16}{36}\approx0{,}4444$. (c) $\dfrac6{36}=\dfrac16\approx0{,}1667$.`), checks: ck([['a', 0.3889], ['b', 0.4444], ['c', 0.1667]]) },
      steps: [P(String.raw`$P(\text{con 1 ra }6)=\dfrac16$, $P(\text{con 2 ra }6)=\dfrac26$ (hai mặt 6). Hai con độc lập.`),
        P(String.raw`(a) $\dfrac16\cdot\dfrac46+\dfrac56\cdot\dfrac26=\dfrac{14}{36}$. (b) $1-\dfrac56\cdot\dfrac46=\dfrac{16}{36}$.`),
        P(String.raw`(c) Tổng 7: $(1,6)$ — mặt 6 của con thứ hai có 2 mặt ⇒ tính 2 kết cục; $(2,5),(3,4),(4,3),(5,2)$ — mỗi cặp 1 kết cục; $(6,1)$ không có (con 2 không có mặt 1). Tổng $2+4=6$ kết cục.`)],
      pitfalls: [P('Quên rằng hai mặt giống nhau (6) vẫn là hai kết cục khác nhau của xúc xắc cân đối.')] }),

    ex({ id: '1.17', source: { ref: 'Bài tập 1.17' }, difficulty: 2,
      prompt: P('Thành phố có 5 khách sạn; 3 khách du lịch, mỗi người chọn ngẫu nhiên một khách sạn. Tìm xác suất: (a) mỗi người ở một khách sạn khác nhau; (b) có đúng 2 người ở cùng một khách sạn.'),
      answer: { final: P(String.raw`$n=5^3=125$. (a) $\dfrac{5\cdot4\cdot3}{125}=\dfrac{60}{125}=0{,}48$. (b) $\dfrac{\binom32\cdot5\cdot4}{125}=\dfrac{60}{125}=0{,}48$.`), checks: ck([['a', 0.48], ['b', 0.48]]) },
      steps: [P(String.raw`(b) Chọn 2 trong 3 người ở cùng nhau ($\binom32=3$), chọn khách sạn cho họ (5), người còn lại chọn khách sạn khác (4): $3\cdot5\cdot4=60$.`),
        P(String.raw`Kiểm tra: còn trường hợp cả ba cùng khách sạn: $5$ ⇒ $60+60+5=125$ ✓.`)] }),

    ex({ id: '1.18', source: { ref: 'Bài tập 1.18' }, difficulty: 3,
      prompt: P('Ba nữ nhân viên A, B, C thay nhau rửa chén (khéo léo như nhau). Trong một tháng có 4 chiếc chén bị vỡ. Tìm xác suất: (a) chị A đánh vỡ 3 chén và chị B đánh vỡ 1 chén; (b) một trong ba người đánh vỡ 3 chén; (c) một trong ba người đánh vỡ cả 4 chén.'),
      answer: { final: P(String.raw`$n=3^4=81$. (a) $\dfrac{\binom43}{81}=\dfrac4{81}\approx0{,}0494$. (b) $\dfrac{3\cdot\binom43\cdot2}{81}=\dfrac{24}{81}\approx0{,}2963$. (c) $\dfrac3{81}\approx0{,}0370$.`), checks: ck([['a', 0.0494], ['b', 0.2963], ['c', 0.0370]]) },
      steps: [P(String.raw`Bốn chén là các vật phân biệt, mỗi chén do 1 trong 3 người làm vỡ ⇒ $3^4=81$ kết cục đồng khả năng (xem ví dụ 21 trong bài).`),
        P(String.raw`(b) Chọn người vỡ 3 chén (3 cách), chọn 3 chén của người đó ($\binom43=4$), chén còn lại thuộc 1 trong 2 người kia (2): $24$.`)],
      pitfalls: [P('Đếm theo "dạng phân bố" $(3,1,0)$, $(2,2,0)$… rồi coi như đồng khả năng: sai, vì các dạng này không đồng khả năng.')] }),

    ex(Object.assign({ id: '1.19', source: { ref: 'Bài tập 1.19' }, difficulty: 1,
      prompt: P('Đội A có 3 người, đội B có 3 người thi chạy; 6 người khả năng như nhau, xuất phát cùng lúc. Tính xác suất để 3 người đội A về nhất, nhì, ba.'),
      steps: [P(String.raw`Các thứ tự về đích của 6 người đồng khả năng: $6!=720$. Thuận lợi: 3 người đội A chiếm 3 vị trí đầu ($3!$ cách), 3 người đội B chiếm 3 vị trí sau ($3!$): $36$. Xác suất $\dfrac{36}{720}=\dfrac1{20}=0{,}05$. (Cách khác: $1/\binom63$.)`)] }, num(0.05, 0.0005))),

    ex({ id: '1.20', source: { ref: 'Bài tập 1.20' }, difficulty: 3,
      prompt: P('Phân phối ngẫu nhiên $n$ viên bi vào $n$ chiếc hộp (mỗi hộp chứa được cả $n$ viên). Tính xác suất: (a) hộp nào cũng có bi; (b) có đúng một hộp không có bi.'),
      answer: { final: P(String.raw`$n^n$ kết cục (bi phân biệt). (a) $\dfrac{n!}{n^n}$. (b) $\dfrac{\binom n2\,n!}{n^n}$ ($n\ge2$). Ví dụ $n=4$: (a) $\dfrac{24}{256}=0{,}09375$; (b) $\dfrac{6\cdot24}{256}=0{,}5625$.`),
        checks: ck([['a_n3', 0.2222], ['b_n3', 0.6667], ['a_n4', 0.09375], ['b_n4', 0.5625], ['a_n5', 0.0384], ['b_n5', 0.384]]) },
      steps: [P(String.raw`(a) Mỗi hộp có đúng 1 bi: mỗi cách là một hoán vị: $n!$.`),
        P(String.raw`(b) Đúng một hộp rỗng ⇒ phân bố số bi là $(2,1,\dots,1,0)$: chọn hộp rỗng ($n$), chọn hộp chứa 2 bi trong $n-1$ hộp còn lại ($n-1$), chọn 2 viên vào hộp đó ($\binom n2$), $n-2$ viên còn lại xếp vào $n-2$ hộp còn lại, mỗi hộp 1 viên ($(n-2)!$). Tích $=n(n-1)\binom n2(n-2)!=\binom n2\,n!$.`)],
      pitfalls: [P('Nên kiểm tra công thức với $n=3$: (a) $6/27$, (b) $18/27$, còn lại $3/27$ là cả ba bi cùng một hộp (tổng bằng 1 ✓).')] }),

    ex(Object.assign({ id: '1.21', tag: 'geometric', source: { ref: 'Bài tập 1.21 (= slide Ví dụ 22)' }, difficulty: 2,
      prompt: P('Hai người hẹn gặp nhau ở công viên trong khoảng 5h00–6h00; ai đến không thấy người kia chỉ chờ 10 phút. Thời điểm đến của mỗi người ngẫu nhiên trong khoảng đó. Tính xác suất hai người gặp nhau.'),
      steps: [P(String.raw`Gọi $x,y$ là số phút sau 5h00 lúc hai người đến. $G=\{0\le x,y\le60\}$ (diện tích $3600$). Gặp nhau khi $|x-y|\le10$.`),
        P(String.raw`Phần không gặp: hai tam giác vuông cạnh $50$: diện tích $2\cdot\dfrac{50^2}2=2500$. $P=\dfrac{3600-2500}{3600}=\dfrac{11}{36}\approx0{,}3056$.`)],
      pitfalls: [P('Vẽ hình vuông và tô miền $|x-y|\\le 10$; dùng <em>phần bù</em> để khỏi tính diện tích hình lục giác.')] }, num(0.3056, 0.0005))),

    ex(Object.assign({ id: '1.22', tag: 'geometric', source: { ref: 'Bài tập 1.22' }, difficulty: 1,
      prompt: P('Cho đoạn thẳng $AB$ dài 10 cm. Lấy một điểm $C$ bất kỳ trên đoạn. Tính xác suất để chênh lệch độ dài giữa $AC$ và $CB$ không vượt quá 4 cm.'),
      steps: [P(String.raw`Đặt $AC=x\in[0,10]$, $CB=10-x$. $|AC-CB|=|2x-10|\le4\iff3\le x\le7$: đoạn dài $4$. $P=\dfrac4{10}=0{,}4$.`)] }, num(0.4, 0.0005))),

    ex(Object.assign({ id: '1.23', tag: 'geometric', source: { ref: 'Bài tập 1.23' }, difficulty: 3,
      prompt: P('Cho đoạn thẳng $AB$ dài 10 cm. Lấy hai điểm $C,D$ bất kỳ trên $AB$ ($C$ nằm giữa $A$ và $D$). Tính xác suất để độ dài $AC$, $CD$, $DB$ tạo thành ba cạnh của một tam giác.'),
      steps: [P(String.raw`Đặt $x=AC$, $y=CD$, $z=DB=10-x-y$. Mọi bộ $(x,y)$ với $x,y>0$, $x+y<10$ đồng khả năng: $G$ là tam giác vuông cạnh 10, diện tích $50$.`),
        P(String.raw`Ba đoạn lập thành tam giác $\iff$ mỗi đoạn nhỏ hơn tổng hai đoạn kia $\iff$ mỗi đoạn $<5$: $x<5$, $y<5$, $z<5\iff x+y>5$. Miền $H$ là tam giác có ba đỉnh $(5,0),(0,5),(5,5)$: diện tích $\dfrac{5\cdot5}2=12{,}5$.`),
        P(String.raw`$P=\dfrac{12{,}5}{50}=\dfrac14$.`)],
      pitfalls: [P('Dùng miền hình vuông $[0,10]^2$ cho hai điểm không sắp thứ tự rồi quên rằng hai điểm cho thứ tự $C<D$; kết quả vẫn là $1/4$ nhưng phải nhất quán cách tính.')] }, num(0.25, 0.0005))),

    ex({ id: 'k1.11', source: { ref: 'Slide 1.2, Bài 11' }, difficulty: 1, casio: CASIO,
      prompt: P('Rút ngẫu nhiên 3 quân bài từ bộ 52 quân. Tính xác suất: (a) cả ba quân là J; (b) có một K, một Q, một J; (c) ba quân đồng chất (cùng một chất).'),
      answer: { final: P(String.raw`$n=\binom{52}3=22\,100$. (a) $\dfrac{\binom43}{n}=\dfrac4{22100}\approx1{,}81\cdot10^{-4}$. (b) $\dfrac{4\cdot4\cdot4}{n}\approx0{,}002896$. (c) $\dfrac{4\binom{13}3}{n}=\dfrac{1144}{22100}\approx0{,}05176$.`), checks: ck([['a', 0.000181, 0.000001], ['b', 0.002896, 0.00001], ['c', 0.05176, 0.0001]]) },
      steps: [P(String.raw`(b) Mỗi loại (K, Q, J) có 4 quân, chọn 1 quân mỗi loại: $4\cdot4\cdot4$. (c) Chọn chất (4), rồi 3 trong 13 quân của chất đó.`)] }),

    ex(Object.assign({ id: 'k1.12', tag: 'geometric', source: { ref: 'Slide 1.2, Bài 12' }, difficulty: 1,
      prompt: P('Đường dây điện thoại ngầm dài 1 km nối tổng đài với trạm bị đứt ngẫu nhiên tại một điểm. Tính xác suất để điểm đứt cách tổng đài không quá 100 m.'),
      steps: [P(String.raw`Điểm đứt phân bố đều trên đoạn $[0;1000]$ m. $P=\dfrac{100}{1000}=0{,}1$.`)] }, num(0.1, 0.0005))),
  ]);
})();
