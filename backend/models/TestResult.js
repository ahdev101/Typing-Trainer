const mongoose = require('mongoose');

/**
 * TestResult Schema
 * Stores typing test results with all metrics
 */
const testResultSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null,
    required: false
  },
  difficulty: {
    type: String,
    required: true,
    enum: ['beginner', 'intermediate', 'advanced']
  },
  duration: {
    type: Number,
    required: true,
    enum: [30, 60, 120]
  },
  wpm: {
    type: Number,
    required: true,
    min: 0
  },
  accuracy: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  errors: {
    type: Number,
    required: true,
    min: 0
  },
  correctChars: {
    type: Number,
    required: true,
    min: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Index for efficient querying of recent results
testResultSchema.index({ createdAt: -1 });

// Create and export the model
const TestResult = mongoose.model('TestResult', testResultSchema);

module.exports = TestResult;

