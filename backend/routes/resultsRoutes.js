const express = require('express');
const router = express.Router();
const { saveResult, getResults, getStatistics } = require('../controllers/resultsController');
const authenticate = require('../middleware/auth');

/**
 * POST /api/results
 * Save a new typing test result
 * Optional: Use authenticate middleware to require login
 */
router.post('/', saveResult); // Can add authenticate here if you want to require login

/**
 * GET /api/results
 * Get test results (optionally filtered by userId, difficulty, duration)
 * Query params: userId, difficulty, duration, limit
 */
router.get('/', getResults);

/**
 * GET /api/results/stats
 * Get statistics for all test results (optionally filtered by userId)
 */
router.get('/stats', getStatistics);

module.exports = router;

