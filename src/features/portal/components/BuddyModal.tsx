import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Modal, Pressable, Text, View } from 'react-native';

type BuddyModalProps = {
  isDesktop: boolean;
  isOpen: boolean;
  onClose: () => void;
};

export function BuddyModal({ isDesktop, isOpen, onClose }: BuddyModalProps) {
  return (
    <Modal animationType="fade" transparent visible={isOpen} onRequestClose={onClose}>
      <View className="flex-1 bg-slate-900/45">
        <Pressable className="absolute inset-0" onPress={onClose} />

        <View
          className={`absolute border border-slate-200 bg-white shadow-card ${
            isDesktop ? 'right-7 top-20 h-[72%] w-[360px] rounded-[26px]' : 'bottom-0 left-0 right-0 max-h-[78%] rounded-t-[30px]'
          }`}
        >
          <View className="flex-row items-center justify-between border-b border-slate-100 px-5 py-4">
            <View className="flex-row items-center gap-3">
              <View className="h-10 w-10 items-center justify-center rounded-2xl bg-gts-primary">
                <MaterialCommunityIcons name="robot-outline" size={20} color="#FFFFFF" />
              </View>
              <View>
                <Text className="text-sm font-black text-slate-900">Buddy AI</Text>
                <Text className="text-[10px] font-bold uppercase tracking-[1.5px] text-slate-500">Assistant Preview</Text>
              </View>
            </View>

            <Pressable accessibilityLabel="Close Buddy" accessibilityRole="button" className="rounded-full bg-slate-100 p-2" onPress={onClose}>
              <MaterialCommunityIcons name="close" size={18} color="#475569" />
            </Pressable>
          </View>

          <View className="flex-1 gap-3 px-5 py-4">
            <View className="self-start rounded-2xl bg-slate-100 px-4 py-3">
              <Text className="text-xs leading-5 text-slate-700">Hi, I am Buddy. I can help with your program plan, interview prep, and study routines.</Text>
            </View>

            <View className="self-end rounded-2xl bg-blue-50 px-4 py-3">
              <Text className="text-xs leading-5 text-gts-primary">Show me today’s best next practice steps.</Text>
            </View>

            <View className="mt-auto rounded-[20px] border border-dashed border-slate-200 bg-slate-50 px-4 py-4">
              <Text className="text-xs font-bold text-slate-700">Live AI integration comes next.</Text>
              <Text className="mt-1 text-[11px] leading-5 text-slate-500">This modal is now ready as the global Buddy entry point from every page.</Text>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
}