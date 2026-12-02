const Exercise = require('../models/Exercise');
const Goal = require('../models/Goal');
const Workout = require('../models/Workout');

// @desc    Get rule-based exercise suggestions based on preferences and goals
// @route   GET /api/recommendations
// @access  Private
const getRecommendations = async (req, res, next) => {
  try {
    const user = req.user;
    const userFitnessLevel = user.profile?.fitness_level || 'Beginner';
    const preferredCats = user.profile?.preferred_categories || ['Cardio', 'Strength'];

    // 1. Fetch active goals to understand current targets
    const activeGoals = await Goal.find({ user_id: user._id, status: 'Active' });

    // 2. Fetch past workouts to see which categories user has trained least or most
    const recentWorkouts = await Workout.find({ user_id: user._id })
      .populate('exercise_id', 'category')
      .sort({ date: -1 })
      .limit(10);

    const loggedCategories = recentWorkouts.map((w) => w.exercise_id?.category).filter(Boolean);

    // Rule 1: Goal-aligned exercises
    let targetCategory = preferredCats[0] || 'Cardio';
    let rationale = `Selected based on your preferred fitness interest in ${targetCategory} and current experience level (${userFitnessLevel}).`;

    if (activeGoals.length > 0) {
      const goalText = activeGoals[0].target.toLowerCase();
      if (goalText.includes('run') || goalText.includes('cardio') || goalText.includes('walk') || goalText.includes('stamina')) {
        targetCategory = 'Cardio';
        rationale = `Aligned with your active goal: "${activeGoals[0].target}".`;
      } else if (goalText.includes('push') || goalText.includes('strength') || goalText.includes('muscle') || goalText.includes('lift')) {
        targetCategory = 'Strength';
        rationale = `Suggested to support strength progression for: "${activeGoals[0].target}".`;
      } else if (goalText.includes('core') || goalText.includes('plank') || goalText.includes('abs')) {
        targetCategory = 'Core';
        rationale = `Targeting core stability aligned with your goal: "${activeGoals[0].target}".`;
      } else if (goalText.includes('stretch') || goalText.includes('flex') || goalText.includes('yoga')) {
        targetCategory = 'Flexibility';
        rationale = `Supports recovery and mobility for: "${activeGoals[0].target}".`;
      }
    }

    // Query primary recommendations matching target category and user level
    let primaryRecs = await Exercise.find({
      category: targetCategory,
      difficulty: { $in: [userFitnessLevel, 'Beginner'] },
    }).limit(3);

    // If less than 3, grab other exercises in the category
    if (primaryRecs.length < 3) {
      const more = await Exercise.find({ category: targetCategory }).limit(3);
      primaryRecs = more;
    }

    // Rule 2: Balance recommendation (find category with lowest logs)
    const allCategories = ['Cardio', 'Strength', 'Flexibility', 'Core'];
    const balanceCat = allCategories.find((c) => !loggedCategories.includes(c)) || 'Flexibility';
    const balanceRecs = await Exercise.find({
      category: balanceCat,
      difficulty: 'Beginner',
    }).limit(2);

    const recommendations = [
      ...primaryRecs.map((e) => ({
        exercise: e,
        reason: rationale,
        badge: 'Goal-Aligned',
      })),
      ...balanceRecs.map((e) => ({
        exercise: e,
        reason: `Promotes balanced physical routine by incorporating gentle ${balanceCat.toLowerCase()} work.`,
        badge: 'Routine Balance',
      })),
    ];

    res.json({
      success: true,
      message: 'Exercise suggestions generated based on preferences and active goals.',
      disclaimer:
        'FitTrack provides general activity organization suggestions only. It is not medical or clinical advice. Listen to your body, proceed at your own pace, and rest whenever necessary.',
      recommendations,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getRecommendations,
};
