import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Pressable, Text, TextInput, View } from 'react-native';

import { SectionFrame } from '../../portal/components/SectionFrame';

export function LabBuddySection() {
  return (
    <SectionFrame>
      <View className="min-h-[620px] overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-card md:min-h-[680px] md:rounded-[32px] md:flex-row">
        <View className="hidden w-[290px] border-r border-slate-100 bg-white p-6 md:flex">
          <View className="flex-1 gap-6">
            <Text className="text-lg font-bold text-slate-900">Language Lab Buddy</Text>
            <View>
              <Text className="mb-3 text-[10px] font-black uppercase tracking-[2px] text-slate-400">Topics</Text>
              <View className="gap-2">
                <Pressable className="flex-row items-center gap-3 rounded-2xl bg-blue-50 px-4 py-3">
                  <MaterialCommunityIcons name="heart-pulse" size={18} color="#0D3B84" />
                  <Text className="text-xs font-bold text-gts-primary">Patient Greetings</Text>
                </Pressable>
                <Pressable className="flex-row items-center gap-3 rounded-2xl px-4 py-3">
                  <MaterialCommunityIcons name="clipboard-text-outline" size={18} color="#64748B" />
                  <Text className="text-xs font-bold text-slate-600">Symptom Reporting</Text>
                </Pressable>
                <Pressable className="flex-row items-center gap-3 rounded-2xl px-4 py-3">
                  <MaterialCommunityIcons name="coffee-outline" size={18} color="#64748B" />
                  <Text className="text-xs font-bold text-slate-600">Colleague Small Talk</Text>
                </Pressable>
              </View>
            </View>
            <View className="mt-auto rounded-[24px] bg-orange-50 p-4">
              <Text className="text-[10px] font-black uppercase tracking-[2px] text-orange-600">Coach Tip</Text>
              <Text className="mt-2 text-[11px] leading-5 text-orange-800">
                Focus on the soft "ch" sound in "ich". Your recent pronunciation score was 72%.
              </Text>
            </View>
          </View>
        </View>

        <View className="flex-1 bg-slate-50/40">
          <View className="flex-row items-center justify-between border-b border-slate-100 bg-white px-5 py-4">
            <View className="flex-row items-center gap-3">
              <View className="h-9 w-9 items-center justify-center rounded-full bg-gts-primary">
                <MaterialCommunityIcons name="robot-outline" size={18} color="#FFFFFF" />
              </View>
              <Text className="text-sm font-bold text-slate-900">AI Tutor: Hans</Text>
            </View>
            <Text className="rounded-lg bg-green-50 px-2 py-1 text-[10px] font-bold text-green-600">Microphone Active</Text>
          </View>

          <View className="gap-3 border-b border-slate-100 bg-white px-4 py-4 md:hidden">
            <View className="flex-row flex-wrap gap-2">
              <Pressable className="flex-row items-center gap-2 rounded-full bg-blue-50 px-3 py-2">
                <MaterialCommunityIcons name="heart-pulse" size={16} color="#0D3B84" />
                <Text className="text-[10px] font-black uppercase tracking-[2px] text-gts-primary">Patient Greetings</Text>
              </Pressable>
              <Pressable className="flex-row items-center gap-2 rounded-full bg-slate-100 px-3 py-2">
                <MaterialCommunityIcons name="clipboard-text-outline" size={16} color="#64748B" />
                <Text className="text-[10px] font-black uppercase tracking-[2px] text-slate-500">Symptom Reporting</Text>
              </Pressable>
            </View>
            <View className="rounded-[20px] bg-orange-50 px-4 py-3">
              <Text className="text-[10px] font-black uppercase tracking-[2px] text-orange-600">Coach Tip</Text>
              <Text className="mt-2 text-xs leading-5 text-orange-800">Slow down slightly on soft consonants and keep eye contact phrases warm and natural.</Text>
            </View>
          </View>

          <View className="flex-1 gap-4 px-4 py-5 md:px-6 md:py-6">
            <View className="max-w-[92%] flex-row gap-3 self-start md:max-w-[82%]">
              <View className="mt-1 h-8 w-8 rounded-full bg-slate-200" />
              <View className="flex-1 rounded-[24px] border border-slate-100 bg-white p-4 shadow-sm">
                <Text className="text-sm leading-6 text-slate-700">
                  Guten Tag, Alex! Lass uns das Patientengesprach uben. Wie begrusst du einen Patienten am Morgen?
                </Text>
              </View>
            </View>

            <View className="max-w-[92%] flex-row gap-3 self-end md:max-w-[82%]">
              <View className="flex-1 rounded-[24px] bg-gts-primary p-4 shadow-card">
                <Text className="text-sm leading-6 text-white">Guten Morgen, Herr Schmidt. Wie fuhlen Sie sich heute?</Text>
              </View>
              <View className="mt-1 h-8 w-8 rounded-full bg-gts-primary" />
            </View>

            <View className="max-w-[92%] flex-row gap-3 self-start md:max-w-[82%]">
              <View className="mt-1 h-8 w-8 rounded-full bg-slate-200" />
              <View className="flex-1 rounded-[24px] border border-slate-100 bg-white p-4 shadow-sm">
                <View className="mb-2 flex-row items-center gap-2">
                  <MaterialCommunityIcons name="star-four-points-outline" size={16} color="#16A34A" />
                  <Text className="text-[10px] font-black uppercase tracking-[2px] text-green-600">Pronunciation Score: 94%</Text>
                </View>
                <Text className="text-sm leading-6 text-slate-700">
                  Perfect! Your pitch and clarity are strong. Add slightly more empathy in the next response.
                </Text>
              </View>
            </View>
          </View>

          <View className="border-t border-slate-100 bg-white p-4 md:p-5">
            <View className="flex-row items-center gap-3 rounded-[24px] bg-slate-100 p-2 pr-4">
              <Pressable className="h-12 w-12 items-center justify-center rounded-2xl bg-gts-primary">
                <MaterialCommunityIcons name="microphone" size={24} color="#FFFFFF" />
              </Pressable>
              <TextInput
                placeholder="Speak now or type your response..."
                placeholderTextColor="#94A3B8"
                className="flex-1 text-sm text-slate-700"
              />
              <Pressable>
                <MaterialCommunityIcons name="send" size={20} color="#64748B" />
              </Pressable>
            </View>
          </View>
        </View>
      </View>
    </SectionFrame>
  );
}