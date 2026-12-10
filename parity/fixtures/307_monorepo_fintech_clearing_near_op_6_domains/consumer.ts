import type { TypedTypePolicies } from './types';
import { GetClearingAccountDocument, namedOperations as acctOps } from './accounts/__generated__/AccountView.generated';
import { GetSettlementBatchDocument } from './clearing/__generated__/BatchSummary.generated';
import { ListComplianceChecksDocument } from './compliance/__generated__/checks.generated';
import { ListLedgerEntriesDocument } from './ledger/__generated__/entries.generated';
import { SubmitSettlementBatchDocument } from './settlement/__generated__/submit.generated';

export const cachePolicies: TypedTypePolicies = {
  ClearingAccount: { keyFields: ['id'] },
  LedgerEntry: { keyFields: ['id'] },
  SettlementBatch: { keyFields: ['id'] },
  ComplianceCheck: { keyFields: ['id'] },
};
export const allDocs = [
  acctOps.Query.GetClearingAccount,
  GetClearingAccountDocument,
  GetSettlementBatchDocument,
  ListComplianceChecksDocument,
  ListLedgerEntriesDocument,
  SubmitSettlementBatchDocument,
] as const;
