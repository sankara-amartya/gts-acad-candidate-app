import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Platform, Pressable, Text } from 'react-native';

type BuddyFabProps = {
  bottomInset: number;
  isDesktop: boolean;
  onPress: () => void;
};

export function BuddyFab({ bottomInset, isDesktop, onPress }: BuddyFabProps) {
  const fabStyle = {
    right: isDesktop ? 28 : 16,
    bottom: isDesktop ? 24 : Math.max(bottomInset + 92, 104),
    ...(Platform.OS === 'android'
      ? {
          elevation: 8,
          shadowColor: '#0F172A',
        }
      : {}),
  };

  return (
    <Pressable
      accessibilityHint="Opens Buddy AI assistant"
      accessibilityLabel="Open Buddy"
      accessibilityRole="button"
      className="absolute z-20 flex-row items-center gap-2 rounded-full bg-gts-primary px-4 py-3 shadow-card"
      style={fabStyle}
      onPress={onPress}
    >
      <MaterialCommunityIcons name="robot-outline" size={18} color="#FFFFFF" />
      <Text className="text-xs font-black uppercase tracking-[1.6px] text-white">Buddy</Text>
    </Pressable>
  );
}