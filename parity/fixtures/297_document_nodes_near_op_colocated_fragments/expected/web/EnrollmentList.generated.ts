import type * as Types from '../types';

import gql from 'graphql-tag';
import { CourseBriefFragmentDoc } from '../shared/course.generated';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type ListEnrollmentsQueryVariables = Exact<{ [key: string]: never; }>;


export type ListEnrollmentsQuery = { enrollments: Array<{ id: string, course: { id: string, title: string, credits: number } }> };


export const ListEnrollmentsDocument = gql`
    query ListEnrollments {
  enrollments {
    id
    course {
      ...CourseBrief
    }
  }
}
    ${CourseBriefFragmentDoc}`;