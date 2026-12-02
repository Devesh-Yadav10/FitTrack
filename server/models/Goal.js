const mongoose = require('mongoose');

const goalSchema = new mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User reference is required'],
      index: true,
    },
    target: {
      type: String,
      required: [true, 'Target description is required'],
      trim: true,
    },
    start_date: {
      type: Date,
      required: [true, 'Start date is required'],
      default: Date.now,
    },
    status: {
      type: String,
      required: [true, 'Status is required'],
      enum: ['Active', 'Completed', 'Paused'],
      default: 'Active',
      index: true,
    },
    target_type: {
      type: String,
      enum: ['sessions', 'duration_minutes', 'habit', 'general'],
      default: 'sessions',
    },
    target_value: {
      type: Number,
      default: 10, // e.g., 10 workout sessions
    },
    notes: {
      type: String,
      trim: true,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Goal', goalSchema);
