/* Lưu lịch sử làm bài (localStorage hoặc RAM), xuất/nhập JSON. */
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else (root.XSTK = root.XSTK || {}).store = api;
})(typeof self !== 'undefined' ? self : this, function () {
  const KEY = 'xstk.v1';
  const VERSION = 1;
  const ERROR_TYPES = ['no-pattern', 'wrong-formula', 'calc', 'misread', 'no-start', 'other'];
  const CORRECT_VALUES = [true, false, 'partial'];

  function normalize(a) {
    if (!a || typeof a.exerciseId !== 'string' || a.exerciseId === '') {
      throw new Error('Bản ghi thiếu exerciseId.');
    }
    if (!CORRECT_VALUES.includes(a.correct)) {
      throw new Error('Trường correct phải là true, false hoặc "partial".');
    }
    const errorType = a.errorType == null ? null : a.errorType;
    if (errorType !== null && !ERROR_TYPES.includes(errorType)) {
      throw new Error('Loại lỗi không hợp lệ: ' + errorType);
    }
    const timestamp = a.timestamp === undefined ? Date.now() : a.timestamp;
    if (typeof timestamp !== 'number' || !Number.isFinite(timestamp)) {
      throw new Error('Bản ghi có timestamp không hợp lệ.');
    }
    const t = a.timeSpentSec === undefined ? 0 : a.timeSpentSec;
    if (typeof t !== 'number' || !(t >= 0)) throw new Error('timeSpentSec phải là số không âm.');
    return {
      exerciseId: a.exerciseId, timestamp, correct: a.correct,
      timeSpentSec: t, errorType, note: typeof a.note === 'string' ? a.note : '',
    };
  }

  const sameKey = (a) => a.exerciseId + '@' + a.timestamp;

  function createStore(storage) {
    let usable = false;
    if (storage) {
      try {
        storage.setItem(KEY + '.probe', '1');
        storage.removeItem(KEY + '.probe');
        usable = true;
      } catch (e) { usable = false; }
    }
    let attempts = [];
    if (usable) {
      try {
        const raw = storage.getItem(KEY);
        const parsed = raw ? JSON.parse(raw) : null;
        if (parsed && parsed.version === VERSION && Array.isArray(parsed.attempts)) {
          attempts = parsed.attempts.map(normalize);
        }
      } catch (e) { attempts = []; }
    }
    const store = { persistent: usable };

    function save() {
      if (!usable) return;
      try {
        storage.setItem(KEY, JSON.stringify({ version: VERSION, attempts }));
      } catch (e) { usable = false; store.persistent = false; }
    }

    store.recordAttempt = function (a) {
      const n = normalize(a);
      attempts.push(n);
      save();
      return n;
    };
    store.attemptsFor = (id) => attempts.filter((a) => a.exerciseId === id);
    store.allAttempts = () => attempts.slice();
    store.exportJson = () => JSON.stringify({ version: VERSION, attempts }, null, 2);
    store.importJson = function (text, mode) {
      let data;
      try { data = JSON.parse(text); } catch (e) { throw new Error('File không phải JSON hợp lệ.'); }
      if (!data || data.version !== VERSION) throw new Error('Sai phiên bản dữ liệu (cần phiên bản ' + VERSION + ').');
      if (!Array.isArray(data.attempts)) throw new Error('File thiếu danh sách attempts.');
      const incoming = data.attempts.map(normalize); // ném lỗi trước khi sửa dữ liệu hiện có
      if (mode === 'replace') {
        attempts = incoming;
        save();
        return { added: incoming.length };
      }
      const seen = new Set(attempts.map(sameKey));
      let added = 0;
      for (const a of incoming) {
        if (!seen.has(sameKey(a))) { attempts.push(a); seen.add(sameKey(a)); added++; }
      }
      save();
      return { added };
    };
    store.clear = function () {
      attempts = [];
      if (usable) { try { storage.removeItem(KEY); } catch (e) { usable = false; store.persistent = false; } }
    };
    return store;
  }

  return { createStore, ERROR_TYPES };
});
