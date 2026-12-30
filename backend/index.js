const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('./db');
const app = express();
const PORT = 5000;
const JWT_SECRET = 'cyberrisk_pro_secret_key';

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('CyberRisk Pro Backend is running!');
});

app.post('/register', async (req, res) => {
  try {
    const { username, password, role } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const result = await pool.query(
      'INSERT INTO users (username, password, role) VALUES ($1, $2, $3) RETURNING user_id, username, role',
      [username, hashedPassword, role || 'Analyst']
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const result = await pool.query('SELECT * FROM users WHERE username=$1', [username]);
    if (result.rows.length === 0) {
      return res.status(400).json({ error: 'User not found' });
    }
    const user = result.rows[0];
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(400).json({ error: 'Invalid password' });
    }
    const token = jwt.sign({ user_id: user.user_id, username: user.username, role: user.role }, JWT_SECRET, { expiresIn: '2h' });
    res.json({ token, username: user.username, role: user.role });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/assets', async (req, res) => {
  try {
    const { asset_name, asset_type, owner, criticality } = req.body;
    const result = await pool.query(
      'INSERT INTO assets (asset_name, asset_type, owner, criticality) VALUES ($1, $2, $3, $4) RETURNING *',
      [asset_name, asset_type, owner, criticality]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/assets', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM assets ORDER BY asset_id');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/assets/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { asset_name, asset_type, owner, criticality } = req.body;
    const result = await pool.query(
      'UPDATE assets SET asset_name=$1, asset_type=$2, owner=$3, criticality=$4 WHERE asset_id=$5 RETURNING *',
      [asset_name, asset_type, owner, criticality, id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/assets/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM assets WHERE asset_id=$1', [id]);
    res.json({ message: 'Asset deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/risks', async (req, res) => {
  try {
    const { risk_title, asset_name, likelihood, impact } = req.body;
    const risk_score = likelihood * impact;
    const result = await pool.query(
      'INSERT INTO risks (risk_title, asset_name, likelihood, impact, risk_score) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [risk_title, asset_name, likelihood, impact, risk_score]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/risks', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM risks ORDER BY risk_id');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/risks/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { risk_title, asset_name, likelihood, impact } = req.body;
    const risk_score = likelihood * impact;
    const result = await pool.query(
      'UPDATE risks SET risk_title=$1, asset_name=$2, likelihood=$3, impact=$4, risk_score=$5 WHERE risk_id=$6 RETURNING *',
      [risk_title, asset_name, likelihood, impact, risk_score, id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/risks/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM risks WHERE risk_id=$1', [id]);
    res.json({ message: 'Risk deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/compliance', async (req, res) => {
  try {
    const { control_name, framework, implemented, evidence_uploaded, owner, due_date, status } = req.body;
    const result = await pool.query(
      'INSERT INTO compliance (control_name, framework, implemented, evidence_uploaded, owner, due_date, status) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *',
      [control_name, framework, implemented, evidence_uploaded, owner, due_date, status]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/compliance', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM compliance ORDER BY compliance_id');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/compliance/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { control_name, framework, implemented, evidence_uploaded, owner, due_date, status } = req.body;
    const result = await pool.query(
      'UPDATE compliance SET control_name=$1, framework=$2, implemented=$3, evidence_uploaded=$4, owner=$5, due_date=$6, status=$7 WHERE compliance_id=$8 RETURNING *',
      [control_name, framework, implemented, evidence_uploaded, owner, due_date, status, id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/compliance/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM compliance WHERE compliance_id=$1', [id]);
    res.json({ message: 'Compliance item deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/audits', async (req, res) => {
  try {
    const { finding_title, related_item, severity, assigned_to, due_date, status } = req.body;
    const result = await pool.query(
      'INSERT INTO audits (finding_title, related_item, severity, assigned_to, due_date, status) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [finding_title, related_item, severity, assigned_to, due_date, status]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/audits', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM audits ORDER BY audit_id');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/audits/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { finding_title, related_item, severity, assigned_to, due_date, status } = req.body;
    const result = await pool.query(
      'UPDATE audits SET finding_title=$1, related_item=$2, severity=$3, assigned_to=$4, due_date=$5, status=$6 WHERE audit_id=$7 RETURNING *',
      [finding_title, related_item, severity, assigned_to, due_date, status, id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/audits/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM audits WHERE audit_id=$1', [id]);
    res.json({ message: 'Audit finding deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
