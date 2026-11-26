const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  title: mongoose.Schema.Types.Mixed, location: mongoose.Schema.Types.Mixed, company: mongoose.Schema.Types.Mixed, description: mongoose.Schema.Types.Mixed,
  kind: String, status: String, students: [String], userId: String
}, { timestamps: true, strict: false });
module.exports = mongoose.model('Jobs', schema);
