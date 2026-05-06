const express = require('express');
const app = express();
const mongoose = require('mongoose');
require('dotenv').config()
const bodyParser = require('body-parser')

const router = express.Router();

const Meteor = require('./Models/Meteor');

const meteorsRoutes = require('./routes/meteors');
const mailRoutes = require('./routes/mail');



mongoose.connect(process.env.MONGO_URI,{})
  .then(() => console.log('Connexion à MongoDB réussie !'))
  .catch(() => console.log('Connexion à MongoDB échouée !'));



app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content, Accept, Content-Type, Authorization');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS');
  next();
});

app.use('/api/meteors', meteorsRoutes);
app.use('/api/mail', mailRoutes);

app.use((req, res, next) => {
  console.log('FIN');
});

module.exports = app;