import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, Text, View } from 'react-native';

export function AuthLoadingScreen() {
  return (
    <View accessibilityLabel="Loading your session" accessibilityLiveRegion="polite" accessibilityRole="alert" className="flex-1 items-center justify-center bg-gts-slate px-6">
      <StatusBar style="dark" />
      <View className="w-full max-w-[320px] items-center rounded-[28px] border border-slate-200 bg-white px-6 py-8 shadow-card">
        <View className="h-16 w-16 items-center justify-center rounded-[22px] bg-gts-primary">
          <Text className="text-lg font-black text-white">GTS</Text>
        </View>
        <Text className="mt-5 text-xl font-black text-slate-900">Preparing your portal</Text>
        <Text className="mt-2 text-center text-sm leading-6 text-slate-500">Restoring your secure session and loading the candidate experience.</Text>
        <ActivityIndicator className="mt-5" color="#0D3B84" size="large" />
      </View>
    </View>
  );
}