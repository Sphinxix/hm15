import Ajv, { JSONSchemaType } from 'ajv';
import addFormats from 'ajv-formats';
import { ValidationError } from '../errors/ValidationError';
import { UserLoginData, UserRegisterData } from '../models/User';

const ajv = new Ajv({ allErrors: true });
addFormats(ajv);

const registerSchema: JSONSchemaType<UserRegisterData> = {
  type: 'object',
  properties: {
    email: { type: 'string', format: 'email' },
    password: { type: 'string', minLength: 1 },
    confirmPassword: { type: 'string', minLength: 1 },
  },
  required: ['email', 'password', 'confirmPassword'],
  additionalProperties: false,
};

const loginSchema: JSONSchemaType<UserLoginData> = {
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

export function validateRegisterUser(data: unknown): UserRegisterData {
  const valid = validateRegister(data);

  if (!valid) {
    throw new ValidationError('Invalid register payload', validateRegister.errors);
  }

  if (data.password !== data.confirmPassword) {
    throw new ValidationError('Passwords do not match');
  }

  return data;
}

export function validateLoginUser(data: unknown): UserLoginData {
  const valid = validateLogin(data);

  if (!valid) {
    throw new ValidationError('Invalid login payload', validateLogin.errors);
  }

  return data;
}