// A tiny "app" for the workflows to run and test.
// It works out a reading-time estimate, something every blog needs.

/**
 * Estimate reading time for a piece of text.
 * @param {string} text
 * @param {number} wordsPerMinute  average adult reading speed ≈ 220
 * @returns {number} minutes, at least 1
 */
function readingTime(text, wordsPerMinute = 220) {
  // split(/\s+/) breaks on any whitespace; filter(Boolean) drops empty strings.
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / wordsPerMinute));
}

module.exports = { readingTime };

// `require.main === module` is true only when run directly (`node index.js`),
// not when the test file imports it.
if (require.main === module) {
  const sample = 'word '.repeat(900);
  console.log(`Node ${process.version} on ${process.platform}`);
  console.log(`A 900-word post takes about ${readingTime(sample)} min to read.`);
}
