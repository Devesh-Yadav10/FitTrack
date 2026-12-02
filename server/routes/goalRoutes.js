const express = require('express');
const router = express.Router();
const {
  getGoals,
  createGoal,
  getGoalById,
  updateGoal,
  updateGoalStatus,
  deleteGoal,
} = require('../controllers/goalController');
const { protect } = require('../middleware/auth');
const { validate } = require('../middleware/error');
const { goalValidator } = require('../validators');

router.use(protect);
router.route('/').get(getGoals).post(goalValidator, validate, createGoal);
router.route('/:id').get(getGoalById).put(goalValidator, validate, updateGoal).delete(deleteGoal);
router.patch('/:id/status', updateGoalStatus);

module.exports = router;
