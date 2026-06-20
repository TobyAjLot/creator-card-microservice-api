const { throwAppError, ERROR_CODE } = require('@app-core/errors');
const { CreatorCardMessages } = require('@app/messages');
const hasAlphanumericContent = require('../utils/has-alphanumeric-content');

module.exports = function validateCardRequiredFields(data) {
  if (!hasAlphanumericContent(data.title, 3)) {
    throwAppError(CreatorCardMessages.INVALID_TITLE, ERROR_CODE.INVLDDATA);
  }

  if (!hasAlphanumericContent(data.creator_reference)) {
    throwAppError(CreatorCardMessages.CREATOR_REF_REQUIRED, ERROR_CODE.INVLDDATA);
  }
};
