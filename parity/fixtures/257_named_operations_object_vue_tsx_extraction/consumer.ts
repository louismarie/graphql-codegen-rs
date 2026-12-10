import { AppOperations } from './named-operations';

const a: 'GetProject' = AppOperations.Query.GetProject;
const b: 'ListProjects' = AppOperations.Query.ListProjects;
const c: 'ArchiveProject' = AppOperations.Mutation.ArchiveProject;
const d: 'ProjectSummary' = AppOperations.Fragment.ProjectSummary;

export const ops = [a, b, c, d] as const;
