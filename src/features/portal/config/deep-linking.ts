import * as Linking from 'expo-linking';

import { SectionId } from '../types/navigation';

const sectionPathMap: Record<SectionId, string> = {
  dashboard: '',
  'my-programs': 'programs',
  'program-detail': 'programs/detail',
  explore: 'courses',
  assessments: 'assessments',
  challenges: 'practice/challenges',
  'micro-tools': 'practice/tools',
  'lab-buddy': 'practice/lab-buddy',
  'interview-prep': 'career/interview-prep',
  certifications: 'career/certifications',
  progress: 'career/progress',
  leaderboard: 'career/leaderboard',
  profile: 'profile',
  payments: 'payments',
  support: 'support',
};

const pathSectionMap = Object.entries(sectionPathMap).reduce<Record<string, SectionId>>((accumulator, [section, path]) => {
  accumulator[path] = section as SectionId;
  return accumulator;
}, {});

function normalizePath(path: string | null | undefined) {
  if (!path) {
    return '';
  }

  return path
    .replace(/^\/+/, '')
    .replace(/\/+$/, '')
    .toLowerCase();
}

export function getPathForSection(sectionId: SectionId) {
  return sectionPathMap[sectionId];
}

export function resolveSectionFromPath(path: string | null | undefined) {
  const normalizedPath = normalizePath(path);
  return pathSectionMap[normalizedPath] ?? null;
}

export function resolveSectionFromUrl(url: string) {
  const parsedUrl = Linking.parse(url);
  return resolveSectionFromPath(parsedUrl.path);
}
