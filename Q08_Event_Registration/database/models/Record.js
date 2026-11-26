const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  name: mongoose.Schema.Types.Mixed, email: mongoose.Schema.Types.Mixed, mobile: mongoose.Schema.Types.Mixed, event: mongoose.Schema.Types.Mixed,
  kind: String, status: String, students: [String], userId: String
}, { timestamps: true, strict: false });
module.exports = mongoose.model('Registrations', schema);
