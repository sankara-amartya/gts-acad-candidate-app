import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Pressable, ScrollView, Text, View } from 'react-native';

import { ProgramTabId } from '../../portal/types/navigation';

type ProgramDetailSectionProps = {
  activeTab: ProgramTabId;
  onBack: () => void;
  onChangeTab: (id: ProgramTabId) => void;
};

export function ProgramDetailSection({ activeTab, onBack, onChangeTab }: ProgramDetailSectionProps) {
  const tabs: { id: ProgramTabId; label: string }[] = [
    { id: 'modules', label: 'Modules' },
    { id: 'assessments', label: 'Assessments' },
    { id: 'live', label: 'Live Classes' },
    { id: 'resources', label: 'Resources' },
    { id: 'pathway', label: 'Migration Pathway' },
  ];

  return (
    <View className="mx-auto w-full max-w-[1120px] gap-5 md:gap-6">
      <Pressable className="flex-row items-center gap-2 self-start" onPress={onBack}>
        <MaterialCommunityIcons name="arrow-left" size={18} color="#64748B" />
        <Text className="text-sm font-bold text-slate-500">Back</Text>
      </Pressable>

      <View className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-card md:rounded-[32px]">
        <View className="flex-col gap-6 border-b border-slate-100 bg-slate-50/50 px-5 py-6 md:px-8 md:py-10 lg:flex-row lg:items-center lg:justify-between">
          <View className="flex-1 flex-row items-start gap-4 md:gap-6">
            <View className="h-16 w-16 items-center justify-center rounded-[20px] border border-slate-200 bg-white md:h-20 md:w-20 md:rounded-[24px]">
              <Text className="text-xl font-black text-gts-primary">DE</Text>
            </View>
            <View className="flex-1">
              <View className="mb-2 flex-row flex-wrap items-center gap-2">
                <Text className="rounded-md bg-blue-100 px-2 py-1 text-[10px] font-black uppercase text-blue-700">Active Pathway</Text>
                <Text className="text-xs text-slate-400">B2 Certification</Text>
              </View>
              <Text className="text-2xl font-black text-slate-900 md:text-3xl">German B2 for Medical Professionals</Text>
              <Text className="mt-3 max-w-[620px] text-sm leading-6 text-slate-500">
                Intensive training focused on clinical conversations, document reporting, and ethics in the German healthcare system.
              </Text>
            </View>
          </View>

          <View className="gap-4 lg:items-end">
            <View>
              <Text className="text-[10px] font-black uppercase tracking-[2px] text-slate-400">Weekly Momentum</Text>
              <Text className="mt-2 text-xs font-bold text-orange-600">+12% Higher</Text>
            </View>
            <Pressable className="self-start rounded-2xl bg-gts-primary px-6 py-3 lg:self-auto">
              <Text className="text-xs font-bold text-white">Resume Module 4</Text>
            </Pressable>
          </View>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="max-h-16 border-b border-slate-100"
          contentContainerClassName="px-4 md:px-6"
        >
          {tabs.map((tab) => {
            const isActive = tab.id === activeTab;

            return (
              <Pressable
                key={tab.id}
                onPress={() => onChangeTab(tab.id)}
                className={`mr-4 border-b-2 py-4 md:mr-6 ${isActive ? 'border-gts-primary' : 'border-transparent'}`}
              >
                <Text className={`text-xs font-semibold md:text-sm ${isActive ? 'text-gts-primary' : 'text-slate-500'}`}>{tab.label}</Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <View className="p-5 md:p-8">
          {activeTab === 'modules' ? (
            <View className="gap-4">
              <View className="flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <Text className="text-lg font-bold text-slate-900">Curriculum Structure</Text>
                <Text className="text-xs text-slate-500">6 of 12 Modules Unlocked</Text>
              </View>

              <View className="flex-col gap-4 rounded-[24px] border border-blue-100 bg-blue-50/60 p-4 sm:flex-row sm:items-center sm:justify-between">
                <View className="flex-1 flex-row items-center gap-4">
                  <View className="h-10 w-10 items-center justify-center rounded-2xl bg-white">
                    <MaterialCommunityIcons name="check-circle-outline" size={20} color="#0D3B84" />
                  </View>
                  <View className="flex-1">
                    <Text className="text-sm font-bold text-slate-900">Module 1: Professional Introduction</Text>
                    <Text className="mt-1 text-[10px] text-slate-500">Completed on 12 Oct • 4 Lessons</Text>
                  </View>
                </View>
                <Pressable className="self-start rounded-lg border border-blue-100 bg-white px-4 py-2 sm:self-auto">
                  <Text className="text-[10px] font-bold text-gts-primary">Review</Text>
                </Pressable>
              </View>

              <View className="flex-col gap-4 rounded-[24px] border-2 border-gts-primary bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
                <View className="flex-1 flex-row items-center gap-4">
                  <View className="h-10 w-10 items-center justify-center rounded-2xl bg-gts-primary">
                    <MaterialCommunityIcons name="play" size={18} color="#FFFFFF" />
                  </View>
                  <View className="flex-1">
                    <Text className="text-sm font-bold text-slate-900">Module 4: Patient Documentation</Text>
                    <Text className="mt-1 text-[10px] text-slate-500">Current Progress: 45% • 8 Lessons</Text>
                  </View>
                </View>
                <Pressable className="self-start rounded-lg bg-gts-primary px-5 py-2 sm:self-auto">
                  <Text className="text-xs font-bold text-white">Continue</Text>
                </Pressable>
              </View>

              <View className="flex-col gap-4 rounded-[24px] border border-slate-100 bg-slate-50 p-4 opacity-70 sm:flex-row sm:items-center sm:justify-between">
                <View className="flex-1 flex-row items-center gap-4">
                  <View className="h-10 w-10 items-center justify-center rounded-2xl bg-slate-200">
                    <MaterialCommunityIcons name="lock-outline" size={18} color="#94A3B8" />
                  </View>
                  <View className="flex-1">
                    <Text className="text-sm font-bold text-slate-900">Module 5: Legal & Ethics</Text>
                    <Text className="mt-1 text-[10px] text-slate-500">Unlocks after Module 4</Text>
                  </View>
                </View>
              </View>
            </View>
          ) : null}

          {activeTab === 'live' ? (
            <View className="gap-6">
              <View className="overflow-hidden rounded-[28px] bg-slate-900 p-5 md:rounded-[32px] md:p-8">
                <View className="flex-col gap-8 md:flex-row md:items-center md:justify-between">
                  <View className="max-w-[520px]">
                    <Text className="text-[10px] font-black uppercase tracking-[2px] text-red-400">Next Live Session</Text>
                    <Text className="mt-4 text-2xl font-black text-white md:text-3xl">Hospital Simulation: Emergency Room Conversations</Text>
                    <Text className="mt-3 text-sm leading-6 text-slate-400">
                      Join Trainer Helga for a live role-play session focused on Dative cases in urgent care scenarios.
                    </Text>
                    <View className="mt-6 flex-row items-center gap-4">
                      <View className="rounded-2xl bg-white/10 px-4 py-3">
                        <Text className="text-[10px] font-black uppercase tracking-[2px] text-slate-400">Starts In</Text>
                        <Text className="mt-1 text-xl font-bold text-white">12:45</Text>
                      </View>
                      <Pressable className="rounded-2xl bg-white px-6 py-3">
                        <Text className="text-sm font-bold text-slate-900">Join Room</Text>
                      </Pressable>
                    </View>
                  </View>

                  <View className="items-center">
                    <View className="mb-4 h-24 w-24 items-center justify-center rounded-full border-4 border-white/20 bg-slate-700">
                      <Text className="text-2xl font-bold text-white">HW</Text>
                    </View>
                    <Text className="font-bold text-white">Helga Weber</Text>
                    <Text className="text-xs text-slate-400">Senior German Educator</Text>
                  </View>
                </View>
              </View>

              <View>
                <Text className="mb-4 text-lg font-bold text-slate-900">Past Recordings</Text>
                <View className="rounded-[24px] border border-slate-200 bg-white p-4 shadow-card md:max-w-[320px]">
                  <View className="mb-3 aspect-video items-center justify-center rounded-2xl bg-slate-100">
                    <MaterialCommunityIcons name="play-circle-outline" size={40} color="#CBD5E1" />
                  </View>
                  <Text className="text-xs font-bold text-slate-900">Basics of Nominative vs Accusative</Text>
                  <Text className="mt-1 text-[10px] text-slate-500">Recorded 2 days ago</Text>
                </View>
              </View>
            </View>
          ) : null}

          {activeTab === 'pathway' ? (
            <View className="gap-8 py-4">
              {[
                {
                  title: 'Stage 1: Intensive Training',
                  subtitle: 'Complete B2 level coursework and specialized medical German terminology modules.',
                  badge: '85% COMPLETED',
                  badgeTone: 'bg-green-100 text-green-700',
                  active: false,
                },
                {
                  title: 'Stage 2: Career Preparation',
                  subtitle: 'Employer interview simulations, resume localization, and mock clinical assessments.',
                  badge: 'CURRENT ACTIVE',
                  badgeTone: 'bg-blue-100 text-blue-700',
                  active: true,
                },
                {
                  title: 'Stage 3: Legal & Migration',
                  subtitle: 'Visa filing, document attestation, and employer contract signing.',
                  badge: 'LOCKED',
                  badgeTone: 'bg-slate-100 text-slate-500',
                  active: false,
                },
              ].map((stage, index) => (
                <View key={stage.title} className="flex-row items-start gap-4">
                  <View
                    className={`mt-1 h-10 w-10 items-center justify-center rounded-full border-4 md:h-12 md:w-12 ${
                      stage.active ? 'border-gts-primary bg-white' : index === 0 ? 'border-green-500 bg-green-500' : 'border-slate-200 bg-white'
                    }`}
                  >
                    <Text className={`font-bold ${stage.active ? 'text-gts-primary' : index === 0 ? 'text-white' : 'text-slate-300'}`}>
                      {index + 1}
                    </Text>
                  </View>
                  <View className="flex-1">
                    <Text className="text-base font-bold text-slate-900">{stage.title}</Text>
                    <Text className="mt-1 text-xs leading-5 text-slate-500">{stage.subtitle}</Text>
                    <Text className={`mt-3 self-start rounded-full px-3 py-1 text-[10px] font-black uppercase ${stage.badgeTone}`}>
                      {stage.badge}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          ) : null}

          {activeTab === 'assessments' ? (
            <View className="items-center py-16">
              <MaterialCommunityIcons name="clipboard-list-outline" size={48} color="#CBD5E1" />
              <Text className="mt-4 text-lg font-bold text-slate-900">No Pending Assessments</Text>
              <Text className="mt-2 text-center text-xs text-slate-500">You have cleared all required quizzes for Module 3.</Text>
            </View>
          ) : null}

          {activeTab === 'resources' ? (
            <View className="items-center py-16">
              <MaterialCommunityIcons name="folder-outline" size={48} color="#CBD5E1" />
              <Text className="mt-4 text-lg font-bold text-slate-900">Resources Library</Text>
              <Text className="mt-2 text-center text-xs text-slate-500">Role-play scripts, vocabulary sheets, and destination prep material are listed here.</Text>
            </View>
          ) : null}
        </View>
      </View>
    </View>
  );
}