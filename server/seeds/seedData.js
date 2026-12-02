const exercisesData = [
  // Cardio (7 exercises)
  {
    name: 'Brisk Walking',
    category: 'Cardio',
    difficulty: 'Beginner',
    muscle_group: 'Full Body / Lower Body',
    description: 'Low-impact cardiovascular exercise that boosts circulation and daily stamina without joint strain.',
    safety_information: 'Wear supportive walking shoes and maintain an upright, relaxed posture.',
    default_duration: 30,
  },
  {
    name: 'Outdoor Running',
    category: 'Cardio',
    difficulty: 'Intermediate',
    muscle_group: 'Legs / Cardiovascular System',
    description: 'Sustained aerobic running to enhance cardiovascular endurance, lung capacity, and mental focus.',
    safety_information: 'Warm up ankles and calves; maintain a steady cadence to avoid overstriding.',
    default_duration: 25,
  },
  {
    name: 'Cycling (Stationary / Road)',
    category: 'Cardio',
    difficulty: 'Beginner',
    muscle_group: 'Quadriceps / Hamstrings / Calves',
    description: 'Smooth pedaling action that promotes aerobic stamina and lower-body joint mobility.',
    safety_information: 'Adjust saddle height so your knee has a slight bend at the bottom of the pedal stroke.',
    default_duration: 35,
  },
  {
    name: 'Jumping Jacks',
    category: 'Cardio',
    difficulty: 'Beginner',
    muscle_group: 'Full Body / Calves',
    description: 'Classic calisthenic drill that elevates heart rate rapidly and improves coordination.',
    safety_information: 'Land softly on the balls of your feet with knees slightly unlocked.',
    default_duration: 15,
  },
  {
    name: 'Jump Rope',
    category: 'Cardio',
    difficulty: 'Intermediate',
    muscle_group: 'Calves / Forearms / Shoulders',
    description: 'Rhythmic skipping that builds foot speed, agility, and cardiovascular efficiency.',
    safety_information: 'Keep elbows tucked into your ribs and turn the rope from your wrists.',
    default_duration: 20,
  },
  {
    name: 'High Knees',
    category: 'Cardio',
    difficulty: 'Intermediate',
    muscle_group: 'Hip Flexors / Quads / Core',
    description: 'Dynamic in-place running bringing knees to hip height to spike cardiovascular intensity.',
    safety_information: 'Stay on the balls of your feet and pump your arms rhythmically.',
    default_duration: 15,
  },
  {
    name: 'Burpees',
    category: 'Cardio',
    difficulty: 'Advanced',
    muscle_group: 'Full Body / Chest / Legs',
    description: 'High-intensity compound movement combining squat, plank, push-up, and jump.',
    safety_information: 'Step back into plank rather than jumping if you experience lower back fatigue.',
    default_duration: 15,
  },

  // Strength (7 exercises)
  {
    name: 'Standard Push-Ups',
    category: 'Strength',
    difficulty: 'Beginner',
    muscle_group: 'Chest / Triceps / Anterior Shoulders',
    description: 'Fundamental bodyweight pressing exercise developing upper-body push strength and core tension.',
    safety_information: 'Keep your neck neutral and do not let your hips sag toward the ground.',
    default_duration: 20,
  },
  {
    name: 'Bodyweight Squats',
    category: 'Strength',
    difficulty: 'Beginner',
    muscle_group: 'Quadriceps / Glutes / Hamstrings',
    description: 'Foundational lower-body pattern building leg power and functional hip mobility.',
    safety_information: 'Keep heels grounded and track knees in line with your middle toes.',
    default_duration: 20,
  },
  {
    name: 'Dumbbell Bicep Curls',
    category: 'Strength',
    difficulty: 'Beginner',
    muscle_group: 'Biceps / Forearms',
    description: 'Targeted arm exercise to develop bicep peak strength and elbow joint stability.',
    safety_information: 'Avoid swinging your torso; isolate movement to forearm flexion.',
    default_duration: 15,
  },
  {
    name: 'Walking Lunges',
    category: 'Strength',
    difficulty: 'Intermediate',
    muscle_group: 'Glutes / Quads / Hamstrings',
    description: 'Unilateral leg strength drill developing balance, hip stability, and deceleration control.',
    safety_information: 'Step forward smoothly; do not slam your rear knee into the floor.',
    default_duration: 20,
  },
  {
    name: 'Dumbbell Shoulder Press',
    category: 'Strength',
    difficulty: 'Intermediate',
    muscle_group: 'Deltoids / Triceps',
    description: 'Overhead pressing exercise enhancing vertical pushing power and shoulder posture.',
    safety_information: 'Engage your core to avoid hyperextending your lumbar spine while pressing overhead.',
    default_duration: 20,
  },
  {
    name: 'Barbell Deadlifts',
    category: 'Strength',
    difficulty: 'Advanced',
    muscle_group: 'Posterior Chain / Lower Back / Glutes',
    description: 'Compound hip-hinge movement that builds maximum whole-body pulling strength.',
    safety_information: 'Keep the bar close to your shins and maintain a flat, braced spine throughout.',
    default_duration: 30,
  },
  {
    name: 'Pull-Ups / Chin-Ups',
    category: 'Strength',
    difficulty: 'Advanced',
    muscle_group: 'Latissimus Dorsi / Biceps / Upper Back',
    description: 'Vertical pulling bodyweight exercise for comprehensive back and grip development.',
    safety_information: 'Initiate the pull by retracting your shoulder blades before bending elbows.',
    default_duration: 15,
  },

  // Flexibility & Mobility (7 exercises)
  {
    name: 'Child’s Pose',
    category: 'Flexibility',
    difficulty: 'Beginner',
    muscle_group: 'Lower Back / Hips / Spine',
    description: 'Restorative yoga posture that gently elongates the spine and relaxes the nervous system.',
    safety_information: 'Widen knees comfortably and rest forehead on a cushion if neck feels tense.',
    default_duration: 10,
  },
  {
    name: 'Cat-Cow Spinal Stretch',
    category: 'Flexibility',
    difficulty: 'Beginner',
    muscle_group: 'Spine / Abdominals / Neck',
    description: 'Fluid wave movement between spinal extension and flexion to improve vertebral mobility.',
    safety_information: 'Sync movements gently with breathing; avoid forcing range of motion.',
    default_duration: 10,
  },
  {
    name: 'Standing Hamstring Stretch',
    category: 'Flexibility',
    difficulty: 'Beginner',
    muscle_group: 'Hamstrings / Calves',
    description: 'Gentle standing stretch relieving stiffness behind the thighs after long sitting or running.',
    safety_information: 'Hinge from your hips with a soft knee; avoid rounding upper shoulders excessively.',
    default_duration: 10,
  },
  {
    name: 'Downward-Facing Dog',
    category: 'Flexibility',
    difficulty: 'Intermediate',
    muscle_group: 'Hamstrings / Calves / Shoulders',
    description: 'Inversion stretch promoting length across the entire posterior chain while strengthening arms.',
    safety_information: 'Bend knees slightly if hamstrings feel tight to protect the lumbar spine.',
    default_duration: 15,
  },
  {
    name: 'Cobra Pose',
    category: 'Flexibility',
    difficulty: 'Beginner',
    muscle_group: 'Abdominals / Chest / Lower Back',
    description: 'Gentle backbend that counters prolonged hunched sitting posture and opens the chest.',
    safety_information: 'Keep shoulders away from ears and engage glutes lightly.',
    default_duration: 10,
  },
  {
    name: 'Pigeon Hip Opener',
    category: 'Flexibility',
    difficulty: 'Intermediate',
    muscle_group: 'Glutes / Piriformis / Hip Rotators',
    description: 'Deep hip stretching posture relieving tension in the outer glutes and deep hip stabilizers.',
    safety_information: 'Square hips forward; place a folded towel under the sitting hip for support.',
    default_duration: 15,
  },
  {
    name: 'Standing Quad Stretch',
    category: 'Flexibility',
    difficulty: 'Beginner',
    muscle_group: 'Quadriceps / Hip Flexors',
    description: 'Single-leg balance stretch relaxing the anterior thigh muscles after cardio sessions.',
    safety_information: 'Hold a wall for balance; keep knees aligned and do not arch your lower back.',
    default_duration: 10,
  },

  // Core (7 exercises)
  {
    name: 'Forearm Plank',
    category: 'Core',
    difficulty: 'Beginner',
    muscle_group: 'Transverse Abdominis / Rectus Abdominis',
    description: 'Static isometric hold that strengthens deep core musculature and pelvic stability.',
    safety_information: 'Tuck pelvis slightly and avoid letting hips sag or pike high into the air.',
    default_duration: 15,
  },
  {
    name: 'Bicycle Crunches',
    category: 'Core',
    difficulty: 'Intermediate',
    muscle_group: 'Obliques / Rectus Abdominis',
    description: 'Rotational abdominal movement targeting the obliques through alternating elbow-to-knee contact.',
    safety_information: 'Rotate from the ribcage, not by pulling on your neck with your hands.',
    default_duration: 15,
  },
  {
    name: 'Mountain Climbers',
    category: 'Core',
    difficulty: 'Intermediate',
    muscle_group: 'Core / Hip Flexors / Shoulders',
    description: 'Dynamic push-up position drill driving knees forward while maintaining rigid torso posture.',
    safety_information: 'Keep hands directly below shoulders and hips level with shoulders.',
    default_duration: 15,
  },
  {
    name: 'Glute Bridge Hold',
    category: 'Core',
    difficulty: 'Beginner',
    muscle_group: 'Glutes / Lower Back / Hamstrings',
    description: 'Supine hip extension building endurance in the posterior chain and pelvic stability.',
    safety_information: 'Squeeze glutes at the top without over-arching your lower back.',
    default_duration: 15,
  },
  {
    name: 'Side Plank',
    category: 'Core',
    difficulty: 'Intermediate',
    muscle_group: 'Obliques / Quadratus Lumborum',
    description: 'Lateral isometric hold building side abdominal stability and shoulder girdle endurance.',
    safety_information: 'Stack ankles or stagger feet; keep body in one straight diagonal line.',
    default_duration: 15,
  },
  {
    name: 'Russian Twists',
    category: 'Core',
    difficulty: 'Intermediate',
    muscle_group: 'Obliques / Transverse Abdominis',
    description: 'Seated V-sit rotational movement challenging lateral abdominal control and hip flexors.',
    safety_information: 'Keep spine elongated; do not twist with a rounded, collapsed lower back.',
    default_duration: 15,
  },
  {
    name: 'Hanging Leg Raises',
    category: 'Core',
    difficulty: 'Advanced',
    muscle_group: 'Lower Abs / Hip Flexors / Grip',
    description: 'Suspended abdominal movement lifting legs toward the bar with strict control.',
    safety_information: 'Avoid swinging momentum; curl pelvis up deliberately using lower abdominals.',
    default_duration: 15,
  },
];

