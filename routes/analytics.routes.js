const router = require('express').Router();
const { analytics } = require('../controllers/analytics.controller');

router.get('/', analytics);
module.exports = router;
