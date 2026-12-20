/* Định tuyến theo hash: #/  #/lesson/5.2  #/practice/5.17a  #/tools  #/data */
(function (root) {
  const X = (root.XSTK = root.XSTK || {});
  const ui = (X.ui = X.ui || {});
  ui.views = ui.views || {};

  function parse(hash) {
    const parts = (hash || '').replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
    return { name: parts[0] || 'roadmap', params: parts.slice(1) };
  }

  ui.render = function render() {
    const app = document.getElementById('app');
    const { name, params } = parse(location.hash);
    const view = ui.views[name];
    app.replaceChildren();
    const active = name === 'lesson' || name === 'practice' ? 'roadmap' : name;
    document.querySelectorAll('#nav a').forEach((a) => {
      if (a.dataset.route === active) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    try {
      if (!view) app.append(ui.h('p', { class: 'muted' }, 'Trang này chưa có. ', ui.h('a', { href: '#/' }, 'Về Lộ trình')));
      else view.render(app, params);
    } catch (e) {
      app.append(ui.h('p', { class: 'error' }, 'Có lỗi khi hiển thị trang: ' + e.message));
      if (root.console) console.error(e);
    }
    ui.typeset(app);
    window.scrollTo(0, 0);
  };

  ui.start = function start() {
    window.addEventListener('hashchange', ui.render);
    ui.render();
  };
})(typeof self !== 'undefined' ? self : this);
