import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';

import { SectionFrame } from '../../portal/components/SectionFrame';

function Pill({ children, tone = 'slate' }: { children: React.ReactNode; tone?: 'slate' | 'blue' | 'orange' | 'green' }) {
  const toneClass =
    tone === 'blue'
      ? 'bg-blue-100 text-gts-primary'
      : tone === 'orange'
        ? 'bg-orange-100 text-orange-700'
        : tone === 'green'
          ? 'bg-green-100 text-green-700'
          : 'bg-slate-100 text-slate-600';

  return <Text className={`rounded-lg px-2 py-1 text-[10px] font-bold uppercase ${toneClass}`}>{children}</Text>;
}

function IconBadge({ icon, tone }: { icon: keyof typeof MaterialCommunityIcons.glyphMap; tone: string }) {
  return (
    <View className={`h-14 w-14 items-center justify-center rounded-2xl ${tone}`}>
      <MaterialCommunityIcons name={icon} size={28} color="#0F172A" />
    </View>
  );
}

export function ChallengesSection() {
  return (
    <SectionFrame>
      <View className="flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <View>
          <Text className="text-2xl font-black text-slate-900 md:text-3xl">Games & Challenges</Text>
          <Text className="mt-2 text-sm text-slate-500">Gamified learning to sharpen your clinical and linguistic skills</Text>
        </View>
        <View className="rounded-[24px] border border-orange-100 bg-orange-50 px-4 py-3 md:min-w-[240px]">
          <Text className="text-[10px] font-black uppercase tracking-[2px] text-orange-500">Double XP Event</Text>
          <View className="mt-2 flex-row items-center justify-between">
            <Text className="text-xs font-bold text-orange-700">Ends in 04:22:12</Text>
            <View className="h-10 w-10 items-center justify-center rounded-2xl bg-orange-500">
              <MaterialCommunityIcons name="fire" size={22} color="#FFFFFF" />
            </View>
          </View>
        </View>
      </View>

      <View className="flex-col gap-4 xl:flex-row">
        <View className="flex-1 rounded-[28px] border border-slate-200 bg-white p-5 shadow-card md:rounded-[32px] md:p-6">
          <IconBadge icon="format-letter-case" tone="bg-indigo-50" />
          <Text className="mt-6 text-xl font-bold text-slate-900">Vocabulary Match</Text>
          <Text className="mt-2 text-xs leading-5 text-slate-500">
            Match 50 clinical German words with their English equivalents in a fast-paced sprint mode.
          </Text>
          <View className="mt-6 flex-col items-start gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <View className="flex-row items-center gap-2">
              <Pill>Easy</Pill>
              <Text className="text-[10px] font-bold text-gts-primary">+200 XP</Text>
            </View>
            <Pressable className="rounded-2xl bg-gts-primary px-6 py-3">
              <Text className="text-xs font-bold text-white">Play Now</Text>
            </Pressable>
          </View>
        </View>

        <View className="flex-1 rounded-[28px] border border-slate-200 bg-white p-5 shadow-card md:rounded-[32px] md:p-6">
          <IconBadge icon="microphone-message" tone="bg-red-50" />
          <Text className="mt-6 text-xl font-bold text-slate-900">Pronunciation Sprint</Text>
          <Text className="mt-2 text-xs leading-5 text-slate-500">
            Speak 10 complex medical sentences and get immediate AI feedback on clarity and accent.
          </Text>
          <View className="mt-6 flex-col items-start gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <View className="flex-row items-center gap-2">
              <Pill tone="orange">Hard</Pill>
              <Text className="text-[10px] font-bold text-gts-primary">+500 XP</Text>
            </View>
            <Pressable className="rounded-2xl bg-gts-primary px-6 py-3">
              <Text className="text-xs font-bold text-white">Play Now</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </SectionFrame>
  );
}