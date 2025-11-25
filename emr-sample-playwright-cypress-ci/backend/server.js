import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import sqlite3 from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

const dbPath = path.join(__dirname, 'data', 'emr.sqlite');
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS patients (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    firstName TEXT,
    lastName TEXT,
    dob TEXT,
    insuranceId TEXT,
    createdAt TEXT DEFAULT CURRENT_TIMESTAMP
  )`);
});

app.get('/api/patients', (req,res)=>{
  db.all('SELECT * FROM patients ORDER BY id DESC', [], (err, rows)=>{
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post('/api/patients', (req,res)=>{
  const { firstName, lastName, dob, insuranceId } = req.body;
  if(!firstName || !lastName) return res.status(400).json({ error: 'firstName and lastName required' });
  db.run('INSERT INTO patients (firstName,lastName,dob,insuranceId) VALUES (?,?,?,?)',
    [firstName,lastName,dob||'',insuranceId||''],
    function(err){
      if (err) return res.status(500).json({ error: err.message });
      db.get('SELECT * FROM patients WHERE id=?', [this.lastID], (e,row)=>{
        if (e) return res.status(500).json({ error: e.message });
        res.status(201).json(row);
      });
    });
});

app.get('*', (req,res)=> res.sendFile(path.join(__dirname,'public','index.html')));

const PORT = process.env.PORT || 8080;
app.listen(PORT, ()=> console.log(`EMR backend listening on http://localhost:${PORT}`));
