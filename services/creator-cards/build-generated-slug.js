const generateAlphanumeric = require('../utils/generate-alphanumeric');

module.exports = function buildGeneratedSlug(baseSlug) {
  return `${baseSlug}-${generateAlphanumeric(6)}`;
};
