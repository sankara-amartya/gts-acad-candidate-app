import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import * as Linking from 'expo-linking';
import { AccessibilityInfo, Animated, Easing, Platform, useWindowDimensions } from 'react-native';

import { useAuth } from '../../lib/auth-context';
import { fetchCandidateProfile } from '../../services/profile-service';
import { CandidateProfile } from '../../types/profile';
import { DashboardSection } from '../dashboard/components/DashboardSection';
import { LeaderboardSection } from '../leaderboard/components/LeaderboardSection';
import { ProfileSection } from '../profile/components/ProfileSection';
import { ProgressSection } from '../progress/components/ProgressSection';
import { ChallengesSection } from '../practice/components/ChallengesSection';
import { LabBuddySection } from '../practice/components/LabBuddySection';
import { ProgramDetailSection } from '../programs/components/ProgramDetailSection';
import { MyCoursesSection } from '../programs/components/MyCoursesSection';
import { ProgramsSection } from '../programs/components/ProgramsSection';
import { SupportSection } from '../support/components/SupportSection';
import { navGroups } from './config/navigation';
import { getPathForSection, resolveSectionFromUrl } from './config/deep-linking';
import { BuddyModal } from './components/BuddyModal';
import { PortalShell } from './components/PortalShell';
import { SimpleCenterSection } from './components/SimpleCenterSection';
import { ProgramTabId, SectionId } from './types/navigation';

