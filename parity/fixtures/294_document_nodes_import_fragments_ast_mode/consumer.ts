import type { DocumentNode } from 'graphql';
import { FragBuildInfo, FragPipelineSummary, AstGetPipeline } from './document-nodes';

export const nodes: readonly DocumentNode[] = [
  FragBuildInfo,
  FragPipelineSummary,
  AstGetPipeline,
];
