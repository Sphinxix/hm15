"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateRegisterUser = validateRegisterUser;
exports.validateLoginUser = validateLoginUser;
const ajv_1 = __importDefault(require("ajv"));
const ajv_formats_1 = __importDefault(require("ajv-formats"));
const ValidationError_1 = require("../errors/ValidationError");
const ajv = new ajv_1.default({ allErrors: true });
(0, ajv_formats_1.default)(ajv);
const registerSchema = {
    type: 'object',
    properties: {
        email: { type: 'string', format: 'email' },
        password: { type: 'string', minLength: 1 },
        confirmPassword: { type: 'string', minLength: 1 },
    },
    required: ['email', 'password', 'confirmPassword'],
    additionalProperties: false,
};
const loginSchema = {
    type: 'object',
    properties: {
        email: { type: 'string', format: 'email' },
        password: { type: 'string', minLength: 1 },
    },
    required: ['email', 'password'],
    additionalProperties: false,
};
const validateRegister = ajv.compile(registerSchema);
const validateLogin = ajv.compile(loginSchema);
function validateRegisterUser(data) {
    const valid = validateRegister(data);
    if (!valid) {
        throw new ValidationError_1.ValidationError('Invalid register payload', validateRegister.errors);
    }
    if (data.password !== data.confirmPassword) {
        throw new ValidationError_1.ValidationError('Passwords do not match');
    }
    return data;
}
function validateLoginUser(data) {
    const valid = validateLogin(data);
    if (!valid) {
        throw new ValidationError_1.ValidationError('Invalid login payload', validateLogin.errors);
    }
    return data;
}
