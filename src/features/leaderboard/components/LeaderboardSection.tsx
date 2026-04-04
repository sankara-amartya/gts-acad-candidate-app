import { Pressable, Text, View } from 'react-native';

import { SectionFrame } from '../../portal/components/SectionFrame';

export function LeaderboardSection() {
  return (
    <SectionFrame>
      <View className="items-center gap-2">
        <Text className="text-center text-3xl font-black text-slate-900 md:text-4xl">Hall of Achievement</Text>
        <Text className="text-center text-sm text-slate-500">Top candidates this week across all global pathways</Text>
      </View>

      <View className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-card md:rounded-[40px]">
        <View className="flex-row border-b border-slate-100 bg-slate-50/60">
          <Pressable className="flex-1 border-b-2 border-gts-primary py-4">
            <Text className="text-center text-xs font-bold text-gts-primary md:text-sm">Global</Text>
          </Pressable>
          <Pressable className="flex-1 py-4">
            <Text className="text-center text-xs font-bold text-slate-400 md:text-sm">My Batch</Text>
          </Pressable>
          <Pressable className="flex-1 py-4">
            <Text className="text-center text-xs font-bold text-slate-400 md:text-sm">My Program</Text>
          </Pressable>
        </View>

        <View className="p-2">
          <View className="flex-row items-start border-b border-slate-50 px-3 py-5 md:items-center md:px-4 md:py-6">
            <Text className="w-10 text-center text-2xl font-black text-yellow-500 md:w-12 md:text-3xl">1</Text>
            <View className="mx-3 h-11 w-11 items-center justify-center rounded-full border-2 border-yellow-400 bg-slate-100 md:mx-4 md:h-12 md:w-12">
              <Text className="text-sm font-bold text-slate-800">SM</Text>
            </View>
            <View className="flex-1 gap-3 sm:flex-row sm:items-center sm:justify-between">
              <View className="flex-1">
                <Text className="text-sm font-bold text-slate-900 md:text-base">Sonia Miller</Text>
                <Text className="mt-1 text-[10px] font-black uppercase tracking-[2px] text-slate-500">Berlin Pathway • Lv. 42</Text>
              </View>
              <View className="self-start rounded-full bg-orange-100 px-3 py-1">
                <Text className="text-xs font-bold text-orange-700">14,200 XP</Text>
              </View>
            </View>
          </View>

          <View className="flex-row items-start rounded-[24px] bg-blue-50/70 px-3 py-5 md:items-center md:px-4 md:py-6">
            <Text className="w-10 text-center text-2xl font-black text-gts-primary md:w-12">12</Text>
            <View className="mx-3 h-11 w-11 items-center justify-center rounded-full bg-gts-primary md:mx-4 md:h-12 md:w-12">
              <Text className="text-sm font-bold text-white">AJ</Text>
            </View>
            <View className="flex-1 gap-3 sm:flex-row sm:items-center sm:justify-between">
              <View className="flex-1">
                <Text className="text-sm font-bold text-gts-primary md:text-base">Alex Johnson (You)</Text>
                <Text className="mt-1 text-[10px] font-black uppercase tracking-[2px] text-slate-500">Munich Pathway • Lv. 14</Text>
              </View>
              <View className="self-start rounded-full bg-blue-100 px-3 py-1">
                <Text className="text-xs font-bold text-gts-primary">8,450 XP</Text>
              </View>
            </View>
          </View>
        </View>
      </View>
    </SectionFrame>
  );
}