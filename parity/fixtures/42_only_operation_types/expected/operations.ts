/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type PlanTier =
  | 'ENTERPRISE'
  | 'FREE'
  | 'PRO';

export type UpgradePlanInput = {
  effectiveAt?: string | null | undefined;
  tier: PlanTier;
  workspaceId: string | number;
};

export type GetWorkspaceQueryVariables = Exact<{
  id: string | number;
}>;


export type GetWorkspaceQuery = { workspace: { id: string, name: string, tier: PlanTier, createdAt: string } | null };

export type UpgradeWorkspaceMutationVariables = Exact<{
  input: UpgradePlanInput;
}>;


export type UpgradeWorkspaceMutation = { upgradePlan: { id: string, tier: PlanTier } };
