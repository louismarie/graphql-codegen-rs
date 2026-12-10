import type { StrictTypedTypePolicies, TypedTypePolicies } from './apollo-helpers';

const strictPolicies: StrictTypedTypePolicies = {
  Organization: {
    keyFields: ['id', 'region'],
  },
  ApiKey: {
    keyFields: () => ['prefix', 'hash'],
  },
  Query: {
    keyFields: false,
  },
};

export const typePolicies: TypedTypePolicies = {
  ...strictPolicies,
};
