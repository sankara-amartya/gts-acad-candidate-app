import { createContext, PropsWithChildren, useContext, useEffect, useState } from 'react';

import { clearStoredAuthSession, getStoredAuthSession, persistAuthSession } from './auth-session-storage';
import { loginUser, logoutUser, resendTwoFactorCode, verifyTwoFactorCode } from '../services/auth-service';
import { AuthSession, AuthStatus, LoginCredentials } from '../types/auth';

type AuthContextValue = {
  isAuthenticated: boolean;
  isLoading: boolean;
  isTwoFactorRequired: boolean;
  session: AuthSession | null;
  status: AuthStatus;
  twoFactorMaskedEmail: string | null;
  user: AuthSession['user'] | null;
  signIn: (credentials: LoginCredentials) => Promise<void>;
  verifyTwoFactor: (code: string) => Promise<void>;
  resendTwoFactor: () => Promise<void>;
  cancelTwoFactor: () => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: PropsWithChildren) {
  const [session, setSession] = useState<AuthSession | null>(null);
  const [status, setStatus] = useState<AuthStatus>('loading');
  const [twoFactorMaskedEmail, setTwoFactorMaskedEmail] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const restoreSession = async () => {
      const storedSession = await getStoredAuthSession();

      if (!isMounted) {
        return;
      }

      if (storedSession) {
        setSession(storedSession);
        setStatus('authenticated');
        setTwoFactorMaskedEmail(null);
        return;
      }

      setStatus('unauthenticated');
      setTwoFactorMaskedEmail(null);
    };

    void restoreSession();

    return () => {
      isMounted = false;
    };
  }, []);

  const signIn = async (credentials: LoginCredentials) => {
    const result = await loginUser(credentials);

    if (result.status === 'two-factor-required') {
      setStatus('two-factor');
      setTwoFactorMaskedEmail(result.maskedEmail);
      return;
    }

    await persistAuthSession(result.session);
    setSession(result.session);
    setTwoFactorMaskedEmail(null);
    setStatus('authenticated');
  };

  const verifyTwoFactor = async (code: string) => {
    const nextSession = await verifyTwoFactorCode(code);
    await persistAuthSession(nextSession);
    setSession(nextSession);
    setTwoFactorMaskedEmail(null);
    setStatus('authenticated');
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
      setTwoFactorMaskedEmail(null);
      setStatus('unauthenticated');
    }
  };

  const signOut = async () => {
    try {
      await logoutUser();
    } finally {
      await clearStoredAuthSession().catch(() => undefined);
      setSession(null);
      setTwoFactorMaskedEmail(null);
      setStatus('unauthenticated');
    }
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated: status === 'authenticated',
        isLoading: status === 'loading',
        isTwoFactorRequired: status === 'two-factor',
        session,
        status,
        twoFactorMaskedEmail,
        user: session?.user ?? null,
        signIn,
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