export function PortalApp() {
  const { width } = useWindowDimensions();
  const { signOut, status, user } = useAuth();
  const isDesktop = width >= 980;
  const showSearch = width >= 768;
  const showStats = width >= 640;
  const showProfileMeta = width >= 1280;
  const [activeSection, setActiveSection] = useState<SectionId>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeProgramTab, setActiveProgramTab] = useState<ProgramTabId>('modules');
  const [isBuddyOpen, setIsBuddyOpen] = useState(false);
  const [isReducedMotionEnabled, setIsReducedMotionEnabled] = useState(false);
  const [profile, setProfile] = useState<CandidateProfile | null>(null);
  const [isProfileLoading, setIsProfileLoading] = useState(false);
  const [profileError, setProfileError] = useState<string | null>(null);
  const sectionOpacity = useRef(new Animated.Value(1)).current;

  const loadProfile = useCallback(async () => {
    if (status !== 'authenticated') {
      return;
    }

    setIsProfileLoading(true);
    setProfileError(null);

    try {
      const nextProfile = await fetchCandidateProfile();
      setProfile(nextProfile);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to load profile data.';
      setProfileError(message);
      setProfile(null);
    } finally {
      setIsProfileLoading(false);
    }
  }, [status]);

  useEffect(() => {
    if (status !== 'authenticated') {
      setProfile(null);
      setProfileError(null);
      setIsProfileLoading(false);
      return;
    }

    void loadProfile();
  }, [status, user?.id, loadProfile]);

  useEffect(() => {
    const applyDeepLink = (url: string) => {
      const targetSection = resolveSectionFromUrl(url);

      if (targetSection) {
        setActiveSection(targetSection);
      }
    };

    void Linking.getInitialURL().then((initialUrl) => {
      if (initialUrl) {
        applyDeepLink(initialUrl);
      }
    });

    const subscription = Linking.addEventListener('url', ({ url }) => {
      applyDeepLink(url);
    });

    return () => {
      subscription.remove();
    };
  }, []);

  useEffect(() => {
    if (Platform.OS !== 'web' || typeof window === 'undefined') {
      return;
    }

    const path = getPathForSection(activeSection);
    const nextPathname = path ? `/${path}` : '/';

    if (window.location.pathname !== nextPathname) {
      window.history.replaceState({}, '', nextPathname);
    }
  }, [activeSection]);

  const openProgram = () => setActiveSection('program-detail');
  const openProfile = () => setActiveSection('profile');
  const openBuddy = () => setIsBuddyOpen(true);
  const closeBuddy = () => setIsBuddyOpen(false);

  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled()
      .then((isEnabled) => setIsReducedMotionEnabled(isEnabled))
      .catch(() => setIsReducedMotionEnabled(false));
  }, []);

  useEffect(() => {
    if (isReducedMotionEnabled) {
      sectionOpacity.setValue(1);
      return;
    }

    sectionOpacity.setValue(0.32);

    const fadeAnimation = Animated.timing(sectionOpacity, {
      toValue: 1,
      duration: 220,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    });

    fadeAnimation.start();

    return () => {
      fadeAnimation.stop();
    };
  }, [activeSection, isReducedMotionEnabled, sectionOpacity]);

  const activeSectionLabel = useMemo(() => {
    if (activeSection === 'program-detail') {
      return 'Program Journey';
    }

    const match = navGroups.flatMap((group) => group.items).find((item) => item.id === activeSection);

    return match?.label ?? 'Candidate Portal';
  }, [activeSection]);

  const sectionView = useMemo(() => {
    switch (activeSection) {
      case 'dashboard':
        return <DashboardSection onOpenProgram={openProgram} />;
      case 'my-programs':
        return <ProgramsSection profile={profile} onOpenProgram={openProgram} />;
      case 'program-detail':
        return (
          <ProgramDetailSection
            activeTab={activeProgramTab}
            onBack={() => setActiveSection('my-programs')}
            onChangeTab={setActiveProgramTab}
          />
        );
      case 'challenges':
        return <ChallengesSection />;
      case 'micro-tools':
        return <SimpleCenterSection title="Micro Tools" subtitle="Portable prep utilities for everyday practice and migration readiness." />;
      case 'lab-buddy':
        return <LabBuddySection />;
      case 'leaderboard':
        return <LeaderboardSection />;
      case 'profile':
        return <ProfileSection user={user} profile={profile} isLoading={isProfileLoading} errorMessage={profileError} onLogout={signOut} onRetry={loadProfile} />;
      case 'support':
        return <SupportSection />;
      case 'progress':
        return <ProgressSection />;
      case 'explore':
        return <MyCoursesSection profile={profile} />;
      case 'assessments':
        return <SimpleCenterSection title="Assessments Center" subtitle="Upcoming Mock Test: Thursday 14th March" />;
      case 'certifications':
        return <SimpleCenterSection title="Your Certifications" subtitle="3 Verified Badges Earned" />;
      case 'payments':
        return <SimpleCenterSection title="Billing & History" subtitle="No pending payments for the current module." />;
      case 'interview-prep':
        return <SimpleCenterSection title="Interview Prep Suite" subtitle="Unlock Stage 2 of your pathway to access interview modules." />;
      default:
        return <DashboardSection onOpenProgram={openProgram} />;
    }
  }, [activeProgramTab, activeSection, isProfileLoading, loadProfile, profile, profileError, signOut, user]);

  const handleSelectSection = (sectionId: SectionId) => {
    setActiveSection(sectionId);

    if (!isDesktop) {
      setIsSidebarOpen(false);
    }
  };

  const handleToggleSidebar = () => {
    setIsSidebarOpen((currentValue) => !currentValue);
  };

  return (
    <>
      <StatusBar style="dark" />
      <PortalShell
        activeSectionLabel={activeSectionLabel}
        activeSection={activeSection}
        currentUser={user}
        isDesktop={isDesktop}
        isSidebarOpen={isSidebarOpen}
        onLogout={signOut}
        onOpenProfile={openProfile}
        showProfileMeta={showProfileMeta}
        showSearch={showSearch}
        showStats={showStats}
        onOpenBuddy={openBuddy}
        onSelectSection={handleSelectSection}
        onToggleSidebar={handleToggleSidebar}
      >
        <Animated.View style={{ opacity: sectionOpacity }}>{sectionView}</Animated.View>
      </PortalShell>

      <BuddyModal isDesktop={isDesktop} isOpen={isBuddyOpen} onClose={closeBuddy} />
    </>
  );
}