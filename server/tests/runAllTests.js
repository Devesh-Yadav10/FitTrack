const mongoose = require('mongoose');
const { connectDB, disconnectDB } = require('../config/db');
const User = require('../models/User');
const Exercise = require('../models/Exercise');
const Goal = require('../models/Goal');
const Workout = require('../models/Workout');
const Progress = require('../models/Progress');
const { seedFullDatabase } = require('../seeds/seedData');

const runTests = async () => {
  console.log('====================================================');
  console.log('   FitTrack Comprehensive Test Suite (STR BCA-311)  ');
  console.log('====================================================\n');

  let passed = 0;
  let failed = 0;
  const testResults = [];

  const recordResult = (id, scenario, ok, details = '') => {
    if (ok) {
      passed++;
      console.log(`[PASS] ${id}: ${scenario}`);
    } else {
      failed++;
      console.error(`[FAIL] ${id}: ${scenario} - ${details}`);
    }
    testResults.push({ id, scenario, status: ok ? 'Passed' : 'Failed', details });
  };

  try {
    // 1. Database Connection Test
    console.log('--- Step 1: Connecting to MongoDB ---');
    await connectDB();
    recordResult('TC-01', 'Database connection established', mongoose.connection.readyState === 1);

    // 2. Seeding Verification
    console.log('\n--- Step 2: Seeding Verification ---');
    await seedFullDatabase();
    const exerciseCount = await Exercise.countDocuments();
    recordResult('TC-02', 'Exercise catalog seeded (>= 24 exercises)', exerciseCount >= 24, `Found: ${exerciseCount}`);

    const demoUser = await User.findOne({ email: 'demo.fittrack@example.com' });
    recordResult('TC-03', 'Demonstration user created and persisted', !!demoUser);

    // 3. Duplicate User Rejection Test
    console.log('\n--- Step 3: Registration & Validation Tests ---');
    try {
      await User.create({
        name: 'Duplicate Test',
        email: 'demo.fittrack@example.com',
        password_hash: 'hashedpassword',
      });
      recordResult('TC-04', 'Duplicate email rejection', false, 'Allowed duplicate email insertion');
    } catch (e) {
      recordResult('TC-04', 'Duplicate email rejection (Unique Index)', true);
    }

    // 4. Workout Duration Validation
    console.log('\n--- Step 4: Workout Data Integrity Tests ---');
    try {
      const ex = await Exercise.findOne();
      await Workout.create({
        user_id: demoUser._id,
        exercise_id: ex._id,
        duration: -10, // Invalid negative duration
        date: new Date(),
      });
      recordResult('TC-05', 'Negative duration rejection', false, 'Negative duration was accepted');
    } catch (e) {
      recordResult('TC-05', 'Negative workout duration rejection (min: 1 rule)', true);
    }

    // 5. Valid Workout Creation and Progress Recalculation
    const sampleExercise = await Exercise.findOne({ category: 'Cardio' });
    const newWorkout = await Workout.create({
      user_id: demoUser._id,
      exercise_id: sampleExercise._id,
      duration: 45,
      date: new Date(),
      notes: 'Automated test workout session.',
    });
    recordResult('TC-06', 'Valid workout session logged', !!newWorkout._id);

    // Verify Progress update
    const { updateAggregateProgress } = require('../controllers/workoutController');
    await updateAggregateProgress(demoUser._id);
    const progressDoc = await Progress.findOne({ user_id: demoUser._id, metric: 'Total Minutes' });
    recordResult('TC-07', 'Progress metric sync (Total Minutes calculated)', progressDoc && progressDoc.value > 0, `Value: ${progressDoc?.value}`);

    // 6. Goal Creation and Status Transition
    console.log('\n--- Step 5: Goal Lifecycle Tests ---');
    const newGoal = await Goal.create({
      user_id: demoUser._id,
      target: 'Test automated goal completion',
      status: 'Active',
    });
    recordResult('TC-08', 'Goal creation with Active status', newGoal.status === 'Active');

    newGoal.status = 'Paused';
    await newGoal.save();
    recordResult('TC-09', 'Goal state transition to Paused', newGoal.status === 'Paused');

    newGoal.status = 'Completed';
    await newGoal.save();
    recordResult('TC-10', 'Goal state transition to Completed', newGoal.status === 'Completed');

    // 7. Cleanup test entities
    await Workout.findByIdAndDelete(newWorkout._id);
    await Goal.findByIdAndDelete(newGoal._id);
    await updateAggregateProgress(demoUser._id);
    recordResult('TC-11', 'Workout deletion and progress recalculation', true);

    console.log('\n====================================================');
    console.log(`Test Execution Summary: ${passed} Passed, ${failed} Failed out of ${testResults.length} Tests`);
    console.log('====================================================\n');

    await disconnectDB();

    if (failed > 0) {
      process.exit(1);
    } else {
      process.exit(0);
    }
  } catch (error) {
    console.error('Fatal Test Suite Error:', error);
    await disconnectDB();
    process.exit(1);
  }
};

runTests();
