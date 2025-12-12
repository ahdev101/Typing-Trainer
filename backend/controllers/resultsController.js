const TestResult = require('../models/TestResult');

/**
 * Save a new test result
 * POST /api/results
 */
const saveResult = async (req, res) => {
  try {
    // Get userId from authenticated user or from body (for guest users)
    const userId = req.userId || req.body.userId || null;
    
    // Validate required fields
    const { difficulty, duration, wpm, accuracy, errors, correctChars } = req.body;

    if (!difficulty || !duration || wpm === undefined || accuracy === undefined || 
        errors === undefined || correctChars === undefined) {
      return res.status(400).json({ 
        error: 'Missing required fields: difficulty, duration, wpm, accuracy, errors, correctChars' 
      });
    }

    // Validate difficulty
    if (!['beginner', 'intermediate', 'advanced'].includes(difficulty)) {
      return res.status(400).json({ error: 'Invalid difficulty level' });
    }

    // Validate duration
    if (![30, 60, 120].includes(duration)) {
      return res.status(400).json({ error: 'Invalid duration' });
    }

    // Validate numeric values
    if (typeof wpm !== 'number' || typeof accuracy !== 'number' || 
        typeof errors !== 'number' || typeof correctChars !== 'number') {
      return res.status(400).json({ error: 'Invalid data types for metrics' });
    }

    // Create new test result
    const testResult = new TestResult({
      userId: userId || null,
      difficulty,
      duration,
      wpm,
      accuracy,
      errors,
      correctChars
    });

    // Save to database
    const savedResult = await testResult.save();

    res.status(201).json({
      success: true,
      data: savedResult
    });
  } catch (error) {
    console.error('Error saving test result:', error);
    res.status(500).json({ 
      error: 'Failed to save test result',
      message: error.message 
    });
  }
};

/**
 * Get test results with filtering
 * GET /api/results?userId=optional&difficulty=optional&duration=optional&limit=optional
 */
const getResults = async (req, res) => {
  try {
    const { userId, difficulty, duration, limit = 10 } = req.query;
    
    // Build query
    const query = {};
    if (userId) query.userId = userId;
    if (difficulty) query.difficulty = difficulty;
    if (duration) query.duration = parseInt(duration);

    // Fetch results, sorted by creation date (newest first)
    const results = await TestResult.find(query)
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .select('-__v')
      .lean();

    res.status(200).json({
      success: true,
      count: results.length,
      data: results
    });
  } catch (error) {
    console.error('Error fetching test results:', error);
    res.status(500).json({ 
      error: 'Failed to fetch test results',
      message: error.message 
    });
  }
};

/**
 * Get statistics for all test results
 * GET /api/results/stats?userId=optional
 */
const getStatistics = async (req, res) => {
  try {
    // Build query - if user is authenticated, show only their statistics
    const query = {};
    if (req.userId) {
      query.userId = req.userId;
    } else if (req.query.userId) {
      query.userId = req.query.userId;
    }

    // Fetch all results for statistics
    const results = await TestResult.find(query).select('wpm accuracy errors correctChars createdAt').lean();

    if (results.length === 0) {
      return res.status(200).json({
        success: true,
        stats: {
          totalTests: 0,
          bestWpm: 0,
          averageWpm: 0,
          averageAccuracy: 0,
          totalErrors: 0,
          totalCorrectChars: 0
        }
      });
    }

    // Calculate statistics
    const wpmValues = results.map(r => r.wpm);
    const accuracyValues = results.map(r => r.accuracy);
    const bestWpm = Math.max(...wpmValues);
    const averageWpm = Math.round(wpmValues.reduce((a, b) => a + b, 0) / wpmValues.length);
    const averageAccuracy = Math.round(accuracyValues.reduce((a, b) => a + b, 0) / accuracyValues.length);
    const totalErrors = results.reduce((sum, r) => sum + r.errors, 0);
    const totalCorrectChars = results.reduce((sum, r) => sum + r.correctChars, 0);

    res.status(200).json({
      success: true,
      stats: {
        totalTests: results.length,
        bestWpm,
        averageWpm,
        averageAccuracy,
        totalErrors,
        totalCorrectChars
      }
    });
  } catch (error) {
    console.error('Error fetching statistics:', error);
    res.status(500).json({ 
      error: 'Failed to fetch statistics',
      message: error.message 
    });
  }
};

module.exports = {
  saveResult,
  getResults,
  getStatistics
};

