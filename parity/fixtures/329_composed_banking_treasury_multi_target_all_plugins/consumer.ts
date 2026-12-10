import type { StrictTypedTypePolicies } from './apollo-helpers';
import { TreasuryOverview, ExecuteWire } from './document-nodes';
import { TreasuryOps } from './named-operations';

export const policies: StrictTypedTypePolicies = {
  AccountHolder: { keyFields: ['id'] },
  BankAccount: { keyFields: ['iban'] },
  PaymentCard: { keyFields: ['id'] },
  WireTransfer: { keyFields: ['reference'] },
};
export const all = [TreasuryOverview.kind, ExecuteWire.kind, TreasuryOps.Mutation.ExecuteWire] as const;
