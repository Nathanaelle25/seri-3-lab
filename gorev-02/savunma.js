// BEFORE: Vulnerable Code (String Concatenation)
/*
app.post('/login', (req, res) => {
    const query = "SELECT * FROM users WHERE email = '" + req.body.email + "' AND password = '" + req.body.password + "'";
    db.all(query, (err, rows) => {
        if (rows.length > 0) res.json({ token: generateToken() });
    });
});
*/

// AFTER: Secure Code (Parameterized Query / Prepared Statement)
app.post('/login', (req, res) => {
    // 1. We use ? as placeholders, never concatenating user input directly.
    const query = "SELECT * FROM users WHERE email = ? AND password = ?";
    
    // 2. We pass the user input as a separate array to the database engine.
    db.all(query, [req.body.email, req.body.password], (err, rows) => {
        if (err) {
            return res.status(500).json({ status: "error" });
        }
        if (rows && rows.length > 0) {
            res.json({ token: generateToken() });
        } else {
            res.status(401).json({ status: "fail", message: "Invalid credentials" });
        }
    });
});
