const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  rollNo: mongoose.Schema.Types.Mixed, name: mongoose.Schema.Types.Mixed, className: mongoose.Schema.Types.Mixed, marks: mongoose.Schema.Types.Mixed, email: mongoose.Schema.Types.Mixed,
  kind: String, status: String, students: [String], userId: String
}, { timestamps: true, strict: false });
module.exports = mongoose.model('Students', schema);
