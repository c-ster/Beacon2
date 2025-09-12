const request = require('supertest');
const express = require('express');
const apiRoutes = require('../src/routes/api');
const ingestionRoutes = require('../src/routes/ingestion');
const personnelRoutes = require('../src/routes/personnel');
const analyticsRoutes = require('../src/routes/analytics');

// Set up an express app for testing
const app = express();
app.use(express.json());
app.use('/api', apiRoutes);
app.use('/api/ingest', ingestionRoutes);
app.use('/api/personnel', personnelRoutes);
app.use('/api/analytics', analyticsRoutes);

describe('API Endpoints', () => {

  // Test the briefing endpoint
  it('GET /api/briefing should return the security briefing', async () => {
    const res = await request(app).get('/api/briefing');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('title', 'Social Media Security Monitoring');
  });

  // Test a content ingestion endpoint
  it('POST /api/ingest/twitter should process the request', async () => {
    const res = await request(app)
      .post('/api/ingest/twitter')
      .send({ user: 'testuser', content: 'This is a test tweet' });
    expect(res.statusCode).toEqual(202);
    expect(res.body).toHaveProperty('message', 'Twitter ingestion request received. Processing...');
  });

  // Test the flagged content endpoint
  it('GET /api/flagged-content should return flagged content', async () => {
    // First, ingest some high-risk content
    await request(app)
      .post('/api/ingest/twitter')
      .send({ user: 'testuser', content: 'This is a test about a deployment' });
    
    // Now, fetch the flagged content
    const res = await request(app).get('/api/flagged-content');
    expect(res.statusCode).toEqual(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
    expect(res.body[0]).toHaveProperty('riskCategory', 'High');
  });

  // Test the personnel content endpoint
  it('GET /api/personnel/my-content/:username should return content for a specific user', async () => {
    const res = await request(app).get('/api/personnel/my-content/testuser');
    expect(res.statusCode).toEqual(200);
    expect(Array.isArray(res.body)).toBe(true);
    // The user should not see the military context
    expect(res.body[0]).not.toHaveProperty('militaryContext');
  });

  // Test the analytics endpoint
  it('GET /api/analytics/risk-summary should return a risk summary', async () => {
    const res = await request(app).get('/api/analytics/risk-summary');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('High');
    expect(res.body.High).toBeGreaterThan(0);
  });
});
