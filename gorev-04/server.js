const express = require('express');
const cookieParser = require('cookie-parser');
const session = require('express-session');
// const csrf = require('csurf'); // In a real app we'd npm install csurf, but demonstrating logic

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(session({ secret: 'keyboard cat', resave: false, saveUninitialized: true }));

// CSRF Middleware Simülasyonu (veya const csrfProtection = csrf({ cookie: true });)
const csrfProtection = (req, res, next) => {
    const token = req.body._csrf || req.query._csrf || req.headers['csrf-token'];
    if (req.method === 'POST' && token !== req.session.csrfToken) {
        return res.status(403).send('403 Forbidden: Invalid CSRF Token');
    }
    next();
};

app.get('/transfer', (req, res) => {
    // Generate token
    const token = "mock-secure-token-12345"; 
    req.session.csrfToken = token;
    
    // Güvenli Form
    res.send(`
        <h2>Para Transferi</h2>
        <form action="/transfer" method="POST">
            <input type="hidden" name="_csrf" value="${token}">
            Miktar: <input type="text" name="amount" value="100"><br>
            Hesap: <input type="text" name="to" value="abc"><br>
            <button type="submit">Gönder</button>
        </form>
    `);
});

// Transfer endpoint'i korunuyor
app.post('/transfer', csrfProtection, (req, res) => {
    res.send(`Transfer Başarılı: ${req.body.amount} gönderildi -> ${req.body.to}`);
});

app.listen(3002, () => {
    console.log('G4 CSRF test sunucusu çalışıyor: http://localhost:3002/transfer');
});
