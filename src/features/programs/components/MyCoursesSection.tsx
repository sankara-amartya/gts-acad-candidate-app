import { Text, View } from 'react-native';

import { CandidateProfile } from '../../../types/profile';

type MyCoursesSectionProps = {
  profile: CandidateProfile | null;
};

export function MyCoursesSection({ profile }: MyCoursesSectionProps) {
  const activeEnrollments = profile?.activeEnrollments ?? [];

  const courses = Array.from(
    new Map(
      activeEnrollments.map((enrollment) => [
        enrollment.courseCode,
        {
          courseCode: enrollment.courseCode,
          courseName: enrollment.courseName,
          programName: enrollment.programName,
          batchCodes: [enrollment.batchCode],
        },
      ]),
    ).values(),
  ).map((course) => ({
    ...course,
    batchCodes: Array.from(
      new Set(
        activeEnrollments
          .filter((enrollment) => enrollment.courseCode === course.courseCode)
          .map((enrollment) => enrollment.batchCode),
      ),
    ),
  }));

  return (
    <View className="mx-auto w-full max-w-[1120px] gap-6 md:gap-8">
      <View>
        <Text className="text-2xl font-black text-slate-900 md:text-3xl">My Courses</Text>
        <Text className="mt-2 text-sm text-slate-500">Courses mapped from your assigned programs and batches.</Text>
      </View>

      {courses.length > 0 ? (
        <View className="gap-4">
          {courses.map((course) => (
            <View key={course.courseCode} className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-card md:rounded-[32px] md:p-6">
              <Text className="text-[10px] font-black uppercase tracking-[2px] text-slate-500">{course.courseCode}</Text>
              <Text className="mt-2 text-lg font-bold text-slate-900">{course.courseName}</Text>
              <Text className="mt-2 text-xs text-slate-600">Program: {course.programName}</Text>
              <Text className="mt-1 text-xs text-slate-600">Batches: {course.batchCodes.join(', ')}</Text>
            </View>
          ))}
        </View>
      ) : (
        <View className="rounded-[28px] border-2 border-dashed border-slate-200 bg-slate-50 px-6 py-10 text-center md:rounded-[32px]">
          <Text className="text-lg font-bold text-slate-900">No Course Assignment Yet</Text>
          <Text className="mt-2 text-xs leading-5 text-slate-500">Once you are enrolled into one or more programs, mapped courses will appear here.</Text>
        </View>
      )}
    </View>
  );
}
