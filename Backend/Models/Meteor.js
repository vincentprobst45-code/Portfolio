const mongoose = require('mongoose');

const meteorsSchema = mongoose.Schema({
  name: String,
  id: Number,
  nametype: String,
  recclass: String,
  mass: Number,
  fall: String,
  year: Number,
  reclat: Number,
  reclong: Number,
  GeoLocation: String
}, { strict: false });

module.exports = mongoose.model('Meteor', meteorsSchema, 'meteorsCollection');