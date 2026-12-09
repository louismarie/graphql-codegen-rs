/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type DeploymentStatus =
  | 'ABORTED'
  | 'FAILED'
  | 'QUEUED'
  | 'RUNNING'
  | 'SUCCEEDED';

export type TriggerDeploymentInput = {
  dryRun?: boolean | null | undefined;
  retries?: number;
  serviceId: string;
};

export type ActiveDeploymentsQueryVariables = Exact<{
  status?: DeploymentStatus | null | undefined;
}>;


export type ActiveDeploymentsQuery = { deployments: Array<{ id: string, status: DeploymentStatus, service: { id: string, name: string, region: string, lastDeployedAt: number | null } }> };

export type TriggerDeployMutationVariables = Exact<{
  input: TriggerDeploymentInput;
}>;


export type TriggerDeployMutation = { triggerDeployment: { id: string, status: DeploymentStatus } };
