# Görev 6: OAuth 2.0 + PKCE Akışı

1. **Uygulanan Adımlar:**
   - Node.js kullanılarak PKCE (Proof Key for Code Exchange) akışını simüle eden `pkce-demo.js` hazırlandı.
   - 32 byte'lık (256-bit) kriptografik rastgele bir `code_verifier` oluşturuldu.
   - Bu `code_verifier` parametresinin SHA-256 hash'i alınıp güvenli Base64URL algoritması ile kodlanarak `code_challenge` oluşturuldu.
   - Google yetkilendirme linki `code_challenge` ve `code_challenge_method=S256` ile birlikte formatlandı.

2. **Konsol Çıktısı Sonucu:**
   - Script başarılı bir şekilde her çalıştırmada benzersiz verici (verifier) ve zorluk (challenge) ikilisi üretmiştir.

3. **Güvenlik Çerçevesi (Gizlilik):**
   - OAuth `CLIENT_SECRET` kesinlikle Git reposuna eklenmemiştir. Gerçek uygulamalarda bu tip sırların `.env` ortam değişkeninde saklanması gerektiği belirtilmiştir.

4. **Öğrendiğim 3 Şey:**
   - PKCE aslen sadece mobil uygulamalar (Native apps) için önerilmiş olsa da, günümüzde SPA (Single Page Applications) gibi public client'lar için endüstri standardıdır.
   - `code_challenge` login esnasında yollanıp `code_verifier` sadece token exchange sırasında (arkaplanda server-side callback) yollandığı için, yetkilendirme kodumuz (auth code) bir saldırgan tarafından intercept edilse (çalınsa) bile `verifier`'ı bilmediği için işe yaramaz.
   - Güvenlik sistemleri tasarlarken, çalınabilecek parçanın (Örn: auth code) tek başına işlevsel olmasını engelleyecek ikinci bir sırrı (Verifier) son ana kadar saklama mantığı en güçlü savunmadır.
