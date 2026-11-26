const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  title: mongoose.Schema.Types.Mixed, amount: mongoose.Schema.Types.Mixed, category: mongoose.Schema.Types.Mixed, kind: mongoose.Schema.Types.Mixed, date: mongoose.Schema.Types.Mixed,
  kind: String, status: String, students: [String], userId: String
}, { timestamps: true, strict: false });
module.exports = mongoose.model('Entries', schema);
