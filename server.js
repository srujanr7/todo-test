const express = require('express');
const { Pool } = require('pg');

const url = process.env.DATABASE_URL;
const local = /@(localhost|127\.0\.0\.1)[:/]/.test(url || '');
const pool = new Pool({ connectionString: url, ssl: local ? false : { rejectUnauthorized: false } });

const app = express();

app.get('/', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT id, task FROM todos ORDER BY id');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Could not load todos' });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log('todo-test listening on ' + port));
