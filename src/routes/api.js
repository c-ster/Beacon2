const express = require('express');
const router = express.Router();
const { getFlaggedContent } = require('../services/flaggedContentStore');

// Sample security guidance from the PRD
const securityGuidance = {
  title: "Social Media Security Monitoring",
  text: "As part of comprehensive operational security measures, this command employs automated systems to monitor public social media activity from personnel assigned to cyber security roles. This monitoring is designed to identify potential OPSEC violations, classification spillage, and counterintelligence risks early to protect mission effectiveness and personnel safety. Monitoring results are used exclusively for security purposes and personnel protection. Personnel maintain editorial control over personal content while adhering to established security guidelines."
};

/**
 * @route   GET /api/briefing
 * @desc    Get the security briefing content
 * @access  Public
 */
router.get('/briefing', (req, res) => {
  res.json(securityGuidance);
});

/**
 * @route   GET /api/flagged-content
 * @desc    Get all content that has been flagged for review
 * @access  Private (for security officers)
 */
router.get('/flagged-content', async (req, res) => {
  try {
    const content = await getFlaggedContent();
    res.json(content);
  } catch (error) {
    console.error('Error fetching flagged content:', error);
    res.status(500).json({ message: 'Internal server error while fetching flagged content.' });
  }
});

module.exports = router;
