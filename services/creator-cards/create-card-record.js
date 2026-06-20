const CreatorCard = require('@app/repository/creator-card');

module.exports = function createCardRecord({ data, slug, cardId, now }) {
  return CreatorCard.create({
    _id: cardId,
    title: data.title,
    description: data.description || '',
    slug,
    creator_reference: data.creator_reference,
    links: data.links || [],
    service_rates: data.service_rates || null,
    status: data.status,
    access_type: data.access_type || 'public',
    access_code: data.access_code || null,
    created: now,
    updated: now,
    deleted: null,
  });
};
