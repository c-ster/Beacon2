const express = require('express');
const router = express.Router();
const { getFlaggedContentForUser } = require('../services/flaggedContentStore');

/**
 * @route   GET /api/personnel/my-content/:username
 * @desc    Get flagged content for a specific user
 * @access  Private (for the specific user)
 */
router.get('/my-content/:username', async (req, res) => {
  try {
    const { username } = req.params;
    const userContent = await getFlaggedContentForUser(username);

    // In a real system, we'd have proper authentication to ensure users only see their own content.
    // As per PRD, personnel have a limited view (e.g., no military context)
    const limitedViewContent = userContent.map(({ military_context, ...rest }) => rest);

    res.json(limitedViewContent);
  } catch (error) {
    console.error(`Error fetching content for user ${req.params.username}:`, error);
    res.status(500).json({ message: 'Internal server error while fetching user content.' });
  }
});

module.exports = router;
