# Görev Başlığı: G5 — JWT Güvenliği Audit

### Amaç
JSON Web Token (JWT) tabanlı kimlik doğrulama sistemlerindeki zayıf secret, yanlış süre ve algoritma manipülasyonu risklerini denetlemek.

### Uygulama Adımları
1. 256-bit karmaşık bir secret anahtarı oluşturuldu.
2. exp claim'inin 30 dakikadan fazla olmaması sağlandı.
3. lg: none saldırısına karşı whitelist (HS256) denemesi yapıldı.

### Bulgular & Ekran Görüntüleri
Kütüphane bazında lg: none kontrolü aktif edildi ve token sızsa dahi süresinin kısalığı sayesinde risk minimize edildi.

### Çözüm & Öneri
- Secret anahtarları .env üzerinden yönetilmeli ve karmaşık olmalıdır.
- Tokenlar HttpOnly ve Secure çerezlerde saklanmalıdır.
