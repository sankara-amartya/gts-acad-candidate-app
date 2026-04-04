import { Text, View } from 'react-native';

import { SectionFrame } from './SectionFrame';

type SimpleCenterSectionProps = {
  title: string;
  subtitle: string;
};

export function SimpleCenterSection({ title, subtitle }: SimpleCenterSectionProps) {
  return (
    <SectionFrame>
      <View className="items-center rounded-[28px] border border-slate-200 bg-white px-5 py-12 shadow-card md:rounded-[32px] md:px-6 md:py-16">
        <Text className="text-center text-2xl font-black text-slate-900 md:text-3xl">{title}</Text>
        <Text className="mt-3 max-w-[560px] text-center text-sm leading-6 text-slate-500">{subtitle}</Text>
      </View>
    </SectionFrame>
  );
}