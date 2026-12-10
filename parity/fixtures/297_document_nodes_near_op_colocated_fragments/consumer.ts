import type { DocumentNode } from 'graphql';
import { CourseBriefFragmentDoc } from './shared/course.generated';
import { GetCourseDetailDocument, type GetCourseDetailQuery } from './web/CourseDetail.generated';
import { ListEnrollmentsDocument, type ListEnrollmentsQuery } from './web/EnrollmentList.generated';

export const docs: readonly DocumentNode[] = [
  CourseBriefFragmentDoc,
  GetCourseDetailDocument,
  ListEnrollmentsDocument,
];
export type Shapes = [GetCourseDetailQuery, ListEnrollmentsQuery];
