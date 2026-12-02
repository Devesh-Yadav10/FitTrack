const Exercise = require('../models/Exercise');

// @desc    Get all exercises with optional category, difficulty, search
// @route   GET /api/exercises
// @access  Public (or Private)
const getExercises = async (req, res, next) => {
  try {
    const { category, difficulty, search } = req.query;
    const query = {};

    if (category && category !== 'All') {
      query.category = category;
    }

    if (difficulty && difficulty !== 'All') {
      query.difficulty = difficulty;
    }

    if (search && search.trim() !== '') {
      query.$or = [
        { name: { $regex: search.trim(), $options: 'i' } },
        { muscle_group: { $regex: search.trim(), $options: 'i' } },
        { description: { $regex: search.trim(), $options: 'i' } },
      ];
    }

    const exercises = await Exercise.find(query).sort({ category: 1, name: 1 });

    res.json({
      success: true,
      count: exercises.length,
      exercises,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single exercise by ID
// @route   GET /api/exercises/:id
// @access  Public
const getExerciseById = async (req, res, next) => {
  try {
    const exercise = await Exercise.findById(req.params.id);
    if (!exercise) {
      return res.status(404).json({
        success: false,
        message: 'Exercise not found in the library.',
      });
    }

    res.json({
      success: true,
      exercise,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getExercises,
  getExerciseById,
};
