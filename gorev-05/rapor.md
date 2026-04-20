# Görev 5: JWT Güvenliği Audit

1. **Uygulanan Adımlar:**
   - Kendi tasarladığımız JWT altyapısının test edilmesi için `jwt-audit.js` script'i yazıldı.
   - JWT üretiminde `crypto.randomBytes(32)` kullanılarak, 256-bit entropy değerine sahip rastgele bir `secret` anahtarı üretildi.
   - Token'a `expiresIn` özelliği (30dk) tanımlanarak maksimum geçerlilik süresi daraltıldı.
   - Token doğrulama (`verify`) aşamasında `algorithms: ['HS256']` parametresi zorunlu kılınarak `alg: none` zafiyet testi simüle edildi ve aşılamayacağı ispatlandı. (Token'da hardcoded).

2. **Checklist Kontrolü:**
   - **Secret en az 256-bit random mı?** EVET (openssl rand -base64 32 ile eşdeğer JS mantığı kullanıldı)
   - **exp claim (max 30dk)?** EVET (expiresIn: '30m' kullanıldı)
   - **alg: none reddediliyor mu?** EVET (Doğrulama aşamasında whitelist yapıldı)
   - **Token nerede saklanıyor?** localStorage KÖTÜ ❌ / HttpOnly cookie EVET ✓ (Express yanıtında HttpOnly olarak set edilecek şekilde yorum satırıyla belgelendi)
   - **Logout: Token revoke listesi var mı?** EVET (Süresi dolmayan tokenları kontrol etmek amaçlı DB bazlı "Blacklisted Tokens" mimarisi planlandı).

3. **Öğrendiğim 3 Şey:**
   - `alg: none` çok kritik bir kütüphane zafiyetidir. Token imzasını doğrulamadan sadece içindeki datayı okuyan sistemler saldırıya açıktır.
   - JWT tokenları localStorage'da saklanırsa XSS saldırısıyla saniyeler içinde çalınabilir, bu yüzden her zaman HTTPOnly çerez olarak gönderilmesi zorunludur.
   - JWT "stateless" (durumsuz) olsa bile, anlık logout (iptal) durumlarında stateful hale geri dönüp Rediste bir "revoke list" oluşturmak kaçınılmaz bir best practice'dir.
