import { Pressable, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';

type AccessDeniedScreenProps = {
  onSignOut: () => Promise<void>;
  roleLabel: string;
};

export function AccessDeniedScreen({ onSignOut, roleLabel }: AccessDeniedScreenProps) {
  return (
    <View className="flex-1 items-center justify-center bg-slate-100 px-6">
      <StatusBar style="dark" />
      <View className="w-full max-w-[420px] rounded-[28px] border border-slate-200 bg-white px-6 py-8 shadow-card">
        <Text className="text-center text-[11px] font-black uppercase tracking-[2px] text-slate-500">Access restricted</Text>
        <Text className="mt-2 text-center text-2xl font-black leading-8 text-slate-900">This app is only available for candidate accounts</Text>
        <Text className="mt-3 text-center text-sm leading-6 text-slate-600">
          Signed in role: {roleLabel}. Contact support if you believe this is a mistake.
        </Text>

        <Pressable
          accessibilityLabel="Sign out"
          accessibilityRole="button"
          className="mt-6 items-center rounded-[18px] bg-[#0D3B84] px-4 py-3"
          onPress={() => void onSignOut()}
        >
          <Text className="text-xs font-black uppercase tracking-[2px] text-white">Sign out</Text>
        </Pressable>
      </View>
    </View>
  );
}
