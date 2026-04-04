import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Pressable, Text, TextInput, View } from 'react-native';

import { SectionFrame } from '../../portal/components/SectionFrame';

export function SupportSection() {
  return (
    <SectionFrame>
      <Text className="text-2xl font-black text-slate-900 md:text-3xl">How can we help?</Text>

      <View className="flex-col gap-4 lg:flex-row">
        <View className="flex-1 items-center rounded-[28px] border border-slate-200 bg-white p-5 shadow-card md:rounded-[32px] md:p-6">
          <View className="h-14 w-14 items-center justify-center rounded-2xl bg-green-50">
            <MaterialCommunityIcons name="message-text-outline" size={28} color="#16A34A" />
          </View>
          <Text className="mt-4 text-lg font-bold text-slate-900">WhatsApp Support</Text>
          <Text className="mt-2 text-center text-xs leading-5 text-slate-500">Chat with a dedicated academic advisor instantly.</Text>
          <Pressable className="mt-5 w-full rounded-2xl bg-green-600 py-3">
            <Text className="text-center text-xs font-bold text-white">Open WhatsApp</Text>
          </Pressable>
        </View>

        <View className="flex-1 items-center rounded-[28px] border border-slate-200 bg-white p-5 shadow-card md:rounded-[32px] md:p-6">
          <View className="h-14 w-14 items-center justify-center rounded-2xl bg-blue-50">
            <MaterialCommunityIcons name="phone-outline" size={28} color="#0D3B84" />
          </View>
          <Text className="mt-4 text-lg font-bold text-slate-900">Book Counselling</Text>
          <Text className="mt-2 text-center text-xs leading-5 text-slate-500">15-minute 1-on-1 session for migration guidance.</Text>
          <Pressable className="mt-5 w-full rounded-2xl bg-gts-primary py-3">
            <Text className="text-center text-xs font-bold text-white">Schedule Call</Text>
          </Pressable>
        </View>

        <View className="flex-1 items-center rounded-[28px] border border-slate-200 bg-white p-5 shadow-card md:rounded-[32px] md:p-6">
          <View className="h-14 w-14 items-center justify-center rounded-2xl bg-purple-50">
            <MaterialCommunityIcons name="ticket-outline" size={28} color="#7C3AED" />
          </View>
          <Text className="mt-4 text-lg font-bold text-slate-900">Technical Help</Text>
          <Text className="mt-2 text-center text-xs leading-5 text-slate-500">Raise a support ticket for portal access issues.</Text>
          <Pressable className="mt-5 w-full rounded-2xl bg-slate-900 py-3">
            <Text className="text-center text-xs font-bold text-white">Create Ticket</Text>
          </Pressable>
        </View>
      </View>

      <View className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-card md:rounded-[32px]">
        <View className="flex-col gap-4 border-b border-slate-100 bg-slate-50/60 px-6 py-5 md:flex-row md:items-center md:justify-between">
          <Text className="text-lg font-bold text-slate-900">Frequently Asked Questions</Text>
          <View className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 md:w-64">
            <View className="flex-row items-center gap-2">
              <MaterialCommunityIcons name="magnify" size={14} color="#94A3B8" />
              <TextInput placeholder="Search FAQs..." placeholderTextColor="#94A3B8" className="flex-1 text-[10px] text-slate-700" />
            </View>
          </View>
        </View>

        <View>
          {['How long does the B2 certification take?', 'When can I apply for my migration visa?'].map((question) => (
            <Pressable key={question} className="flex-row items-center justify-between border-b border-slate-50 px-6 py-6">
              <Text className="text-sm font-bold text-slate-700">{question}</Text>
              <MaterialCommunityIcons name="plus" size={18} color="#CBD5E1" />
            </Pressable>
          ))}
        </View>
      </View>
    </SectionFrame>
  );
}