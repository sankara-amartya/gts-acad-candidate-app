import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Platform, Pressable, ScrollView, StatusBar, Text, View } from 'react-native';

import { navGroups } from '../config/navigation';
import { BrandLogo } from './BrandLogo';
import { SectionId } from '../types/navigation';

type PortalSidebarProps = {
  activeSection: SectionId;
  bottomInset: number;
  isDesktop: boolean;
  isOpen: boolean;
  onClose: () => void;
  onSelectSection: (sectionId: SectionId) => void;
  topInset: number;
};

export function PortalSidebar({ activeSection, bottomInset, isDesktop, isOpen, onClose, onSelectSection, topInset }: PortalSidebarProps) {
  const isAndroidMobile = Platform.OS === 'android' && !isDesktop;
  const safeTopInset = !isDesktop ? Math.max(topInset, isAndroidMobile ? (StatusBar.currentHeight ?? 0) : 0) : 0;

  return (
    <View
      accessibilityRole="menu"
      className={`z-30 border-r border-slate-200 bg-white ${isDesktop ? 'relative w-64' : 'absolute h-full w-[86%] max-w-[320px] rounded-r-[28px] shadow-card'}`}
      style={
        !isDesktop
          ? {
              paddingTop: safeTopInset + 6,
              paddingBottom: Math.max(bottomInset, 8),
              transform: [{ translateX: isOpen ? 0 : -360 }],
            }
          : undefined
      }
    >
      <View className="flex-row items-center justify-between gap-3 border-b border-slate-50 px-6 py-6">
        <View className="flex-row items-center gap-3">
          <View className="h-10 w-10 items-center justify-center rounded-2xl bg-gts-primary shadow-card">
            <MaterialCommunityIcons name="school-outline" size={22} color="#FFFFFF" />
          </View>
          <View>
            {isAndroidMobile ? <Text className="text-sm font-bold text-slate-900">GTS Academy</Text> : <BrandLogo isDesktop={isDesktop} variant="sidebar" />}
            <Text className="mt-1 text-[10px] font-bold uppercase tracking-[2px] text-slate-500">Readiness Engine</Text>
          </View>
        </View>

        {!isDesktop ? (
          <Pressable accessibilityLabel="Close navigation menu" accessibilityRole="button" className="rounded-full bg-slate-100 p-3" hitSlop={8} onPress={onClose}>
            <MaterialCommunityIcons name="close" size={18} color="#475569" />
          </Pressable>
        ) : null}
      </View>

      <ScrollView className="flex-1 px-3 py-4">
        {!isDesktop ? (
          <View className="mb-5 rounded-[20px] bg-slate-50 px-4 py-4">
            <Text className="text-[10px] font-black uppercase tracking-[2px] text-slate-400">All Sections</Text>
            <Text className="mt-2 text-sm leading-5 text-slate-600">Keep every web feature accessible on mobile through this full navigation drawer.</Text>
          </View>
        ) : null}
        {navGroups.map((group) => (
          <View key={group.title} className="mb-5">
            <Text className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[2px] text-slate-400">{group.title}</Text>
            <View className="gap-1">
              {group.items.map((item) => {
                const isActive = item.id === activeSection;

                return (
                  <Pressable
                    accessibilityLabel={`${item.label}${isActive ? ', selected' : ''}`}
                    accessibilityRole="button"
                    accessibilityState={{ selected: isActive }}
                    key={item.id}
                    onPress={() => onSelectSection(item.id)}
                    className={`flex-row items-center gap-3 rounded-xl border-r-4 px-3 py-4 ${
                      isActive ? 'border-gts-primary bg-slate-100' : 'border-transparent bg-transparent'
                    }`}
                  >
                    <MaterialCommunityIcons name={item.icon} size={18} color={isActive ? '#0D3B84' : '#64748B'} />
                    <Text className={`text-sm font-semibold ${isActive ? 'text-gts-primary' : 'text-slate-600'}`}>{item.label}</Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        ))}
      </ScrollView>

      <View className="border-t border-slate-100 bg-slate-50 p-4">
        <View className="flex-row items-center justify-between">
          <Text className="text-[10px] font-bold uppercase tracking-[2px] text-slate-500">Daily Goal</Text>
          <Text className="text-[10px] font-bold text-gts-primary">75%</Text>
        </View>
        <View className="mt-2 h-1.5 rounded-full bg-slate-200">
          <View className="h-1.5 w-3/4 rounded-full bg-gts-orange" />
        </View>
        <View className="mt-3 flex-row items-center gap-2">
          <View className="h-8 w-8 items-center justify-center rounded-full bg-orange-100">
            <MaterialCommunityIcons name="fire" size={16} color="#EA580C" />
          </View>
          <Text className="text-xs font-bold text-slate-700">12 Day Streak</Text>
        </View>
      </View>
    </View>
  );
}