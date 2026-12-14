// سيرفر بسيط من غير مكتبات خارجية: بيقدّم ملفات فولدر public
// وبيحط إعدادات Firebase من متغيرات البيئة (Variables) في Railway.
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const PUBLIC = path.join(__dirname, 'public');

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8'
};

// القيم اللي هتتبدل في index.html (من متغيرات Railway)
const REPLACE = {
  YOUR_API_KEY: process.env.FIREBASE_API_KEY,
  'YOUR_PROJECT.firebaseapp.com': process.env.FIREBASE_AUTH_DOMAIN,
  'YOUR_PROJECT.appspot.com': process.env.FIREBASE_STORAGE_BUCKET,
  YOUR_APP_ID: process.env.FIREBASE_APP_ID,
  YOUR_PROJECT: process.env.FIREBASE_PROJECT_ID
};

function renderIndex() {
  let html = fs.readFileSync(path.join(PUBLIC, 'index.html'), 'utf8');
  // الترتيب مهم: الأطول الأول عشان YOUR_PROJECT ميبوّظش الباقي
  for (const key of Object.keys(REPLACE).sort((a, b) => b.length - a.length)) {
    if (REPLACE[key]) html = html.split(key).join(REPLACE[key]);
  }
  return html;
}

const missing = ['FIREBASE_API_KEY', 'FIREBASE_AUTH_DOMAIN', 'FIREBASE_PROJECT_ID',
  'FIREBASE_STORAGE_BUCKET', 'FIREBASE_APP_ID'].filter(k => !process.env[k]);
if (missing.length) console.warn('تنبيه: متغيرات Firebase ناقصة:', missing.join(', '));

const server = http.createServer((req, res) => {
  let urlPath;
  try { urlPath = decodeURIComponent(new URL(req.url, 'http://x').pathname); }
  catch { res.writeHead(400); return res.end('Bad request'); }

  if (urlPath === '/health') { res.writeHead(200); return res.end('ok'); }
  if (urlPath === '/' ) urlPath = '/index.html';

  const file = path.normalize(path.join(PUBLIC, urlPath));
  if (!file.startsWith(PUBLIC + path.sep)) { res.writeHead(403); return res.end('Forbidden'); }

  const headers = { 'X-Content-Type-Options': 'nosniff' };

  if (urlPath === '/index.html') {
    res.writeHead(200, { ...headers, 'Content-Type': TYPES['.html'], 'Cache-Control': 'no-cache' });
    return res.end(renderIndex());
  }

  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }); return res.end('مش موجود'); }
    const ext = path.extname(file).toLowerCase();
    const isSW = urlPath === '/sw.js';
    res.writeHead(200, {
      ...headers,
      'Content-Type': TYPES[ext] || 'application/octet-stream',
      'Cache-Control': isSW ? 'no-cache' : 'public, max-age=3600'
    });
    res.end(data);
  });
});

server.listen(PORT, '0.0.0.0', () => console.log('Server running on port ' + PORT));
