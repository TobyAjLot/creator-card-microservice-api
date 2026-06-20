const { throwAppError, ERROR_CODE } = require('@app-core/errors');
const { CreatorCardMessages } = require('@app/messages');

module.exports = function validateCardAccessCode(data) {
  if (data.access_type === 'private' && !data.access_code) {
    throwAppError(CreatorCardMessages.ACCESS_CODE_REQUIRED, ERROR_CODE.CC_ACCESS_CODE_REQUIRED);
  }

  if ((data.access_type === 'public' || !data.access_type) && data.access_code) {
    throwAppError(CreatorCardMessages.ACCESS_CODE_FORBIDDEN, ERROR_CODE.CC_ACCESS_CODE_FORBIDDEN);
  }

  if (data.access_code) {
    const code = data.access_code;
    const isExactlySixChars = code.length === 6;
    const isAlphanumeric = [...code].every((char) => {
      const c = char.charCodeAt(0);
      return (
        (c >= 65 && c <= 90) || // A-Z
        (c >= 97 && c <= 122) || // a-z
        (c >= 48 && c <= 57) // 0-9
      );
    });

    if (!isExactlySixChars || !isAlphanumeric) {
      throwAppError(CreatorCardMessages.ACCESS_CODE_INVALID, ERROR_CODE.INVLDDATA);
    }
  }
};
