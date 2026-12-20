# Web học XSTK — Khung web + Chương 5 (Đợt 0 và 1)

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Giao một web học chạy được ngay (bấm đúp `index.html`) có khung làm bài + ghi dữ liệu + công cụ tra bảng/chọn công thức, và đầy đủ nội dung **Chương 5 (Kiểm định giả thuyết)** với đáp án đã kiểm chứng bằng code.

**Architecture:** Web tĩnh dùng script thường (không ES module, không fetch) để chạy được qua `file://`. Logic thuần (`stats`, `inference`, `grader`, `store`, `registry`) viết kiểu UMD để chạy cả trong trình duyệt lẫn `node --test`. Nội dung là các file `.js` gọi `XSTK.registry.add…`. Đáp án số được tính độc lập bằng Python (SciPy) rồi một test Node so khớp với nội dung.

**Tech Stack:** HTML/CSS/JS thuần, KaTeX 0.16.11 (đặt cục bộ trong `site/vendor`), Node 24 (`node:test`), Python + SciPy/NumPy/SymPy (chỉ để kiểm chứng), `pdftotext` (poppler, đã có ở `/mingw64/bin`).

**Spec:** `docs/superpowers/specs/2026-12-17-xstk-study-site-design.md`

## Global Constraints

- Chạy được khi mở trực tiếp `site/index.html` bằng `file://`: **không** `type="module"`, **không** `fetch`/XHR, **không** tải gì từ mạng lúc chạy (KaTeX để ở `site/vendor/katex`).
- Giao diện **tiếng Việt**, dùng tốt ở 375px (lề 16px, không cuộn ngang), có chế độ tối qua `prefers-color-scheme`.
- Mọi API logic gắn vào namespace toàn cục `XSTK` (vd `XSTK.stats`) **và** `module.exports` (UMD, mẫu ở Task 2).
- Dữ liệu làm bài: khóa `localStorage` = `xstk.v1`; bản ghi `{ exerciseId, timestamp, correct, timeSpentSec, errorType, note }`; `correct ∈ {true,false,'partial'}`; `errorType ∈ {'no-pattern','wrong-formula','calc','misread','no-start','other'}` (nhãn Việt: không nhận ra dạng · nhớ sai công thức · tính sai · đọc sai đề · không biết bắt đầu · khác).
- Đáp án số hiện trên web chỉ được đánh `verified: true` khi `verify/results/ch5.json` có số khớp trong `tolerance`. Bài chưa kiểm chứng phải hiện nhãn "chưa kiểm chứng".
- Bài đề in sai/mơ hồ: `flag: 'ambiguous'` và bắt buộc có `note` nêu giả định (bài 5.9 ghi khoảng "10-20", bài 5.10 thiếu khoảng 33–37; đọc lại cả `source/baitap.txt` để tìm thêm lỗi tương tự khi soạn từng bài).
- Khi slide 2024 và bài tập 2025 khác quy ước, **bài tập 2025 thắng**; ghi chú chỗ khác vào `note` của bài học.
- Hướng dẫn bấm Casio: chỉ ghi khi chắc đúng với **model người học dùng** (hỏi người học một lần ở Task 9); phần chưa thử trên máy phải gắn nhãn "chưa thử trên máy".
- Thư mục `D:\PROJECT\probWin` **không phải git repo** và người học chưa yêu cầu commit: các task kết thúc bằng bước chạy kiểm tra, không có bước commit.
- Làm việc từ `D:\PROJECT\probWin`; lệnh test chung: `node --test site/tests/`.

## Review Focus

1. Người học gõ đáp án kiểu Việt `1,96`, có khoảng trắng, dấu trừ Unicode `−`, hoặc để trống → chấm đúng/sai đúng, không ném lỗi (Task 4).
2. Nhập (import) file JSON hỏng hoặc sai phiên bản → báo lỗi, **dữ liệu hiện có giữ nguyên** (Task 4).
3. `localStorage` không dùng được (chế độ riêng tư/bị chặn) → web vẫn chạy bằng bộ nhớ tạm và hiện cảnh báo "dữ liệu sẽ mất khi đóng tab" (Task 4, 7).
4. Kiểm định một phía: `alt:'less'` hay `'greater'` đảo dấu miền bác bỏ và p-value đúng hướng (Task 3).
5. KaTeX hỏng/thiếu file → trang vẫn hiện, công thức hiện dạng TeX thô, không trắng trang (Task 6).
6. Quantile ở biên: `p=0`, `p=1`, `df=1`, `df=2` không cho `NaN` (Task 2).

