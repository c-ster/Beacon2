// In-memory data store for flagged content

let flaggedContent = [];
let nextId = 1;

/**
 * Adds a new item to the flagged content store.
 * @param {object} item The content item to add.
 */
const addFlaggedContent = (item) => {
  const newItem = { ...item, id: nextId++ };
  flaggedContent.push(newItem);
  // Keep the list from growing indefinitely for this demo
  if (flaggedContent.length > 50) {
    flaggedContent.shift();
  }
};

/**
 * Retrieves all flagged content.
 * @returns {array} A list of all flagged content items.
 */
const getFlaggedContent = () => {
  // Return a copy to prevent direct mutation
  return [...flaggedContent].sort((a, b) => b.id - a.id); // Show newest first
};

module.exports = { addFlaggedContent, getFlaggedContent };
