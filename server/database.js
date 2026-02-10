const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const dbPath = path.resolve(__dirname, 'office.db');
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY,
        password TEXT
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS documents (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT,
        category TEXT,
        content TEXT,
        author_id TEXT,
        UNIQUE(title, author_id)
    )`);

    db.run(`INSERT OR IGNORE INTO users (id, password) VALUES ('admin', '1234')`);
});

console.log("Database initialized: office.db is ready.");
module.exports = db;