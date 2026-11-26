const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  patient: mongoose.Schema.Types.Mixed, doctor: mongoose.Schema.Types.Mixed, date: mongoose.Schema.Types.Mixed, slot: mongoose.Schema.Types.Mixed,
  kind: String, status: String, students: [String], userId: String
}, { timestamps: true, strict: false });
module.exports = mongoose.model('Appointments', schema);
