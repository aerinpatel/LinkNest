const mongoose = require('mongoose');

const linkSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: [true, 'Please add a link title'],
      trim: true,
      maxlength: [100, 'Title cannot exceed 100 characters'],
    },
    url: {
      type: String,
      required: [true, 'Please add a URL'],
      trim: true,
    },
    icon: {
      type: String,
      default: 'link',
    },
    thumbnail: {
      type: String,
      default: '',
    },
    enabled: {
      type: Boolean,
      default: true,
    },
    order: {
      type: Number,
      default: 0,
    },
    clicks: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Index for efficient querying
linkSchema.index({ user: 1, order: 1 });

module.exports = mongoose.model('Link', linkSchema);
