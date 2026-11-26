const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  roomNo: mongoose.Schema.Types.Mixed, capacity: mongoose.Schema.Types.Mixed, type: mongoose.Schema.Types.Mixed, student: mongoose.Schema.Types.Mixed,
  kind: String, status: String, students: [String], userId: String
}, { timestamps: true, strict: false });
module.exports = mongoose.model('Rooms', schema);
