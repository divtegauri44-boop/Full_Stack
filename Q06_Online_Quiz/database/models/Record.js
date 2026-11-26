const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  student: mongoose.Schema.Types.Mixed, score: mongoose.Schema.Types.Mixed, total: mongoose.Schema.Types.Mixed, answers: mongoose.Schema.Types.Mixed,
  kind: String, status: String, students: [String], userId: String
}, { timestamps: true, strict: false });
module.exports = mongoose.model('Results', schema);
