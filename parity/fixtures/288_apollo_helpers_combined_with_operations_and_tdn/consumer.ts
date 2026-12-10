import {
  GetTaskDocument,
  ToggleTaskDocument,
  type GetTaskQuery,
  type TypedTypePolicies,
} from './apollo-helpers';

export const policies: TypedTypePolicies = {
  Task: {
    keyFields: ['id'],
  },
  Query: {
    keyFields: false,
  },
  Mutation: {
    keyFields: false,
  },
};

export const docs = [GetTaskDocument, ToggleTaskDocument] as const;
export type SampleData = GetTaskQuery;
