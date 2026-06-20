const { ModelSchema, SchemaTypes, DatabaseModel } = require('@app-core/mongoose');

const modelName = 'creatorCards';

/**
 * @typedef {Object} CreatorCardSchema
 * @property {String} _id - ULID identifier
 * @property {String} title
 * @property {String} [description]
 * @property {String} slug
 * @property {String} creator_reference
 * @property {Array<{title: String, url: String}>} [links]
 * @property {Object} [service_rates]
 * @property {String} service_rates.currency
 * @property {Array<{name: String, description: String, amount: Number}>} service_rates.rates
 * @property {String} status
 * @property {String} access_type
 * @property {String} [access_code]
 * @property {Number} created
 * @property {Number} updated
 * @property {Number|null} deleted
 */

const schemaConfig = {
  _id: { type: SchemaTypes.ULID },
  title: { type: SchemaTypes.String },
  description: { type: SchemaTypes.String },
  slug: { type: SchemaTypes.String, unique: true, index: true },
  creator_reference: { type: SchemaTypes.String, index: true },
  links: {
    type: [
      {
        title: { type: SchemaTypes.String },
        url: { type: SchemaTypes.String },
      },
    ],
    _id: false,
  },
  service_rates: {
    currency: { type: SchemaTypes.String },
    rates: {
      type: [
        {
          name: { type: SchemaTypes.String },
          description: { type: SchemaTypes.String },
          amount: { type: SchemaTypes.Number },
        },
      ],
      _id: false,
    },
  },
  status: { type: SchemaTypes.String },
  access_type: { type: SchemaTypes.String },
  access_code: { type: SchemaTypes.String },
  created: { type: SchemaTypes.Number },
  updated: { type: SchemaTypes.Number },
  deleted: { type: SchemaTypes.Number, default: null },
};

const modelSchema = new ModelSchema(schemaConfig, { collection: modelName });

module.exports = DatabaseModel.model(modelName, modelSchema);
