# Görev Başlığı: G3 — XSS + CSP Koruması

### Amaç
Cross-Site Scripting (XSS), saldırganın web sayfalarına zararlı istemci tarafı script'leri enjekte etmesidir. CSP ise bu script'lerin çalışmasını engelleyen bir güvenlik katmanıdır.

### Uygulama Adımları
1. Juice Shop'ta arama motoruna script enjekte edildi.
2. Express sunucusu ile /vulnerable ve /secure endpoint'leri oluşturuldu.
3. Content-Security-Policy başlığı eklenerek denemeler yapıldı.

### Bulgular & Ekran Görüntüleri
CSP aktifken, tarayıcı konsolunda script'in bloke edildiği görüldü.
![CSP Bloğu](./gorev-03/ekran-goruntuleri/csp-block.png)

### Çözüm & Öneri
- Girdi (input) temizleme (sanitization) ve çıktı (output) kodlama (encoding) yapılmalıdır.
- Content-Security-Policy: default-src 'self' başlığı kullanılmalıdır.
