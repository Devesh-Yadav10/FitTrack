const Workout = require('../models/Workout');
const Exercise = require('../models/Exercise');
const Progress = require('../models/Progress');

// Helper to recalculate aggregate progress records for a user
const updateAggregateProgress = async (userId) => {
  const allWorkouts = await Workout.find({ user_id: userId });
  const totalSessions = allWorkouts.length;
  const totalMinutes = allWorkouts.reduce((sum, w) => sum + (w.duration || 0), 0);

  // Update or insert Sessions Count
  await Progress.findOneAndUpdate(
    { user_id: userId, metric: 'Sessions Count' },
    { value: totalSessions, recorded_date: new Date() },
    { upsert: true, new: true }
  );

  // Update or insert Total Minutes
  await Progress.findOneAndUpdate(
    { user_id: userId, metric: 'Total Minutes' },
    { value: totalMinutes, recorded_date: new Date() },
    { upsert: true, new: true }
  );
};

// @desc    Get all workouts for user with filter and sort
// @route   GET /api/workouts
// @access  Private
const getWorkouts = async (req, res, next) => {
  try {
    const { category, search, startDate, endDate, sort } = req.query;
    const filter = { user_id: req.user._id };

    if (startDate || endDate) {
      filter.date = {};
      if (startDate) filter.date.$gte = new Date(startDate);
      if (endDate) {
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);
        filter.date.$lte = end;
      }
    }

    let sortOption = { date: -1 };
    if (sort === 'oldest') sortOption = { date: 1 };
    if (sort === 'duration_desc') sortOption = { duration: -1 };
    if (sort === 'duration_asc') sortOption = { duration: 1 };

    let workouts = await Workout.find(filter)
      .populate('exercise_id', 'name category difficulty muscle_group')
      .sort(sortOption);

    // Filter by exercise category or name if requested
    if (category && category !== 'All') {
      workouts = workouts.filter(
        (w) => w.exercise_id && w.exercise_id.category === category
      );
    }

    if (search && search.trim() !== '') {
      const q = search.toLowerCase().trim();
      workouts = workouts.filter(
        (w) =>
          (w.exercise_id && w.exercise_id.name.toLowerCase().includes(q)) ||
          (w.notes && w.notes.toLowerCase().includes(q))
      );
    }

    res.json({
      success: true,
      count: workouts.length,
      workouts,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new workout log
// @route   POST /api/workouts
// @access  Private
const createWorkout = async (req, res, next) => {
  try {
    const { exercise_id, duration, date, notes, sets, repetitions } = req.body;

    if (!duration || Number(duration) <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Workout duration must be greater than zero minutes.',
      });
    }

    // Verify exercise exists
    const exercise = await Exercise.findById(exercise_id);
    if (!exercise) {
      return res.status(404).json({
        success: false,
        message: 'Selected exercise does not exist in the Exercise Library.',
      });
    }

    const workoutDate = date ? new Date(date) : new Date();
    if (workoutDate > new Date()) {
      return res.status(400).json({
        success: false,
        message: 'Workout date cannot be in the future.',
      });
    }

    const workout = await Workout.create({
      user_id: req.user._id,
      exercise_id,
      duration: Number(duration),
      date: workoutDate,
      notes: notes ? notes.trim() : '',
      sets: sets ? Number(sets) : null,
      repetitions: repetitions ? Number(repetitions) : null,
    });

    await workout.populate('exercise_id', 'name category difficulty muscle_group');

    // Update aggregate progress metrics
    await updateAggregateProgress(req.user._id);

    res.status(201).json({
      success: true,
      message: 'Workout logged successfully.',
      workout,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single workout
// @route   GET /api/workouts/:id
// @access  Private
const getWorkoutById = async (req, res, next) => {
  try {
    const workout = await Workout.findOne({
      _id: req.params.id,
      user_id: req.user._id,
    }).populate('exercise_id', 'name category difficulty muscle_group');

    if (!workout) {
      return res.status(404).json({
        success: false,
        message: 'Workout not found or does not belong to the user.',
      });
    }

    res.json({
      success: true,
      workout,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update workout log
// @route   PUT /api/workouts/:id
// @access  Private
const updateWorkout = async (req, res, next) => {
  try {
    const { exercise_id, duration, date, notes, sets, repetitions } = req.body;

    const workout = await Workout.findOne({
      _id: req.params.id,
      user_id: req.user._id,
    });

    if (!workout) {
      return res.status(404).json({
        success: false,
        message: 'Workout not found or does not belong to the user.',
      });
    }

    if (duration !== undefined) {
      if (Number(duration) <= 0) {
        return res.status(400).json({
          success: false,
          message: 'Duration must be greater than 0 minutes.',
        });
      }
      workout.duration = Number(duration);
    }

    if (exercise_id) {
      const exercise = await Exercise.findById(exercise_id);
      if (!exercise) {
        return res.status(404).json({
          success: false,
          message: 'Selected exercise does not exist.',
        });
      }
      workout.exercise_id = exercise_id;
    }

    if (date) {
      const workoutDate = new Date(date);
      if (workoutDate > new Date()) {
        return res.status(400).json({
          success: false,
          message: 'Workout date cannot be in the future.',
        });
      }
      workout.date = workoutDate;
    }

    if (notes !== undefined) workout.notes = notes.trim();
    if (sets !== undefined) workout.sets = sets ? Number(sets) : null;
    if (repetitions !== undefined) workout.repetitions = repetitions ? Number(repetitions) : null;

    const updatedWorkout = await workout.save();
    await updatedWorkout.populate('exercise_id', 'name category difficulty muscle_group');

    // Update aggregate progress metrics
    await updateAggregateProgress(req.user._id);

    res.json({
      success: true,
      message: 'Workout updated successfully.',
      workout: updatedWorkout,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete workout
// @route   DELETE /api/workouts/:id
// @access  Private
const deleteWorkout = async (req, res, next) => {
  try {
    const workout = await Workout.findOneAndDelete({
      _id: req.params.id,
      user_id: req.user._id,
    });

    if (!workout) {
      return res.status(404).json({
        success: false,
        message: 'Workout not found or does not belong to the user.',
      });
    }

    // Recalculate progress after deletion
    await updateAggregateProgress(req.user._id);

    res.json({
      success: true,
      message: 'Workout log deleted successfully.',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getWorkouts,
  createWorkout,
  getWorkoutById,
  updateWorkout,
  deleteWorkout,
  updateAggregateProgress,
};
