const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  name: mongoose.Schema.Types.Mixed, category: mongoose.Schema.Types.Mixed, priority: mongoose.Schema.Types.Mixed, message: mongoose.Schema.Types.Mixed, status: mongoose.Schema.Types.Mixed,
  kind: String, status: String, students: [String], userId: String
}, { timestamps: true, strict: false });
module.exports = mongoose.model('Complaints', schema);
