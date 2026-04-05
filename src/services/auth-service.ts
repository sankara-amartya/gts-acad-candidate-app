import { AUTH_2FA_RESEND_PATH, AUTH_2FA_VERIFY_PATH, AUTH_LOGIN_PATH, AUTH_LOGOUT_PATH, AUTH_PASSWORD_RESET_REQUEST_PATH, USE_MOCK_AUTH } from '../constants/config';
import { getApiErrorMessage, requestApiJson } from '../lib/api-client';
import {
  ApiFailure,
  ApiSuccess,
  AuthSession,
  AuthUser,
  LoginCredentials,
  LoginFieldErrors,
  LoginResponseData,
  LoginResult,
  TwoFactorResendResponseData,
  TwoFactorVerifyResponseData,
} from '../types/auth';

type AuthErrorKind = 'validation' | 'api' | 'network' | 'unsupported';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SEEDED_MOCK_EMAIL = 'amartyasankardas@gmai.com';
const SEEDED_MOCK_PASSWORD = 'dev-password';

export class AuthServiceError extends Error {
  readonly kind: AuthErrorKind;
  readonly fieldErrors?: LoginFieldErrors;

  constructor(message: string, kind: AuthErrorKind, fieldErrors?: LoginFieldErrors) {
    super(message);
    this.name = 'AuthServiceError';
    this.kind = kind;
    this.fieldErrors = fieldErrors;
  }
}

export function validateLoginCredentials(credentials: LoginCredentials): LoginFieldErrors {
  const errors: LoginFieldErrors = {};
  const email = credentials.email.trim();
  const password = credentials.password.trim();

  if (!email) {
    errors.email = 'Email is required.';
  } else if (!emailPattern.test(email)) {
    errors.email = 'Valid email is required.';
  }

  if (!password) {
    errors.password = 'Password is required.';
  }

  return errors;
}

function hasValidationErrors(fieldErrors: LoginFieldErrors) {
  return Object.keys(fieldErrors).length > 0;
}

function toDisplayName(email: string) {
  const localPart = email.split('@')[0] ?? 'Candidate';
  const segments = localPart
    .split(/[._-]+/)
    .filter(Boolean)
    .map((segment) => segment.charAt(0).toUpperCase() + segment.slice(1));

  return segments.join(' ') || 'Candidate';
}

function buildMockUser(email: string): AuthUser {
  return {
    id: 'candidate-demo-user',
    email,
    name: toDisplayName(email),
    role: 'Candidate',
    pathway: 'Germany Pathway',
  };
}

async function loginWithMock(credentials: LoginCredentials) {
  await new Promise((resolve) => setTimeout(resolve, 650));

  const normalizedEmail = credentials.email.trim().toLowerCase();

  if (normalizedEmail !== SEEDED_MOCK_EMAIL || credentials.password !== SEEDED_MOCK_PASSWORD) {
    throw new AuthServiceError('Invalid credentials. Use the seeded mock account to continue.', 'validation', {
      email: 'Use amartyasankardas@gmai.com',
      password: 'Use dev-password',
    });
  }

  return {
    user: buildMockUser(normalizedEmail),
    authenticatedAt: new Date().toISOString(),
    accessToken: null,
  } satisfies AuthSession;
}

function mapAuthSession(user: AuthUser): AuthSession {
  return {
    user: {
      ...user,
      pathway: user.pathway ?? 'Candidate Portal',
    },
    authenticatedAt: new Date().toISOString(),
    accessToken: null,
  };
}

