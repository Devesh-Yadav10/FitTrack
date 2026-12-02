const Goal = require('../models/Goal');

// @desc    Get all goals for the logged-in user
// @route   GET /api/goals
// @access  Private
const getGoals = async (req, res, next) => {
  try {
    const { status } = req.query;
    const filter = { user_id: req.user._id };

    if (status && status !== 'All') {
      filter.status = status;
    }

    const goals = await Goal.find(filter).sort({ createdAt: -1 });

    res.json({
      success: true,
      count: goals.length,
      goals,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new goal
// @route   POST /api/goals
// @access  Private
const createGoal = async (req, res, next) => {
  try {
    const { target, start_date, status, target_type, target_value, notes } = req.body;

    const goal = await Goal.create({
      user_id: req.user._id,
      target: target.trim(),
      start_date: start_date ? new Date(start_date) : new Date(),
      status: status || 'Active',
      target_type: target_type || 'sessions',
      target_value: target_value ? Number(target_value) : 10,
      notes: notes ? notes.trim() : '',
    });

    res.status(201).json({
      success: true,
      message: 'Fitness goal created successfully.',
      goal,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single goal
// @route   GET /api/goals/:id
// @access  Private
const getGoalById = async (req, res, next) => {
  try {
    const goal = await Goal.findOne({
      _id: req.params.id,
      user_id: req.user._id,
    });

    if (!goal) {
      return res.status(404).json({
        success: false,
        message: 'Goal not found or does not belong to the user.',
      });
    }

    res.json({
      success: true,
      goal,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update goal
// @route   PUT /api/goals/:id
// @access  Private
const updateGoal = async (req, res, next) => {
  try {
    const { target, start_date, status, target_type, target_value, notes } = req.body;

    const goal = await Goal.findOne({
      _id: req.params.id,
      user_id: req.user._id,
    });

    if (!goal) {
      return res.status(404).json({
        success: false,
        message: 'Goal not found or does not belong to the user.',
      });
    }

    if (target) goal.target = target.trim();
    if (start_date) goal.start_date = new Date(start_date);
    if (status) goal.status = status;
    if (target_type) goal.target_type = target_type;
    if (target_value !== undefined) goal.target_value = Number(target_value);
    if (notes !== undefined) goal.notes = notes.trim();

    const updatedGoal = await goal.save();

    res.json({
      success: true,
      message: 'Goal updated successfully.',
      goal: updatedGoal,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update goal status (Active, Completed, Paused)
// @route   PATCH /api/goals/:id/status
// @access  Private
const updateGoalStatus = async (req, res, next) => {
  try {
    const { status } = req.body;

    if (!['Active', 'Completed', 'Paused'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Status must be one of: Active, Completed, Paused',
      });
    }

    const goal = await Goal.findOne({
      _id: req.params.id,
      user_id: req.user._id,
    });

    if (!goal) {
      return res.status(404).json({
        success: false,
        message: 'Goal not found or does not belong to the user.',
      });
    }

    goal.status = status;
    const updatedGoal = await goal.save();

    res.json({
      success: true,
      message: `Goal status updated to ${status}.`,
      goal: updatedGoal,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete goal
// @route   DELETE /api/goals/:id
// @access  Private
const deleteGoal = async (req, res, next) => {
  try {
    const goal = await Goal.findOneAndDelete({
      _id: req.params.id,
      user_id: req.user._id,
    });

    if (!goal) {
      return res.status(404).json({
        success: false,
        message: 'Goal not found or does not belong to the user.',
      });
    }

    res.json({
      success: true,
      message: 'Fitness goal deleted successfully.',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getGoals,
  createGoal,
  getGoalById,
  updateGoal,
  updateGoalStatus,
  deleteGoal,
};