---

## File Structure

```
D:\PROJECT\probWin\
  source\                      # chữ trích từ PDF (làm tư liệu, không đưa lên web)
    baitap.txt  slides\*.txt
  verify\
    common.py                  # đọc/ghi results JSON, helper so sánh
    gen_stats_fixtures.py      # SciPy -> site/tests/fixtures/stats.json
    ch5.py                     # tính đáp án độc lập -> verify/results/ch5.json
    results\ch5.json
  site\
    index.html  css\style.css  js\main.js
    vendor\katex\              # katex.min.js/css, auto-render.min.js, fonts\
    js\core\   stats.js inference.js grader.js store.js registry.js
    js\ui\     dom.js router.js views\{roadmap,lesson,practice,tools,data}.js
    content\   tags.js  ch5\{5.1,5.2-mean,5.2-prop,5.3}.js
    tests\     stats.test.js inference.test.js grader.test.js store.test.js
               content.test.js  fixtures\stats.json
```

Thứ tự `<script>` trong `index.html`: katex → auto-render → core → ui → content → `main.js`.

---

### Task 1: Môi trường, tư liệu nguồn, KaTeX cục bộ

**Files:**
- Create: `source/baitap.txt`, `source/slides/*.txt`, `site/vendor/katex/**`, `site/index.html` (khung rỗng), `site/css/style.css` (rỗng)

**Interfaces:** Produces: thư mục `source/` và `site/vendor/katex/` mà các task sau đọc.

- [ ] **Step 1: Cài thư viện kiểm chứng.** Chạy `python -m pip install scipy numpy sympy`. Kiểm tra `python -c "import scipy.stats as s; print(s.norm.ppf(.975))"` in `1.959963984540054`.
- [ ] **Step 2: Trích text.** Với `2025-MI2020-Baitap.pdf` → `source/baitap.txt`; với từng PDF trong `2024_MI2020_SlideBaiGiang-*.zip` (giải nén vào thư mục tạm, **không** giải nén vào `source/`) → `source/slides/<tên>.txt`. Dùng `pdftotext -enc UTF-8 -layout`. Kiểm tra `source/slides` có 18 file và `grep -c "Bài tập 5\." source/baitap.txt` ≥ 30.
- [ ] **Step 3: Đặt KaTeX 0.16.11 cục bộ.** `npm pack katex@0.16.11` trong thư mục tạm, giải nén, chép `dist/katex.min.js`, `dist/katex.min.css`, `dist/contrib/auto-render.min.js`, `dist/fonts/*.woff2` vào `site/vendor/katex/` giữ cấu trúc `fonts/` cạnh css.
- [ ] **Step 4: Khung HTML.** `site/index.html` có `<meta name="viewport">`, `<div id="app">`, nạp css/katex; trang mở bằng `file://` không lỗi console (kiểm bằng Browser pane: `read_console_messages` rỗng).

---

### Task 2: `stats.js` — phân phối chuẩn, t, χ²

**Files:**
- Create: `verify/gen_stats_fixtures.py`, `site/js/core/stats.js`, `site/tests/fixtures/stats.json`, `site/tests/stats.test.js`

**Interfaces:**
- Produces (`XSTK.stats`): `normCdf(z:number):number`, `normInv(p:number):number`, `tCdf(t:number, df:number):number`, `tInv(p:number, df:number):number`, `chi2Cdf(x:number, df:number):number`, `chi2Inv(p:number, df:number):number`. `*Inv` ném `RangeError` nếu `p<0||p>1`; `p=0`→`-Infinity` (hoặc `0` với χ²), `p=1`→`Infinity`.
- Mẫu UMD mọi file core dùng:
```js
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else (root.XSTK = root.XSTK || {}).stats = api;   // đổi tên khóa theo file
})(typeof self !== 'undefined' ? self : this, function () { /* … */ return {}; });
```

