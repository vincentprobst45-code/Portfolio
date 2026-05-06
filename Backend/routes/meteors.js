const express = require('express');
const router = express.Router();

const meteorsCtrl = require('../controllers/meteorCtrl');

router.get('/', meteorsCtrl.getAllMeteors);
module.exports = router;