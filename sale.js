const mongoose = require('mongoose');

const SaleSchema = new mongoose.Schema({
  item: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'MerchItem', 
    required: true 
  },
  quantity: { 
    type: Number, 
    required: true 
  },
  totalPrice: { 
    type: Number, 
    required: true 
  },
  date: { 
    type: Date, 
    default: Date.now 
  },
  location: { 
    type: String, 
    default: 'Online' 
  }
});

module.exports = mongoose.model('Sale', SaleSchema);