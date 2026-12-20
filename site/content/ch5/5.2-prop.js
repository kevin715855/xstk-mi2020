/* Bài 5.2 — Kiểm định giả thuyết cho một tổng thể: phần TỶ LỆ (mẫu lớn).
   Bài tập 2025: 5.12–5.16, 5.29b, 5.30b. Số liệu kiểm chứng: verify/ch5.py → verify/results/ch5.json. */
(function () {
  const chk = (stat, crit, reject) => [
    { key: 'stat', value: stat, tolerance: 0.0005 },
    { key: 'crit', value: crit, tolerance: 0.0005 },
    { key: 'reject', value: reject, tolerance: 0 }];
  const ex = (o) => Object.assign({ chapter: 5, lesson: '5.2', kind: 'open', tag: 'ht-prop', verified: true, pitfalls: [] }, o);
  const COND = (np0, nq0) => String.raw`<p>Kiểm tra mẫu lớn: $np_0=${np0}\ge5$ và $n(1-p_0)=${nq0}\ge5$ ⇒ dùng $Z_0=\dfrac{P-p_0}{\sqrt{p_0(1-p_0)/n}}\approx N(0;1)$.</p>`;

  XSTK.registry.addExercises([
    ex({ id: '5.12', source: { ref: 'Bài tập 5.12' }, difficulty: 1,
      prompt: String.raw`<p>Năm ngoái tỷ lệ mắc sốt xuất huyết của một phường là 8%. Khám ngẫu nhiên 200 người thì có 17 người mang vi trùng. Mức 5%: tỷ lệ mắc bệnh của phường có tăng lên không?</p>`,
      answer: { final: String.raw`<p>$\hat p=0{,}085$, $z_0\approx0{,}2606$, $z_{0{,}05}=1{,}645$ ⇒ chưa có cơ sở bác bỏ $H_0$: chưa thể kết luận tỷ lệ mắc bệnh tăng.</p>`, checks: chk(0.2606, 1.6449, 0) },
      steps: [String.raw`<p>"Có tăng lên không" → $H_0:p=0{,}08;\ H_1:p>0{,}08$.</p>`,
        COND('200\\times0{,}08=16', '200\\times0{,}92=184'),
        String.raw`<p>$z_{0{,}05}=1{,}645$; $W_\alpha=(1{,}645;+\infty)$.</p>`,
        String.raw`<p>$\hat p=\dfrac{17}{200}=0{,}085$; $z_0=\dfrac{0{,}085-0{,}08}{\sqrt{0{,}08\cdot0{,}92/200}}\approx0{,}2606$.</p>`,
        String.raw`<p>$z_0\notin W_\alpha$ ⇒ chưa có cơ sở bác bỏ $H_0$: số liệu chưa đủ để nói tỷ lệ mắc bệnh tăng.</p>`] }),

    ex({ id: '5.13', source: { ref: 'Bài tập 5.13' }, difficulty: 1,
      prompt: String.raw`<p>Hãng xà phòng A tuyên bố 64% các bà nội trợ thích dùng bột giặt của hãng. Hỏi 100 bà thì có 58 bà thích. Mức 1%: số liệu có chứng tỏ tuyên bố đúng không?</p>`,
      answer: { final: String.raw`<p>$z_0=-1{,}25$, $z_{0{,}005}=2{,}5758$ ⇒ chưa có cơ sở bác bỏ $H_0$: tuyên bố của hãng có cơ sở ở mức 1%.</p>`, checks: chk(-1.25, 2.5758, 0) },
      steps: [String.raw`<p>"Tuyên bố đúng không" → $H_0:p=0{,}64;\ H_1:p\ne0{,}64$ (hai phía).</p>`,
        COND('100\\times0{,}64=64', '100\\times0{,}36=36'),
        String.raw`<p>$\alpha=1\%$ hai phía ⇒ $z_{\alpha/2}=z_{0{,}005}=2{,}5758$; $W_\alpha=(-\infty;-2{,}5758)\cup(2{,}5758;+\infty)$.</p>`,
        String.raw`<p>$\hat p=0{,}58$; $z_0=\dfrac{0{,}58-0{,}64}{\sqrt{0{,}64\cdot0{,}36/100}}=-1{,}25$.</p>`,
        String.raw`<p>$z_0\notin W_\alpha$ ⇒ chưa có cơ sở bác bỏ tuyên bố của hãng.</p>`],
      pitfalls: ['<p>$\\alpha=1\\%$ hai phía phải tra $z_{0{,}005}$, không phải $z_{0{,}01}$.</p>'] }),

    ex({ id: '5.14', source: { ref: 'Bài tập 5.14' }, difficulty: 1,
      prompt: String.raw`<p>Tỷ lệ phế phẩm của một máy tự động là 5%. Kiểm tra 300 sản phẩm thấy 24 phế phẩm. Có ý kiến cho rằng tỷ lệ phế phẩm có chiều hướng tăng. Kết luận với mức 5%.</p>`,
      answer: { final: String.raw`<p>$\hat p=0{,}08$, $z_0\approx2{,}3842$, $z_{0{,}05}=1{,}645$ ⇒ bác bỏ $H_0$: tỷ lệ phế phẩm có xu hướng tăng.</p>`, checks: chk(2.3842, 1.6449, 1) },
      steps: [String.raw`<p>"Chiều hướng tăng" → $H_0:p=0{,}05;\ H_1:p>0{,}05$.</p>`,
        COND('300\\times0{,}05=15', '300\\times0{,}95=285'),
        String.raw`<p>$W_\alpha=(1{,}645;+\infty)$.</p>`,
        String.raw`<p>$\hat p=\dfrac{24}{300}=0{,}08$; $z_0=\dfrac{0{,}08-0{,}05}{\sqrt{0{,}05\cdot0{,}95/300}}\approx2{,}3842$.</p>`,
        String.raw`<p>$z_0\in W_\alpha$ ⇒ bác bỏ $H_0$: ý kiến tỷ lệ phế phẩm tăng là có cơ sở.</p>`] }),

    ex({ id: '5.15', source: { ref: 'Bài tập 5.15' }, difficulty: 2,
      prompt: String.raw`<p>Với công nghệ thứ nhất tỷ lệ phế phẩm là 6%. Với công nghệ thứ hai, trong 100 sản phẩm có 5 phế phẩm. Mức 5%: có thể kết luận công nghệ thứ hai cho tỷ lệ phế phẩm thấp hơn không?</p>`,
      answer: { final: String.raw`<p>$z_0\approx-0{,}4211$, $W_\alpha=(-\infty;-1{,}645)$ ⇒ chưa có cơ sở bác bỏ $H_0$: chưa thể kết luận công nghệ thứ hai tốt hơn.</p>`, checks: chk(-0.4211, 1.6449, 0) },
      steps: [String.raw`<p>"Thấp hơn" → $H_0:p=0{,}06;\ H_1:p<0{,}06$ (trái). Tỷ lệ 6% là giá trị cho trước $p_0$, còn $5/100$ là tỷ lệ mẫu.</p>`,
        COND('100\\times0{,}06=6', '100\\times0{,}94=94'),
        String.raw`<p>$z_{0{,}05}=1{,}645$; $W_\alpha=(-\infty;-1{,}645)$.</p>`,
        String.raw`<p>$\hat p=0{,}05$; $z_0=\dfrac{0{,}05-0{,}06}{\sqrt{0{,}06\cdot0{,}94/100}}\approx-0{,}4211$.</p>`,
        String.raw`<p>$z_0\notin W_\alpha$ ⇒ chưa có cơ sở bác bỏ $H_0$: số liệu chưa đủ chứng tỏ công nghệ thứ hai có tỷ lệ phế phẩm thấp hơn.</p>`],
      pitfalls: ['<p>$np_0=6$ chỉ vừa đủ ngưỡng 5: nhớ ghi bước kiểm tra điều kiện mẫu lớn.</p>'] }),

    ex({ id: '5.16', source: { ref: 'Bài tập 5.16' }, difficulty: 2,
      prompt: String.raw`<p>Tỷ lệ bệnh nhân khỏi bệnh T khi dùng thuốc A là 85%. Thí nghiệm thuốc B trên 900 người mắc bệnh T có 810 người khỏi. Mức 5%: thuốc B có hiệu quả hơn thuốc A không?</p>`,
      answer: { final: String.raw`<p>$\hat p=0{,}9$, $z_0\approx4{,}2008$, $z_{0{,}05}=1{,}645$ ⇒ bác bỏ $H_0$: thuốc B hiệu quả hơn thuốc A.</p>`, checks: chk(4.2008, 1.6449, 1) },
      steps: [String.raw`<p>"Hiệu quả hơn" → tỷ lệ khỏi bệnh cao hơn 85%: $H_0:p=0{,}85;\ H_1:p>0{,}85$.</p>`,
        COND('900\\times0{,}85=765', '900\\times0{,}15=135'),
        String.raw`<p>$W_\alpha=(1{,}645;+\infty)$.</p>`,
        String.raw`<p>$\hat p=\dfrac{810}{900}=0{,}9$; $z_0=\dfrac{0{,}9-0{,}85}{\sqrt{0{,}85\cdot0{,}15/900}}\approx4{,}2008$.</p>`,
        String.raw`<p>$z_0\in W_\alpha$ ⇒ bác bỏ $H_0$: thuốc B có tỷ lệ khỏi bệnh cao hơn thuốc A.</p>`] }),

    ex({ id: '5.29b', source: { ref: 'Bài tập 5.29(b)' }, difficulty: 2,
      prompt: String.raw`<p>(Số liệu năng suất 64 điểm trồng như bài 5.29(a): các nhóm 40–45, 45–50, 50–55, 55–60, 60–65, 65–70 có 2, 5, 15, 30, 8, 4 điểm.) Một tài liệu thống kê cho biết tỷ lệ điểm có năng suất trên 60 tạ/ha là 15%. Kết luận về tài liệu đó với mức 5%.</p>`,
      answer: { final: String.raw`<p>$\hat p=\dfrac{12}{64}=0{,}1875$, $z_0\approx0{,}8402$, $z_{0{,}025}=1{,}96$ ⇒ chưa có cơ sở bác bỏ $H_0$: tài liệu có cơ sở.</p>`, checks: chk(0.8402, 1.96, 0) },
      steps: [String.raw`<p>"Kết luận về tài liệu" → kiểm tra tỷ lệ có đúng 15% không: $H_0:p=0{,}15;\ H_1:p\ne0{,}15$.</p>`,
        String.raw`<p>Điểm có năng suất trên 60 là hai nhóm 60–65 và 65–70: $x=8+4=12$, nên $\hat p=\dfrac{12}{64}=0{,}1875$.</p>`,
        COND('64\\times0{,}15=9{,}6', '64\\times0{,}85=54{,}4'),
        String.raw`<p>$W_\alpha=(-\infty;-1{,}96)\cup(1{,}96;+\infty)$; $z_0=\dfrac{0{,}1875-0{,}15}{\sqrt{0{,}15\cdot0{,}85/64}}\approx0{,}8402$.</p>`,
        String.raw`<p>$z_0\notin W_\alpha$ ⇒ chưa có cơ sở bác bỏ $H_0$: thông tin của tài liệu (15%) phù hợp với số liệu.</p>`],
      pitfalls: ['<p>Đếm đúng các nhóm "trên 60": chỉ gồm 60–65 và 65–70, không gồm nhóm 55–60.</p>'] }),

    ex({ id: '5.30b', source: { ref: 'Bài tập 5.30(b)' }, difficulty: 2,
      prompt: String.raw`<p>(Số liệu doanh thu 100 hộ như bài 5.30(d): doanh thu 20, 24, 28, 32, 36, 40, 44, 48, 52 triệu có 5, 10, 17, 25, 20, 10, 8, 3, 2 hộ.) Theo điều tra năm 2018, tỷ lệ hộ có doanh thu dưới 28 triệu là 20%. Tỷ lệ này năm 2019 có giảm đi không? Kết luận với mức 1%.</p>`,
      answer: { final: String.raw`<p>$\hat p=0{,}15$, $z_0=-1{,}25$, $W_\alpha=(-\infty;-2{,}3263)$ ⇒ chưa có cơ sở bác bỏ $H_0$: chưa thể kết luận tỷ lệ giảm ở mức 1%.</p>`, checks: chk(-1.25, 2.3263, 0) },
      steps: [String.raw`<p>"Có giảm đi không" → $H_0:p=0{,}2;\ H_1:p<0{,}2$.</p>`,
        String.raw`<p>Doanh thu <em>dưới 28</em> là các giá trị 20 và 24: $x=5+10=15$, $\hat p=0{,}15$ (không tính giá trị 28).</p>`,
        COND('100\\times0{,}2=20', '100\\times0{,}8=80'),
        String.raw`<p>$\alpha=1\%$ một phía: $z_{0{,}01}=2{,}3263$; $W_\alpha=(-\infty;-2{,}3263)$. $z_0=\dfrac{0{,}15-0{,}2}{\sqrt{0{,}2\cdot0{,}8/100}}=-1{,}25$.</p>`,
        String.raw`<p>$z_0\notin W_\alpha$ ⇒ chưa có cơ sở bác bỏ $H_0$: chưa đủ chứng cứ cho thấy tỷ lệ giảm.</p>`],
      pitfalls: ['<p>"Dưới 28" không bao gồm giá trị 28: đếm sai biên là lỗi phổ biến ở bài có số liệu rời rạc.</p>'] }),
  ]);
})();
