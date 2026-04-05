import { MaterialCommunityIcons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAuth } from '../../../lib/auth-context';
import { AuthServiceError } from '../../../services/auth-service';
import { LoginFieldErrors } from '../../../types/auth';
import { BrandLogo } from '../../portal/components/BrandLogo';

export function LoginScreen() {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const isDesktop = width >= 980;
  const {
    cancelTwoFactor,
    canUseBiometricUnlock,
    hasBiometricSession,
    isTwoFactorRequired,
    requestPasswordReset,
    resendTwoFactor,
    signIn,
    twoFactorMaskedEmail,
    unlockWithBiometric,
    verifyTwoFactor,
  } = useAuth();
  const passwordInputRef = useRef<TextInput>(null);
  const twoFactorInputRef = useRef<TextInput>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [twoFactorCode, setTwoFactorCode] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [enableBiometricUnlock, setEnableBiometricUnlock] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);
  const [formError, setFormError] = useState('');
  const [formNotice, setFormNotice] = useState('');
  const [fieldErrors, setFieldErrors] = useState<LoginFieldErrors>({});

  useEffect(() => {
    const showSubscription = Keyboard.addListener('keyboardDidShow', () => {
      setIsKeyboardVisible(true);
    });
    const hideSubscription = Keyboard.addListener('keyboardDidHide', () => {
      setIsKeyboardVisible(false);
    });

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);

  useEffect(() => {
    if (!isTwoFactorRequired) {
      setTwoFactorCode('');
      setIsResending(false);
      return;
    }

    setFieldErrors({});
  }, [isTwoFactorRequired]);

  const clearFieldError = (field: keyof LoginFieldErrors) => {
    setFieldErrors((currentErrors) => {
      if (!currentErrors[field]) {
        return currentErrors;
      }

      return {
        ...currentErrors,
        [field]: undefined,
      };
    });
  };

  const handleEmailChange = (value: string) => {
    setEmail(value);

    if (formError) {
      setFormError('');
    }

    if (formNotice) {
      setFormNotice('');
    }

    clearFieldError('email');
  };

  const handlePasswordChange = (value: string) => {
    setPassword(value);

    if (formError) {
      setFormError('');
    }

    if (formNotice) {
      setFormNotice('');
    }

    clearFieldError('password');
  };

  const handleSignIn = async () => {
    if (isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    setFormError('');
    setFormNotice('');
    setFieldErrors({});

    try {
      await signIn(
        { email, password },
        {
          rememberMe,
          enableBiometricUnlock,
        }
      );
    } catch (error) {
      if (error instanceof AuthServiceError) {
        setFormError(error.message);
        setFieldErrors(error.fieldErrors ?? {});
      } else {
        setFormError('Unable to sign in right now. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBiometricUnlock = async () => {
    if (isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    setFormError('');
    setFormNotice('');

    try {
      await unlockWithBiometric();
    } catch (error) {
      if (error instanceof Error) {
        setFormError(error.message);
      } else {
        setFormError('Unable to unlock with biometrics right now.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePasswordReset = async () => {
    if (isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    setFormError('');
    setFormNotice('');
    setFieldErrors({});

    try {
      await requestPasswordReset(email);
      setFormNotice('If an account exists with that email, password reset instructions have been sent.');
    } catch (error) {
      if (error instanceof AuthServiceError) {
        setFormError(error.message);
        setFieldErrors(error.fieldErrors ?? {});
      } else {
        setFormError('Unable to request a password reset right now. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVerifyTwoFactor = async () => {
    if (isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    setFormError('');

    try {
      await verifyTwoFactor(twoFactorCode);
    } catch (error) {
      if (error instanceof AuthServiceError) {
        setFormError(error.message);
      } else {
        setFormError('Unable to verify your code right now. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResendCode = async () => {
    if (isResending || isSubmitting) {
      return;
    }

    setIsResending(true);
    setFormError('');

    try {
      await resendTwoFactor();
    } catch (error) {
      if (error instanceof AuthServiceError) {
        setFormError(error.message);
      } else {
        setFormError('Unable to resend code right now. Please try again.');
      }
    } finally {
      setIsResending(false);
    }
  };

  const handleCodeChange = (value: string) => {
    const nextCode = value.replace(/[^0-9]/g, '').slice(0, 6);
    setTwoFactorCode(nextCode);

    if (formError) {
      setFormError('');
    }
  };

  return (
    <View className="flex-1 bg-slate-100">
      <StatusBar style="dark" />
      <View className="absolute inset-x-0 top-0 h-[240px] bg-[#0D3B84]" />
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'android' ? 12 : 0}
      >
        <View
          className="flex-1 px-4"
          style={{
            paddingTop: Math.max(insets.top, 20),
            paddingBottom: Math.max(insets.bottom, 16),
          }}
        >
          <View className={`mx-auto flex-1 w-full max-w-[430px] ${Platform.OS === 'android' && isKeyboardVisible ? 'justify-start pt-4' : 'justify-center'}`}>
            <View className="rounded-[32px] border border-slate-200 bg-white px-5 py-6 shadow-card" accessibilityLabel="Login form" accessible>
              <View className="items-center">
                <View className="w-full items-center rounded-[24px] border border-blue-100 bg-slate-50 py-5">
                  <BrandLogo isDesktop={isDesktop} variant="login" />
                </View>

                <Text className="mt-6 text-center text-[32px] font-black leading-[36px] text-slate-900">Welcome back</Text>
                {isTwoFactorRequired ? (
                  <Text className="mt-3 text-center text-sm leading-6 text-slate-500">
                    Enter the 6-digit verification code sent to {twoFactorMaskedEmail ?? 'your email'}.
                  </Text>
                ) : (
                  <Text className="mt-3 text-center text-sm leading-6 text-slate-500">
                    Infinite opportunities await. Come fly with us into your next learning journey.
                  </Text>
                )}
              </View>

              {formError ? (
                <View className="mt-5 flex-row items-start gap-3 rounded-[20px] border border-red-100 bg-red-50 px-4 py-3" accessibilityRole="alert">
                  <MaterialCommunityIcons name="alert-circle-outline" size={18} color="#DC2626" />
                  <Text className="flex-1 text-sm leading-5 text-red-700">{formError}</Text>
                </View>
              ) : null}

              {formNotice ? (
                <View className="mt-5 flex-row items-start gap-3 rounded-[20px] border border-blue-100 bg-blue-50 px-4 py-3">
                  <MaterialCommunityIcons name="information-outline" size={18} color="#1D4ED8" />
                  <Text className="flex-1 text-sm leading-5 text-blue-700">{formNotice}</Text>
                </View>
              ) : null}

              {!isTwoFactorRequired ? (
                <>
                  {hasBiometricSession ? (
                    <Pressable
                      accessibilityLabel="Unlock with biometrics"
                      accessibilityRole="button"
                      accessibilityState={{ busy: isSubmitting, disabled: isSubmitting }}
                      className={`mt-6 items-center rounded-[20px] border px-5 py-4 ${isSubmitting ? 'border-slate-200 bg-slate-100' : 'border-gts-primary/20 bg-white'}`}
                      disabled={isSubmitting}
                      onPress={handleBiometricUnlock}
                    >
                      <View className="flex-row items-center gap-2">
                        <MaterialCommunityIcons name="fingerprint" size={18} color="#0D3B84" />
                        <Text className="text-sm font-black uppercase tracking-[2px] text-gts-primary">Unlock with biometrics</Text>
                      </View>
                    </Pressable>
                  ) : null}

                  <View className="mt-6 gap-4">
                    <View>
                      <Text className="mb-2 text-[11px] font-black uppercase tracking-[2px] text-slate-500">Email address</Text>
                      <View className={`flex-row items-center rounded-[18px] border px-4 py-1 ${fieldErrors.email ? 'border-red-300 bg-red-50' : 'border-slate-200 bg-slate-50'}`}>
                        <MaterialCommunityIcons name="email-outline" size={20} color={fieldErrors.email ? '#DC2626' : '#64748B'} />
                        <TextInput
                          autoCapitalize="none"
                          autoComplete="email"
                          autoCorrect={false}
                          accessibilityHint="Enter the email linked to your account."
                          accessibilityLabel="Email address"
                          blurOnSubmit={false}
                          importantForAutofill="yes"
                          keyboardType="email-address"
                          onChangeText={handleEmailChange}
                          onSubmitEditing={() => passwordInputRef.current?.focus()}
                          placeholder="example@gtis.com"
                          placeholderTextColor="#94A3B8"
                          returnKeyType="next"
                          textContentType="emailAddress"
                          testID="login-email-input"
                          value={email}
                          className="flex-1 px-3 py-[13px] text-sm text-slate-900"
                        />
                      </View>
                      {fieldErrors.email ? <Text className="mt-2 text-xs font-medium text-red-600">{fieldErrors.email}</Text> : null}
                    </View>

                    <View>
                      <Text className="mb-2 text-[11px] font-black uppercase tracking-[2px] text-slate-500">Password</Text>
                      <View className={`flex-row items-center rounded-[18px] border px-4 py-1 ${fieldErrors.password ? 'border-red-300 bg-red-50' : 'border-slate-200 bg-slate-50'}`}>
                        <MaterialCommunityIcons name="lock-outline" size={20} color={fieldErrors.password ? '#DC2626' : '#64748B'} />
                        <TextInput
                          autoCapitalize="none"
                          autoComplete="current-password"
                          autoCorrect={false}
                          accessibilityHint="Enter your account password."
                          accessibilityLabel="Password"
                          importantForAutofill="yes"
                          onChangeText={handlePasswordChange}
                          onSubmitEditing={() => void handleSignIn()}
                          placeholder="Enter your password"
                          placeholderTextColor="#94A3B8"
                          ref={passwordInputRef}
                          returnKeyType="done"
                          secureTextEntry={!showPassword}
                          textContentType="password"
                          testID="login-password-input"
                          value={password}
                          className="flex-1 px-3 py-[13px] text-sm text-slate-900"
                        />
                        <Pressable
                          accessibilityHint="Toggles password visibility."
                          accessibilityLabel={showPassword ? 'Hide password' : 'Show password'}
                          accessibilityRole="button"
                          className="rounded-full p-2"
                          hitSlop={8}
                          onPress={() => setShowPassword((currentValue) => !currentValue)}
                        >
                          <MaterialCommunityIcons name={showPassword ? 'eye-off-outline' : 'eye-outline'} size={20} color={fieldErrors.password ? '#DC2626' : '#64748B'} />
                        </Pressable>
                      </View>
                      {fieldErrors.password ? <Text className="mt-2 text-xs font-medium text-red-600">{fieldErrors.password}</Text> : null}

                      <Pressable
                        accessibilityLabel="Request password reset"
                        accessibilityRole="button"
                        className="mt-3 self-end rounded-full px-2 py-1"
                        disabled={isSubmitting}
                        onPress={() => void handlePasswordReset()}
                      >
                        <Text className="text-[11px] font-black uppercase tracking-[1.5px] text-gts-primary">Forgot password?</Text>
                      </Pressable>
                    </View>
                  </View>

                  <View className="mt-5 gap-3 rounded-[18px] border border-slate-200 bg-slate-50 px-4 py-3">
                    <Pressable
                      accessibilityLabel="Remember this device"
                      accessibilityRole="checkbox"
                      accessibilityState={{ checked: rememberMe }}
                      className="flex-row items-center gap-2"
                      onPress={() => {
                        setRememberMe((currentValue) => {
                          const nextValue = !currentValue;

                          if (!nextValue) {
                            setEnableBiometricUnlock(false);
                          }

                          return nextValue;
                        });
                      }}
                    >
                      <MaterialCommunityIcons name={rememberMe ? 'checkbox-marked-circle-outline' : 'checkbox-blank-circle-outline'} size={19} color="#0D3B84" />
                      <Text className="flex-1 text-xs font-semibold leading-5 text-slate-600">Remember this device for faster sign in</Text>
                    </Pressable>

                    {canUseBiometricUnlock ? (
                      <Pressable
                        accessibilityLabel="Enable biometric unlock"
                        accessibilityRole="checkbox"
                        accessibilityState={{ checked: enableBiometricUnlock, disabled: !rememberMe }}
                        className={`flex-row items-center gap-2 ${rememberMe ? 'opacity-100' : 'opacity-50'}`}
                        disabled={!rememberMe}
                        onPress={() => setEnableBiometricUnlock((currentValue) => !currentValue)}
                      >
                        <MaterialCommunityIcons
                          name={enableBiometricUnlock ? 'checkbox-marked-circle-outline' : 'checkbox-blank-circle-outline'}
                          size={19}
                          color="#0D3B84"
                        />
                        <Text className="flex-1 text-xs font-semibold leading-5 text-slate-600">Require biometrics to unlock saved session</Text>
                      </Pressable>
                    ) : null}
                  </View>

                  <Pressable
                    accessibilityLabel="Login"
                    accessibilityRole="button"
                    accessibilityState={{ busy: isSubmitting, disabled: isSubmitting }}
                    className={`mt-6 items-center rounded-[20px] px-5 py-4 ${isSubmitting ? 'bg-[#0D3B84]/70' : 'bg-[#0D3B84]'}`}
                    disabled={isSubmitting}
                    onPress={handleSignIn}
                  >
                    {isSubmitting ? (
                      <View className="flex-row items-center gap-2">
                        <ActivityIndicator color="#FFFFFF" size="small" />
                        <Text className="text-sm font-black uppercase tracking-[2px] text-white">Logging in...</Text>
                      </View>
                    ) : (
                      <Text className="text-sm font-black uppercase tracking-[2px] text-white">Login</Text>
                    )}
                  </Pressable>
                </>
              ) : (
                <>
                  <View className="mt-6 gap-4">
                    <View>
                      <Text className="mb-2 text-[11px] font-black uppercase tracking-[2px] text-slate-500">Verification code</Text>
                      <View className="flex-row items-center rounded-[18px] border border-slate-200 bg-slate-50 px-4 py-1">
                        <MaterialCommunityIcons name="shield-key-outline" size={20} color="#64748B" />
                        <TextInput
                          accessibilityHint="Enter the 6-digit code sent to your email."
                          accessibilityLabel="Two-factor verification code"
                          autoComplete="one-time-code"
                          autoCorrect={false}
                          importantForAutofill="yes"
                          keyboardType="number-pad"
                          maxLength={6}
                          onChangeText={handleCodeChange}
                          onSubmitEditing={() => void handleVerifyTwoFactor()}
                          placeholder="123456"
                          placeholderTextColor="#94A3B8"
                          ref={twoFactorInputRef}
                          returnKeyType="done"
                          testID="two-factor-code-input"
                          textContentType="oneTimeCode"
                          value={twoFactorCode}
                          className="flex-1 px-3 py-[13px] text-sm text-slate-900"
                        />
                      </View>
                    </View>
                  </View>

                  <Pressable
                    accessibilityLabel="Verify code"
                    accessibilityRole="button"
                    accessibilityState={{ busy: isSubmitting, disabled: isSubmitting || twoFactorCode.length !== 6 }}
                    className={`mt-6 items-center rounded-[20px] px-5 py-4 ${isSubmitting || twoFactorCode.length !== 6 ? 'bg-[#0D3B84]/60' : 'bg-[#0D3B84]'}`}
                    disabled={isSubmitting || twoFactorCode.length !== 6}
                    onPress={handleVerifyTwoFactor}
                  >
                    {isSubmitting ? (
                      <View className="flex-row items-center gap-2">
                        <ActivityIndicator color="#FFFFFF" size="small" />
                        <Text className="text-sm font-black uppercase tracking-[2px] text-white">Verifying...</Text>
                      </View>
                    ) : (
                      <Text className="text-sm font-black uppercase tracking-[2px] text-white">Verify code</Text>
                    )}
                  </Pressable>

                  <View className="mt-4 flex-row items-center justify-between">
                    <Pressable
                      accessibilityLabel="Back to login"
                      accessibilityRole="button"
                      className="rounded-full px-3 py-2"
                      onPress={() => void cancelTwoFactor()}
                    >
                      <Text className="text-xs font-bold uppercase tracking-[1px] text-slate-500">Back</Text>
                    </Pressable>

                    <Pressable
                      accessibilityLabel="Resend verification code"
                      accessibilityRole="button"
                      accessibilityState={{ busy: isResending, disabled: isResending || isSubmitting }}
                      className="rounded-full px-3 py-2"
                      disabled={isResending || isSubmitting}
                      onPress={() => void handleResendCode()}
                    >
                      {isResending ? (
                        <View className="flex-row items-center gap-2">
                          <ActivityIndicator color="#0D3B84" size="small" />
                          <Text className="text-xs font-bold uppercase tracking-[1px] text-gts-primary">Resending...</Text>
                        </View>
                      ) : (
                        <Text className="text-xs font-bold uppercase tracking-[1px] text-gts-primary">Resend code</Text>
                      )}
                    </Pressable>
                  </View>
                </>
              )}
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}