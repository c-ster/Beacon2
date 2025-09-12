const { query } = require('./db');

/**
 * Adds a new item to the flagged content database.
 * @param {object} item The content item to add.
 */
const addFlaggedContent = async (item) => {
  const { platform, author, content, riskCategory, aiConfidence, reason, militaryContext } = item;
  const sql = `
    INSERT INTO flagged_content(platform, author, content, risk_category, ai_confidence, reason, military_context)
    VALUES($1, $2, $3, $4, $5, $6, $7)
    RETURNING *;
  `;
  const params = [platform, author, content, riskCategory, aiConfidence, reason, militaryContext];
  
  try {
    const result = await query(sql, params);
    return result.rows[0];
  } catch (err) {
    console.error('Error adding flagged content to database:', err);
  }
};

/**
 * Retrieves all flagged content from the database.
 * @returns {array} A list of all flagged content items.
 */
const getFlaggedContent = async () => {
  const sql = 'SELECT * FROM flagged_content ORDER BY timestamp DESC LIMIT 50;';
  try {
    const result = await query(sql);
    return result.rows;
  } catch (err) {
    console.error('Error getting flagged content from database:', err);
    return [];
  }
};

/**
 * Retrieves all flagged content for a specific user.
 * @param {string} username The username to retrieve content for.
 * @returns {array} A list of flagged content items for the user.
 */
const getFlaggedContentForUser = async (username) => {
  const sql = 'SELECT * FROM flagged_content WHERE author = $1 ORDER BY timestamp DESC LIMIT 50;';
  try {
    const result = await query(sql, [username]);
    return result.rows;
  } catch (err) {
    console.error(`Error getting flagged content for user ${username}:`, err);
    return [];
  }
};

module.exports = { addFlaggedContent, getFlaggedContent, getFlaggedContentForUser };
