const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const initSqlJs = require('sql.js');

const app = express();
app.use(cors());
app.use(express.json());

const DB_PATH = path.join(__dirname, 'users.db');
let db;

// Save the SQLite database buffer to users.db on disk
function saveDatabase() {
  const data = db.export();
  fs.writeFileSync(DB_PATH, Buffer.from(data));
}

// Initialize SQLite database and create the users table
async function startServer() {
  const SQL = await initSqlJs();

  if (fs.existsSync(DB_PATH)) {
    const fileBuffer = fs.readFileSync(DB_PATH);
    db = new SQL.Database(fileBuffer);
  } else {
    db = new SQL.Database();
  }

  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL
    );
  `);
  saveDatabase();

  // SIGN UP ROUTE (SQL INSERT)
  app.post('/api/signup', async (req, res) => {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Please fill in Name, Email, and Password.' });
    }

    // Check if email already exists in SQL table
    const checkStmt = db.prepare('SELECT id FROM users WHERE LOWER(email) = LOWER(?)');
    checkStmt.bind([email]);
    if (checkStmt.step()) {
      checkStmt.free();
      return res.status(400).json({ error: 'Email is already registered.' });
    }
    checkStmt.free();

    // Hash password and insert new row into users table
    const hashedPassword = await bcrypt.hash(password, 10);
    const insertStmt = db.prepare('INSERT INTO users (name, email, password) VALUES (?, ?, ?)');
    insertStmt.run([name, email, hashedPassword]);
    insertStmt.free();

    saveDatabase(); // Persist changes to users.db

    console.log('✅ Saved new user to users.db:', email);
    res.json({ message: 'Account created!', user: { name, email } });
  });

  // LOGIN ROUTE (SQL SELECT)
  app.post('/api/login', async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Please enter Email and Password.' });
    }

    const stmt = db.prepare('SELECT id, name, email, password FROM users WHERE LOWER(email) = LOWER(?)');
    stmt.bind([email]);

    if (!stmt.step()) {
      stmt.free();
      return res.status(400).json({ error: 'Account not found. Please Sign Up first.' });
    }

    const user = stmt.getAsObject();
    stmt.free();

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ error: 'Incorrect password.' });
    }

    console.log('✅ Logged in user from users.db:', user.email);
    res.json({ message: 'Login successful!', user: { id: user.id, name: user.name, email: user.email } });
  });

  app.listen(5000, () => {
    console.log('✅ SQLite DB (users.db) connected & server running on http://localhost:5000');
  });
}

startServer();
