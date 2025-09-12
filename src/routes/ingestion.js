const express = require('express');
const router = express.Router();
const { analyzeContent } = require('../services/aiAnalysisService');
const { addFlaggedContent } = require('../services/flaggedContentStore');
const websocketService = require('../services/websocketService');

// Helper function to process ingestion
const processIngestion = async (platform, req, res) => {
  try {
    const { user, content } = req.body;
    console.log(`Received ${platform} ingestion request:`, req.body);

    if (content) {
      const analysis = analyzeContent(content, platform);
      console.log('AI Analysis Result:', analysis);

      if (['Critical', 'High', 'Medium'].includes(analysis.riskCategory)) {
        if (['Critical', 'High'].includes(analysis.riskCategory)) {
          console.log(`
          #################################################
          #  ALERT: ${analysis.riskCategory.toUpperCase()} RISK CONTENT DETECTED!  #
          #################################################
          `);
        }
        const newContent = await addFlaggedContent({
          platform,
          author: user || 'Unknown User',
          content,
          ...analysis,
        });

        // Broadcast the new content to all connected clients
        if (newContent) {
          websocketService.broadcast({
            type: 'NEW_FLAGGED_CONTENT',
            payload: newContent,
          });
        }
      }
    }
    res.status(202).json({ message: `${platform} ingestion request received. Processing...` });
  } catch (error) {
    console.error(`Error processing ${platform} ingestion:`, error);
    res.status(500).json({ message: 'Internal server error during ingestion.' });
  }
};

router.post('/twitter', (req, res) => processIngestion('Twitter', req, res));
router.post('/linkedin', (req, res) => processIngestion('LinkedIn', req, res));
router.post('/facebook', (req, res) => processIngestion('Facebook', req, res));
router.post('/github', (req, res) => processIngestion('GitHub', req, res));
router.post('/discord', (req, res) => processIngestion('Discord', req, res));

module.exports = router;
