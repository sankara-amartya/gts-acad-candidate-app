export type AuthUser = {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  pathway?: string;
};

export type UserRole = 'Candidate' | 'Admin' | 'Mentor' | 'Support';

export type AuthSession = {
  user: AuthUser;
  accessToken?: string | null;
  authenticatedAt: string;
};

export type LoginCredentials = {
  email: string;
  password: string;
};

export type LoginOptions = {
  rememberMe: boolean;
  enableBiometricUnlock: boolean;
};

export type LoginField = keyof LoginCredentials;

export type LoginFieldErrors = Partial<Record<LoginField, string>>;

export type ApiSuccess<T> = {
  data: T;
};

export type ApiFailure = {
  error: string;
  details?: Record<string, string | string[]>;
};

export type LoginResponseData = {
  requiresTwoFactor: boolean;
  user?: AuthUser;
  maskedEmail?: string;
};

export type TwoFactorVerifyResponseData = {
  ok: boolean;
  user?: AuthUser;
};

export type TwoFactorResendResponseData = {
  maskedEmail?: string;
};

export type LoginResult =
  | {
      status: 'authenticated';
      session: AuthSession;
    }
  | {
      status: 'two-factor-required';
      maskedEmail: string;
    };

export type AuthStatus = 'loading' | 'authenticated' | 'unauthenticated' | 'two-factor' | 'biometric-locked';