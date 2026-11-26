const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  userId: mongoose.Schema.Types.Mixed, title: mongoose.Schema.Types.Mixed, content: mongoose.Schema.Types.Mixed,
  kind: String, status: String, students: [String], userId: String
}, { timestamps: true, strict: false });
module.exports = mongoose.model('Notes', schema);
