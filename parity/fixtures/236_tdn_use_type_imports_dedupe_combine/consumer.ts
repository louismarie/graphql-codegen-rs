import type { ResultOf, VariablesOf } from '@graphql-typed-document-node/core';
import { ListWorkItemsDocument, GetIssueDocument } from './documents';

export type WorkRes = ResultOf<typeof ListWorkItemsDocument>;
export type WorkVars = VariablesOf<typeof ListWorkItemsDocument>;
export type IssueRes = ResultOf<typeof GetIssueDocument>;
