import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

import { AuthSession } from '../types/auth';

const authSessionStorageKey = 'gts_candidate_auth_session_v1';
const authPreferencesStorageKey = 'gts_candidate_auth_preferences_v1';

export type AuthSessionPreferences = {
  rememberMe: boolean;
  biometricEnabled: boolean;
};

const defaultAuthSessionPreferences: AuthSessionPreferences = {
  rememberMe: false,
  biometricEnabled: false,
};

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

export async function getStoredAuthSessionPreferences(): Promise<AuthSessionPreferences> {
  try {
    const rawValue = canUseLocalStorage()
      ? window.localStorage.getItem(authPreferencesStorageKey)
      : await SecureStore.getItemAsync(authPreferencesStorageKey);

    if (!rawValue) {
      return defaultAuthSessionPreferences;
    }

    const parsed = JSON.parse(rawValue) as Partial<AuthSessionPreferences>;

    return {
      rememberMe: parsed.rememberMe === true,
      biometricEnabled: parsed.biometricEnabled === true,
    };
  } catch {
    return defaultAuthSessionPreferences;
  }
}

export async function persistAuthSessionPreferences(preferences: AuthSessionPreferences) {
  const serializedPreferences = JSON.stringify(preferences);

  if (canUseLocalStorage()) {
    window.localStorage.setItem(authPreferencesStorageKey, serializedPreferences);
    return;
  }

  await SecureStore.setItemAsync(authPreferencesStorageKey, serializedPreferences);
}

export async function persistAuthSession(session: AuthSession, preferences: AuthSessionPreferences) {
  await persistAuthSessionPreferences(preferences);

  if (!preferences.rememberMe) {
    await clearStoredAuthSession();
    return;
  }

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

export async function clearStoredAuthSessionPreferences() {
  if (canUseLocalStorage()) {
    window.localStorage.removeItem(authPreferencesStorageKey);
    return;
  }

  await SecureStore.deleteItemAsync(authPreferencesStorageKey);
}