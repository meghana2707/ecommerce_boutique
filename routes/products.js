const express = require('express');
const router = express.Router();
const Product = require('../models/product');

router.get('/', async (req,res) => {
  try {
    const products = await Product.all();
    res.json(products);
  } catch(err) { console.error(err); res.status(500).json({ message: 'Server error' }); }
});

router.get('/:id', async (req,res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Not found' });
    res.json(product);
  } catch(err) { console.error(err); res.status(500).json({ message: 'Server error' }); }
});

module.exports = router;
