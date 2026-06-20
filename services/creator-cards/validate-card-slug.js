const { throwAppError, ERROR_CODE } = require('@app-core/errors');
const { CreatorCardMessages } = require('@app/messages');
const CHAR_CODES = require('../utils/constants');

module.exports = function validateCardSlug(slug) {
  if (
    slug &&
    ![...slug].every((char) => {
      const code = char.charCodeAt(0);
      return (
        (code >= CHAR_CODES.A_UPPER && code <= CHAR_CODES.Z_UPPER) ||
        (code >= CHAR_CODES.A_LOWER && code <= CHAR_CODES.Z_LOWER) ||
        (code >= CHAR_CODES.ZERO && code <= CHAR_CODES.NINE) ||
        code === CHAR_CODES.UNDERSCORE ||
        code === CHAR_CODES.HYPHEN
      );
    })
  ) {
    throwAppError(CreatorCardMessages.INVALID_SLUG, ERROR_CODE.INVLDDATA);
  }
};
