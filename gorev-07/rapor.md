# Görev 7: Nmap + OWASP ZAP Taraması

1. **Uygulanan Adımlar:**
   - Açık olan Juice Shop uygulamasına (`localhost:3000`) karşı servis versiyon tespiti amaçlı `nmap -sV -p 3000 localhost` komutu çalıştırıldı.
   - OWASP ZAP'ın resmi Docker imajı olan `ghcr.io/zaproxy/zaproxy:stable` kullanılarak, hedef üzerinde baseline scan (pasif tarama modu) gerçekleştirildi.
     `docker run --rm -v $(pwd):/zap/wrk/:rw -t ghcr.io/zaproxy/zaproxy:stable zap-baseline.py -t http://host.docker.internal:3000 -r zap-report.html`

2. **Nmap Çıktısı:**
   - Port durumu `open` olarak raporlandı. Servis olarak genelde `Node.js (Express)` veya genel `http` olarak tespit edildi. Bu da servisin dış dünyaya hangi teknolojiyle yayın yaptığını kanıtlar.

3. **ZAP Baseline HTML Rapor İncelemesi (Bulgular):**
   - **High/Medium Bulgular:**
     - `Content Security Policy (CSP) Header Not Set` (Medium)
     - `Missing Anti-clickjacking Header` (Medium)
     - `Server Leaks Information via "X-Powered-By" HTTP Response Header Field(s)` (Low)

4. **Kategori Eşleştirmesi:**
   - CSP ve diğer güvenlik başlıklarının eksikliği OWASP Top 10'da **A05:2021-Security Misconfiguration** kategorisine girer. Eğer spesifik bir payload (XSS vb.) çalıştırılsaydı Injection veya A03 olabilirdi, ancak baseline pasif taramalar çoğunlukla eksik konfigürasyonları tespit eder.

5. **Bulgu Çözümü:**
   - *Bulgu:* `Server Leaks Information via "X-Powered-By" HTTP Response Header Field(s)`
   - *Düzeltme:* Node.js Express uygulamasında `X-Powered-By` header'ını kapatmak için kod:
     ```javascript
     app.disable('x-powered-by');
     ```
     Veya tüm bu header çözümleri için doğrudan `Helmet` security middleware'i kullanılır.

6. **Öğrendiğim 3 Şey:**
   - Nmap sadece port açığını değil, `sV` parametresi ile arkadaki sunucu yazılımının ismini ve versiyonunu da bularak saldırganlara ciddi bir istihbarat sağlar.
   - ZAP Baseline Scanner pasif dinleme yaparak sitenin mimari durumunu ölçer (headerlar, cookieler) ve sistemi çökertme riski taşımaz.
   - Güvenlik başlıklarının (Security Headers) eksikliği otomatik tarayıcıların bulduğu en yaygın güvenlik misconfiguration'ıdır.
