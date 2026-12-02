const express = require('express');
const router = express.Router();
const {
  getWorkouts,
  createWorkout,
  getWorkoutById,
  updateWorkout,
  deleteWorkout,
} = require('../controllers/workoutController');
const { protect } = require('../middleware/auth');
const { validate } = require('../middleware/error');
const { workoutValidator } = require('../validators');

router.use(protect);
router.route('/').get(getWorkouts).post(workoutValidator, validate, createWorkout);
router.route('/:id').get(getWorkoutById).put(workoutValidator, validate, updateWorkout).delete(deleteWorkout);

module.exports = router;
