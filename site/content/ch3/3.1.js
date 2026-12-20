/* Bài 3.1 — Khái niệm biến ngẫu nhiên nhiều chiều (slide 3.1, 8 trang). Chỉ có lý thuyết; bài tập nằm ở 3.2, 3.3. */
XSTK.registry.addLesson({
  id: '3.1', chapter: 3, title: 'Khái niệm biến ngẫu nhiên nhiều chiều',
  summary: String.raw`
<p>Nhiều bài toán xét <strong>đồng thời</strong> nhiều đại lượng ngẫu nhiên trong cùng một phép thử (chiều rộng và chiều dài của một sản phẩm, số bi xanh và số bi vàng trong 3 bi lấy ra…). Bộ có thứ tự $(X_1,\dots,X_n)$ gọi là <strong>biến ngẫu nhiên $n$ chiều</strong>. Chương này chủ yếu xét <strong>hai chiều</strong> $(X,Y)$.</p>
<ul>
<li><strong>Rời rạc</strong> nếu cả $X$ và $Y$ rời rạc: mô tả bằng <em>bảng phân phối xác suất đồng thời</em>.</li>
<li><strong>Liên tục</strong> nếu cả $X$ và $Y$ liên tục: mô tả bằng <em>hàm mật độ đồng thời</em> $f_{X,Y}(x,y)$. (Không xét trường hợp một rời rạc một liên tục.)</li>
<li><strong>Hàm của hai biến ngẫu nhiên</strong> $W=g(X,Y)$, ví dụ $X+Y$, $XY$, $\max(X,Y)$: là biến ngẫu nhiên; rời rạc nếu $X,Y$ rời rạc, liên tục nếu $X,Y$ liên tục và $g$ liên tục.</li>
</ul>
<h3>Bản đồ chương 3</h3>
<ol>
<li><strong>3.2</strong> Phân phối đồng thời → phân phối <em>biên</em> → phân phối <em>có điều kiện</em> → <em>độc lập</em>; kỳ vọng của hàm $g(X,Y)$; phân phối của hàm (tổng, tích, max, min).</li>
<li><strong>3.3</strong> Hiệp phương sai, hệ số tương quan, ma trận hiệp phương sai.</li>
<li><strong>3.4</strong> Bất đẳng thức Chebyshev, luật số lớn.</li>
</ol>`,
  formulas: [
    { name: 'Hàm của hai biến ngẫu nhiên', tex: String.raw`W=g(X,Y),\qquad F_W(w)=P\bigl[(X,Y)\in\{g(x,y)<w\}\bigr]`, when: 'Đề hỏi phân phối của $X+Y$, $XY$, $\\max$, $\\min$: tính xác suất trên miền $g(x,y)<w$ (xem bài 3.2).' },
  ],
  examples: [
    { title: 'Ví dụ 3 (slide): biến ngẫu nhiên hai chiều rời rạc',
      problem: String.raw`<p>Lô hàng có 5 sản phẩm loại I, 4 loại II, 3 loại III. Lấy ngẫu nhiên 3 sản phẩm; $X$, $Y$ là số sản phẩm loại I và loại II trong 3 sản phẩm lấy ra. $(X,Y)$ là biến ngẫu nhiên hai chiều thuộc loại nào, nhận những cặp giá trị nào?</p>`,
      solution: String.raw`<ol><li>$X,Y$ đều nhận giá trị nguyên nên $(X,Y)$ là hai chiều <strong>rời rạc</strong>.</li>
<li>Cặp $(x,y)$ có thể có: $x,y\in\{0,1,2,3\}$ với $x+y\le3$.</li>
<li>$P(X=x,Y=y)=\dfrac{C_5^x\,C_4^y\,C_3^{3-x-y}}{C_{12}^3}$.</li></ol>` },
  ],
});
