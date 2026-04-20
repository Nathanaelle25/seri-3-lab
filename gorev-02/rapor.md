# Görev Başlığı: G2 — SQL Injection Lab

### Amaç
SQL Injection, saldırganın uygulama verilerini veya veritabanı motorunu manipüle etmek için SQL sorgularına zararlı kodlar eklemesidir.

### Uygulama Adımları
1. Juice Shop Docker imajı ayağa kaldırıldı.
2. Login formunda ' OR 1=1 -- payload'u kullanıldı.
3. Otomatik bir tarayıcı (Puppeteer) ile başarılı giriş ekran görüntüsü alındı.

### Bulgular & Ekran Görüntüleri
Saldırgan şifre bilmeden administrator hesabına giriş yapabilmiştir.
![Giriş Başarılı](./ekran-goruntuleri/01-screenshot.png)

### Çözüm & Öneri
- Asla kullanıcı girdilerini (eq.body) string olarak SQL sorgusu içine eklemeyin.
- Hazırlanmış sorgular (Prepared Statements) veya parametreli sorgular (Parameterized Queries) kullanılmalıdır.
