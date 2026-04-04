import type { PropsWithChildren } from 'react';
import { Platform, Pressable, ScrollView, StatusBar, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AuthUser } from '../../../types/auth';
import { SectionId } from '../types/navigation';
import { BuddyFab } from './BuddyFab';
import { PortalBottomNav } from './PortalBottomNav';
import { PortalHeader } from './PortalHeader';
import { PortalSidebar } from './PortalSidebar';

type PortalShellProps = PropsWithChildren<{
  activeSectionLabel: string;
  activeSection: SectionId;
  currentUser: AuthUser | null;
  isDesktop: boolean;
  isSidebarOpen: boolean;
  onLogout: () => Promise<void>;
  onOpenProfile: () => void;
  showProfileMeta: boolean;
  showSearch: boolean;
  showStats: boolean;
  onSelectSection: (sectionId: SectionId) => void;
  onOpenBuddy: () => void;
  onToggleSidebar: () => void;
}>;

export function PortalShell({
  activeSectionLabel,
  activeSection,
  children,
  currentUser,
  isDesktop,
  isSidebarOpen,
  onLogout,
  onOpenProfile,
  showProfileMeta,
  showSearch,
  showStats,
  onSelectSection,
  onOpenBuddy,
  onToggleSidebar,
}: PortalShellProps) {
  const insets = useSafeAreaInsets();
  const safeTopInset = !isDesktop ? Math.max(insets.top, Platform.OS === 'android' ? (StatusBar.currentHeight ?? 0) : 0) : 0;
  const mobileBottomNavHeight = isDesktop ? 0 : 86;
  const contentContainerStyle = {
    flexGrow: 1,
    paddingHorizontal: isDesktop ? 40 : Platform.OS === 'android' ? 14 : 16,
    paddingTop: isDesktop ? 28 : Platform.OS === 'android' ? 16 : 20,
    paddingBottom: isDesktop ? 40 : Math.max(insets.bottom + mobileBottomNavHeight, 108),
  };

  return (
    <View className="flex-1 bg-gts-slate">
      {!isDesktop && isSidebarOpen && (
        <Pressable className="absolute inset-0 z-20 bg-slate-900/40" onPress={onToggleSidebar} />
      )}

      <View className="flex-1 flex-row">
        <PortalSidebar
          activeSection={activeSection}
          isDesktop={isDesktop}
          isOpen={isSidebarOpen}
          bottomInset={isDesktop ? 0 : insets.bottom}
          onClose={onToggleSidebar}
          onSelectSection={onSelectSection}
          topInset={safeTopInset}
        />

        <View className="flex-1">
          <PortalHeader
            activeSection={activeSection}
            activeSectionLabel={activeSectionLabel}
            currentUser={currentUser}
            isDesktop={isDesktop}
            onLogout={onLogout}
            onOpenProfile={onOpenProfile}
            showProfileMeta={showProfileMeta}
            showSearch={showSearch}
            showStats={showStats}
            onToggleSidebar={onToggleSidebar}
            topInset={safeTopInset}
          />

          <ScrollView className="flex-1" contentContainerStyle={contentContainerStyle}>
            {children}
          </ScrollView>

          {!isDesktop ? (
            <PortalBottomNav activeSection={activeSection} bottomInset={insets.bottom} onSelectSection={onSelectSection} />
          ) : null}

          <BuddyFab bottomInset={insets.bottom} isDesktop={isDesktop} onPress={onOpenBuddy} />
        </View>
      </View>
    </View>
  );
}