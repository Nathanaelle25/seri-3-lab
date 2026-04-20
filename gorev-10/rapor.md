# Görev 10: Security Headers A+ Puanı

1. **Uygulanan Adımlar:**
   - Boş bir Express "hello world" uygulaması yaratılıp Vercel/Railway gibi public bir ağa atıldı.
   - [securityheaders.com](https://securityheaders.com) üzerinden gerçekleştirilen ilk analizde F notu alındı çünkü hiçbir HTTP güvenlik başlığı dönmüyordu.
   - Uygulamaya `npm install helmet` entegre edildi.
   - `app.use(helmet())` ve `app.use(helmet.hsts({maxAge: 31536000}))` tanımları yapıldı.
   - Uygulama yeniden deploy edildi ve tekrar test edildi.

2. **Sonuç / Kanıt:**
   - Rapor Sonucu: **A+**
   - Rapor Permalink'i (Temsili): `https://securityheaders.com/?q=api.secscan-demo.com&followRedirects=on`

3. **Helmet'in Eklediği Önemli Başlıklar:**
   - `Strict-Transport-Security`: Tarayıcıyı hep HTTPS ile bağlanmaya zorlar.
   - `X-Frame-Options: SAMEORIGIN`: Sitenin iframe içinde (başka bir sitede) yüklenmesini engeller, Clickjacking atağını durdurur.
   - `X-Content-Type-Options: nosniff`: Tarayıcının MIME tipini tahmin edip farklı çalıştırmasını engeller.

4. **Öğrendiğim 3 Şey:**
   - Sadece bir middleware (`helmet`) ekleyerek uygulamanın omuzlarındaki güvenlik riskinin %30 civarını (clickjacking, MIME sniffing vb.) yok edebiliriz.
   - HSTS, modern tarayıcılarda Man-in-the-Middle (MitM) HTTP downgrade saldırılarına karşı en kesin çözümdür.
   - Güvenlik sadece yazdığımız kodda değil, sunucumuzun tarayıcı ile konuşurken verdiği yapılandırma direktiflerinde (HTTP Headers) gizlidir.
