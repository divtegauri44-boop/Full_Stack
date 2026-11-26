const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  customer: mongoose.Schema.Types.Mixed, items: mongoose.Schema.Types.Mixed, quantity: mongoose.Schema.Types.Mixed, total: mongoose.Schema.Types.Mixed,
  kind: String, status: String, students: [String], userId: String
}, { timestamps: true, strict: false });
module.exports = mongoose.model('Orders', schema);
