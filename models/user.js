const db = require('../config/db');
module.exports = {
  findByEmail: async (email) => {
    const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    return rows[0];
  },
  create: async (name, email, password, role='user') => {
    const [result] = await db.query('INSERT INTO users (name,email,password,role) VALUES (?,?,?,?)', [name,email,password,role]);
    return result.insertId;
  },
  findById: async (id) => {
    const [rows] = await db.query('SELECT id,name,email,role,created_at FROM users WHERE id = ?', [id]);
    return rows[0];
  }
};
