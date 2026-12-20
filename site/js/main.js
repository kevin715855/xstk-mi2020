(function (root) {
  const X = root.XSTK;
  let storage = null;
  const noStorage = /[?&]nostorage=1\b/.test(location.search);
  if (!noStorage) { try { storage = root.localStorage; } catch (e) { storage = null; } }
  X.appStore = X.store.createStore(storage);

  const warn = document.getElementById('warn');
  if (!X.appStore.persistent) {
    warn.hidden = false;
    warn.textContent = 'Không lưu được dữ liệu trên trình duyệt này — dữ liệu làm bài sẽ mất khi đóng tab. Hãy xuất file ở mục Dữ liệu.';
  }
  X.ui.start();
})(window);
