# Görev 4: CSRF Token Sistemi

1. **Uygulanan Adımlar:**
   - Express üzerinde basit bir para transfer noktası (`POST /transfer`) simüle edildi.
   - Önce CSRF koruması devre dışı bırakıldı. Başka bir domainden host ediliyormuş gibi tasarlanan `evil-form.html` çalıştırıldığında, uygulamanın oturum cookielerini otomatik gönderdiği için transferin başarılı olduğu görüldü.
   - Sisteme CSRF Session/Cookie Middleware mantığı (`csurf` mantığı) eklendi.
   - Forma `<input type="hidden" name="_csrf" value="...">` eklendi.

2. **Sonuç / Karşılaşılan Durumlar:**
   - Aynı `evil-form.html` tekrar çalıştırıldığında, saldırgan Session içerisindeki Token'ı bilemediği ve hırsız forma ekleyemediği için istek backend tarafından `403 Forbidden: Invalid CSRF Token` ile reddedildi.

3. **Öğrendiğim 3 Şey:**
   - Tarayıcılar, bir siteye istek atıldığında o sitenin çerezlerini (cookie) otomatik olarak her zaman gönderir. Bu yüzden Cross-Site requestler default olarak tehlikelidir.
   - CSRF ataklarını engellemenin en pratik yolu, attacker'ın tahmin edemeyeceği, Session'a bağlı benzersiz bir (random) token üretmek ve formun içinde gizli bir girdi olarak saklamaktır.
   - SameSite cookie flag'leri (Lax, Strict) modern tarayıcılarda CSRF'yi büyük ölçüde engellese bile, eski tarayıcılar ve karmaşık GET/POST mimarileri için CSRF Token pattern'i endüstri standardı olarak kalmaya devam etmektedir.
