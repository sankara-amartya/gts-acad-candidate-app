import { SafeAreaProvider } from 'react-native-safe-area-context';

import { LoginScreen } from '../features/auth/components/LoginScreen';
import { AuthLoadingScreen } from '../features/auth/components/AuthLoadingScreen';
import { PortalApp } from '../features/portal/PortalApp';
import { AuthProvider, useAuth } from '../lib/auth-context';

function AppGate() {
  const { status } = useAuth();

  if (status === 'loading') {
    return <AuthLoadingScreen />;
  }

  if (status === 'authenticated') {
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
