'use strict';
// Kiểm tra lược đồ nội dung và đối chiếu đáp án đã kiểm chứng với verify/results/*.json.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { createRegistry } = require('../js/core/registry.js');

const SITE = path.join(__dirname, '..');
const RESULTS = path.join(SITE, '..', 'verify', 'results');

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) =>
    d.isDirectory() ? walk(path.join(dir, d.name)) : [path.join(dir, d.name)]);
}
function loadContent() {
  const registry = createRegistry();
  const sandbox = { XSTK: { registry } };
  vm.createContext(sandbox);
  const files = walk(path.join(SITE, 'content')).filter((f) => f.endsWith('.js')).sort((a, b) => {
    const ta = path.basename(a) === 'tags.js' ? 0 : 1, tb = path.basename(b) === 'tags.js' ? 0 : 1;
    return ta - tb || a.localeCompare(b);
  });
  for (const f of files) vm.runInContext(fs.readFileSync(f, 'utf8'), sandbox, { filename: f });
  return registry;
}
function results(chapter) {
  const f = path.join(RESULTS, `ch${chapter}.json`);
  return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : null;
}

const reg = loadContent();
const exercises = reg.exercises();
const lessons = reg.lessons();
const tagIds = new Set(reg.tags().map((t) => t.id));

test('thẻ dạng bài chương 5 đã đăng ký', () => {
  for (const id of ['ht-mean-z', 'ht-mean-t', 'ht-mean-table', 'ht-prop', 'ht-2mean-z',
    'ht-2mean-t', 'ht-2mean-paired', 'ht-2prop', 'ht-concept']) {
    assert.ok(tagIds.has(id), `thiếu thẻ ${id}`);
  }
});
test('bài học có đủ trường', () => {
  for (const l of lessons) {
    assert.equal(typeof l.title, 'string', l.id);
    assert.equal(typeof l.summary, 'string', l.id);
    assert.ok(Array.isArray(l.formulas) && Array.isArray(l.examples), l.id);
    for (const f of l.formulas) assert.ok(f.name && f.tex && f.when, `${l.id}: công thức thiếu name/tex/when`);
    for (const e of l.examples) assert.ok(e.title && e.problem && e.solution, `${l.id}: ví dụ thiếu trường`);
  }
});
test('bài tập có đủ trường và tham chiếu hợp lệ', () => {
  for (const e of exercises) {
    assert.ok(reg.lesson(e.lesson), `${e.id}: bài học ${e.lesson} không tồn tại`);
    assert.ok(tagIds.has(e.tag), `${e.id}: thẻ ${e.tag} chưa đăng ký`);
    assert.ok([1, 2, 3].includes(e.difficulty), `${e.id}: độ khó`);
    assert.ok(['number', 'choice', 'open'].includes(e.kind), `${e.id}: kind`);
    assert.ok(e.prompt && e.source && e.source.ref, `${e.id}: prompt/source`);
    assert.ok(Array.isArray(e.steps), `${e.id}: steps`);
    assert.equal(typeof e.verified, 'boolean', `${e.id}: verified`);
    if (e.kind === 'number') assert.ok(Number.isFinite(e.answer.value) && e.answer.tolerance > 0, `${e.id}: đáp án số`);
    if (e.kind === 'choice') assert.ok(Array.isArray(e.choices) && e.choices.includes(e.answer.choice), `${e.id}: đáp án trắc nghiệm`);
    if (e.kind === 'open') assert.ok(e.answer.final, `${e.id}: thiếu answer.final`);
    if (e.flag === 'ambiguous') assert.ok(e.note, `${e.id}: bài mơ hồ phải có note`);
    if (e.casio) assert.equal(typeof e.casio.tested, 'boolean', `${e.id}: casio.tested`);
  }
});
test('bài verified:true khớp verify/results; verified:false không có kết quả', () => {
  for (const e of exercises) {
    const res = results(e.chapter);
    const row = res && res[e.id];
    if (!e.verified) { assert.ok(!row, `${e.id}: có kết quả kiểm chứng nhưng verified:false`); continue; }
    assert.ok(row, `${e.id}: verified:true nhưng thiếu verify/results/ch${e.chapter}.json`);
    if (e.kind === 'number') {
      assert.ok(Math.abs(row.value - e.answer.value) <= e.answer.tolerance, `${e.id}: ${row.value} ≠ ${e.answer.value}`);
    } else if (e.kind === 'choice') {
      assert.equal(row.choice, e.answer.choice, `${e.id}: lựa chọn`);
    } else {
      assert.ok(e.answer.checks && e.answer.checks.length, `${e.id}: bài mở verified cần answer.checks`);
      for (const c of e.answer.checks) {
        assert.ok(c.key in row, `${e.id}: thiếu khóa ${c.key} trong kết quả`);
        assert.ok(Math.abs(row[c.key] - c.value) <= c.tolerance, `${e.id}.${c.key}: ${row[c.key]} ≠ ${c.value}`);
      }
    }
  }
});

// Chuỗi HTML trong nội dung: "<" ngay trước chữ cái phải là thẻ HTML thật; so sánh trong công thức phải viết \lt hoặc &lt;
// (ví dụ "$p_1<p_2$" bị trình duyệt hiểu "<p_2" là thẻ và làm hỏng công thức).
const KNOWN_TAGS = new Set(['p', 'em', 'strong', 'ol', 'ul', 'li', 'h3', 'table', 'thead', 'tbody', 'tr', 'th', 'td',
  'div', 'br', 'span', 'a', 'b', 'i', 'sub', 'sup']);
function htmlStrings(e) {
  const out = [e.prompt, ...(e.steps || []), ...(e.pitfalls || []), e.note, e.answer && e.answer.final, e.casio && e.casio.text];
  return out.filter((s) => typeof s === 'string');
}
function lessonStrings(l) {
  return [l.summary, l.note, ...l.formulas.flatMap((f) => [f.name, f.when]),
    ...l.examples.flatMap((x) => [x.problem, x.solution])].filter((s) => typeof s === 'string');
}
const { escapeLtInMath } = require('../js/core/mathsafe.js');
function badLt(raw) {
  // "<" trong công thức $…$ được giao diện tự thoát (mathsafe.js), nên chỉ kiểm phần còn lại
  const s = escapeLtInMath(raw);
  const bad = [];
  for (const m of s.matchAll(/<\/?([A-Za-z][A-Za-z0-9_]*)/g)) {
    if (!KNOWN_TAGS.has(m[1].toLowerCase())) bad.push(m[0] + '…');
  }
  return bad;
}
test('không có "<chữ" giả thẻ HTML trong nội dung', () => {
  for (const e of exercises) for (const s of htmlStrings(e)) assert.deepEqual(badLt(s), [], `${e.id}: ${badLt(s)}`);
  for (const l of lessons) for (const s of lessonStrings(l)) assert.deepEqual(badLt(s), [], `bài ${l.id}: ${badLt(s)}`);
});
