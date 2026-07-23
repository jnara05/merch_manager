const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const MerchItem = require('./models/MerchItem');
const Sale = require('./models/Sale');

const app = express();
app.use(cors());
app.use(express.json());

// Add new inventory item
app.post('/api/merch', async (req, res) => {
  try {
    const newItem = new MerchItem(req.body);
    await newItem.save();
    res.status(201).json(newItem);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Get all inventory items
app.get('/api/merch', async (req, res) => {
  try {
    const items = await MerchItem.find();
    res.json(items);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Edit item details 
app.put('/api/merch/:id', async (req, res) => {
  try {
    const updatedItem = await MerchItem.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedItem);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Remove item
app.delete('/api/merch/:id', async (req, res) => {
  try {
    await MerchItem.findByIdAndDelete(req.params.id);
    res.json({ message: 'Item deleted successfully' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// 5. Log new sale 
app.post('/api/sales', async (req, res) => {
  try {
    const { itemId, quantity, location } = req.body;
    const item = await MerchItem.findById(itemId);
    if (!item || item.stock < quantity) return res.status(400).json({ error: 'Insufficient stock' });

    const totalPrice = item.price * quantity;
    item.stock -= quantity;
    await item.save();

    const sale = new Sale({ item: itemId, quantity, totalPrice, location });
    await sale.save();

    res.status(201).json({ sale, updatedStock: item.stock });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Stats
app.get('/api/analytics', async (req, res) => {
  try {
    const sales = await Sale.find().populate('item');
    
    let totalRevenue = 0;
    let totalProfit = 0;
    let totalItemsSold = 0;

    sales.forEach(sale => {
      if (sale.item) {
        totalRevenue += sale.totalPrice;
        totalProfit += (sale.totalPrice - (sale.item.cost * sale.quantity));
        totalItemsSold += sale.quantity;
      }
    });

    res.json({ totalRevenue, totalProfit, totalItemsSold, totalSalesCount: sales.length });
  } catch (err) { res.status(500).json({ error: err.message }); }
});
    

mongoose.connect('mongodb://127.0.0.1:27017/merchManager')
  .then(() => app.listen(5000, () => console.log('Server running on port 5000')));