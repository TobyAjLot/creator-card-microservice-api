const CHAR_CODES = require('./constants');

/**
 * Evaluates whether a string contains a minimum threshold of alphanumeric characters
 * and guarantees that at least one of those characters is an alphabet letter.
 *
 * @param {string} str - The target text string to evaluate.
 * @param {number} [minAlphanumericLength=1] - The minimum total number of alphanumeric
 * characters required to pass validation.
 * @returns {boolean} True if the alphanumeric count meets or exceeds `minAlphanumericLength`
 * AND the string contains at least one letter; otherwise, false.
 */
module.exports = function hasAlphanumericContent(str, minAlphanumericLength = 1) {
  if (!str) return false;

  let count = 0;
  let hasLetter = false;

  for (let i = 0; i < str.length; i++) {
    const code = str.charCodeAt(i);

    const isDigit = code >= CHAR_CODES.ZERO && code <= CHAR_CODES.NINE;
    const isUpperCase = code >= CHAR_CODES.A_UPPER && code <= CHAR_CODES.Z_UPPER;
    const isLowerCase = code >= CHAR_CODES.A_LOWER && code <= CHAR_CODES.Z_LOWER;
    const isLetter = isUpperCase || isLowerCase;

    if (isDigit || isLetter) count++;
    if (isLetter) hasLetter = true;
  }

  return hasLetter && count >= minAlphanumericLength;
};
