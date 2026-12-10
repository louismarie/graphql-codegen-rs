import type * as Types from '../types';

import gql from 'graphql-tag';
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type CourseBriefFragment = { id: string, title: string, credits: number };

export const CourseBriefFragmentDoc = gql`
    fragment CourseBrief on Course {
  id
  title
  credits
}
    `;