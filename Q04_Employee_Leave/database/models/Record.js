const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  employee: mongoose.Schema.Types.Mixed, fromDate: mongoose.Schema.Types.Mixed, toDate: mongoose.Schema.Types.Mixed, reason: mongoose.Schema.Types.Mixed, type: mongoose.Schema.Types.Mixed, status: mongoose.Schema.Types.Mixed,
  kind: String, status: String, students: [String], userId: String
}, { timestamps: true, strict: false });
module.exports = mongoose.model('Leaves', schema);
