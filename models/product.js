const db = require('../config/db');
module.exports = {
  all: async () => {
    const [rows] = await db.query('SELECT * FROM products');
    return rows;
  },
  findById: async (id) => {
    const [rows] = await db.query('SELECT * FROM products WHERE id = ?', [id]);
    return rows[0];
  }
};
