const mongoose = require('mongoose');

const workoutSchema = new mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User reference is required'],
      index: true,
    },
    exercise_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Exercise',
      required: [true, 'Exercise reference is required'],
      index: true,
    },
    duration: {
      type: Number,
      required: [true, 'Workout duration is required'],
      min: [1, 'Duration must be at least 1 minute'],
      max: [720, 'Duration cannot exceed 12 hours'],
    },
    date: {
      type: Date,
      required: [true, 'Workout date is required'],
      default: Date.now,
      index: true,
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [500, 'Notes cannot exceed 500 characters'],
      default: '',
    },
    sets: {
      type: Number,
      min: [0, 'Sets cannot be negative'],
      default: null,
    },
    repetitions: {
      type: Number,
      min: [0, 'Repetitions cannot be negative'],
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

workoutSchema.index({ user_id: 1, date: -1 });

module.exports = mongoose.model('Workout', workoutSchema);
