import { MaterialCommunityIcons } from '@expo/vector-icons';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import { useState } from 'react';

import { AuthUser } from '../../../types/auth';
import { CandidateProfile } from '../../../types/profile';
import { SectionFrame } from '../../portal/components/SectionFrame';

const defaultQuickStats = [
  { label: 'Current Level', value: 'Gold II', tone: 'bg-blue-50 text-gts-primary' },
  { label: 'Pathway Score', value: '72.4%', tone: 'bg-green-50 text-green-700' },
  { label: 'Streak', value: '12 Days', tone: 'bg-orange-50 text-orange-700' },
];

const settingsRows = [
  { icon: 'bell-outline' as const, title: 'Notifications', subtitle: 'Class reminders, coach prompts, and migration alerts', status: 'Enabled' },
  { icon: 'translate' as const, title: 'Language Preference', subtitle: 'German-first prompts with English coaching notes', status: 'German + English' },
  { icon: 'shield-check-outline' as const, title: 'Account Security', subtitle: 'Two-factor prompts and trusted session history', status: 'Protected' },
  { icon: 'theme-light-dark' as const, title: 'Appearance', subtitle: 'Light theme optimized for exam practice sessions', status: 'Light' },
];

type ProfileSectionProps = {
  user: AuthUser | null;
  profile: CandidateProfile | null;
  isLoading: boolean;
  errorMessage: string | null;
  onLogout: () => Promise<void>;
  onRetry: () => Promise<void>;
};

function formatEnumLabel(value: string) {
  return value
    .toLowerCase()
    .split('_')
    .map((token) => token.charAt(0).toUpperCase() + token.slice(1))
    .join(' ');
}

