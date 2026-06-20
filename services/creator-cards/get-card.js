const { throwAppError, ERROR_CODE } = require('@app-core/errors');
const CreatorCardMessages = require('@app/messages/creator-cards');
const CreatorCard = require('@app/repository/creator-card');
const mapCardResponse = require('./map-card-response');

async function getCard({ slug, accessCode }) {
  const card = await CreatorCard.findOne({
    query: {
      slug,
      deleted: null,
    },
  });

  if (!card) {
    throwAppError(CreatorCardMessages.CARD_NOT_FOUND, ERROR_CODE.CC_NOT_FOUND);
  }

  if (card.status === 'draft') {
    throwAppError(CreatorCardMessages.CARD_IS_DRAFT, ERROR_CODE.CC_DRAFT_STATUS);
  }

  if (card.access_type === 'private') {
    const trimmedCode = accessCode?.trim();

    if (!trimmedCode)
      throwAppError(
        CreatorCardMessages.ACCESS_FORBIDDEN_NO_CODE,
        ERROR_CODE.CC_PRIVATE_ACCESS_REQUIRED
      );

    if (card.access_code !== trimmedCode)
      throwAppError(
        CreatorCardMessages.ACCESS_FORBIDDEN_INVALID_CODE,
        ERROR_CODE.CC_INVALID_ACCESS_CODE
      );
  }

  return mapCardResponse(card, { hideAccessCode: true });
}

module.exports = getCard;
