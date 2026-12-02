const mongoose = require('mongoose');

const progressSchema = new mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User reference is required'],
      index: true,
    },
    metric: {
      type: String,
      required: [true, 'Metric name is required'],
      trim: true,
      enum: ['Weekly Minutes', 'Sessions Count', 'Total Minutes', 'Active Goals Count', 'Cardio Minutes', 'Strength Minutes'],
      default: 'Sessions Count',
    },
    value: {
      type: Number,
      required: [true, 'Metric value is required'],
      min: [0, 'Value cannot be negative'],
    },
    recorded_date: {
      type: Date,
      required: [true, 'Recorded date is required'],
      default: Date.now,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

progressSchema.index({ user_id: 1, recorded_date: -1 });

module.exports = mongoose.model('Progress', progressSchema);
