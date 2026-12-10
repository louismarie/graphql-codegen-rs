import { TypedTypePolicies, AccountKeySpecifier, MemberFieldPolicy } from './apollo-helpers';

const accountKeys: AccountKeySpecifier = ['id', 'slug'];
const memberFields: MemberFieldPolicy = {
  displayName: {
    read(existing) {
      return existing ?? 'Anonymous';
    },
  },
};

export const policies: TypedTypePolicies = {
  Account: {
    keyFields: accountKeys,
    fields: {
      members: {
        merge(_existing, incoming) {
          return incoming;
        },
      },
    },
  },
  Member: {
    keyFields: ['email'],
    fields: memberFields,
  },
  Query: {
    fields: {
      account: {
        read(existing) {
          return existing;
        },
      },
    },
  },
};
