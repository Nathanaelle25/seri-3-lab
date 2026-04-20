const express = require('express');
const app = express();
const port = 3001;

// VULNERABLE ENDPOINT
app.get('/vulnerable', (req, res) => {
    const name = req.query.name || 'Misafir';
    // XSS Vulnerability: Reflected directly into HTML without escaping
    res.send(`
        <html>
            <body>
                <h1>Hoş geldin, ${name}</h1>
                <p>Arama sonuçları yukarıdadır.</p>
            </body>
        </html>
    `);
});

// SECURE ENDPOINT (WITH CSP)
app.get('/secure', (req, res) => {
    const name = req.query.name || 'Misafir';
    
    // Uygulanan Savunma: Content-Security-Policy Header
    res.setHeader('Content-Security-Policy', "default-src 'self'; script-src 'self'");
    
    res.send(`
        <html>
            <body>
                <h1>Hoş geldin, ${name}</h1>
                <p>Arama sonuçları yukarıdadır.</p>
                <!-- Eğer kullanıcı ?name=<script>alert(1)</script> gönderirse, CSP inline scripti bloklar -->
            </body>
        </html>
    `);
});

app.listen(port, () => {
    console.log(`G3 XSS/CSP test sunucusu çalışıyor: http://localhost:${port}`);
    console.log("Test 1: http://localhost:3001/vulnerable?name=<script>alert('XSS')</script>");
    console.log("Test 2: http://localhost:3001/secure?name=<script>alert('XSS')</script>");
});
