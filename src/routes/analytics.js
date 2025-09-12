const express = require('express');
const router = express.Router();
const { getFlaggedContent } = require('../services/flaggedContentStore');

/**
 * @route   GET /api/analytics/risk-summary
 * @desc    Get a summary of flagged content by risk category
 * @access  Private (for security officers)
 */
router.get('/risk-summary', (req, res) => {
  const allContent = getFlaggedContent();
  
  const summary = allContent.reduce((acc, item) => {
    acc[item.riskCategory] = (acc[item.riskCategory] || 0) + 1;
    return acc;
  }, {});

  // Ensure all categories are present in the summary
  const categories = ['Critical', 'High', 'Medium', 'Low'];
  categories.forEach(cat => {
    if (!summary[cat]) {
      summary[cat] = 0;
    }
  });

  res.json(summary);
});

module.exports = router;