- [ ] **Step 1: Sinh fixture từ SciPy.** `verify/gen_stats_fixtures.py` ghi `site/tests/fixtures/stats.json` dạng `{ "normCdf":[[z,val]…], "normInv":[[p,val]…], "tCdf":[[t,df,val]…], "tInv":[[p,df,val]…], "chi2Cdf":…, "chi2Inv":… }` ≥ 15 điểm mỗi hàm, gồm `df ∈ {1,2,3,5,9,15,29,100}`, `p ∈ {0.001,0.025,0.05,0.5,0.95,0.975,0.999}`.
- [ ] **Step 2: Viết test thất bại** `stats.test.js`: duyệt fixture, `assert.ok(Math.abs(got-want) < 1e-6)`; thêm `normInv(0.975)≈1.959964`, `normInv(0)===-Infinity`, `normInv(1)===Infinity`, `tInv(0.975,1)` hữu hạn (≈12.7062), `assert.throws(() => normInv(1.5), RangeError)`. Chạy `node --test site/tests/stats.test.js` → FAIL (module chưa có).
- [ ] **Step 3: Cài `stats.js`.** `normCdf` qua `erfc` độ chính xác ≥1e-9 (Cody/W. J. hoặc chuỗi liên phân số); `tCdf`/`chi2Cdf` qua beta/gamma không đầy đủ chính quy hóa; `*Inv` bằng Newton có chặn trên đoạn + chia đôi dự phòng, hội tụ 1e-10.
- [ ] **Step 4: Chạy lại** `node --test site/tests/stats.test.js` → PASS.

---

### Task 3: `inference.js` — khoảng tin cậy và kiểm định

**Files:**
- Create: `site/js/core/inference.js`, `site/tests/inference.test.js`

**Interfaces:**
- Consumes: `XSTK.stats` (Task 2; trong Node: `require('./stats.js')`).
- Produces (`XSTK.inference`), mọi hàm trả object thuần:
  - `ciMean({xbar, s, n, conf, sigmaKnown?:boolean}) → {lower, upper, margin, dist:'z'|'t', df:number|null, quantile}`
  - `ciProportion({x?, phat?, n, conf}) → {lower, upper, margin, phat}`
  - `sampleSizeMean({s, margin, conf}) → number` (làm tròn lên); `sampleSizeProportion({p?=0.5, margin, conf}) → number`
  - `testMean({xbar, mu0, s, n, alt, alpha, sigmaKnown?}) → Result`
  - `testProportion({x?, phat?, n, p0, alt, alpha}) → Result`
  - `testTwoMeans({x1,s1,n1,x2,s2,n2, alt, alpha, equalVar?:boolean}) → Result`
  - `testTwoProportions({x1,n1,x2,n2, alt, alpha}) → Result`
  - `Result = {stat, dist:'z'|'t', df:number|null, critical:number|[number,number], pValue, reject:boolean, alt}`; `alt ∈ {'two','greater','less'}`.
- Quy tắc chọn phân phối: dùng `z` khi `sigmaKnown` hoặc `n≥30`; ngược lại dùng `t` (`df=n-1`; hai mẫu `equalVar` → `df=n1+n2-2` với phương sai gộp). **Đối chiếu với slide 5.2/5.3 ở Task 9–11; slide/bài tập khác thì sửa hàm và test cho khớp.**

- [ ] **Step 1: Viết test thất bại** (`tolerance 1e-4`):
  - `testMean({xbar:52,mu0:50,s:5,n:25,sigmaKnown:true,alt:'two',alpha:0.05})` → `stat=2`, `dist='z'`, `reject=true`, `pValue≈0.04550`.
  - `testMean({xbar:52,mu0:50,s:4,n:16,alt:'two',alpha:0.05})` → `stat=2`, `dist='t'`, `df=15`, `reject=false`, `0.06<pValue<0.07`.
  - `alt:'less'` với `xbar=48` cùng số liệu → `stat=-2`, `reject=true`; `alt:'greater'` với `xbar=48` → `reject=false`, `pValue>0.9` (Review Focus 4).
  - `ciMean({xbar:10,s:2,n:100,conf:0.95,sigmaKnown:true})` → `[9.608007, 10.391993]`.
  - `ciProportion({x:40,n:100,conf:0.95})` → `[0.303982, 0.496018]`.
  - `testTwoMeans({x1:10,s1:2,n1:50,x2:9,s2:2,n2:50,alt:'two',alpha:0.05})` → `stat=2.5`, `reject=true`, `pValue≈0.012419`.
  - `testTwoProportions({x1:30,n1:100,x2:20,n2:100,alt:'two',alpha:0.05})` → `stat≈1.63299`, `reject=false`.
  - `sampleSizeMean({s:2,margin:0.5,conf:0.95})` = `62`; `sampleSizeProportion({margin:0.02,conf:0.95})` = `2401`.
  - Chạy `node --test site/tests/inference.test.js` → FAIL.
