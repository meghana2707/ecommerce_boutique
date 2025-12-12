const db = require('../config/db');
module.exports = {
  createOrder: async (user_id, total, address) => {
    const [res] = await db.query('INSERT INTO orders (user_id,total,address) VALUES (?,?,?)', [user_id, total, address]);
    return res.insertId;
  },
  addItem: async (order_id, product_id, quantity, price) => {
    await db.query('INSERT INTO order_items (order_id,product_id,quantity,price) VALUES (?,?,?,?)', [order_id,product_id,quantity,price]);
  },
  getById: async (order_id) => {
    const [rows] = await db.query('SELECT * FROM orders WHERE id = ?', [order_id]);
    return rows[0];
  }
};
