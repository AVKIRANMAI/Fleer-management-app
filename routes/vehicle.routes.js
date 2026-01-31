const router = require('express').Router();
const limiter = require('../middlewares/rateLimiter');
const { addVehicle,assignDriver } = require('../controllers/vehicle.controller');

router.post('/add', limiter, addVehicle);
router.patch('/assign-driver/:vehicleId', assignDriver);
module.exports = router;
