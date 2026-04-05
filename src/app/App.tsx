import { SafeAreaProvider } from 'react-native-safe-area-context';

import { CANDIDATE_ALLOWED_ROLES } from '../constants/config';
import { LoginScreen } from '../features/auth/components/LoginScreen';
import { AccessDeniedScreen } from '../features/auth/components/AccessDeniedScreen';
import { AuthLoadingScreen } from '../features/auth/components/AuthLoadingScreen';
import { PortalApp } from '../features/portal/PortalApp';
import { AuthProvider, useAuth } from '../lib/auth-context';

function AppGate() {
  const { signOut, status, user } = useAuth();

  const normalizedRole = user?.role.trim().toLowerCase() ?? '';
  const isAllowedRole = CANDIDATE_ALLOWED_ROLES.some((role) => role.trim().toLowerCase() === normalizedRole);

  if (status === 'loading') {
    return <AuthLoadingScreen />;
  }

  if (status === 'authenticated') {
    if (!isAllowedRole) {
      return <AccessDeniedScreen onSignOut={signOut} roleLabel={user?.role ?? 'Unknown'} />;
    }

    return <PortalApp />;
  }

  return <LoginScreen />;
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <AppGate />
      </AuthProvider>
    </SafeAreaProvider>
  );
}
