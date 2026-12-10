import type * as Types from '../types';

import gql from 'graphql-tag';
import { CourseBriefFragmentDoc } from '../shared/course.generated';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type GetCourseDetailQueryVariables = Exact<{
  id: string | number;
}>;


export type GetCourseDetailQuery = { course: { id: string, title: string, credits: number } | null };


export const GetCourseDetailDocument = gql`
    query GetCourseDetail($id: ID!) {
  course(id: $id) {
    ...CourseBrief
  }
}
    ${CourseBriefFragmentDoc}`;