- [ ] **Step 2: Cài `inference.js`** theo chữ ký trên. `critical` hai phía là cặp `[-c, c]`; một phía là một số có dấu (`greater`→`+c`, `less`→`-c`). Đầu vào `x` và `phat` loại trừ nhau (ném `Error` nếu cả hai hoặc thiếu).
- [ ] **Step 3: Chạy lại** → PASS.

---

### Task 4: `grader.js` và `store.js`

**Files:**
- Create: `site/js/core/grader.js`, `site/js/core/store.js`, `site/tests/grader.test.js`, `site/tests/store.test.js`

**Interfaces:**
- Produces (`XSTK.grader`): `parseNumber(input:string):number` (nhận `1,96`, `1.96`, `−2.5`, bỏ khoảng trắng; không hợp lệ/để trống → `NaN`); `gradeNumber(input:string, answer:{value:number, tolerance:number}):boolean`; `gradeChoice(input:string, answer:{choice:string}):boolean` (không phân biệt hoa thường).
- Produces (`XSTK.store`): `createStore(storage?:Storage):Store`; `Store = { recordAttempt(a):Attempt, attemptsFor(id:string):Attempt[], allAttempts():Attempt[], exportJson():string, importJson(text:string, mode:'merge'|'replace'):{added:number}, clear():void, persistent:boolean }`. `persistent=false` khi `storage` không dùng được (ném lỗi lúc đọc/ghi) → lưu RAM. `exportJson` xuất `{version:1, attempts:[…]}`; `importJson` ném `Error` có thông điệp tiếng Việt khi sai JSON/sai `version`/bản ghi thiếu trường, **không thay đổi dữ liệu hiện có**.

- [ ] **Step 1: Test thất bại — grader:** `parseNumber('1,96')===1.96`; `' −2.5 '`→`-2.5`; `''`, `'abc'`, `'1,2,3'`→`NaN`; `gradeNumber('1,96',{value:1.96,tolerance:0.01})` true; `gradeNumber('',…)` false (không ném).
- [ ] **Step 2: Test thất bại — store** (dùng storage giả `{getItem,setItem,removeItem}`): ghi 2 attempt rồi `attemptsFor`; export→import `replace` vào store mới cho cùng nội dung; `merge` không nhân đôi bản ghi trùng `exerciseId+timestamp`; import `'{bad'` ném lỗi **và** `allAttempts().length` không đổi; storage ném lỗi mọi thao tác → `persistent===false` mà `recordAttempt` vẫn chạy; `errorType` ngoài danh sách bị từ chối.
- [ ] **Step 3: Cài hai module**, rồi chạy `node --test site/tests/grader.test.js site/tests/store.test.js` → PASS.

---

### Task 5: `registry.js`, lược đồ nội dung, khung kiểm chứng

**Files:**
- Create: `site/js/core/registry.js`, `site/content/tags.js`, `site/tests/content.test.js`, `verify/common.py`

**Interfaces:**
- Produces (`XSTK.registry`): `addLesson(l:Lesson)`, `addExercises(list:Exercise[])`, `addTags(list:Tag[])`, `lessons():Lesson[]` (sắp theo `id` số), `lesson(id:string):Lesson|undefined`, `exercises(filter?:{lesson?,tag?,difficulty?}):Exercise[]`, `exercise(id:string)`, `tags():Tag[]`, `reset():void`.
- Kiểu dữ liệu:
  - `Tag = {id:string, chapter:number, label:string}`
  - `Lesson = {id:'5.2', chapter:5, title, summary:string(HTML), formulas:{name, tex, when}[], examples:{title, problem, solution}[], note?:string}`
  - `Exercise = {id:'5.17a', lesson:string, chapter:number, source:{ref:string}, tag:string, difficulty:1|2|3, prompt:string(HTML), kind:'number'|'choice'|'open', choices?:string[], answer:{value?,tolerance?,choice?,final?:string(HTML),checks?:{key:string,value:number,tolerance:number}[]}, steps:string[](HTML), casio?:{text:string, tested:boolean}, pitfalls?:string[], verified:boolean, flag?:'ambiguous', note?:string}`
  - `verify/results/<chương>.json` = `{ "<exerciseId>": { "<key>": number } }`; với `kind:'number'` khóa là `"value"`; quyết định kiểm định mã hóa `reject: 1|0`.
