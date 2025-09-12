require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_DATABASE,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

/**
 * A function to query the database.
 * @param {string} text The SQL query text.
 * @param {array} params The parameters for the SQL query.
 * @returns {object} The result of the query.
 */
const query = (text, params) => pool.query(text, params);

module.exports = {
  query,
};
