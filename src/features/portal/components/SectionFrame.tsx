import type { PropsWithChildren } from 'react';
import { View } from 'react-native';

export function SectionFrame({ children }: PropsWithChildren) {
  return <View className="mx-auto w-full max-w-[1120px] gap-5 md:gap-6">{children}</View>;
}