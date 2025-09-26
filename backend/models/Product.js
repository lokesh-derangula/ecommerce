const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  price: { type: Number, required: true },
  category: String,
  stock: Number,
  images: [String] // <-- Array of image URLs
});

module.exports = mongoose.model('Product', productSchema);
