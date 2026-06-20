const { throwAppError, ERROR_CODE } = require('@app-core/errors');
const { CreatorCardMessages } = require('@app/messages');

module.exports = function validateCardServiceRates(serviceRates) {
  if (!serviceRates?.rates?.length) return;

  const hasInvalidAmount = serviceRates.rates.some((rate) => !Number.isInteger(rate.amount));

  if (hasInvalidAmount) {
    throwAppError(CreatorCardMessages.AMOUNT_INVALID, ERROR_CODE.INVLDDATA);
  }
};
