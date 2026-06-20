const validator = require('@app-core/validator');
const { throwAppError, ERROR_CODE } = require('@app-core/errors');
const CreatorCardMessages = require('@app/messages/creator-cards');
const CreatorCard = require('@app/repository/creator-card');
const mapCardResponse = require('./map-card-response');

const spec = `root {
  creator_reference string<length:20>
}`;

const parsedSpec = validator.parse(spec);

async function deleteCard({ slug, serviceData }) {
  const validatedData = validator.validate(serviceData, parsedSpec);

  const card = await CreatorCard.findOne({
    query: {
      slug,
      deleted: null,
    },
  });

  if (!card || card.creator_reference !== validatedData.creator_reference) {
    throwAppError(CreatorCardMessages.CARD_NOT_FOUND, ERROR_CODE.CC_NOT_FOUND);
  }

  const deletionTimestamp = Date.now();

  await CreatorCard.updateOne({
    query: { slug },
    updateValues: {
      deleted: deletionTimestamp,
      updated: deletionTimestamp,
    },
  });

  return mapCardResponse({
    ...card,
    updated: deletionTimestamp,
    deleted: deletionTimestamp,
  });
}

module.exports = deleteCard;