- `tags.js` đăng ký thẻ chương 5: `ht-mean-z`, `ht-mean-t`, `ht-mean-table` (số liệu bảng tần số → tính `x̄, s` trước), `ht-prop`, `ht-2mean-z`, `ht-2mean-t`, `ht-2mean-paired`, `ht-2prop`, `ht-concept`.
- `verify/common.py`: `load_results(chapter)`/`save_results(chapter, dict)` và `close(a,b,tol)`.

- [ ] **Step 1: Test thất bại** `content.test.js`: nạp mọi file trong `site/content/**` vào một `vm` context có `XSTK` (mô phỏng trình duyệt bằng cách `require` các core rồi chạy từng file content), rồi kiểm: `id` bài tập duy nhất; mọi `lesson`/`tag` tham chiếu tồn tại; `difficulty∈{1,2,3}`; `kind:'number'` có `answer.value` và `tolerance`; `kind:'choice'` có `choices` và `answer.choice`; `flag:'ambiguous'` ⇒ có `note`; **bài `verified:true` ⇒ `verify/results/<chương>.json` có mọi khóa (`value` hoặc từng `checks[].key`) và sai khác ≤ `tolerance`**; bài `verified:false` không được ghi đè lên số của bài đã kiểm chứng. Chạy `node --test site/tests/content.test.js` → FAIL (chưa có `registry`).
- [ ] **Step 2: Cài `registry.js`, `tags.js`, `common.py`.** `addExercises` ném lỗi khi trùng `id`.
- [ ] **Step 3: Chạy lại** → PASS (chưa có bài tập nào, test vẫn xanh trên tập rỗng).

---

### Task 6: Khung giao diện, Lộ trình, trang Bài học

**Files:**
- Create: `site/js/ui/dom.js`, `site/js/ui/router.js`, `site/js/ui/views/roadmap.js`, `site/js/ui/views/lesson.js`, `site/js/main.js`
- Modify: `site/index.html`, `site/css/style.css`

**Interfaces:**
- Produces: `XSTK.ui.h(tag, attrs?, ...children):HTMLElement`; `XSTK.ui.typeset(el:HTMLElement):void` (gọi `renderMathInElement` với `$…$`, `$$…$$`; nếu KaTeX không có hoặc ném lỗi thì giữ nguyên chữ TeX); `XSTK.ui.route(hash:string)`; mỗi view có `render(container:HTMLElement, params:string[]):void`.
- Route băm: `#/` Lộ trình · `#/lesson/<id>` · `#/practice/<exerciseId>` · `#/tools` · `#/data`.
- Thanh điều hướng cố định 5 mục; Lộ trình hiện 5 chương → bài, mỗi bài kèm `đã làm / tổng` và `% đúng` (từ `store` + `registry`), và nút "Học tiếp" trỏ tới bài chưa làm đầu tiên theo thứ tự ưu tiên 5 → 4 → 3 → 1 → 2.
- Trang Bài học: tóm tắt, bảng công thức (mỗi hàng có "khi nào dùng"), ví dụ mẫu (thu gọn được), danh sách bài tập của bài đó nhóm theo `tag` với chấm độ khó; bài `flag:'ambiguous'` và `verified:false` có nhãn.

- [ ] **Step 1: Viết khung** theo chữ ký trên, rồi nạp 1 bài học thử trong `content` tạm (xóa sau Step 3) chứa công thức có `$\bar X$`.
- [ ] **Step 2: Kiểm tra bằng Browser pane** (`file:///D:/PROJECT/probWin/site/index.html`): Lộ trình hiện chương 5; bấm bài học → công thức hiển thị bằng KaTeX; `read_console_messages` không có lỗi; thu cửa sổ 375px không cuộn ngang; bật chế độ tối (`resize_window` `colorScheme:'dark'`) chữ vẫn đọc được.
- [ ] **Step 3: Kiểm tra hỏng KaTeX (Review Focus 5):** đổi tên tạm `site/vendor/katex/katex.min.js`, tải lại → trang vẫn hiện, công thức là TeX thô; đổi tên lại; xóa nội dung thử.

---

### Task 7: Trang Làm bài và trang Dữ liệu

**Files:**
- Create: `site/js/ui/views/practice.js`, `site/js/ui/views/data.js`
- Modify: `site/css/style.css`, `site/js/main.js`

