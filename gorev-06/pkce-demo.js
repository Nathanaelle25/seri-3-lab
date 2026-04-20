const crypto = require('crypto');

// 1. Code Verifier Üretimi (Minimum 43, Maksimum 128 karakter kriptografik rastgele metin)
// Base64URL formatında üretilerek özel karakterlerden arındırılır.
function base64urlencode(buffer) {
    return buffer.toString('base64')
        .replace(/\+/g, '-')
        .replace(/\//g, '_')
        .replace(/=/g, '');
}

const verifierBuffer = crypto.randomBytes(32);
const code_verifier = base64urlencode(verifierBuffer);
console.log("1. Üretilen code_verifier:", code_verifier);

// 2. Code Challenge Üretimi (SHA-256 hash alınıp Base64URL encode edilir)
const challengeBuffer = crypto.createHash('sha256').update(code_verifier).digest();
const code_challenge = base64urlencode(challengeBuffer);
console.log("2. Üretilen code_challenge:", code_challenge);

// 3. Google'a (veya yetkilendirme sunucusuna) Yönlendirme URL'si Oluşturma
const clientId = "SENIN_GOOGLE_CLIENT_ID";
const redirectUri = "http://localhost:3000/callback";
const scope = "openid profile email";

const authUrl = `https://accounts.google.com/o/oauth2/v2/auth?` + 
    `response_type=code` + 
    `&client_id=${clientId}` + 
    `&redirect_uri=${redirectUri}` + 
    `&scope=${scope}` + 
    `&code_challenge=${code_challenge}` + 
    `&code_challenge_method=S256`;

console.log("\n3. Tarayıcının yönlendirileceği Login URL'si:\n" + authUrl);

// 4. Callback Sonrası Token Exchange (Temsili)
console.log("\n4. Callback işlemi: /callback endpoint'ine dönen 'code' değeri alınır.");
console.log(`Sunucu, arka plandan Google'a şu parametreleri POST eder:
- client_id, client_secret
- code
- code_verifier=${code_verifier} (Sadece bu istekte, çalınma ihtimaline karşı Orijinal Verifier Gönderilir!)`);
console.log("\nNot: Client Secret ortam değişkenlerinde tutulur ve Git'e commitlenmez.");