function getInitials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export function ProfileSection({ user, profile, isLoading, errorMessage, onLogout, onRetry }: ProfileSectionProps) {
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const activeEnrollments = profile?.activeEnrollments ?? [];
  const displayName = profile?.fullName ?? user?.name ?? 'Alex Johnson';
  const displayEmail = profile?.email ?? user?.email ?? 'alex.johnson@gts-academy.demo';
  const displayPathway = profile?.pathway ?? user?.pathway ?? 'Germany Pathway Candidate';
  const displayRole = profile?.role ?? user?.role ?? 'Candidate';
  const displayPlacementStatus = profile?.placementStatus ? formatEnumLabel(profile.placementStatus) : 'In Progress';
  const displayReadiness = profile ? `${profile.readinessPercentage.toFixed(1)}%` : '72.4%';
  const displayAttendance = profile ? `${profile.attendancePercentage.toFixed(1)}%` : '92.0%';
  const displayLearnerCode = profile?.learnerCode ?? 'Pending';
  const displayProgram = profile?.programName ?? 'Not assigned yet';
  const displayBatch = profile?.batchCode ?? 'Not assigned yet';
  const displayTrainer = profile?.trainerName ?? 'Unassigned';
  const displayCampus = profile?.campus ?? 'Campus TBD';
  const displaySync = profile?.recruiterSyncStatus ? formatEnumLabel(profile.recruiterSyncStatus) : 'Not Synced';
  const quickStats = profile
    ? [
        { label: 'Placement Status', value: displayPlacementStatus, tone: 'bg-blue-50 text-gts-primary' },
        { label: 'Readiness Score', value: displayReadiness, tone: 'bg-green-50 text-green-700' },
        { label: 'Attendance', value: displayAttendance, tone: 'bg-orange-50 text-orange-700' },
      ]
    : defaultQuickStats;
  const initials = getInitials(displayName) || 'AJ';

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
    <SectionFrame>
      <View className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-card">
        <View className="gap-5 border-b border-slate-100 bg-slate-50/80 px-5 py-6 md:px-8 md:py-8">
          <View className="flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <View className="flex-row items-center gap-4">
              <View className="h-20 w-20 items-center justify-center rounded-[28px] bg-gts-primary shadow-card md:h-24 md:w-24">
                <Text className="text-2xl font-black text-white md:text-3xl">{initials}</Text>
              </View>
              <View className="flex-1">
                <Text className="text-2xl font-black text-slate-900 md:text-3xl">{displayName}</Text>
                <Text className="mt-2 text-sm text-slate-500">{displayPathway} • {displayRole}</Text>
                <View className="mt-3 flex-row flex-wrap gap-2">
                  <Text className="rounded-full bg-blue-100 px-3 py-1 text-[10px] font-black uppercase tracking-[2px] text-gts-primary">B2 Medical German</Text>
                  <Text className="rounded-full bg-orange-100 px-3 py-1 text-[10px] font-black uppercase tracking-[2px] text-orange-700">Interview Window: 45 Days</Text>
                </View>
              </View>
            </View>

            <View className="self-start rounded-[18px] border border-slate-200 bg-white px-4 py-3 md:self-auto">
              <Text className="text-xs font-bold text-slate-600">{displayLearnerCode}</Text>
            </View>
          </View>

          {isLoading ? (
            <View className="mt-2 flex-row items-center gap-2">
              <ActivityIndicator size="small" color="#0D3B84" />
              <Text className="text-xs font-semibold text-slate-500">Refreshing profile details...</Text>
            </View>
          ) : null}

          {errorMessage ? (
            <View className="mt-2 flex-row items-center justify-between rounded-2xl border border-rose-200 bg-rose-50 px-3 py-2">
              <Text className="mr-3 flex-1 text-xs font-semibold text-rose-700">{errorMessage}</Text>
              <Pressable className="rounded-xl bg-white px-3 py-1.5" onPress={() => void onRetry()}>
                <Text className="text-[10px] font-black uppercase tracking-[1.5px] text-rose-700">Retry</Text>
              </Pressable>
            </View>
          ) : null}

          <View className="flex-col gap-3 md:flex-row">
            {quickStats.map((item) => (
              <View key={item.label} className="flex-1 rounded-[22px] bg-white p-4">
                <Text className="text-[10px] font-black uppercase tracking-[2px] text-slate-400">{item.label}</Text>
                <Text className="mt-3 text-xl font-black text-slate-900">{item.value}</Text>
                <Text className={`mt-3 self-start rounded-full px-3 py-1 text-[10px] font-black uppercase ${item.tone}`}>On Track</Text>
              </View>
            ))}
          </View>
        </View>

        <View className="gap-5 px-5 py-6 md:px-8 md:py-8">
          <View className="flex-col gap-5 lg:flex-row">
            <View className="flex-1 rounded-[24px] border border-slate-200 bg-slate-50/60 p-5">
              <Text className="text-[10px] font-black uppercase tracking-[2px] text-slate-400">Account Overview</Text>
              <View className="mt-4 gap-4">
                <View>
                  <Text className="text-[10px] font-black uppercase tracking-[2px] text-slate-400">Email</Text>
                  <Text className="mt-2 text-sm font-bold text-slate-900">{displayEmail}</Text>
                </View>
                <View>
                  <Text className="text-[10px] font-black uppercase tracking-[2px] text-slate-400">Portal Role</Text>
                  <Text className="mt-2 text-sm font-bold text-slate-900">{displayRole}</Text>
                </View>
                <View>
                  <Text className="text-[10px] font-black uppercase tracking-[2px] text-slate-400">Destination Track</Text>
                  <Text className="mt-2 text-sm font-bold text-slate-900">{displayPathway}</Text>
                </View>
                <View>
                  <Text className="text-[10px] font-black uppercase tracking-[2px] text-slate-400">Program</Text>
                  <Text className="mt-2 text-sm font-bold text-slate-900">{displayProgram}</Text>
                </View>
                <View>
                  <Text className="text-[10px] font-black uppercase tracking-[2px] text-slate-400">Batch</Text>
                  <Text className="mt-2 text-sm font-bold text-slate-900">{displayBatch}</Text>
                </View>
              </View>
            </View>

            <View className="flex-1 rounded-[24px] border border-slate-200 bg-white p-5">
              <Text className="text-[10px] font-black uppercase tracking-[2px] text-slate-400">Badges & Highlights</Text>
              <View className="mt-4 gap-3">
                {[
                  [`Program: ${displayProgram}`, `Current cohort ${displayBatch}`],
                  [`Trainer: ${displayTrainer}`, `Campus: ${displayCampus}`],
                  [`Recruiter Sync: ${displaySync}`, profile?.latestSyncMessage ?? 'Latest sync status available from academy operations.'],
                ].map(([title, subtitle]) => (
                  <View key={title} className="rounded-[20px] bg-slate-50 px-4 py-4">
                    <Text className="text-sm font-bold text-slate-900">{title}</Text>
                    <Text className="mt-1 text-xs leading-5 text-slate-500">{subtitle}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>

          <View className="rounded-[24px] border border-slate-200 bg-white p-5">
            <Text className="text-[10px] font-black uppercase tracking-[2px] text-slate-400">Assigned Programs & Batches</Text>
            <View className="mt-4 gap-3">
              {activeEnrollments.length > 0 ? (
                activeEnrollments.map((enrollment) => (
                  <View key={enrollment.id} className="rounded-[20px] border border-slate-100 bg-slate-50 px-4 py-4">
                    <Text className="text-sm font-bold text-slate-900">{enrollment.programName}</Text>
                    <Text className="mt-1 text-xs text-slate-600">{enrollment.batchCode} • {enrollment.batchName}</Text>
                    <Text className="mt-1 text-[10px] font-black uppercase tracking-[1.5px] text-slate-500">
                      {enrollment.courseName} • {formatEnumLabel(enrollment.batchStatus)}
                    </Text>
                  </View>
                ))
              ) : (
                <View className="rounded-[20px] border border-slate-100 bg-slate-50 px-4 py-4">
                  <Text className="text-sm font-bold text-slate-900">No active enrollment</Text>
                  <Text className="mt-1 text-xs text-slate-500">Your assigned programs and batches will appear here after enrollment.</Text>
                </View>
              )}
            </View>
          </View>

          <View className="rounded-[24px] border border-slate-200 bg-white">
            <View className="border-b border-slate-100 px-5 py-4">
              <Text className="text-lg font-bold text-slate-900">Profile Settings</Text>
              <Text className="mt-1 text-sm text-slate-500">A demo account center for device, notification, and study preferences.</Text>
            </View>

            <View>
              {settingsRows.map((row) => (
                <Pressable key={row.title} className="flex-row items-center gap-4 border-b border-slate-50 px-5 py-4 last:border-b-0">
                  <View className="h-11 w-11 items-center justify-center rounded-2xl bg-slate-100">
                    <MaterialCommunityIcons name={row.icon} size={20} color="#0F172A" />
                  </View>
                  <View className="flex-1">
                    <Text className="text-sm font-bold text-slate-900">{row.title}</Text>
                    <Text className="mt-1 text-xs leading-5 text-slate-500">{row.subtitle}</Text>
                  </View>
                  <View className="rounded-full bg-blue-50 px-3 py-1">
                    <Text className="text-[10px] font-black uppercase tracking-[2px] text-gts-primary">{row.status}</Text>
                  </View>
                </Pressable>
              ))}
            </View>
          </View>

          <View className="rounded-[24px] border border-slate-200 bg-white p-5">
            <Text className="text-[10px] font-black uppercase tracking-[2px] text-slate-400">Account Access</Text>
            <Text className="mt-2 text-sm text-slate-500">Sign out from your session on this device.</Text>
            <Pressable
              accessibilityLabel="Logout"
              accessibilityRole="button"
              accessibilityState={{ busy: isLoggingOut, disabled: isLoggingOut }}
              className={`mt-4 flex-row items-center justify-center gap-2 rounded-[16px] px-4 py-3 ${isLoggingOut ? 'bg-slate-300' : 'bg-slate-900'}`}
              disabled={isLoggingOut}
              onPress={() => void handleLogout()}
            >
              {isLoggingOut ? <ActivityIndicator color="#FFFFFF" size="small" /> : <MaterialCommunityIcons name="logout-variant" size={18} color="#FFFFFF" />}
              <Text className="text-xs font-black uppercase tracking-[1.5px] text-white">{isLoggingOut ? 'Logging out...' : 'Logout'}</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </SectionFrame>
  );
}