**Interfaces:**
- Consumes: `XSTK.grader`, `XSTK.store` (một `store` dùng chung tạo ở `main.js` và gắn `XSTK.appStore`), `XSTK.registry`, `XSTK.ui`.
- Luồng một bài: hiện đề + độ khó + thẻ dạng → (nếu `number`/`choice`) ô nhập đáp án và nút "Kiểm tra", (nếu `open`) nút "Xem lời giải" → hiện đáp án, `steps` từng bước, `casio` (kèm nhãn "chưa thử trên máy" nếu `tested:false`), `pitfalls` → người học bấm **Đúng / Sai / Một phần**; chọn **Sai/Một phần** thì phải chọn `errorType`; bấm lưu → `store.recordAttempt` (thời gian tính từ lúc mở bài) → nút "Bài tiếp theo cùng dạng".
- Trang Dữ liệu: nút Xuất (tải `xstk-progress-YYYYMMDD.json`), Nhập (chọn file, hỏi gộp/thay thế, hiện lỗi tiếng Việt nếu hỏng), Xóa tất cả (hỏi xác nhận). Khi `store.persistent===false` hiện dải cảnh báo "Dữ liệu sẽ mất khi đóng tab — hãy xuất file" trên mọi trang.

- [ ] **Step 1: Cài view** theo luồng trên, thêm một bài tập thử `kind:'number'` trong content tạm.
- [ ] **Step 2: Kiểm tra bằng Browser pane:** gõ `1,96` cho đáp án `1.96` → báo đúng; để trống bấm Kiểm tra → báo "nhập đáp án" không lỗi; ghi "Sai" mà chưa chọn lý do → không lưu được; lưu xong, tải lại trang, Lộ trình vẫn hiện tiến độ.
- [ ] **Step 3: Xuất/nhập:** xuất file, bấm Xóa, nhập lại `replace` → tiến độ trở lại; nhập file chứa `{bad` → thông báo lỗi và tiến độ hiện có không đổi (Review Focus 2).
- [ ] **Step 4: Storage hỏng (Review Focus 3):** `main.js` tạo store bằng `createStore(window.localStorage)` trong `try/catch`, và nếu URL có `?nostorage=1` thì tạo `createStore(null)` (chạy RAM). Mở `index.html?nostorage=1#/` trong Browser pane: dải cảnh báo xuất hiện, vẫn làm và lưu được một bài trong phiên, tải lại thì tiến độ mất (đúng như cảnh báo). Xóa bài tập thử.

---

### Task 8: Trang Công cụ — máy tra bảng và sơ đồ chọn công thức

**Files:**
- Create: `site/js/ui/views/tools.js`
- Modify: `site/css/style.css`

**Interfaces:**
- Consumes: `XSTK.stats`, `XSTK.inference`.
- **Tra bảng:** ô nhập `α` (hoặc độ tin cậy), `df`, chọn z/t/χ², một/hai phía → hiện giá trị tới hạn 4 chữ số, kèm công thức dùng để tra.
- **Máy chạy bài:** chọn loại bài (khoảng tin cậy kỳ vọng / tỷ lệ; kiểm định 1 kỳ vọng / 1 tỷ lệ / 2 kỳ vọng / 2 tỷ lệ), nhập số liệu → hiện thống kê, giá trị tới hạn, p-value và kết luận bằng lời ("bác bỏ H0 ở mức α=…"), dùng `XSTK.inference`.
- **Sơ đồ chọn công thức:** chuỗi câu hỏi có/không ("Đề hỏi ước lượng hay kiểm tra khẳng định?" → "một hay hai tổng thể?" → "kỳ vọng hay tỷ lệ?" → "σ đã biết? mẫu ≥30? tổng thể chuẩn?") kết thúc ở tên công thức và liên kết tới bài học tương ứng. Cấu trúc cây lưu thành dữ liệu trong `tools.js` (`DECISION_TREE`), không viết cứng vào HTML.

- [ ] **Step 1: Cài view** theo ba khối trên.
- [ ] **Step 2: Kiểm tra bằng Browser pane:** tra `z`, α=0,05 hai phía → `1.9600`; `t`, df=9, α=0,05 hai phía → `2.2622`; `χ²`, df=5, 0,95 → `11.0705`; nhập số liệu của test Task 3 (`testMean` 52/50/5/25) → ra thống kê 2 và kết luận bác bỏ; đi hết sơ đồ ở nhánh "kiểm định · một mẫu · kỳ vọng · σ chưa biết · n<30" ra "t, df=n−1".

---

### Task 9: Nội dung bài 5.1 (giả thuyết và quy tắc quyết định) + hỏi model Casio

**Files:**
- Create: `site/content/ch5/5.1.js`
- Modify: `site/index.html` (thêm `<script>` content)

