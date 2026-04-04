import { NavGroup, NavItem } from '../types/navigation';

export const navGroups: NavGroup[] = [
  {
    title: 'Main',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: 'view-dashboard-outline' },
      { id: 'my-programs', label: 'My Programs', icon: 'book-open-variant' },
      { id: 'explore', label: 'My Courses', icon: 'compass-outline' },
      { id: 'assessments', label: 'Assessments', icon: 'clipboard-check-outline' },
    ],
  },
  {
    title: 'Practice',
    items: [
      { id: 'challenges', label: 'Games & Challenges', icon: 'flash-outline' },
      { id: 'micro-tools', label: 'Micro Tools', icon: 'tools' },
      { id: 'lab-buddy', label: 'Language Lab Buddy', icon: 'microphone-outline' },
    ],
  },
  {
    title: 'Career Hub',
    items: [
      { id: 'interview-prep', label: 'Interview Prep', icon: 'message-processing-outline' },
      { id: 'certifications', label: 'Certifications', icon: 'certificate-outline' },
      { id: 'progress', label: 'My Progress', icon: 'chart-bar' },
      { id: 'leaderboard', label: 'Leaderboard', icon: 'trophy-outline' },
    ],
  },
  {
    title: 'System',
    items: [
      { id: 'profile', label: 'Profile', icon: 'account-circle-outline' },
      { id: 'payments', label: 'Payments', icon: 'credit-card-outline' },
      { id: 'support', label: 'Support', icon: 'help-circle-outline' },
    ],
  },
];

export const mobilePrimaryNavItems: NavItem[] = [
  { id: 'dashboard', label: 'Home', icon: 'view-dashboard-outline' },
  { id: 'my-programs', label: 'Programs', icon: 'book-open-variant' },
  { id: 'challenges', label: 'Practice', icon: 'flash-outline' },
  { id: 'profile', label: 'Profile', icon: 'account-circle-outline' },
  { id: 'leaderboard', label: 'Ranks', icon: 'trophy-outline' },
];