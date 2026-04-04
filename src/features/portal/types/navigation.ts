import { MaterialCommunityIcons } from '@expo/vector-icons';

export type SectionId =
  | 'dashboard'
  | 'my-programs'
  | 'program-detail'
  | 'explore'
  | 'assessments'
  | 'challenges'
  | 'micro-tools'
  | 'lab-buddy'
  | 'interview-prep'
  | 'certifications'
  | 'progress'
  | 'leaderboard'
  | 'profile'
  | 'payments'
  | 'support';

export type ProgramTabId = 'modules' | 'assessments' | 'live' | 'resources' | 'pathway';

export type NavItem = {
  id: SectionId;
  label: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
};

export type NavGroup = {
  title: string;
  items: NavItem[];
};