**Interfaces:** Consumes: `XSTK.registry`, thẻ `ht-concept` (Task 5). Produces: `Lesson` id `'5.1'` và các thẻ khái niệm.

> Lưu ý đánh số: **slide** chia 5.1 (giả thuyết + quy tắc quyết định) · 5.2 (một tổng thể) · 5.3 (hai tổng thể). **Bài tập 2025** chia 5.1 (một mẫu: bài 5.1–5.16, 5.29–5.30) · 5.2 (hai mẫu: bài 5.17–5.28). Dùng số của slide làm `lesson`, ghi `source.ref` theo sách bài tập.

- [ ] **Step 1: Hỏi người học model máy Casio** (một lần, bằng `AskUserQuestion`): fx-570VN PLUS / fx-580VN X / khác. Ghi đáp án vào mục "Casio" ở đầu `site/content/ch5/5.1.js` dưới dạng chú thích để các task sau dùng.
- [ ] **Step 2: Đọc** `source/slides/MI2020_Chap5_5.1_FAMI.txt` (27 trang) và mở lại các trang có công thức quan trọng để kiểm tra không mất ký hiệu (Risk trong spec).
- [ ] **Step 3: Viết** `Lesson 5.1`: H0/H1, sai lầm loại I/II, mức ý nghĩa α, miền bác bỏ, p-value, **quy trình 5 bước làm bài kiểm định** (thành `examples` có tên "Bài mẫu từ đầu đến cuối" gồm đề + lời giải). Công thức mỗi dòng có trường `when`.
- [ ] **Step 4: Thêm** 3–4 câu `kind:'choice'` kiểm tra khái niệm (`tag:'ht-concept'`, `difficulty:1`); đáp án suy luận trực tiếp, đặt `verified:true` kèm khóa `choice` trong `verify/results/ch5.json` do `verify/ch5.py` ghi (khung file tạo ở bước này).
- [ ] **Step 5: Kiểm tra** `node --test site/tests/` → PASS; mở web xem bài 5.1 và làm thử 1 câu.

---

### Task 10: Nội dung bài 5.2 — kiểm định cho một tổng thể

**Files:**
- Create: `site/content/ch5/5.2-mean.js`, `site/content/ch5/5.2-prop.js`
- Modify: `verify/ch5.py`, `site/index.html`

**Interfaces:** Consumes: `XSTK.registry`, `XSTK.inference` (đối chiếu), thẻ `ht-mean-z`, `ht-mean-t`, `ht-mean-table`, `ht-prop`. Produces: `Lesson 5.2` và các bài tập: **5.1–5.11** (kỳ vọng), **5.12–5.16** (tỷ lệ), **5.29a, 5.29b, 5.30b, 5.30d, 5.30e** (kiểm định một mẫu trong hai bài tổng hợp).

> `5.30a`, `5.30c`, `5.30f` (khoảng tin cậy và so sánh hai trung bình) **không** nằm trong plan này: `5.30a, 5.30c` thuộc kế hoạch Chương 4, `5.30f` thuộc bài 5.3 (Task 11).

- [ ] **Step 1: Đọc** `source/slides/MI2020_Chap5_5.2_FAMI.txt` (47 trang) và bài tập 5.1–5.16 trong `source/baitap.txt`. Chốt quy ước chọn `z`/`t` rồi **so với quy tắc ở Task 3**; nếu khác, sửa `inference.js` và test trước khi viết nội dung.
- [ ] **Step 2: Viết `Lesson 5.2`:** kiểm định kỳ vọng (σ biết / σ chưa biết n≥30 / n<30 tổng thể chuẩn), kiểm định tỷ lệ (mẫu lớn), kiểm định phương sai chỉ giới thiệu ngắn; mỗi trường hợp có bảng công thức H0, thống kê, miền bác bỏ. Thêm mục "Số liệu dạng bảng khoảng": cách lấy giá trị giữa khoảng, tính `x̄`, `s` (bài `5.4`, `5.9`, `5.10`, `5.29`…).
- [ ] **Step 3: Viết bài tập** theo ví dụ trong lược đồ ở Task 5. Mỗi bài: `tag`, `difficulty`, `steps` ghi rõ **đọc đề → chọn công thức → tính → kết luận bằng lời**, một mục `pitfalls` về lỗi hay gặp của dạng đó (vd nhầm `z`/`t`, nhầm một phía/hai phía, kết luận ngược). Bài `5.9`, `5.10` đặt `flag:'ambiguous'` với `note` nêu giả định xử lý khoảng "10-20" và khoảng 33–37.
- [ ] **Step 4: Kiểm chứng:** trong `verify/ch5.py` tính độc lập **từ đầu** (SciPy; không gọi `inference.js`) thống kê, giá trị tới hạn và `reject` cho từng bài, ghi vào `verify/results/ch5.json` khóa theo `id`. Chạy `python verify/ch5.py`.
- [ ] **Step 5: Chạy** `node --test site/tests/` → PASS (bài nào không khớp thì sửa lời giải hoặc đặt `verified:false` kèm giải thích, **không** nới `tolerance` để lách).
- [ ] **Step 6: Kiểm tra trên web:** mở bài 5.2, làm hết một bài mỗi dạng (`ht-mean-z`, `ht-mean-t`, `ht-mean-table`, `ht-prop`), xem lời giải, lưu kết quả; nhãn "mơ hồ" hiện ở bài `5.9`, `5.10`.

