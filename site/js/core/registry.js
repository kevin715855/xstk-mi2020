/* Kho nội dung: bài học, bài tập, thẻ dạng bài. Các file trong content/ đăng ký vào đây. */
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { const x = (root.XSTK = root.XSTK || {}); x.registryApi = api; x.registry = api.createRegistry(); }
})(typeof self !== 'undefined' ? self : this, function () {
  // "5.17a" -> [5, 17, 'a']; "5.2" -> [5, 2, '']
  function idKey(id) {
    const m = /^(\d+)\.(\d+)([a-z]*)$/.exec(id);
    return m ? [Number(m[1]), Number(m[2]), m[3]] : [Infinity, Infinity, id];
  }
  function cmpId(a, b) {
    const ka = idKey(a), kb = idKey(b);
    return ka[0] - kb[0] || ka[1] - kb[1] || (ka[2] < kb[2] ? -1 : ka[2] > kb[2] ? 1 : 0);
  }

  function createRegistry() {
    let lessonList = [], exerciseList = [], tagList = [];
    return {
      addLesson(l) {
        if (lessonList.some((x) => x.id === l.id)) throw new Error('Bài học trùng id: ' + l.id);
        lessonList.push(l);
      },
      addExercises(list) {
        for (const e of list) {
          if (exerciseList.some((x) => x.id === e.id)) throw new Error('Bài tập trùng id: ' + e.id);
          exerciseList.push(e);
        }
      },
      addTags(list) {
        for (const t of list) {
          if (tagList.some((x) => x.id === t.id)) throw new Error('Thẻ trùng id: ' + t.id);
          tagList.push(t);
        }
      },
      lessons: () => lessonList.slice().sort((a, b) => cmpId(a.id, b.id)),
      lesson: (id) => lessonList.find((l) => l.id === id),
      exercises(f = {}) {
        return exerciseList
          .filter((e) => (f.lesson === undefined || e.lesson === f.lesson) &&
            (f.tag === undefined || e.tag === f.tag) &&
            (f.difficulty === undefined || e.difficulty === f.difficulty))
          .sort((a, b) => cmpId(a.id, b.id));
      },
      exercise: (id) => exerciseList.find((e) => e.id === id),
      tags: () => tagList.slice(),
      reset() { lessonList = []; exerciseList = []; tagList = []; },
    };
  }

  return { createRegistry, cmpId };
});
