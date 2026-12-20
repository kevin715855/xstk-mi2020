'use strict';
// Web phải chạy được khi mở bằng file:// : không ES module, không fetch/XHR, không tải từ mạng.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const SITE = path.join(__dirname, '..');
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? (e.name === 'vendor' || e.name === 'tests' ? [] : walk(path.join(d, e.name))) : [path.join(d, e.name)]);

test('mã nguồn không dùng module, fetch, XHR hay URL mạng', () => {
  const bad = [/\bimport\s+[\w{*]/, /\bexport\s+(default|const|function|\{)/, /\bfetch\s*\(/,
    /XMLHttpRequest/, /type\s*=\s*["']module["']/, /https?:\/\//];
  for (const f of walk(SITE).filter((p) => /\.(js|html|css)$/.test(p))) {
    const src = fs.readFileSync(f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    for (const re of bad) {
      if (path.basename(f) === 'index.html' && re.source === 'https?:\/\/') continue;
      assert.ok(!re.test(src), `${path.relative(SITE, f)} chứa ${re}`);
    }
  }
});
test('mọi script trong index.html tồn tại', () => {
  const html = fs.readFileSync(path.join(SITE, 'index.html'), 'utf8');
  const srcs = [...html.matchAll(/<script src="([^"]+)"/g)].map((m) => m[1]);
  assert.ok(srcs.length > 5);
  for (const s of srcs) assert.ok(fs.existsSync(path.join(SITE, s)), `thiếu ${s}`);
});
