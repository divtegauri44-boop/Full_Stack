const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  student: mongoose.Schema.Types.Mixed, email: mongoose.Schema.Types.Mixed, company: mongoose.Schema.Types.Mixed, role: mongoose.Schema.Types.Mixed, status: mongoose.Schema.Types.Mixed,
  kind: String, status: String, students: [String], userId: String
}, { timestamps: true, strict: false });
module.exports = mongoose.model('Drives', schema);
