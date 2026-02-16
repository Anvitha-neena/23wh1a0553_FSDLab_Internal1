const express = require('express')
const router = express.Router();
const controller = require('./controllers');

router.post('/enroll',controller.createUser);

module.exports = router;