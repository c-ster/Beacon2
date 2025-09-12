const express = require('express');
const router = express.Router();
const { getFlaggedContent } = require('../services/flaggedContentStore');

/**
 * @route   GET /api/personnel/my-content/:username
 * @desc    Get flagged content for a specific user
 * @access  Private (for the specific user)
 */
router.get('/my-content/:username', (req, res) => {
  const { username } = req.params;
  const allContent = getFlaggedContent();
  
  // In a real system, we'd have proper authentication to ensure users only see their own content.
  // Here, we filter by a username parameter for demonstration.
  const userContent = allContent.filter(item => item.author === username);

  // As per PRD, personnel have a limited view (e.g., no military context)
  const limitedViewContent = userContent.map(({ militaryContext, ...rest }) => rest);

  res.json(limitedViewContent);
});

module.exports = router;
