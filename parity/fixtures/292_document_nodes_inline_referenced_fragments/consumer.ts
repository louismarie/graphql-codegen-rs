import type { DocumentNode } from 'graphql';
import {
  TagLeafFragmentDoc,
  CommentMidFragmentDoc,
  ThreadTopFragmentDoc,
  LoadThreadDocument,
} from './document-nodes';

export const chain: readonly DocumentNode[] = [
  TagLeafFragmentDoc,
  CommentMidFragmentDoc,
  ThreadTopFragmentDoc,
  LoadThreadDocument,
];
