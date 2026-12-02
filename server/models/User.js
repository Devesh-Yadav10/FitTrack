const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide your full name'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters long'],
      maxlength: [60, 'Name cannot exceed 60 characters'],
    },
    email: {
      type: String,
      required: [true, 'Please provide a valid email address'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        'Please enter a valid email address',
      ],
    },
    password_hash: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [6, 'Password must be at least 6 characters long'],
    },
    profile: {
      age: {
        type: Number,
        min: [10, 'Age must be at least 10'],
        max: [120, 'Age must be realistic'],
        default: null,
      },
      height: {
        type: Number, // in cm
        min: [50, 'Height must be at least 50 cm'],
        max: [250, 'Height must be realistic'],
        default: null,
      },
      weight: {
        type: Number, // in kg
        min: [20, 'Weight must be at least 20 kg'],
        max: [300, 'Weight must be realistic'],
        default: null,
      },
      fitness_level: {
        type: String,
        enum: ['Beginner', 'Intermediate', 'Advanced'],
        default: 'Beginner',
      },
      preferred_categories: {
        type: [String],
        enum: ['Cardio', 'Strength', 'Flexibility', 'Core'],
        default: ['Cardio', 'Strength'],
      },
      fitness_goals_overview: {
        type: String,
        trim: true,
        default: 'Build general endurance and maintain daily active routine.',
      },
    },
  },
  {
    timestamps: true,
  }
);

userSchema.methods.toJSON = function () {
  const userObject = this.toObject();
  delete userObject.password_hash;
  return userObject;
};

module.exports = mongoose.model('User', userSchema);
