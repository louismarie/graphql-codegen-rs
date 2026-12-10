/* eslint-disable */
export const AppOperations = {
  Query: {
    GetProject: 'GetProject' as const,
    ListProjects: 'ListProjects' as const
  },
  Mutation: {
    ArchiveProject: 'ArchiveProject' as const
  },
  Fragment: {
    ProjectSummary: 'ProjectSummary' as const
  }
}