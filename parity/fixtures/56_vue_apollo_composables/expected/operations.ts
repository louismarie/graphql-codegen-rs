/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type CreateProjectInput = {
  name: string;
  status?: ProjectStatus | null | undefined;
};

export type ProjectStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'DRAFT';

export type ProjectItemFragment = { id: string, name: string, status: ProjectStatus, updatedAt: string };

export type HealthCheckQueryVariables = Exact<{ [key: string]: never; }>;


export type HealthCheckQuery = { health: string };

export type ListProjectsQueryVariables = Exact<{
  status?: ProjectStatus | null | undefined;
}>;


export type ListProjectsQuery = { projects: Array<{ id: string, name: string, status: ProjectStatus, updatedAt: string }> };

export type GetProjectQueryVariables = Exact<{
  id: string | number;
}>;


export type GetProjectQuery = { project: { id: string, name: string, status: ProjectStatus, updatedAt: string } | null };

export type CreateProjectMutationVariables = Exact<{
  input: CreateProjectInput;
}>;


export type CreateProjectMutation = { createProject: { id: string, name: string, status: ProjectStatus, updatedAt: string } };

export type OnProjectUpdatedSubscriptionVariables = Exact<{
  projectId: string | number;
}>;


export type OnProjectUpdatedSubscription = { projectUpdated: { id: string, name: string, status: ProjectStatus, updatedAt: string } };
