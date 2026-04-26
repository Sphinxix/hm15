"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateCreateNewspost = validateCreateNewspost;
exports.validateUpdateNewspost = validateUpdateNewspost;
const ajv_1 = __importDefault(require("ajv"));
const ValidationError_1 = require("../errors/ValidationError");
const ajv = new ajv_1.default({ allErrors: true, strict: true });
const createSchema = {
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
const updateSchema = {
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
function validateCreateNewspost(data) {
    const valid = validateCreate(data);
    if (!valid) {
        throw new ValidationError_1.ValidationError('Invalid newspost create payload', validateCreate.errors);
    }
    return data;
}
function validateUpdateNewspost(data) {
    const valid = validateUpdate(data);
    if (!valid) {
        throw new ValidationError_1.ValidationError('Invalid newspost update payload', validateUpdate.errors);
    }
    return data;
}
