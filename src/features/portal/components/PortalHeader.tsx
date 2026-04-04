import { MaterialCommunityIcons } from '@expo/vector-icons';
import { ActivityIndicator, Platform, Pressable, Text, TextInput, View } from 'react-native';
import { useState } from 'react';

import { AuthUser } from '../../../types/auth';
import { BrandLogo } from './BrandLogo';
import { SectionId } from '../types/navigation';

type PortalHeaderProps = {
  activeSection: SectionId;
  activeSectionLabel: string;
  currentUser: AuthUser | null;
  isDesktop: boolean;
  onLogout: () => Promise<void>;
  onOpenProfile: () => void;
  showSearch: boolean;
  showStats: boolean;
  showProfileMeta: boolean;
  onToggleSidebar: () => void;
  topInset: number;
};

function getInitials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export function PortalHeader({
  activeSection,
  activeSectionLabel,
  currentUser,
  isDesktop,
  onLogout,
  onOpenProfile,
  showSearch,
  showStats,
  showProfileMeta,
  onToggleSidebar,
  topInset,
}: PortalHeaderProps) {
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const isHome = activeSection === 'dashboard';
  const showHomeLogoInAppBar = isHome && !isDesktop;
  const headerKicker = isHome ? 'Candidate Home' : 'Candidate Portal';
  const headerTitle = activeSectionLabel;
  const displayName = currentUser?.name ?? 'Alex Johnson';
  const displayMeta = currentUser?.pathway ?? currentUser?.role ?? 'Candidate Portal';
  const initials = getInitials(displayName) || 'AJ';
  const headerSurfaceStyle = Platform.select({
    android: {
      elevation: 4,
      shadowColor: '#0F172A',
    },
    default: undefined,
  });

  const handleLogout = async () => {
    if (isLoggingOut) {
      return;
    }

    setIsLoggingOut(true);

    try {
      await onLogout();
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <View
      className="border-b border-slate-200 bg-white"
      style={[headerSurfaceStyle, !isDesktop && topInset ? { paddingTop: topInset } : undefined]}
    >
      <View className={`${isDesktop ? 'px-10' : 'px-4'} min-h-16 flex-row items-center justify-between py-3`}>
        {showHomeLogoInAppBar ? (
          <View pointerEvents="none" className="absolute inset-x-0 items-center">
            <BrandLogo isDesktop={isDesktop} variant="header" />
          </View>
        ) : null}

        <View className="flex-1 flex-row items-center gap-3">
          {!isDesktop && (
            <Pressable
              accessibilityLabel="Open navigation menu"
              accessibilityRole="button"
              className="rounded-lg p-3"
              hitSlop={8}
              onPress={onToggleSidebar}
            >
              <MaterialCommunityIcons name="menu" size={24} color="#475569" />
            </Pressable>
          )}

          <View className={isDesktop ? 'min-w-[200px]' : 'flex-1'}>
            {!showHomeLogoInAppBar ? <Text className="text-[10px] font-black uppercase tracking-[2px] text-slate-400">{headerKicker}</Text> : null}
            {!showHomeLogoInAppBar ? (
              <Text className={`mt-1 font-bold text-slate-900 ${isDesktop ? 'text-lg' : 'text-base'}`}>{headerTitle}</Text>
            ) : null}
          </View>

          {showSearch ? (
            <View className="min-w-[260px] flex-row items-center gap-2 rounded-full bg-slate-100 px-4 py-2">
              <MaterialCommunityIcons name="magnify" size={16} color="#94A3B8" />
              <TextInput
                accessibilityLabel="Search courses"
                accessibilityRole="search"
                autoCorrect={false}
                placeholder="Search courses, guides, certificates..."
                placeholderTextColor="#94A3B8"
                className="flex-1 text-xs text-slate-700"
              />
            </View>
          ) : null}
        </View>

        <View className="ml-4 flex-row items-center gap-3 md:gap-4">
          {showStats ? (
            <>
              <View>
                <Text className="text-right text-[10px] font-bold uppercase tracking-[2px] text-slate-400">XP Points</Text>
                <Text className="text-right text-sm font-bold text-slate-900">14,250</Text>
              </View>
              <View className="h-8 w-px bg-slate-200" />
              <View>
                <Text className="text-right text-[10px] font-bold uppercase tracking-[2px] text-slate-400">Level</Text>
                <Text className="text-right text-sm font-bold text-orange-600">Gold II</Text>
              </View>
            </>
          ) : null}

          <Pressable accessibilityLabel="Notifications" accessibilityRole="button" className="relative rounded-full p-2.5" hitSlop={8}>
            <MaterialCommunityIcons name="bell-outline" size={22} color="#64748B" />
            <View className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
          </Pressable>

          {isDesktop ? (
            <Pressable
              accessibilityLabel="Logout"
              accessibilityRole="button"
              accessibilityState={{ busy: isLoggingOut, disabled: isLoggingOut }}
              className="flex-row items-center gap-2 rounded-full border border-slate-200 px-3 py-3"
              disabled={isLoggingOut}
              hitSlop={8}
              onPress={() => void handleLogout()}
            >
              {isLoggingOut ? <ActivityIndicator color="#475569" size="small" /> : <MaterialCommunityIcons name="logout-variant" size={18} color="#475569" />}
              <Text className="text-xs font-bold text-slate-600">{isLoggingOut ? 'Logging out...' : 'Logout'}</Text>
            </Pressable>
          ) : null}

          <Pressable
            accessibilityHint="Opens your profile."
            accessibilityLabel={`Open profile for ${displayName}`}
            accessibilityRole="button"
            className="ml-1 flex-row items-center gap-3 border-l border-slate-200 pl-3"
            hitSlop={8}
            onPress={onOpenProfile}
          >
            {showProfileMeta ? (
              <View>
                <Text className="text-right text-xs font-bold text-slate-900">{displayName}</Text>
                <Text className="text-right text-[10px] font-medium text-slate-500">{displayMeta}</Text>
              </View>
            ) : null}
            <View className="h-10 w-10 items-center justify-center rounded-full bg-gts-primary">
              <Text className="text-sm font-bold text-white">{initials}</Text>
            </View>
          </Pressable>
        </View>
      </View>
    </View>
  );
}