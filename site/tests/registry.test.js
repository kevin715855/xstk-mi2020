'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { createRegistry } = require('../js/core/registry.js');

const lesson = (id, chapter) => ({ id, chapter, title: 't' + id, summary: '', formulas: [], examples: [] });
const ex = (id, lessonId, extra = {}) => ({
  id, lesson: lessonId, chapter: Number(lessonId.split('.')[0]), tag: 'ht-concept', difficulty: 1,
  kind: 'number', prompt: 'p', answer: { value: 1, tolerance: 0.1 }, steps: [], verified: false,
  source: { ref: id }, ...extra,
});

test('lessons() sắp theo số, không theo chuỗi', () => {
  const r = createRegistry();
  r.addLesson(lesson('5.10', 5)); r.addLesson(lesson('5.2', 5)); r.addLesson(lesson('4.1', 4));
  assert.deepEqual(r.lessons().map((l) => l.id), ['4.1', '5.2', '5.10']);
  assert.equal(r.lesson('5.2').title, 't5.2');
  assert.equal(r.lesson('9.9'), undefined);
});
test('addExercises ném lỗi khi trùng id', () => {
  const r = createRegistry();
  r.addExercises([ex('5.1', '5.2')]);
  assert.throws(() => r.addExercises([ex('5.1', '5.2')]), /trùng/);
});
test('exercises() lọc theo lesson, tag, difficulty', () => {
  const r = createRegistry();
  r.addExercises([ex('5.1', '5.2'), ex('5.2', '5.2', { tag: 'ht-prop', difficulty: 3 }), ex('5.17', '5.3')]);
  assert.equal(r.exercises({ lesson: '5.2' }).length, 2);
  assert.equal(r.exercises({ tag: 'ht-prop' }).length, 1);
  assert.equal(r.exercises({ difficulty: 3 })[0].id, '5.2');
  assert.equal(r.exercise('5.17').lesson, '5.3');
});
test('exercises() giữ thứ tự bài theo số rồi theo ý a, b, c', () => {
  const r = createRegistry();
  r.addExercises([ex('5.10', '5.2'), ex('5.2b', '5.2'), ex('5.2a', '5.2'), ex('5.9', '5.2')]);
  assert.deepEqual(r.exercises().map((e) => e.id), ['5.2a', '5.2b', '5.9', '5.10']);
});
test('addLesson trùng id bị từ chối; reset() xóa hết', () => {
  const r = createRegistry();
  r.addLesson(lesson('5.1', 5));
  assert.throws(() => r.addLesson(lesson('5.1', 5)), /trùng/);
  r.addTags([{ id: 'a', chapter: 5, label: 'A' }]);
  r.reset();
  assert.equal(r.lessons().length, 0);
  assert.equal(r.tags().length, 0);
});
