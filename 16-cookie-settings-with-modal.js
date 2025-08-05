const http = require('http');

const server = http.createServer((req, res) => {
  let responseCode = 200;
  let headers = {
    'Content-Type': 'text/html; charset=utf-8'
  };
  let pageTitle = 'Varsayılan Başlık';
  let pageContent = '';
  let cookieConsentScript = '';

  const currentYear = new Date().getFullYear();
  let cookieAcceptedThisYear = false;
  let acceptedYear = null;

  const userCookie = req.headers.cookie;
  if (userCookie) {
    const cookies = userCookie.split(';').map(c => c.trim());
    const acceptedCookie = cookies.find(c => c.startsWith('cookie_accepted='));
    
    if (acceptedCookie) {
      const value = acceptedCookie.split('=')[1];
      const parts = value.split('-');
      if (parts[0] === 'true' && parts[1]) {
        acceptedYear = parseInt(parts[1], 10);
        cookieAcceptedThisYear = (acceptedYear === currentYear);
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

    // Çerez kabulü yapılmadıysa bildirim çubuğu gösterilir.
    if (!cookieAcceptedThisYear) {
      let notificationMessage = '';
      if (acceptedYear !== null && acceptedYear < currentYear) {
        notificationMessage = `<p>Mutlu yıllar! Çerez politikamızı tekrar onaylamanız rica olunur.</p>`;
      } else {
        notificationMessage = `<p>Bu site, deneyiminizi iyileştirmek için çerezler kullanır.</p>`;
      }
      
      cookieConsentScript = `
        <style>
          /* Bildirim ve Modal için CSS kodları */
          .cookie-consent {
            position: fixed; bottom: 0; left: 0; width: 100%; background-color: #333; color: white; padding: 20px; text-align: center; box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.1); transform: translateY(100%); transition: transform 0.5s ease-in-out; z-index: 100;
          }
          .cookie-consent.show { transform: translateY(0); }
          .cookie-consent button { background-color: #4CAF50; color: white; border: none; padding: 10px 20px; margin-left: 20px; cursor: pointer; border-radius: 5px; }
          .cookie-modal { display: none; position: fixed; z-index: 101; left: 0; top: 0; width: 100%; height: 100%; overflow: auto; background-color: rgba(0,0,0,0.4); }
          .cookie-modal-content { background-color: #fefefe; margin: 15% auto; padding: 20px; border: 1px solid #888; width: 80%; border-radius: 8px; }
          .cookie-modal-close { color: #aaa; float: right; font-size: 28px; font-weight: bold; cursor: pointer; }
        </style>
        <div id="cookie-consent-bar" class="cookie-consent">
          ${notificationMessage}
          <a href="/privacy" style="color:white;">Gizlilik politikamızı okuyun.</a>
          <button id="accept-cookies">Kabul Et</button>
        </div>
        <script>
          document.addEventListener('DOMContentLoaded', () => {
            const consentBar = document.getElementById('cookie-consent-bar');
            const acceptButton = document.getElementById('accept-cookies');
            setTimeout(() => { consentBar.classList.add('show'); }, 500);
            acceptButton.addEventListener('click', () => {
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
    pageTitle = 'Hakkımızda'; pageContent = `<h1>Hakkımızda</h1><p>Bu sayfa, şirketimiz hakkında bilgiler sunar.</p>`;
  } else if (req.url === '/features') {
    pageTitle = 'Özellikler'; pageContent = `<h1>Özellikler</h1><p>Ürün veya hizmetlerimizin özelliklerini buradan inceleyebilirsiniz.</p>`;
  } else if (req.url === '/contact') {
    pageTitle = 'İletişim'; pageContent = `<h1>İletişim</h1><p>Bize ulaşmak için iletişim bilgileri burada yer almaktadır.</p>`;
  } else if (req.url === '/privacy') {
    pageTitle = 'Gizlilik Politikası'; pageContent = `<h1>Gizlilik Politikası</h1><p>Bu, sitemizin gizlilik politikasıdır...</p>`;
  } else {
    responseCode = 404; pageTitle = '404 Sayfa Bulunamadı'; pageContent = `<h1>404 Sayfa Bulunamadı</h1><p>Aradığınız sayfa mevcut değil.</p><a href="/">Ana sayfaya dönmek için tıklayınız.</a>`;
  }
  
  // Footer ikonu ve modal'ın HTML'i
  const cookieModalHtml = `
    <style>
        .cookie-button { position: fixed; bottom: 20px; right: 20px; width: 40px; height: 40px; border-radius: 50%; background-color: #f0ad4e; color: white; text-align: center; line-height: 40px; font-size: 20px; cursor: pointer; box-shadow: 0 2px 5px rgba(0,0,0,0.2); z-index: 99; }
    </style>
    <button class="cookie-button" onclick="document.getElementById('cookie-info-modal').style.display='block'">🍪</button>
    
    <div id="cookie-info-modal" class="cookie-modal">
        <div class="cookie-modal-content">
            <span class="cookie-modal-close" onclick="document.getElementById('cookie-info-modal').style.display='none'">&times;</span>
            <h2>Çerez Ayarlarınız</h2>
            <p>Çerezler web sitemizin düzgün çalışması için gereklidir.</p>
            <p>Şu anda çerezleri ${cookieAcceptedThisYear ? '<b>kabul etmiş</b> durumdasınız.' : '<b>kabul etmemiş</b> durumdasınız.'}</p>
            <button onclick="window.location.href='/privacy'">Gizlilik Politikası</button>
        </div>
    </div>
  `;
  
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
      ${cookieModalHtml}
    </body>
    </html>
  `;
  
  res.writeHead(responseCode, headers);
  res.end(fullHtml);
});

server.listen(3000, () => {
  console.log('Sunucu 3000 portunda çalışıyor...');
});