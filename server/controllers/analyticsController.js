const Workout = require('../models/Workout');
const Goal = require('../models/Goal');
const Progress = require('../models/Progress');

// @desc    Get dashboard metrics and charts data
// @route   GET /api/dashboard
// @access  Private
const getDashboardData = async (req, res, next) => {
  try {
    const userId = req.user._id;

    // 1. Core Summary Metrics
    const workouts = await Workout.find({ user_id: userId })
      .populate('exercise_id', 'name category difficulty muscle_group')
      .sort({ date: -1 });

    const totalWorkouts = workouts.length;
    const totalDuration = workouts.reduce((sum, w) => sum + (w.duration || 0), 0);

    const goals = await Goal.find({ user_id: userId });
    const activeGoals = goals.filter((g) => g.status === 'Active');
    const completedGoals = goals.filter((g) => g.status === 'Completed');
    const pausedGoals = goals.filter((g) => g.status === 'Paused');

    // 2. Weekly Activity (last 7 days by day name)
    const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const now = new Date();
    const weeklyData = [];

    for (let i = 6; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      const dayStart = new Date(d.setHours(0, 0, 0, 0));
      const dayEnd = new Date(d.setHours(23, 59, 59, 999));

      const dayWorkouts = workouts.filter((w) => {
        const wDate = new Date(w.date);
        return wDate >= dayStart && wDate <= dayEnd;
      });

      const dayMinutes = dayWorkouts.reduce((sum, w) => sum + w.duration, 0);
      weeklyData.push({
        day: daysOfWeek[dayStart.getDay()],
        date: dayStart.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        minutes: dayMinutes,
        sessions: dayWorkouts.length,
      });
    }

    // 3. Exercise Category Distribution
    const categoryTotals = {
      Cardio: 0,
      Strength: 0,
      Flexibility: 0,
      Core: 0,
    };

    workouts.forEach((w) => {
      if (w.exercise_id && w.exercise_id.category) {
        const cat = w.exercise_id.category;
        if (categoryTotals[cat] !== undefined) {
          categoryTotals[cat] += w.duration;
        }
      }
    });

    const categoryDistribution = Object.keys(categoryTotals).map((name) => ({
      name,
      value: categoryTotals[name],
    }));

    // 4. Monthly Trend (last 4 weeks)
    const monthlyTrend = [];
    for (let w = 3; w >= 0; w--) {
      const start = new Date(now.getTime() - (w + 1) * 7 * 24 * 60 * 60 * 1000);
      const end = new Date(now.getTime() - w * 7 * 24 * 60 * 60 * 1000);
      const weekWorkouts = workouts.filter((item) => {
        const itemDate = new Date(item.date);
        return itemDate >= start && itemDate <= end;
      });

      monthlyTrend.push({
        week: `Week ${4 - w}`,
        minutes: weekWorkouts.reduce((s, it) => s + it.duration, 0),
        sessions: weekWorkouts.length,
      });
    }

    // 5. Recent Workouts (top 5)
    const recentWorkouts = workouts.slice(0, 5);

    res.json({
      success: true,
      data: {
        summary: {
          totalWorkouts,
          totalDuration,
          activeGoalsCount: activeGoals.length,
          completedGoalsCount: completedGoals.length,
          pausedGoalsCount: pausedGoals.length,
        },
        weeklyActivity: weeklyData,
        categoryDistribution,
        monthlyTrend,
        recentWorkouts,
        activeGoals: activeGoals.slice(0, 4),
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get progress metrics & milestones
// @route   GET /api/progress
// @access  Private
const getProgressData = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { timeframe } = req.query; // '7days', '30days', 'all'

    let startDate = null;
    const now = new Date();

    if (timeframe === '7days') {
      startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    } else if (timeframe === '30days') {
      startDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    }

    const filter = { user_id: userId };
    if (startDate) {
      filter.date = { $gte: startDate };
    }

    const workouts = await Workout.find(filter)
      .populate('exercise_id', 'name category difficulty')
      .sort({ date: 1 });

    const totalMinutes = workouts.reduce((sum, w) => sum + w.duration, 0);
    const totalSessions = workouts.length;
    const averageDuration = totalSessions > 0 ? Math.round(totalDuration / totalSessions) : 0;

    const progressLogs = await Progress.find({ user_id: userId }).sort({ recorded_date: -1 });

    res.json({
      success: true,
      data: {
        timeframe: timeframe || 'all',
        totalSessions,
        totalMinutes,
        averageDuration,
        workoutsCount: workouts.length,
        progressLogs,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDashboardData,
  getProgressData,
};
