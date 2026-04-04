import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Platform, Pressable, Text, View } from 'react-native';

import { mobilePrimaryNavItems } from '../config/navigation';
import { SectionId } from '../types/navigation';

type PortalBottomNavProps = {
  activeSection: SectionId;
  bottomInset: number;
  onSelectSection: (sectionId: SectionId) => void;
};

function getActivePrimarySection(activeSection: SectionId) {
  if (activeSection === 'program-detail') {
    return 'my-programs';
  }

  return activeSection;
}

export function PortalBottomNav({ activeSection, bottomInset, onSelectSection }: PortalBottomNavProps) {
  const activePrimarySection = getActivePrimarySection(activeSection);
  const isAndroid = Platform.OS === 'android';

  return (
    <View
      accessibilityRole="toolbar"
      className={`border-t border-slate-200 bg-white/95 px-2 pt-2 ${isAndroid ? 'rounded-t-[22px]' : ''}`}
      style={[
        { paddingBottom: Math.max(bottomInset, 10) },
        isAndroid
          ? {
              elevation: 8,
              shadowColor: '#0F172A',
            }
          : undefined,
      ]}
    >
      <View className="flex-row items-center justify-between gap-1">
        {mobilePrimaryNavItems.map((item) => {
          const isActive = item.id === activePrimarySection;

          return (
            <Pressable
              accessibilityLabel={`${item.label} tab`}
              accessibilityRole="tab"
              accessibilityState={{ selected: isActive }}
              key={item.id}
              onPress={() => onSelectSection(item.id)}
              className={`flex-1 items-center rounded-[20px] px-1 py-3 ${isActive ? 'bg-blue-50' : 'bg-transparent'}`}
            >
              <MaterialCommunityIcons name={item.icon} size={22} color={isActive ? '#0D3B84' : '#64748B'} />
              <Text className={`mt-1 text-[10px] font-bold ${isActive ? 'text-gts-primary' : 'text-slate-500'}`}>{item.label}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}