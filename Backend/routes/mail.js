const express = require('express');
const router = express.Router();

const mailCtrl = require('../controllers/mailCtrl');

router.post('/', mailCtrl.createMail);
module.exports = router;