import { createContext, PropsWithChildren, useContext, useEffect, useState } from 'react';
import * as LocalAuthentication from 'expo-local-authentication';

import {
  AuthSessionPreferences,
  clearStoredAuthSession,
  clearStoredAuthSessionPreferences,
  getStoredAuthSession,
  getStoredAuthSessionPreferences,
  persistAuthSession,
} from './auth-session-storage';
import { loginUser, logoutUser, resendTwoFactorCode, requestPasswordReset, verifyTwoFactorCode } from '../services/auth-service';
import { AuthSession, AuthStatus, LoginCredentials, LoginOptions } from '../types/auth';

type AuthContextValue = {
  canUseBiometricUnlock: boolean;
  hasBiometricSession: boolean;
  isAuthenticated: boolean;
  isLoading: boolean;
  isTwoFactorRequired: boolean;
  session: AuthSession | null;
  status: AuthStatus;
  twoFactorMaskedEmail: string | null;
  user: AuthSession['user'] | null;
  signIn: (credentials: LoginCredentials, options?: Partial<LoginOptions>) => Promise<void>;
  unlockWithBiometric: () => Promise<void>;
  requestPasswordReset: (email: string) => Promise<void>;
  verifyTwoFactor: (code: string) => Promise<void>;
  resendTwoFactor: () => Promise<void>;
  cancelTwoFactor: () => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const defaultLoginOptions: LoginOptions = {
  rememberMe: false,
  enableBiometricUnlock: false,
};

export function AuthProvider({ children }: PropsWithChildren) {
  const [session, setSession] = useState<AuthSession | null>(null);
  const [biometricSession, setBiometricSession] = useState<AuthSession | null>(null);
  const [canUseBiometricUnlock, setCanUseBiometricUnlock] = useState(false);
  const [preferences, setPreferences] = useState<AuthSessionPreferences>({
    rememberMe: false,
    biometricEnabled: false,
  });
  const [pendingLoginOptions, setPendingLoginOptions] = useState<LoginOptions | null>(null);
  const [status, setStatus] = useState<AuthStatus>('loading');
  const [twoFactorMaskedEmail, setTwoFactorMaskedEmail] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const restoreSession = async () => {
      const [storedSession, storedPreferences, hasHardware, isEnrolled] = await Promise.all([
        getStoredAuthSession(),
        getStoredAuthSessionPreferences(),
        LocalAuthentication.hasHardwareAsync().catch(() => false),
        LocalAuthentication.isEnrolledAsync().catch(() => false),
      ]);

      if (!isMounted) {
        return;
      }

      const biometricAvailable = hasHardware && isEnrolled;
      setCanUseBiometricUnlock(biometricAvailable);
      setPreferences(storedPreferences);

      if (storedSession) {
        if (storedPreferences.biometricEnabled && biometricAvailable) {
          setBiometricSession(storedSession);
          setSession(null);
          setStatus('biometric-locked');
          setTwoFactorMaskedEmail(null);
          return;
        }

        setBiometricSession(null);
        setSession(storedSession);
        setStatus('authenticated');
        setTwoFactorMaskedEmail(null);
        return;
      }

      setBiometricSession(null);
      setStatus('unauthenticated');
      setTwoFactorMaskedEmail(null);
    };

    void restoreSession();

    return () => {
      isMounted = false;
    };
  }, []);

  const signIn = async (credentials: LoginCredentials, options: Partial<LoginOptions> = {}) => {
    const resolvedOptions: LoginOptions = {
      ...defaultLoginOptions,
      ...options,
    };
    const result = await loginUser(credentials);

    if (result.status === 'two-factor-required') {
      setPendingLoginOptions(resolvedOptions);
      setStatus('two-factor');
      setTwoFactorMaskedEmail(result.maskedEmail);
      return;
    }

    const nextPreferences: AuthSessionPreferences = {
      rememberMe: resolvedOptions.rememberMe,
      biometricEnabled: resolvedOptions.rememberMe && resolvedOptions.enableBiometricUnlock && canUseBiometricUnlock,
    };

    await persistAuthSession(result.session, nextPreferences);
    setPendingLoginOptions(null);
    setPreferences(nextPreferences);
    setBiometricSession(null);
    setSession(result.session);
    setTwoFactorMaskedEmail(null);
    setStatus('authenticated');
  };

  const verifyTwoFactor = async (code: string) => {
    const nextSession = await verifyTwoFactorCode(code);
    const loginOptions = pendingLoginOptions ?? defaultLoginOptions;
    const nextPreferences: AuthSessionPreferences = {
      rememberMe: loginOptions.rememberMe,
      biometricEnabled: loginOptions.rememberMe && loginOptions.enableBiometricUnlock && canUseBiometricUnlock,
    };

    await persistAuthSession(nextSession, nextPreferences);
    setPendingLoginOptions(null);
    setPreferences(nextPreferences);
    setBiometricSession(null);
    setSession(nextSession);
    setTwoFactorMaskedEmail(null);
    setStatus('authenticated');
  };

  const unlockWithBiometric = async () => {
    if (!biometricSession) {
      return;
    }

    const result = await LocalAuthentication.authenticateAsync({
      promptMessage: 'Unlock Candidate App',
      fallbackLabel: 'Use device passcode',
      cancelLabel: 'Cancel',
    });

    if (!result.success) {
      throw new Error('Biometric authentication was not completed.');
    }

    setSession(biometricSession);
    setBiometricSession(null);
    setStatus('authenticated');
  };

  const handlePasswordResetRequest = async (email: string) => {
    await requestPasswordReset(email);
  };

  const resendTwoFactor = async () => {
    const maskedEmail = await resendTwoFactorCode();

    if (maskedEmail) {
      setTwoFactorMaskedEmail(maskedEmail);
    }
  };

  const cancelTwoFactor = async () => {
    try {
      await logoutUser();
    } finally {
      setPendingLoginOptions(null);
      setTwoFactorMaskedEmail(null);
      setStatus('unauthenticated');
    }
  };

  const signOut = async () => {
    try {
      await logoutUser();
    } finally {
      await clearStoredAuthSession().catch(() => undefined);
      await clearStoredAuthSessionPreferences().catch(() => undefined);
      setSession(null);
      setBiometricSession(null);
      setPendingLoginOptions(null);
      setPreferences({
        rememberMe: false,
        biometricEnabled: false,
      });
      setTwoFactorMaskedEmail(null);
      setStatus('unauthenticated');
    }
  };

  return (
    <AuthContext.Provider
      value={{
        canUseBiometricUnlock,
        hasBiometricSession: status === 'biometric-locked' && Boolean(biometricSession),
        isAuthenticated: status === 'authenticated',
        isLoading: status === 'loading',
        isTwoFactorRequired: status === 'two-factor',
        session,
        status,
        twoFactorMaskedEmail,
        user: session?.user ?? null,
        signIn,
        unlockWithBiometric,
        requestPasswordReset: handlePasswordResetRequest,
        verifyTwoFactor,
        resendTwoFactor,
        cancelTwoFactor,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider.');
  }

  return context;
}