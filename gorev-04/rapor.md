# Görev Başlığı: G4 — CSRF Token Sistemi

### Amaç
Cross-Site Request Forgery (CSRF), kullanıcının haberi olmadan onun yetkisiyle (session) istek atılmasıdır.

### Uygulama Adımları
1. CSRF Token içermeyen /transfer endpoint'ine evil-form.html ile saldırı yapıldı.
2. csurf middleware veya manuel token kontrolü entegre edildi.
3. Token olmadığı durumlarda 403 hatası alındığı doğrulandı.

### Bulgular & Ekran Görüntüleri
Saldırgan formu (evil-form.html) token içermediği için sunucu tarafından reddedildi.
![CSRF Reddi](./gorev-04/ekran-goruntuleri/csrf-reject.png)

### Çözüm & Öneri
- State-changing (POST, PUT, DELETE) tüm isteklerde rastgele üretilmiş CSRF Token kullanılmalıdır.
- Çerezlere SameSite=Lax veya Strict bayrağı eklenmelidir.
