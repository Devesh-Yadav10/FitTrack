const express = require('express');
const router = express.Router();
const {
  getDashboardData,
  getProgressData,
} = require('../controllers/analyticsController');
const { protect } = require('../middleware/auth');

router.use(protect);
router.get('/dashboard', getDashboardData);
router.get('/progress', getProgressData);

module.exports = router;