const Exercise = require('../models/Exercise');
const User = require('../models/User');
const Goal = require('../models/Goal');
const Workout = require('../models/Workout');
const Progress = require('../models/Progress');
const bcrypt = require('bcryptjs');

const seedExercisesOnly = async () => {
  for (const ex of exercisesData) {
    await Exercise.findOneAndUpdate(
      { name: ex.name },
      { $set: ex },
      { upsert: true, new: true }
    );
  }
  console.log(`Seeded / verified ${exercisesData.length} exercises in Exercise library.`);
};

const seedFullDatabase = async () => {
  console.log('--- Starting Complete FitTrack Database Seed ---');

  // 1. Seed Exercises
  await seedExercisesOnly();
  const allExercises = await Exercise.find({});

  // 2. Demonstration User Account (fictional demonstration account)
  const demoEmail = 'demo.fittrack@example.com';
  let demoUser = await User.findOne({ email: demoEmail });

  if (!demoUser) {
    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash('DemoPass123!', salt);

    demoUser = await User.create({
      name: 'Simran Demo',
      email: demoEmail,
      password_hash,
      profile: {
        age: 22,
        height: 165,
        weight: 60,
        fitness_level: 'Intermediate',
        preferred_categories: ['Cardio', 'Strength', 'Core'],
        fitness_goals_overview: 'Maintain healthy lifestyle and track daily workout consistency.',
      },
    });
    console.log(`Demo user created: ${demoEmail} (Password: DemoPass123!)`);
  } else {
    console.log(`Demo user already exists: ${demoEmail}`);
  }

  // 3. Seed Goals for Demo User
  const existingGoalsCount = await Goal.countDocuments({ user_id: demoUser._id });
  if (existingGoalsCount === 0) {
    await Goal.create([
      {
        user_id: demoUser._id,
        target: 'Complete 12 cardio sessions this month',
        start_date: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
        status: 'Active',
        target_type: 'sessions',
        target_value: 12,
        notes: 'Mix of outdoor running and stationary cycling.',
      },
      {
        user_id: demoUser._id,
        target: 'Accumulate 300 minutes of activity',
        start_date: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000),
        status: 'Active',
        target_type: 'duration_minutes',
        target_value: 300,
        notes: 'Steady progression without overtraining.',
      },
      {
        user_id: demoUser._id,
        target: 'Daily morning mobility routine',
        start_date: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
        status: 'Completed',
        target_type: 'habit',
        target_value: 20,
        notes: 'Successfully achieved 20 consecutive days of mobility practice.',
      },
      {
        user_id: demoUser._id,
        target: 'Intermediate push-up challenge',
        start_date: new Date(Date.now() - 40 * 24 * 60 * 60 * 1000),
        status: 'Paused',
        target_type: 'general',
        target_value: 15,
        notes: 'Paused temporarily to focus on cardio recovery.',
      },
    ]);
    console.log('Sample fitness goals created for demo user.');
  }

  // 4. Seed Workout History for Demo User
  const existingWorkouts = await Workout.countDocuments({ user_id: demoUser._id });
  if (existingWorkouts === 0 && allExercises.length > 0) {
    const findEx = (name) => allExercises.find((e) => e.name === name) || allExercises[0];

    const sampleWorkouts = [
      {
        exercise_id: findEx('Outdoor Running')._id,
        duration: 30,
        date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
        notes: 'Pleasant evening run around community park.',
      },
      {
        exercise_id: findEx('Standard Push-Ups')._id,
        duration: 20,
        date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        notes: '3 sets of 12 reps, good form maintained.',
        sets: 3,
        repetitions: 12,
      },
      {
        exercise_id: findEx('Forearm Plank')._id,
        duration: 15,
        date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
        notes: 'Core hold intervals (45s each).',
      },
      {
        exercise_id: findEx('Cycling (Stationary / Road)')._id,
        duration: 40,
        date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
        notes: 'Steady cadence stationary session.',
      },
      {
        exercise_id: findEx('Bodyweight Squats')._id,
        duration: 25,
        date: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
        notes: 'Lower body session focusing on hip depth.',
        sets: 4,
        repetitions: 15,
      },
      {
        exercise_id: findEx('Child’s Pose')._id,
        duration: 15,
        date: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
        notes: 'Sunday relaxation and spinal mobility.',
      },
      {
        exercise_id: findEx('Brisk Walking')._id,
        duration: 35,
        date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
        notes: 'Morning active recovery walk.',
      },
      {
        exercise_id: findEx('Bicycle Crunches')._id,
        duration: 20,
        date: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000),
        notes: 'Abdominal circuit.',
      },
    ];

    for (const w of sampleWorkouts) {
      await Workout.create({
        user_id: demoUser._id,
        ...w,
      });
    }
    console.log(`Created ${sampleWorkouts.length} sample workout logs for demo user.`);
  }

  // 5. Seed / Update Progress for Demo User
  const workouts = await Workout.find({ user_id: demoUser._id });
  const totalMins = workouts.reduce((s, w) => s + w.duration, 0);

  await Progress.findOneAndUpdate(
    { user_id: demoUser._id, metric: 'Sessions Count' },
    { value: workouts.length, recorded_date: new Date() },
    { upsert: true }
  );

  await Progress.findOneAndUpdate(
    { user_id: demoUser._id, metric: 'Total Minutes' },
    { value: totalMins, recorded_date: new Date() },
    { upsert: true }
  );

  console.log('--- Database Seeding Complete ---');
};

module.exports = {
  exercisesData,
  seedExercisesOnly,
  seedFullDatabase,
};

if (require.main === module) {
  require('dotenv').config();
  const { connectDB, disconnectDB } = require('../config/db');

  (async () => {
    try {
      await connectDB();
      await seedFullDatabase();
      await disconnectDB();
      console.log('Seeder process completed cleanly.');
      process.exit(0);
    } catch (err) {
      console.error('Seeder execution error:', err);
      process.exit(1);
    }
  })();
}
