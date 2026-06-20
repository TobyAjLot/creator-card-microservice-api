const { throwAppError, ERROR_CODE } = require('@app-core/errors');
const { CreatorCardMessages } = require('@app/messages');

module.exports = function validateCardSlug(slug) {
  if (
    slug &&
    ![...slug].every((char) => {
      const code = char.charCodeAt(0);
      return (
        (code >= 65 && code <= 90) || // A-Z
        (code >= 97 && code <= 122) || // a-z
        (code >= 48 && code <= 57) || // 0-9
        code === 95 || // _
        code === 45 // -
      );
    })
  ) {
    throwAppError(CreatorCardMessages.INVALID_SLUG, ERROR_CODE.INVLDDATA);
  }
};
