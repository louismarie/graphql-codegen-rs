import type { StrictTypedTypePolicies } from './apollo-helpers';

// All non-root types are required; AppQuery/AppMutation/AppSubscription remain optional.
export const strictPolicies: StrictTypedTypePolicies = {
  Identifiable: {
    keyFields: ['id'],
  },
  Project: {
    keyFields: ['id', 'key'],
  },
  Workspace: {
    keyFields: ['id'],
  },
};
