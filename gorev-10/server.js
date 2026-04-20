const express = require('express');
const helmet = require('helmet');

const app = express();
const port = 3003;

// 1. HELMET ile A+ Seviyesi Güvenlik Başlıkları
// X-DNS-Prefetch-Control, X-Frame-Options (Clickjacking),
// Strict-Transport-Security (HSTS), X-Content-Type-Options (MIME Sniffing), vs. otomatik eklenir.
app.use(helmet());

// Ekstra HSTS konfigürasyon (1 yıl boyunca HTTP yasak, sub-domainler dahil)
app.use(
    helmet.hsts({
        maxAge: 31536000,
        includeSubDomains: true,
        preload: true
    })
);

// Opsiyonel: Daha katı bir ayar için referrer policy
app.use(helmet.referrerPolicy({ policy: "no-referrer" }));

app.get('/', (req, res) => {
    res.send('A+ Security Headers Demo');
});

app.listen(port, () => {
    console.log(`Sunucu başlatıldı: http://localhost:${port}`);
    console.log(`Test komutu: curl -I http://localhost:${port}`);
});
