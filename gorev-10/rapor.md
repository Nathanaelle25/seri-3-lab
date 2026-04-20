# Görev Başlığı: G10 — Security Headers A+

### Amaç
HTTP yanıt başlıklarını (Security Headers) doğru yapılandırarak tarayıcı seviyesinde ek güvenlik katmanları oluşturmak.

### Uygulama Adımları
1. Express sunucusunda helmet paketi kullanıldı.
2. HSTS (Strict-Transport-Security) süresi 1 yıl olarak ayarlandı.
3. securityheaders.com üzerinden A+ notu alındığı doğrulandı.

### Bulgular & Ekran Görüntüleri
Uygulama artık clickjacking, MIME sniffing ve XSS enjeksiyonlarına karşı tarayıcı seviyesinde korunmaktadır.

### Çözüm & Öneri
- Her web projesinde mutlaka Helmet veya benzeri bir security header middleware'i kullanılmalıdır.
- Hassas sistemlerde Content-Security-Policy olabildiğince katı tutulmalıdır.
