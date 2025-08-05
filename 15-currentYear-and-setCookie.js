const http = require('http');

const server = http.createServer((req, res) => {
  let responseCode = 200;
  let headers = { 'Content-Type': 'text/html; charset=utf-8' };
  let pageTitle = 'Varsayılan Başlık';
  let pageContent = '';
  let cookieConsentScript = '';

  const currentYear = new Date().getFullYear();

  const userCookie = req.headers.cookie;
  let hasAcceptedCookies = false;
  
  if (userCookie) {
    const cookies = userCookie.split(';').map(c => c.trim());
    const acceptedCookie = cookies.find(c => c.startsWith('cookie_accepted='));
    
    if (acceptedCookie) {
      const value = acceptedCookie.split('=')[1];
      const parts = value.split('-');
      
      if (parts[0] === 'true' && parts[1]) {
        const acceptedYear = parseInt(parts[1], 10);
        hasAcceptedCookies = (acceptedYear === currentYear);
      }
    }
  }

  // --- Sayfa İçerikleri ve Mantığı ---
  if (req.url === '/') {
    pageTitle = 'Anasayfa';
    pageContent = `
      <h1>Anasayfaya Hoş Geldiniz</h1>
      <p>Bu, sitemizin ana sayfasıdır.</p>
    `;

    if (!hasAcceptedCookies) {
      cookieConsentScript = `
        <style>
          .cookie-consent {
            /* Stil kodları... */
          }
        </style>
        <div id="cookie-consent-bar" class="cookie-consent">
          <p>Bu site, deneyiminizi iyileştirmek için çerezler kullanır.</p>
          <button id="accept-cookies">Kabul Et</button>
        </div>
        <script>
          document.addEventListener('DOMContentLoaded', () => {
            const acceptButton = document.getElementById('accept-cookies');
            // ... diğer kodlar
            acceptButton.addEventListener('click', () => {
              const currentYear = new Date().getFullYear();
              document.cookie = "cookie_accepted=true-" + currentYear + "; path=/";
              window.location.reload(); 
            });
          });
        </script>
      `;
    }
  } 
  // ... diğer sayfa blokları (about, contact, vb.)
  else {
    pageTitle = '404 Sayfa Bulunamadı';
    pageContent = `<h1>404 Sayfa Bulunamadı</h1>`;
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
      <footer>
        <p>Telif Hakkı &copy; ${currentYear}</p>
      </footer>
    </body>
    </html>
  `;
  
  res.writeHead(responseCode, headers);
  res.end(fullHtml);
});

server.listen(3000, () => {
  console.log('Sunucu 3000 portunda çalışıyor...');
});