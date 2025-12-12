const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const Order = require('../models/order');
const User = require('../models/user');
const nodemailer = require('nodemailer');

function auth(req,res,next){
  const header = req.headers.authorization;
  if (!header) return res.status(401).json({ message: 'Missing token' });
  const token = header.split(' ')[1];
  try {
    const data = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    req.user = data;
    next();
  } catch(err){ return res.status(401).json({ message: 'Invalid token' }); }
}

router.post('/', auth, async (req,res) => {
  try {
    const { cart, address } = req.body; // cart: [{product_id,quantity,price}]
    const user_id = req.user.id;
    const total = cart.reduce((s,i)=> s + i.price * i.quantity, 0);
    const orderId = await Order.createOrder(user_id, total, address);
    for (const item of cart){
      await Order.addItem(orderId, item.product_id, item.quantity, item.price);
    }

    // send email (if SMTP configured)
    if (process.env.SMTP_HOST){
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: process.env.SMTP_PORT || 587,
        secure: false,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS
        }
      });
      const user = await User.findById(user_id);
      await transporter.sendMail({
        from: process.env.FROM_EMAIL,
        to: user.email,
        subject: 'Order Confirmation',
        text: `Thanks ${user.name}, your order #${orderId} has been placed. Total: ${total}`
      });
    }

    res.json({ orderId, message: 'Order placed' });
  } catch(err){ console.error(err); res.status(500).json({ message: 'Server error' }); }
});

module.exports = router;
