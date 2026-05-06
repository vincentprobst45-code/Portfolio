const mongoose = require('mongoose');

const mailSchema = mongoose.Schema({
  name: String,
  subject: String,
  content: String
}, { strict: false });

module.exports = mongoose.model('Mail', mailSchema);
