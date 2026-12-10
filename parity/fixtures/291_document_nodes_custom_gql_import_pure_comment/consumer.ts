import type { DocumentNode } from 'graphql';
import { SessionFieldsFragment, GetCurrentSessionDoc } from './document-nodes';

export const pair: [DocumentNode, DocumentNode] = [
  SessionFieldsFragment,
  GetCurrentSessionDoc,
];
