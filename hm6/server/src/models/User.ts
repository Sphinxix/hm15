export type UserCreateData = {
  email: string;
  password: string;
};

export type UserRegisterData = {
  email: string;
  password: string;
  confirmPassword: string;
};

export type UserLoginData = {
  email: string;
  password: string;
};