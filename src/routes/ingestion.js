const express = require('express');
const router = express.Router();
const { analyzeContent } = require('../services/aiAnalysisService');
const { addFlaggedContent } = require('../services/flaggedContentStore');

/**
 * @route   POST /api/ingest/twitter
 * @desc    Placeholder for Twitter content ingestion
 * @access  Private
 */
router.post('/twitter', (req, res) => {
  const { user, content } = req.body;
  console.log('Received Twitter ingestion request:', req.body);

  if (content) {
    const analysis = analyzeContent(content, 'Twitter');
    console.log('AI Analysis Result:', analysis);

    if (['Critical', 'High', 'Medium'].includes(analysis.riskCategory)) {
      // Trigger console alert for high-risk content
      if (['Critical', 'High'].includes(analysis.riskCategory)) {
        console.log(`
        #################################################
        #  ALERT: ${analysis.riskCategory.toUpperCase()} RISK CONTENT DETECTED!  #
        #################################################
        `);
      }
      addFlaggedContent({
        platform: 'Twitter',
        author: user || 'Unknown User',
        content,
        ...analysis,
        timestamp: new Date().toISOString()
      });
    }
  }

  res.status(202).json({ message: 'Twitter ingestion request received. Processing...' });
});

/**
 * @route   POST /api/ingest/linkedin
 * @desc    Placeholder for LinkedIn content ingestion
 * @access  Private
 */
router.post('/linkedin', (req, res) => {
  const { user, content } = req.body;
  console.log('Received LinkedIn ingestion request:', req.body);

  if (content) {
    const analysis = analyzeContent(content, 'LinkedIn');
    console.log('AI Analysis Result:', analysis);

    if (['Critical', 'High', 'Medium'].includes(analysis.riskCategory)) {
      // Trigger console alert for high-risk content
      if (['Critical', 'High'].includes(analysis.riskCategory)) {
        console.log(`
        #################################################
        #  ALERT: ${analysis.riskCategory.toUpperCase()} RISK CONTENT DETECTED!  #
        #################################################
        `);
      }
      addFlaggedContent({
        platform: 'LinkedIn',
        author: user || 'Unknown User',
        content,
        ...analysis,
        timestamp: new Date().toISOString()
      });
    }
  }

  res.status(202).json({ message: 'LinkedIn ingestion request received. Processing...' });
});

/**
 * @route   POST /api/ingest/facebook
 * @desc    Placeholder for Facebook content ingestion
 * @access  Private
 */
router.post('/facebook', (req, res) => {
  const { user, content } = req.body;
  console.log('Received Facebook ingestion request:', req.body);

  if (content) {
    const analysis = analyzeContent(content, 'Facebook');
    console.log('AI Analysis Result:', analysis);

    if (['Critical', 'High', 'Medium'].includes(analysis.riskCategory)) {
      // Trigger console alert for high-risk content
      if (['Critical', 'High'].includes(analysis.riskCategory)) {
        console.log(`
        #################################################
        #  ALERT: ${analysis.riskCategory.toUpperCase()} RISK CONTENT DETECTED!  #
        #################################################
        `);
      }
      addFlaggedContent({
        platform: 'Facebook',
        author: user || 'Unknown User',
        content,
        ...analysis,
        timestamp: new Date().toISOString()
      });
    }
  }

  res.status(202).json({ message: 'Facebook ingestion request received. Processing...' });
});

/**
 * @route   POST /api/ingest/github
 * @desc    Placeholder for GitHub content ingestion
 * @access  Private
 */
router.post('/github', (req, res) => {
  const { user, content } = req.body;
  console.log('Received GitHub ingestion request:', req.body);

  if (content) {
    const analysis = analyzeContent(content, 'GitHub');
    console.log('AI Analysis Result:', analysis);

    if (['Critical', 'High', 'Medium'].includes(analysis.riskCategory)) {
      // Trigger console alert for high-risk content
      if (['Critical', 'High'].includes(analysis.riskCategory)) {
        console.log(`
        #################################################
        #  ALERT: ${analysis.riskCategory.toUpperCase()} RISK CONTENT DETECTED!  #
        #################################################
        `);
      }
      addFlaggedContent({
        platform: 'GitHub',
        author: user || 'Unknown User',
        content,
        ...analysis,
        timestamp: new Date().toISOString()
      });
    }
  }

  res.status(202).json({ message: 'GitHub ingestion request received. Processing...' });
});

/**
 * @route   POST /api/ingest/discord
 * @desc    Placeholder for Discord content ingestion
 * @access  Private
 */
router.post('/discord', (req, res) => {
  const { user, content } = req.body;
  console.log('Received Discord ingestion request:', req.body);

  if (content) {
    const analysis = analyzeContent(content, 'Discord');
    console.log('AI Analysis Result:', analysis);

    if (['Critical', 'High', 'Medium'].includes(analysis.riskCategory)) {
      // Trigger console alert for high-risk content
      if (['Critical', 'High'].includes(analysis.riskCategory)) {
        console.log(`
        #################################################
        #  ALERT: ${analysis.riskCategory.toUpperCase()} RISK CONTENT DETECTED!  #
        #################################################
        `);
      }
      addFlaggedContent({
        platform: 'Discord',
        author: user || 'Unknown User',
        content,
        ...analysis,
        timestamp: new Date().toISOString()
      });
    }
  }

  res.status(202).json({ message: 'Discord ingestion request received. Processing...' });
});

module.exports = router;
