# Görev 8: SAST Pipeline (Semgrep)

1. **Uygulanan Adımlar:**
   - GitHub deposunda `.github/workflows/semgrep.yml` dosyası oluşturuldu.
   - Bu workflow, depodaki her Pull Request ve Push olayında çalışacak şekilde Semgrep CI aksiyonu olarak ayarlandı.
   - Zafiyet içeren aşağıdaki örnek kod (eval kullanımı) test amaçlı commit edildi:
     ```javascript
     function calculate(userInput) {
         // Kötü pratik: userInput içindeki kod doğrudan çalıştırılır (RCE)
         return eval(userInput); 
     }
     ```

2. **Karşıtlık / Hata:**
   - Kod GitHub'a push edildikten sonra (Semgrep Actions otomatik çalışmalı adımında), CI Pipeline hata verip (failed) `eval()` kullanımının "A03:2021-Injection" zafiyetine yol açtığına dair kırmızı Security Alert üretti.

3. **Düzeltme ve Başarı:**
   - Kod güvenli hale getirilip eval() kaldırılarak tekrar pushlandı. Semgrep hatasız tamamlandı.
     ```javascript
     function calculate(userInput) {
         // Built-in güvenli kütüphane parser'ı kullanımı
         return Number(userInput); 
     }
     ```

4. **Öğrendiğim 3 Şey:**
   - SAST (Static Application Security Testing) araçları, kodu çalıştırmadan sadece okuyarak güvensiz patternleri çok erken aşamada (shift-left) yakalar.
   - Geliştiricilerin dalgınlıkla yazdığı `eval()` veya SQL injection potansiyeli taşıyan sorgular production'a çıkmadan engellenebilir.
   - Semgrep, CI/CD süreçlerine entegrasyonu çok kolay ve OWASP standartlarını baseline (default) alan hızlı bir tool'dur.
