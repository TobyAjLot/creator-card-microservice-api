const { throwAppError, ERROR_CODE } = require('@app-core/errors');
const { CreatorCardMessages } = require('@app/messages');

module.exports = function validateCardLinks(links = []) {
  let hasInvalidUrl = false;

  for (let i = 0; i < links.length; i++) {
    const { url } = links[i];
    const isHttp = url.startsWith('http://');
    const isHttps = url.startsWith('https://');

    if (!isHttp && !isHttps) {
      hasInvalidUrl = true;
      break;
    }
  }

  if (hasInvalidUrl) {
    throwAppError(CreatorCardMessages.LINK_URL_INVALID, ERROR_CODE.INVLDDATA);
  }
};
