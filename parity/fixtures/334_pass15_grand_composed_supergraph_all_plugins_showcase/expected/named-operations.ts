export const Pass15SupergraphOps = {
  Query: {
    ListWorkspaces: 'ListWorkspaces' as const,
    LoadWorkspace: 'LoadWorkspace' as const
  },
  Mutation: {
    ApplyWorkspaceCredit: 'ApplyWorkspaceCredit' as const
  },
  Subscription: {
    WatchWorkspaceEvents: 'WatchWorkspaceEvents' as const
  },
  Fragment: {
    WorkspaceCard: 'WorkspaceCard' as const
  }
}