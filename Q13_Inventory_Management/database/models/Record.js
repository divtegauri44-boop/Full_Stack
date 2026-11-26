const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  name: mongoose.Schema.Types.Mixed, quantity: mongoose.Schema.Types.Mixed, price: mongoose.Schema.Types.Mixed, supplier: mongoose.Schema.Types.Mixed,
  kind: String, status: String, students: [String], userId: String
}, { timestamps: true, strict: false });
module.exports = mongoose.model('Products', schema);
