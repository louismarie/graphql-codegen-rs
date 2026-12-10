import type { DocumentNode } from 'graphql';
import { RepoStats, LookupRepo } from './document-nodes';

export const asts: [DocumentNode, DocumentNode] = [RepoStats, LookupRepo];
