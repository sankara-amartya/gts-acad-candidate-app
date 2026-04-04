import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

import { AuthSession } from '../types/auth';

const authSessionStorageKey = 'gts_candidate_auth_session_v1';

function canUseLocalStorage() {
  return Platform.OS === 'web' && typeof window !== 'undefined' && 'localStorage' in window;
}

export async function getStoredAuthSession() {
  try {
    const rawValue = canUseLocalStorage()
      ? window.localStorage.getItem(authSessionStorageKey)
      : await SecureStore.getItemAsync(authSessionStorageKey);

    if (!rawValue) {
      return null;
    }

    return JSON.parse(rawValue) as AuthSession;
  } catch {
    return null;
  }
}

export async function persistAuthSession(session: AuthSession) {
  const serializedSession = JSON.stringify(session);

  if (canUseLocalStorage()) {
    window.localStorage.setItem(authSessionStorageKey, serializedSession);
    return;
  }

  await SecureStore.setItemAsync(authSessionStorageKey, serializedSession);
}

export async function clearStoredAuthSession() {
  if (canUseLocalStorage()) {
    window.localStorage.removeItem(authSessionStorageKey);
    return;
  }

  await SecureStore.deleteItemAsync(authSessionStorageKey);
}