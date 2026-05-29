export const ENDPOINT = {
  "sign-up": "/api/auth/register",
  "sign-in": "/api/auth/login",
} as const;

export const ERROR_STATUS = {
  "sign-up": 409,
  "sign-in": 401,
} as const;

export const ERROR_MESSAGE = {
  "sign-up": "Email already registered",
  "sign-in": "Invalid credentials",
} as const;