export async function loginUser(credentials: LoginCredentials): Promise<LoginResult> {
  const normalizedCredentials = {
    email: credentials.email.trim().toLowerCase(),
    password: credentials.password,
  };
  const validationErrors = validateLoginCredentials(normalizedCredentials);

  if (hasValidationErrors(validationErrors)) {
    throw new AuthServiceError('Please correct the highlighted fields.', 'validation', validationErrors);
  }

  if (USE_MOCK_AUTH) {
    return {
      status: 'authenticated',
      session: await loginWithMock(normalizedCredentials),
    };
  }

  let response: Response;
  let payload: ApiSuccess<LoginResponseData> | ApiFailure | null;

  try {
    ({ response, payload } = await requestApiJson<LoginResponseData>(AUTH_LOGIN_PATH, {
      method: 'POST',
      body: normalizedCredentials,
    }));
  } catch {
    throw new AuthServiceError('Network error. Check your connection and try again.', 'network');
  }

  if (!response.ok) {
    throw new AuthServiceError(getApiErrorMessage(payload as ApiFailure | null, 'Unable to sign in right now. Please try again.'), 'api');
  }

  const data = (payload as ApiSuccess<LoginResponseData> | null)?.data;

  if (data?.requiresTwoFactor) {
    return {
      status: 'two-factor-required',
      maskedEmail: data.maskedEmail ?? 'your registered email',
    };
  }

  if (!data?.user) {
    throw new AuthServiceError('Login succeeded but the user payload was missing.', 'api');
  }

  return {
    status: 'authenticated',
    session: mapAuthSession(data.user),
  };
}

export async function verifyTwoFactorCode(code: string): Promise<AuthSession> {
  const normalizedCode = code.trim();

  if (normalizedCode.length !== 6) {
    throw new AuthServiceError('Verification code must be 6 digits.', 'validation');
  }

  let response: Response;
  let payload: ApiSuccess<TwoFactorVerifyResponseData> | ApiFailure | null;

  try {
    ({ response, payload } = await requestApiJson<TwoFactorVerifyResponseData>(AUTH_2FA_VERIFY_PATH, {
      method: 'POST',
      body: { code: normalizedCode },
    }));
  } catch {
    throw new AuthServiceError('Network error. Check your connection and try again.', 'network');
  }

  if (!response.ok) {
    throw new AuthServiceError(getApiErrorMessage(payload as ApiFailure | null, 'Unable to verify your code right now. Please try again.'), 'api');
  }

  const user = (payload as ApiSuccess<TwoFactorVerifyResponseData> | null)?.data?.user;

  if (!user) {
    throw new AuthServiceError('Verification succeeded but user data was missing.', 'api');
  }

  return mapAuthSession(user);
}

export async function resendTwoFactorCode(): Promise<string | undefined> {
  let response: Response;
  let payload: ApiSuccess<TwoFactorResendResponseData> | ApiFailure | null;

  try {
    ({ response, payload } = await requestApiJson<TwoFactorResendResponseData>(AUTH_2FA_RESEND_PATH, {
      method: 'POST',
    }));
  } catch {
    throw new AuthServiceError('Network error. Check your connection and try again.', 'network');
  }

  if (!response.ok) {
    throw new AuthServiceError(getApiErrorMessage(payload as ApiFailure | null, 'Unable to resend code right now. Please try again.'), 'api');
  }

  return (payload as ApiSuccess<TwoFactorResendResponseData> | null)?.data?.maskedEmail;
}

export async function logoutUser() {
  if (USE_MOCK_AUTH) {
    return;
  }

  try {
    await requestApiJson<never>(AUTH_LOGOUT_PATH, {
      method: 'POST',
    });
  } catch {
    return;
  }
}

function validateEmailAddress(email: string) {
  const normalizedEmail = email.trim().toLowerCase();

  if (!normalizedEmail) {
    throw new AuthServiceError('Email is required to reset your password.', 'validation', {
      email: 'Email is required.',
    });
  }

  if (!emailPattern.test(normalizedEmail)) {
    throw new AuthServiceError('Enter a valid email address.', 'validation', {
      email: 'Valid email is required.',
    });
  }

  return normalizedEmail;
}

export async function requestPasswordReset(email: string) {
  const normalizedEmail = validateEmailAddress(email);

  if (USE_MOCK_AUTH) {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return;
  }

  let response: Response;
  let payload: ApiSuccess<never> | ApiFailure | null;

  try {
    ({ response, payload } = await requestApiJson<never>(AUTH_PASSWORD_RESET_REQUEST_PATH, {
      method: 'POST',
      body: {
        email: normalizedEmail,
      },
    }));
  } catch {
    throw new AuthServiceError('Network error. Unable to request password reset.', 'network');
  }

  if (!response.ok) {
    throw new AuthServiceError(
      getApiErrorMessage(payload as ApiFailure | null, 'Unable to request password reset right now. Please try again.'),
      'api'
    );
  }
}