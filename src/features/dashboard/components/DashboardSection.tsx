import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';

type DashboardSectionProps = {
  onOpenProgram: () => void;
};

export function DashboardSection({ onOpenProgram }: DashboardSectionProps) {
  return (
    <View className="mx-auto w-full max-w-[1120px] gap-6 md:gap-8">
      <View className="overflow-hidden rounded-[28px] bg-gts-primary px-5 py-6 shadow-card md:rounded-[32px] md:px-8 md:py-10 lg:px-12">
        <View className="max-w-[720px]">
          <View className="mb-5 flex-row flex-wrap items-center gap-3 md:mb-6">
            <Text className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[10px] font-black uppercase tracking-[2px] text-white">
              B2 German Pathway
            </Text>
            <Text className="rounded-full border border-orange-400/20 bg-orange-400/10 px-3 py-1 text-[10px] font-black uppercase tracking-[2px] text-orange-300">
              Destination: Germany
            </Text>
          </View>
          <Text className="text-3xl font-black leading-tight text-white md:text-4xl lg:text-5xl">Master your future in Germany.</Text>
          <Text className="mt-4 max-w-[560px] text-sm leading-6 text-blue-100">
            You are 12% more ready than last week. Your destination hospital interview is estimated in 45 days.
          </Text>
          <View className="mt-7 flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4 md:mt-8">
            <Pressable className="rounded-[20px] bg-white px-6 py-4 sm:px-7" onPress={onOpenProgram}>
              <Text className="text-sm font-bold text-gts-primary">Resume Learning</Text>
            </Pressable>
            <Pressable className="rounded-[20px] border border-white/20 bg-white/10 px-6 py-4 sm:px-7">
              <Text className="text-sm font-bold text-white">Practice Speaking</Text>
            </Pressable>
          </View>
        </View>
      </View>

      <View className="gap-4">
        <View className="flex-row items-center gap-2">
          <MaterialCommunityIcons name="calendar-check-outline" size={20} color="#0D3B84" />
          <Text className="text-xl font-bold text-slate-900">Today&apos;s Focus</Text>
        </View>
        <View className="flex-col gap-4 md:flex-row md:flex-wrap xl:flex-nowrap">
          {[
            {
              icon: 'play-circle-outline' as const,
              tone: 'bg-blue-50',
              iconColor: '#0D3B84',
              label: 'Lesson',
              title: 'Hospital Etiquette B2',
              subtitle: '20 mins remaining',
              subtitleClass: 'text-slate-500',
            },
            {
              icon: 'help-circle-outline' as const,
              tone: 'bg-orange-50',
              iconColor: '#EA580C',
              label: 'Quiz',
              title: 'Dative Case Sprint',
              subtitle: '+150 XP Reward',
              subtitleClass: 'text-orange-600',
            },
            {
              icon: 'account-group-outline' as const,
              tone: 'bg-purple-50',
              iconColor: '#7C3AED',
              label: 'Live',
              title: 'Speaking Masterclass',
              subtitle: 'Starts in 12m',
              subtitleClass: 'text-purple-600',
            },
            {
              icon: 'microphone-outline' as const,
              tone: 'bg-green-50',
              iconColor: '#16A34A',
              label: 'Tools',
              title: 'Language Lab',
              subtitle: 'Practice 5 common phrases',
              subtitleClass: 'text-slate-500',
            },
          ].map((item) => (
            <View key={item.title} className="w-full rounded-[24px] border border-slate-200 bg-white p-4 shadow-card md:w-[48%] md:p-5 xl:flex-1">
              <View className={`h-10 w-10 items-center justify-center rounded-2xl ${item.tone}`}>
                <MaterialCommunityIcons name={item.icon} size={20} color={item.iconColor} />
              </View>
              <Text className="mt-4 text-[10px] font-black uppercase tracking-[2px] text-slate-400">{item.label}</Text>
              <Text className="mt-2 text-base font-bold text-slate-900">{item.title}</Text>
              <Text className={`mt-2 text-[10px] font-bold ${item.subtitleClass}`}>{item.subtitle}</Text>
            </View>
          ))}
        </View>
      </View>

      <View className="flex-col gap-6 lg:flex-row lg:gap-8">
        <View className="gap-6 lg:flex-[2]">
          <View className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-card md:rounded-[32px] md:p-8">
            <View className="mb-6 flex-col gap-3 md:mb-8 md:flex-row md:items-start md:justify-between">
              <View>
                <Text className="text-xl font-bold text-slate-900 md:text-2xl">Performance Snapshot</Text>
                <Text className="mt-2 text-sm text-slate-500">Based on last 30 days of activity</Text>
              </View>
              <Pressable>
                <Text className="text-xs font-bold text-gts-primary">Full Analytics</Text>
              </Pressable>
            </View>
            <View className="flex-row flex-wrap justify-between gap-y-6">
              {[
                { label: 'Speaking', value: '80%', tone: 'border-gts-primary' },
                { label: 'Grammar', value: '65%', tone: 'border-orange-500' },
                { label: 'Attendance', value: '90%', tone: 'border-green-500' },
                { label: 'Interview', value: '50%', tone: 'border-purple-500' },
              ].map((metric) => (
                <View key={metric.label} className="w-[48%] items-center md:w-[22%]">
                  <View className={`h-14 w-14 items-center justify-center rounded-full border-4 md:h-16 md:w-16 ${metric.tone}`}>
                    <Text className="text-xs font-black text-slate-900">{metric.value}</Text>
                  </View>
                  <Text className="mt-3 text-[10px] font-black uppercase tracking-[2px] text-slate-400">{metric.label}</Text>
                </View>
              ))}
            </View>
          </View>

          <View className="gap-4">
            <Text className="text-xl font-bold text-slate-900">Recommended For You</Text>
            <View className="flex-col gap-4 md:flex-row">
              {[
                {
                  icon: 'alert-outline' as const,
                  tone: 'bg-red-50',
                  color: '#DC2626',
                  title: 'Medical Vocab Sprint',
                  subtitle: 'Master 20 surgery-related terms',
                },
                {
                  icon: 'account-plus-outline' as const,
                  tone: 'bg-blue-50',
                  color: '#0D3B84',
                  title: 'Visa Intro Prep',
                  subtitle: 'Practice your personal introduction',
                },
              ].map((item) => (
                <View key={item.title} className="flex-row items-center gap-4 rounded-[24px] border border-slate-200 bg-white p-4 shadow-card md:flex-1">
                  <View className={`h-12 w-12 items-center justify-center rounded-2xl ${item.tone}`}>
                    <MaterialCommunityIcons name={item.icon} size={24} color={item.color} />
                  </View>
                  <View className="flex-1">
                    <Text className="text-sm font-bold text-slate-900">{item.title}</Text>
                    <Text className="mt-1 text-[11px] text-slate-500">{item.subtitle}</Text>
                  </View>
                  <Pressable className="rounded-xl bg-slate-50 p-2">
                    <MaterialCommunityIcons name="chevron-right" size={18} color="#0D3B84" />
                  </Pressable>
                </View>
              ))}
            </View>
          </View>
        </View>

        <View className="gap-4 lg:flex-1">
          <View className="flex-row items-center justify-between">
            <Text className="text-xl font-bold text-slate-900">Leaderboard</Text>
            <Pressable>
              <Text className="text-xs font-bold text-gts-primary">View All</Text>
            </Pressable>
          </View>
          <View className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-card md:rounded-[32px]">
            <View className="flex-row items-center justify-between border-b border-slate-100 bg-slate-50 px-4 py-4">
              <Text className="text-[10px] font-black uppercase tracking-[2px] text-slate-500">Top Performers</Text>
              <Text className="text-[10px] font-bold text-slate-400">Weekly</Text>
            </View>
            <View>
              {[
                { rank: '01', name: 'Sarah Kim', score: '1,240 XP', badge: 'SK', tone: 'bg-yellow-100 text-yellow-700' },
                { rank: '02', name: 'Rahul A.', score: '1,180 XP', badge: 'RA', tone: 'bg-slate-100 text-slate-700' },
              ].map((item) => (
                <View key={item.rank} className="flex-row items-center gap-3 border-b border-slate-50 px-4 py-4">
                  <Text className="w-6 text-sm font-black text-slate-300">{item.rank}</Text>
                  <View className={`h-8 w-8 items-center justify-center rounded-full ${item.tone}`}>
                    <Text className="text-xs font-bold">{item.badge}</Text>
                  </View>
                  <View className="flex-1">
                    <Text className="text-xs font-bold text-slate-900">{item.name}</Text>
                    <Text className="mt-1 text-[10px] text-slate-500">{item.score}</Text>
                  </View>
                  <MaterialCommunityIcons
                    name={item.rank === '01' ? 'arrow-up' : 'minus'}
                    size={14}
                    color={item.rank === '01' ? '#16A34A' : '#CBD5E1'}
                  />
                </View>
              ))}
              <View className="flex-row items-center gap-3 bg-blue-50/60 px-4 py-4">
                <Text className="w-6 text-sm font-black text-gts-primary">12</Text>
                <View className="h-8 w-8 items-center justify-center rounded-full bg-gts-primary">
                  <Text className="text-xs font-bold text-white">AJ</Text>
                </View>
                <View className="flex-1">
                  <Text className="text-xs font-bold text-gts-primary">Alex J. (You)</Text>
                  <Text className="mt-1 text-[10px] text-slate-500">840 XP</Text>
                </View>
                <Text className="text-[9px] font-black text-green-600">+3 ↑</Text>
              </View>
            </View>
            <View className="bg-orange-50 px-4 py-4">
              <Text className="text-center text-[10px] font-black text-orange-700">Unlock Legendary rank to view rewards</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}