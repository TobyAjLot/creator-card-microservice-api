const crypto = require('crypto');

/**
 * Generates a secure random alphanumeric string of a specified length.
 * @param {number} length
 * @returns {string}
 */
module.exports = function generateAlphanumeric(length = 6) {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  const randomBytes = crypto.randomBytes(length);

  return Array.from(randomBytes)
    .map((byte) => chars[byte % chars.length])
    .join('');
};
