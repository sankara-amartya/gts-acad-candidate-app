import { Pressable, Text, View } from 'react-native';

import { CandidateProfile } from '../../../types/profile';

type ProgramsSectionProps = {
  profile: CandidateProfile | null;
  onOpenProgram: () => void;
};

function formatEnumLabel(value: string) {
  return value
    .toLowerCase()
    .split('_')
    .map((token) => token.charAt(0).toUpperCase() + token.slice(1))
    .join(' ');
}

export function ProgramsSection({ profile, onOpenProgram }: ProgramsSectionProps) {
  const activeEnrollments = profile?.activeEnrollments ?? [];

  return (
    <View className="mx-auto w-full max-w-[1120px] gap-6 md:gap-8">
      <View className="flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <View>
          <Text className="text-2xl font-black text-slate-900 md:text-3xl">My Programs</Text>
          <Text className="mt-2 text-sm text-slate-500">Track your assigned pathways, batches, and progression status.</Text>
        </View>
        <View className="flex-row flex-wrap gap-2">
          <Pressable className="rounded-2xl border border-slate-200 bg-white px-4 py-2">
            <Text className="text-xs font-bold text-gts-primary">All</Text>
          </Pressable>
          <Pressable className="rounded-2xl border border-slate-200 bg-white px-4 py-2">
            <Text className="text-xs font-bold text-slate-500">Active</Text>
          </Pressable>
          <Pressable className="rounded-2xl border border-slate-200 bg-white px-4 py-2">
            <Text className="text-xs font-bold text-slate-500">Completed</Text>
          </Pressable>
        </View>
      </View>

      <View className="flex-col gap-5 xl:gap-6">
        {activeEnrollments.length > 0 ? (
          activeEnrollments.map((enrollment) => {
            const readiness = Math.max(0, Math.min(100, profile?.readinessPercentage ?? 0));
            const readinessWidth = `${readiness}%` as `${number}%`;
            const badge = enrollment.programCode.slice(0, 2).toUpperCase();
            const trainers = enrollment.trainerNames.length > 0 ? enrollment.trainerNames.join(', ') : 'Unassigned';

            return (
              <View key={enrollment.id} className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-card md:rounded-[32px]">
                <View className="p-5 md:p-6">
                  <View className="mb-6 flex-row items-start justify-between gap-4">
                    <View className="flex-1 flex-row items-center gap-3">
                      <View className="h-14 w-14 items-center justify-center rounded-[20px] bg-slate-50">
                        <Text className="text-lg font-black text-gts-primary">{badge}</Text>
                      </View>
                      <View className="flex-1">
                        <Text className="text-lg font-bold text-slate-900">{enrollment.programName}</Text>
                        <Text className="mt-1 text-[10px] font-black uppercase tracking-[2px] text-slate-500">{enrollment.batchCode} • {enrollment.batchName}</Text>
                      </View>
                    </View>
                    <Text className="rounded-lg bg-green-100 px-2 py-1 text-[10px] font-black uppercase text-green-700">{formatEnumLabel(enrollment.batchStatus)}</Text>
                  </View>

                  <View className="mb-8 gap-2">
                    <Text className="text-xs text-slate-600">Course: {enrollment.courseName}</Text>
                    <Text className="text-xs text-slate-600">Trainers: {trainers}</Text>
                    <Text className="text-xs text-slate-600">Campus: {enrollment.campus ?? 'TBD'}</Text>
                  </View>

                  <View>
                    <View className="mb-2 flex-row items-center justify-between">
                      <Text className="text-[10px] font-black uppercase tracking-[2px] text-slate-400">Pathway Readiness</Text>
                      <Text className="text-[10px] font-bold text-gts-primary">{readiness.toFixed(1)}%</Text>
                    </View>
                    <View className="h-2 rounded-full bg-slate-100">
                      <View className="h-2 rounded-full bg-gts-primary" style={{ width: readinessWidth }} />
                    </View>
                  </View>
                </View>

                <View className="flex-col gap-3 border-t border-slate-100 bg-slate-50 px-5 py-5 sm:flex-row sm:px-6 sm:py-6">
                  <Pressable className="flex-1 rounded-2xl bg-gts-primary py-3" onPress={onOpenProgram}>
                    <Text className="text-center text-xs font-bold text-white">Go to Program</Text>
                  </Pressable>
                  <Pressable className="rounded-2xl border border-slate-200 bg-white px-4 py-3">
                    <Text className="text-xs font-bold text-slate-500">Details</Text>
                  </Pressable>
                </View>
              </View>
            );
          })
        ) : (
          <Pressable className="min-h-[240px] flex-1 items-center justify-center rounded-[28px] border-2 border-dashed border-slate-200 bg-slate-50 px-6 py-8 md:min-h-[280px] md:rounded-[32px] md:px-8 md:py-10">
            <View className="h-16 w-16 items-center justify-center rounded-full bg-white">
              <Text className="text-3xl font-light text-slate-300">+</Text>
            </View>
            <Text className="mt-4 text-lg font-bold text-slate-900">No Program Assignment Yet</Text>
            <Text className="mt-2 max-w-[320px] text-center text-xs leading-5 text-slate-500">
              Your assigned programs and batches will show here once academy enrollment is completed.
            </Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}