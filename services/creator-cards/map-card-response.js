module.exports = function mapCardResponse(card, options = {}) {
  const response = {
    id: card._id || card.id,
    title: card.title,
    description: card.description,
    slug: card.slug,
    creator_reference: card.creator_reference,
    links: card.links,
    service_rates: card.service_rates,
    status: card.status,
    access_type: card.access_type,
    created: card.created,
    updated: card.updated,
    deleted: card.deleted,
  };

  if (!options.hideAccessCode) {
    response.access_code = card.access_code;
  }

  return response;
};
