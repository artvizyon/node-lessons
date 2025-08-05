const http = require('http');

const server = http.createServer((req, res) => {
  if (req.url === '/') {
    // Sadece bu istek için başlıkları ayarla.
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end('<h1>Anasayfa</h1>');
  } else if (req.url === '/about') {
    // Sadece bu istek için başlıkları ayarla.
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end('<h1>Hakkımızda</h1>');
  } else if (req.url === '/redirect') {
    // Durum kodu 301 olduğu için özel olarak ayarla.
    res.writeHead(301, {
      'Location': '/',
      'Content-Type': 'text/html; charset=utf-8'
    });
    res.end('<h1>Ana sayfaya yönlendiriliyorsunuz.</h1>');
  } else {
    // 404 durumu için başlıkları özel olarak ayarla.
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(`
      <h1>404 Sayfa Bulunamadı</h1>
      <a href="/">Ana sayfaya dönmek için tıklayınız.</a>
    `);
  }
});

server.listen(3000, () => {
  console.log('Sunucu 3000 portunda çalışıyor.');
});