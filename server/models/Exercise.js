const mongoose = require('mongoose');

const exerciseSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Exercise name is required'],
      unique: true,
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: ['Cardio', 'Strength', 'Flexibility', 'Core'],
    },
    difficulty: {
      type: String,
      required: [true, 'Difficulty is required'],
      enum: ['Beginner', 'Intermediate', 'Advanced'],
    },
    description: {
      type: String,
      required: [true, 'Exercise description is required'],
      trim: true,
    },
    muscle_group: {
      type: String,
      required: [true, 'Primary muscle group is required'],
      trim: true,
    },
    safety_information: {
      type: String,
      default: 'Perform gentle warm-up before starting and discontinue if you feel acute discomfort.',
      trim: true,
    },
    default_duration: {
      type: Number, // suggested default minutes
      default: 20,
    },
  },
  {
    timestamps: true,
  }
);

exerciseSchema.index({ name: 'text', description: 'text', muscle_group: 'text' });

module.exports = mongoose.model('Exercise', exerciseSchema);
