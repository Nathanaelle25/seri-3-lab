# Görev Başlığı: G6 — OAuth 2.0 + PKCE Demo

### Amaç
Public client'larda (SPA/Mobil) Auth Code Interception saldırılarını engellemek için kullanılan PKCE (Proof Key for Code Exchange) akışını anlamak.

### Uygulama Adımları
1. Rastgele code_verifier üretildi.
2. Verifier üzerinden SHA256 ile code_challenge hesaplandı.
3. Yetkilendirme sunucusuna challenge ile istek atılması simüle edildi.

### Bulgular & Ekran Görüntüleri
Code exchange sırasında sunucu verifier'ı doğrulayarak çalınmış kodların kullanılmasını engeller.

### Çözüm & Öneri
- Native ve Single Page uygulamalarda her zaman PKCE kullanılmalıdır.
- client_secret asla istemci tarafına gömülmemelidir.
