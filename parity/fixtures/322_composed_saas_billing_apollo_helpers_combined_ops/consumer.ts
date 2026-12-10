import type { StrictTypedTypePolicies, OrgBillingStatusQuery } from './apollo-helpers';

export const policies: StrictTypedTypePolicies = {
  Invoice: { keyFields: ['id'] },
  Organization: { keyFields: ['id'] },
};
export type BillingResult = OrgBillingStatusQuery;