---

### Task 11: Nội dung bài 5.3 — so sánh hai tổng thể

**Files:**
- Create: `site/content/ch5/5.3.js`
- Modify: `verify/ch5.py`, `site/index.html`

**Interfaces:** Consumes: như Task 10; thẻ `ht-2mean-z`, `ht-2mean-t`, `ht-2mean-paired`, `ht-2prop`. Produces: `Lesson 5.3`; bài tập **5.17–5.28** và **5.30f**.

- [ ] **Step 1: Đọc** `source/slides/MI2020_Chap5_5.3_FAMI.txt` (50 trang) và bài tập 5.17–5.28. Xác định rõ trong từng bài: hai mẫu **độc lập** hay **cặp** (ghép cặp, vd bài 5.24 chọn mẫu cùng lọ), phương sai biết/chưa biết/giả định bằng nhau. Sửa `inference.js` + test nếu quy ước slide khác Task 3.
- [ ] **Step 2: Viết `Lesson 5.3`** gồm hai tỷ lệ (ước lượng gộp `p̂`) và so sánh hai kỳ vọng ở các trường hợp: σ biết, mẫu lớn, mẫu nhỏ chuẩn với phương sai bằng nhau, ghép cặp; kèm mục "Nhận dạng: hai mẫu độc lập hay ghép cặp?".
- [ ] **Step 3: Viết bài tập** như Task 10; với bài mô tả bằng bảng tần số, `steps` có bước tính `x̄, s` từ bảng.
- [ ] **Step 4: Kiểm chứng** bằng SciPy trong `verify/ch5.py` (so sánh hai tỷ lệ có thể đối chiếu thêm bằng `scipy.stats.norm`; không nhập mô-đun JS). Chạy lại `python verify/ch5.py` và `node --test site/tests/` → PASS.
- [ ] **Step 5: Kiểm tra trên web** như Task 10 Step 6 với 4 dạng của bài 5.3.

---

### Task 12: Nghiệm thu đợt 0–1

**Files:**
- Create: `README.md` (ở `D:\PROJECT\probWin`: cách mở, cách sao lưu dữ liệu, cách chạy kiểm chứng)

- [ ] **Step 1:** `node --test site/tests/` → toàn bộ PASS; `python verify/ch5.py` chạy không lỗi.
- [ ] **Step 2: Đếm bài.** Viết một lệnh Node ngắn (không đưa vào `site/`) nạp registry và in: số bài tập chương 5, và danh sách **số bài gốc 5.1–5.30** chưa có id nào trong registry. Kết quả đúng: chỉ thiếu `5.30a`, `5.30c` (thuộc Chương 4). In thêm danh sách bài `verified:false` và `flag:'ambiguous'` để báo cho người học.
- [ ] **Step 3: Duyệt toàn bộ bằng Browser pane** ở 375px và 1280px, sáng và tối: không lỗi console, không cuộn ngang, công thức không bị cắt, nút bấm đủ lớn để chạm.
- [ ] **Step 4: Thử mở bằng `file://`** từ ổ đĩa khác thư mục (sao chép `site/` sang nơi khác rồi mở) để chắc không phụ thuộc đường dẫn tuyệt đối.
- [ ] **Step 5: Báo cáo** người học: những gì đã giao, bài nào chưa kiểm chứng/mơ hồ, và đề xuất làm tiếp Chương 4 (plan riêng, cùng quy trình Task 10–11).
