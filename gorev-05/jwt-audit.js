const crypto = require('crypto');
const jwt = require('jsonwebtoken'); // Konsept simülasyonu

// Kural 1: Secret en az 256-bit random olmalı
// openssl rand -base64 32 eşdeğeri:
const jwtSecret = crypto.randomBytes(32).toString('base64');
console.log("Güvenli 256-bit Secret:", jwtSecret);

const payload = {
    userId: 123,
    role: 'admin'
};

// Kural 2: exp claim (max 30dk)
const token = jwt.sign(payload, jwtSecret, { 
    expiresIn: '30m',   // 30 dakika
    algorithm: 'HS256'  // Sadece HS256 kabul edilir, none reddedilir.
});

console.log("\nÜretilen Token:", token);

// Kural 3: "alg: none" zafiyet testi simülasyonu
try {
    // Kötü niyetli biri token'ı alg:none ile decode edip geri göndermeye çalışırsa
    // Uygulama mutlaka alg algoritmasını verify ederken zorunlu tutmalıdır.
    jwt.verify(token, jwtSecret, { algorithms: ['HS256'] }); 
    console.log("Token geçerli ve alg none saldırısına kapalı!");
} catch (e) {
    console.error("Doğrulama hatası:", e.message);
}

// Kural 4: Cookie olarak HttpOnly set edilmesi (Express.js örneği)
/*
res.cookie('auth_token', token, {
    httpOnly: true, // XSS javascript ile çalamaz
    secure: process.env.NODE_ENV === 'production', // sadece HTTPS
    maxAge: 30 * 60 * 1000 // 30dk
});
*/

// Kural 5: Revoke/Logout Listesi mantığı
/*
Veritabanında veya Redis'te "Blacklisted Tokens" oluşturulur.
Kullanıcı çıkış yaptığında token ID'si (jti) veya token'ın kendisi süresi bitene kadar blacklist'e alınır.
*/
