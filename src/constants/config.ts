export const API_BASE_URL = (process.env.EXPO_PUBLIC_API_BASE_URL ?? '').trim().replace(/\/$/, '');

export const AUTH_LOGIN_PATH = '/api/auth/login';
export const AUTH_LOGOUT_PATH = '/api/auth/logout';
export const AUTH_PASSWORD_RESET_REQUEST_PATH = '/api/auth/password/reset/request';
export const AUTH_2FA_VERIFY_PATH = '/api/auth/2fa/verify';
export const AUTH_2FA_RESEND_PATH = '/api/auth/2fa/resend';
export const CANDIDATE_PROFILE_ME_PATH = '/api/candidate/profile/me';
export const USE_MOCK_AUTH = (process.env.EXPO_PUBLIC_USE_MOCK_AUTH ?? 'true').toLowerCase() !== 'false';
export const CANDIDATE_ALLOWED_ROLES: string[] = (process.env.EXPO_PUBLIC_ALLOWED_ROLES ?? 'Candidate')
	.split(',')
	.map((role: string) => role.trim())
	.filter(Boolean);