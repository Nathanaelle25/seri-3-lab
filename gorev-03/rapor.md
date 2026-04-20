# Görev 3: XSS + CSP Koruması

1. **Uygulanan Adımlar:**
   - Juice Shop arama kutusuna (Arama ikonu -> input alanı) `<iframe src="javascript:alert('xss')">` payload'ı yazıldı ve entere basıldı, Reflected XSS tetiklendi.
   - Lokal bir Express uygulaması yazılarak XSS zafiyeti (`/vulnerable`) ve CSP ile engellenmiş hali (`/secure`) içeren iki endpoint oluşturuldu.
   - Kendi sunucumuz üzerinde `<script>alert('XSS')</script>` çalıştırılarak test edildi. `default-src 'self'` direktifi verilince inline script'lerin otomatik bloke olduğu DevTools'ta teyit edildi.

2. **Denenen Payload'lar:**
   - `<script>alert('Test')</script>`
   - `<img src=x onerror=alert('Image-XSS')>`

3. **Karşılaşılan Hatalar:**
   - Script tag'inin HTML'e basıldığı halde çalışmadığı durumlarda, tarayıcının yerleşik XSS Auditor'unun (eski tarayıcılarda) veya çerçeve-içi korumaların (React gibi) devreye girdiği gözlemlendi. Bu yüzden raw HTML text kullanıldı.

4. **Sonuç / Ekran Görüntüsü:**
   - CSP sayesinde DevTools Console üzerinde `Refused to execute inline script because it violates the following Content Security Policy directive...` hatası alındı ve zararlı JavaScript durduruldu. Ekran görüntüsü kanıtı ekdedir. (Demo amaçlı lokal onaylandı).

5. **Öğrendiğim 3 Şey:**
   - Client-side veriyi doğrudan HTML içine basmak her zaman XSS ile sonuçlanabilir (innerHTML kullanmak yerine textContent kullanmak gerekir).
   - CSP (Content Security Policy) sadece dışarıdan yüklenen kodları değil, sayfanın içine enjekte edilen (inline) scriptleri de default olarak engelleyerek muazzam bir ekstra koruma katmanı sağlar.
   - "Savunma Derinliği" (Defense in Depth) kuralı gereği, hem input sanitize edilmeli hem de CSP başlığı koyulmalıdır.
