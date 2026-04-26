import Ajv, { JSONSchemaType } from 'ajv';
import { NewsPostCreateData, NewsPostUpdateData } from '../models/NewsPost';
import { ValidationError } from '../errors/ValidationError';

const ajv = new Ajv({ allErrors: true, strict: true });

const createSchema: JSONSchemaType<NewsPostCreateData> = {
  type: 'object',
  properties: {
    header: { type: 'string', maxLength: 50 },
    text: { type: 'string', maxLength: 256 },
    genre: { type: 'string', enum: ['Politic', 'Business', 'Sport', 'Other'] },
    isPrivate: { type: 'boolean' },
  },
  required: ['header', 'text', 'genre', 'isPrivate'],
  additionalProperties: false,
};

const updateSchema: JSONSchemaType<NewsPostUpdateData> = {
  type: 'object',
  properties: {
    header: { type: 'string', maxLength: 50, nullable: true },
    text: { type: 'string', maxLength: 256, nullable: true },
    genre: {
      type: 'string',
      enum: ['Politic', 'Business', 'Sport', 'Other'],
      nullable: true,
    },
    isPrivate: { type: 'boolean', nullable: true },
  },
  required: [],
  additionalProperties: false,
};

const validateCreate = ajv.compile(createSchema);
const validateUpdate = ajv.compile(updateSchema);

export function validateCreateNewspost(data: unknown): NewsPostCreateData {
  const valid = validateCreate(data);

  if (!valid) {
    throw new ValidationError('Invalid newspost create payload', validateCreate.errors);
  }

  return data;
}

export function validateUpdateNewspost(data: unknown): NewsPostUpdateData {
  const valid = validateUpdate(data);

  if (!valid) {
    throw new ValidationError('Invalid newspost update payload', validateUpdate.errors);
  }

  return data;
}