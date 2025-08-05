const http = require('http');

const server = http.createServer((req, res) => {
  let responseCode = 200;
  let headers = {
    'Content-Type': 'text/html; charset=utf-8'
  };
  let pageTitle = 'Varsayılan Başlık';
  let pageContent = '';
  let cookieConsentScript = '';

  // Mevcut yılı al
  const currentYear = new Date().getFullYear();

  // Kullanıcının çerezini kontrol et
  const userCookie = req.headers.cookie;
  let hasAcceptedCookies = false;
  let acceptedYear = null;

  if (userCookie) {
    const cookies = userCookie.split(';').map(c => c.trim());
    const acceptedCookie = cookies.find(c => c.startsWith('cookie_accepted='));
    
    if (acceptedCookie) {
      const value = acceptedCookie.split('=')[1];
      const parts = value.split('-');
      // Yıl bilgisini çerezden al ve kontrol et
      if (parts[0] === 'true' && parts[1]) {
        acceptedYear = parseInt(parts[1], 10);
        hasAcceptedCookies = (acceptedYear === currentYear);
      }
    }
  }

  if (req.url === '/') {
    pageTitle = 'Anasayfa';
    pageContent = `<h1>Anasayfaya Hoş Geldiniz</h1><p>Bu, sitemizin ana sayfasıdır.</p>`;
    
    // Kullanıcı çerezleri bu yıl içinde kabul etmediyse bildirimi göster
    if (!hasAcceptedCookies) {
      cookieConsentScript = `
        <style>
          .cookie-consent {
            position: fixed;
            bottom: 0;
            left: 0;
            width: 100%;
            background-color: #333;
            color: white;
            padding: 20px;
            text-align: center;
            box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.1);
            transition: transform 0.5s ease-in-out;
            transform: translateY(100%);
          }
          .cookie-consent.show {
            transform: translateY(0);
          }
          .cookie-consent button {
            background-color: #4CAF50;
            color: white;
            border: none;
            padding: 10px 20px;
            margin-left: 20px;
            cursor: pointer;
            border-radius: 5px;
          }
        </style>
        <div id="cookie-consent-bar" class="cookie-consent">
          <p>Bu site, deneyiminizi iyileştirmek için çerezler kullanır. <a href="/privacy" style="color:white;">Gizlilik politikamızı okuyun.</a></p>
          <button id="accept-cookies">Kabul Et</button>
        </div>
        <script>
          document.addEventListener('DOMContentLoaded', () => {
            const consentBar = document.getElementById('cookie-consent-bar');
            const acceptButton = document.getElementById('accept-cookies');
            
            setTimeout(() => {
              consentBar.classList.add('show');
            }, 500);

            acceptButton.addEventListener('click', () => {
              // Kullanıcı kabul ettiğinde çerezi yıl bilgisiyle birlikte ayarla
              const currentYear = new Date().getFullYear();
              document.cookie = "cookie_accepted=true-" + currentYear + "; expires=" + new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toUTCString() + "; path=/";
              consentBar.style.display = 'none';
              window.location.reload(); 
            });
          });
        </script>
      `;
    }
  } else if (req.url === '/about') {
    pageTitle = 'Hakkımızda';
    pageContent = '<h1>Hakkımızda</h1><p>Bu sayfa, şirketimiz hakkında bilgiler sunar.</p>';
  } else if (req.url === '/features') {
    pageTitle = 'Özellikler';
    pageContent = '<h1>Özellikler</h1><p>Ürün veya hizmetlerimizin özelliklerini buradan inceleyebilirsiniz.</p>';
  } else if (req.url === '/contact') {
    pageTitle = 'İletişim';
    pageContent = '<h1>İletişim</h1><p>Bize ulaşmak için iletişim bilgileri burada yer almaktadır.</p>';
  } else if (req.url === '/privacy') {
     pageTitle = 'Gizlilik Politikası';
    pageContent = '<h1>Gizlilik Politikası</h1><p>Bu, sitemizin gizlilik politikasıdır...</p>';
  } else {
    responseCode = 404;
    pageTitle = '404 Sayfa Bulunamadı';
    pageContent = `<h1>404 Sayfa Bulunamadı</h1><p>Aradığınız sayfa mevcut değil.</p><a href="/">Ana sayfaya dönmek için tıklayınız.</a>`;
  }
  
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
      ${cookieConsentScript}
    </body>
    </html>
  `;
  
  res.writeHead(responseCode, headers);
  res.end(fullHtml);
});

server.listen(3000, () => {
  console.log('Sunucu 3000 portunda çalışıyor...');
});