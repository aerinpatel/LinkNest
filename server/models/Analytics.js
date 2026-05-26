const mongoose = require('mongoose');

const analyticsSchema = new mongoose.Schema(
  {
    link: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Link',
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    referrer: {
      type: String,
      default: 'direct',
    },
    userAgent: {
      type: String,
      default: '',
    },
    country: {
      type: String,
      default: 'unknown',
    },
    device: {
      type: String,
      enum: ['desktop', 'mobile', 'tablet', 'unknown'],
      default: 'unknown',
    },
    browser: {
      type: String,
      default: 'unknown',
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for analytics queries
analyticsSchema.index({ user: 1, createdAt: -1 });
analyticsSchema.index({ link: 1, createdAt: -1 });

module.exports = mongoose.model('Analytics', analyticsSchema);
