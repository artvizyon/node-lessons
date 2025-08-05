const http = require('http')

// One page response example
// const server = http.createServer((req, res) => {
// console.log(req);
//   res.write('Welcome to Homepage')
//   res.end()
// })

// Multi page response example
const server = http.createServer((req, res) => {
  let responseCode = 200;
  let headers = {
    'Content-Type': 'text/html; charset=utf-8'
  };
  let pageTitle = 'Varsayılan Başlık'; // Varsayılan bir başlık tanımla
  let pageContent = '';

  if (req.url === '/') {
    pageTitle = 'Anasayfa';
    pageContent = '<h1>Anasayfaya Hoş Geldiniz</h1><p>Bu, sitemizin ana sayfasıdır.</p>';
  } else if (req.url === '/about') {
    pageTitle = 'Hakkımızda';
    pageContent = '<h1>Hakkımızda</h1><p>Bu sayfa, şirketimiz hakkında bilgiler sunar.</p>';
  } else if (req.url === '/features') {
    pageTitle = 'Özellikler';
    pageContent = '<h1>Özellikler</h1><p>Ürün veya hizmetlerimizin özelliklerini buradan inceleyebilirsiniz.</p>';
  } else if (req.url === '/contact') {
    pageTitle = 'İletişim';
    pageContent = '<h1>İletişim</h1><p>Bize ulaşmak için iletişim bilgileri burada yer almaktadır.</p>';
  } else {
    responseCode = 404;
    pageTitle = '404 Sayfa Bulunamadı';
    pageContent = `
      <h1>404 Sayfa Bulunamadı</h1>
      <p>Aradığınız sayfa mevcut değil.</p>
      <a href="/">Ana sayfaya dönmek için tıklayınız.</a>
    `;
  }
  
  // URL'den aldığımız sayfa adını title etiketine ekleyerek tam HTML içeriğini oluşturuyoruz.
  const fullHtml = `
    <!DOCTYPE html>
    <html lang="tr">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>${pageTitle}</title>
    </head>
    <body>
      ${pageContent}
    </body>
    </html>
  `;
  
  res.writeHead(responseCode, headers);
  res.end(fullHtml);
});

server.listen(3000, () => {
  console.log('Sunucu 3000 portunda çalışıyor...');
});