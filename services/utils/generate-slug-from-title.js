/**
 * Converts a title into a URL-safe lowercase slug.
 * @param {string} title - The card title to convert into a slug
 * @returns {string} The fully cleaned slug
 */
module.exports = function generateSlugFromTitle(title) {
  if (!title || typeof title !== 'string') return '';

  const lowercaseSource = title.toLowerCase().trim();
  const allowedChars = 'abcdefghijklmnopqrstuvwxyz0123456789-_';
  let cleaned = '';
  let lastWasDash = false;

  for (let i = 0; i < lowercaseSource.length; i++) {
    const char = lowercaseSource[i];

    if (char === ' ' || char === '-') {
      if (!lastWasDash) {
        cleaned += '-';
        lastWasDash = true;
      }
    } else if (allowedChars.includes(char)) {
      cleaned += char;
      lastWasDash = false;
    }
  }

  // Trim leading and trailing dashes
  let start = 0;
  let end = cleaned.length - 1;
  while (start <= end && cleaned[start] === '-') start++;
  while (end >= start && cleaned[end] === '-') end--;

  return cleaned.slice(start, end + 1);
};
