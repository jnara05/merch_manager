const mongoose = require('mongoose');

const MerchItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, enum: ['T-Shirt', 'Vinyl', 'Sticker', 'Poster', 'Other'], default: 'Other' },
  price: { type: Number, required: true },
  cost: { type: Number, required: true }, 
  stock: { type: Number, required: true }
});

module.exports = mongoose.model('MerchItem', MerchItemSchema);