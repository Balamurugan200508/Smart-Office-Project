const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const db = require('./database'); 

const app = express();
const PORT = 3000;

app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, '../public')));

app.post('/api/login', (req, res) => {
    const { staffId, password } = req.body;
    db.get("SELECT * FROM users WHERE id = ? AND password = ?", [staffId, password], (err, row) => {
        if (row) {
            res.json({ success: true, message: "Access Granted. Hi" });
        } else {
            res.status(401).json({ success: false, message: "Invalid ID or Password" });
        }
    });
});

app.post('/api/save', (req, res) => {
    const { title, category, content, staffId } = req.body;

    const query = `INSERT INTO documents (title, category, content, author_id) VALUES (?, ?, ?, ?)`;
    
    db.run(query, [title, category, content, staffId], function(err) {
        if (err) {
          
            if (err.message.includes("constraint failed")) {
                return res.status(400).json({ success: false, message: "Error: A document with this title already exists for your ID." });
            }
            return res.status(500).json({ success: false, message: "Database Error" });
        }
        res.json({ success: true, message: "Document saved successfully!" });
    });
});

app.listen(PORT, () => {
    console.log(`Smart Office Server running at http://localhost:${PORT}`);
});