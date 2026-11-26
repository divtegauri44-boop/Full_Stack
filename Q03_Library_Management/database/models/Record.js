const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  title: mongoose.Schema.Types.Mixed, author: mongoose.Schema.Types.Mixed, member: mongoose.Schema.Types.Mixed, status: mongoose.Schema.Types.Mixed,
  kind: String, status: String, students: [String], userId: String
}, { timestamps: true, strict: false });
module.exports = mongoose.model('Books', schema);
