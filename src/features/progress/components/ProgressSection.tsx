import { Text, View } from 'react-native';

import { SectionFrame } from '../../portal/components/SectionFrame';

export function ProgressSection() {
  return (
    <SectionFrame>
      <View className="flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <Text className="text-2xl font-black text-slate-900 md:text-3xl">Analytics & Progress</Text>
        <Text className="text-xs font-bold text-slate-500">Data updated 2 mins ago</Text>
      </View>

      <View className="flex-col gap-4 lg:flex-row">
        <View className="flex-1 flex-col items-start gap-4 rounded-[28px] border border-slate-200 bg-white p-5 shadow-card sm:flex-row sm:items-center sm:gap-6 md:rounded-[32px] md:p-6">
          <View className="h-16 w-16 items-center justify-center rounded-full border-[6px] border-gts-primary md:h-20 md:w-20">
            <Text className="text-lg font-black text-slate-900">72%</Text>
          </View>
          <View>
            <Text className="text-[10px] font-black uppercase tracking-[2px] text-slate-400">Global Readiness</Text>
            <Text className="mt-1 text-2xl font-black text-slate-900 md:text-3xl">72.4%</Text>
            <Text className="mt-1 text-[10px] font-bold text-green-600">+4.2% from last week</Text>
          </View>
        </View>

        <View className="flex-1 rounded-[28px] border border-slate-200 bg-white p-5 shadow-card md:rounded-[32px] md:p-6">
          <Text className="text-[10px] font-black uppercase tracking-[2px] text-slate-400">Weekly Study Time</Text>
          <View className="mt-6 h-20 flex-row items-end gap-2">
            <View className="h-8 flex-1 rounded-t-md bg-slate-100" />
            <View className="h-12 flex-1 rounded-t-md bg-slate-100" />
            <View className="h-16 flex-1 rounded-t-md bg-gts-primary" />
            <View className="h-10 flex-1 rounded-t-md bg-slate-100" />
            <View className="h-8 flex-1 rounded-t-md bg-slate-100" />
          </View>
        </View>
      </View>
    </SectionFrame>
  );
}