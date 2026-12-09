import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
import * as VueApolloComposable from '@vue/apollo-composable';
import * as VueCompositionApi from 'vue';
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

export const ProjectItemFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ProjectItem"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Project"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}}]}}]} as unknown as DocumentNode<ProjectItemFragment, unknown>;
export const HealthCheckDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"HealthCheck"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"health"}}]}}]} as unknown as DocumentNode<HealthCheckQuery, HealthCheckQueryVariables>;
export const ListProjectsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ListProjects"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"status"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"ProjectStatus"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"projects"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"status"},"value":{"kind":"Variable","name":{"kind":"Name","value":"status"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ProjectItem"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ProjectItem"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Project"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}}]}}]} as unknown as DocumentNode<ListProjectsQuery, ListProjectsQueryVariables>;
export const GetProjectDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetProject"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"project"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ProjectItem"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ProjectItem"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Project"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}}]}}]} as unknown as DocumentNode<GetProjectQuery, GetProjectQueryVariables>;
export const CreateProjectDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateProject"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"CreateProjectInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createProject"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ProjectItem"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ProjectItem"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Project"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}}]}}]} as unknown as DocumentNode<CreateProjectMutation, CreateProjectMutationVariables>;
export const OnProjectUpdatedDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"subscription","name":{"kind":"Name","value":"OnProjectUpdated"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"projectId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"projectUpdated"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"projectId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"projectId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ProjectItem"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ProjectItem"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Project"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}}]}}]} as unknown as DocumentNode<OnProjectUpdatedSubscription, OnProjectUpdatedSubscriptionVariables>;

export type ReactiveFunction<TParam> = () => TParam;

export function useHealthCheckQuery(options: VueApolloComposable.UseQueryOptions<HealthCheckQuery, HealthCheckQueryVariables> | VueCompositionApi.Ref<VueApolloComposable.UseQueryOptions<HealthCheckQuery, HealthCheckQueryVariables>> | ReactiveFunction<VueApolloComposable.UseQueryOptions<HealthCheckQuery, HealthCheckQueryVariables>> = {}) {
  return VueApolloComposable.useQuery<HealthCheckQuery, HealthCheckQueryVariables>(HealthCheckDocument, {}, options);
}
export function useHealthCheckLazyQuery(options: VueApolloComposable.UseQueryOptions<HealthCheckQuery, HealthCheckQueryVariables> | VueCompositionApi.Ref<VueApolloComposable.UseQueryOptions<HealthCheckQuery, HealthCheckQueryVariables>> | ReactiveFunction<VueApolloComposable.UseQueryOptions<HealthCheckQuery, HealthCheckQueryVariables>> = {}) {
  return VueApolloComposable.useLazyQuery<HealthCheckQuery, HealthCheckQueryVariables>(HealthCheckDocument, {}, options);
}
export type HealthCheckQueryCompositionFunctionResult = VueApolloComposable.UseQueryReturn<HealthCheckQuery, HealthCheckQueryVariables>;

export function useListProjectsQuery(variables: ListProjectsQueryVariables | VueCompositionApi.Ref<ListProjectsQueryVariables> | ReactiveFunction<ListProjectsQueryVariables> = {}, options: VueApolloComposable.UseQueryOptions<ListProjectsQuery, ListProjectsQueryVariables> | VueCompositionApi.Ref<VueApolloComposable.UseQueryOptions<ListProjectsQuery, ListProjectsQueryVariables>> | ReactiveFunction<VueApolloComposable.UseQueryOptions<ListProjectsQuery, ListProjectsQueryVariables>> = {}) {
  return VueApolloComposable.useQuery<ListProjectsQuery, ListProjectsQueryVariables>(ListProjectsDocument, variables, options);
}
export function useListProjectsLazyQuery(variables?: ListProjectsQueryVariables | VueCompositionApi.Ref<ListProjectsQueryVariables> | ReactiveFunction<ListProjectsQueryVariables>, options: VueApolloComposable.UseQueryOptions<ListProjectsQuery, ListProjectsQueryVariables> | VueCompositionApi.Ref<VueApolloComposable.UseQueryOptions<ListProjectsQuery, ListProjectsQueryVariables>> | ReactiveFunction<VueApolloComposable.UseQueryOptions<ListProjectsQuery, ListProjectsQueryVariables>> = {}) {
  return VueApolloComposable.useLazyQuery<ListProjectsQuery, ListProjectsQueryVariables>(ListProjectsDocument, variables, options);
}
export type ListProjectsQueryCompositionFunctionResult = VueApolloComposable.UseQueryReturn<ListProjectsQuery, ListProjectsQueryVariables>;

export function useGetProjectQuery(variables: GetProjectQueryVariables | VueCompositionApi.Ref<GetProjectQueryVariables> | ReactiveFunction<GetProjectQueryVariables>, options: VueApolloComposable.UseQueryOptions<GetProjectQuery, GetProjectQueryVariables> | VueCompositionApi.Ref<VueApolloComposable.UseQueryOptions<GetProjectQuery, GetProjectQueryVariables>> | ReactiveFunction<VueApolloComposable.UseQueryOptions<GetProjectQuery, GetProjectQueryVariables>> = {}) {
  return VueApolloComposable.useQuery<GetProjectQuery, GetProjectQueryVariables>(GetProjectDocument, variables, options);
}
export function useGetProjectLazyQuery(variables?: GetProjectQueryVariables | VueCompositionApi.Ref<GetProjectQueryVariables> | ReactiveFunction<GetProjectQueryVariables>, options: VueApolloComposable.UseQueryOptions<GetProjectQuery, GetProjectQueryVariables> | VueCompositionApi.Ref<VueApolloComposable.UseQueryOptions<GetProjectQuery, GetProjectQueryVariables>> | ReactiveFunction<VueApolloComposable.UseQueryOptions<GetProjectQuery, GetProjectQueryVariables>> = {}) {
  return VueApolloComposable.useLazyQuery<GetProjectQuery, GetProjectQueryVariables>(GetProjectDocument, variables, options);
}
export type GetProjectQueryCompositionFunctionResult = VueApolloComposable.UseQueryReturn<GetProjectQuery, GetProjectQueryVariables>;

export function useCreateProjectMutation(options: VueApolloComposable.UseMutationOptions<CreateProjectMutation, CreateProjectMutationVariables> | ReactiveFunction<VueApolloComposable.UseMutationOptions<CreateProjectMutation, CreateProjectMutationVariables>> = {}) {
  return VueApolloComposable.useMutation<CreateProjectMutation, CreateProjectMutationVariables>(CreateProjectDocument, options);
}
export type CreateProjectMutationCompositionFunctionResult = VueApolloComposable.UseMutationReturn<CreateProjectMutation, CreateProjectMutationVariables>;

export function useOnProjectUpdatedSubscription(variables: OnProjectUpdatedSubscriptionVariables | VueCompositionApi.Ref<OnProjectUpdatedSubscriptionVariables> | ReactiveFunction<OnProjectUpdatedSubscriptionVariables>, options: VueApolloComposable.UseSubscriptionOptions<OnProjectUpdatedSubscription, OnProjectUpdatedSubscriptionVariables> | VueCompositionApi.Ref<VueApolloComposable.UseSubscriptionOptions<OnProjectUpdatedSubscription, OnProjectUpdatedSubscriptionVariables>> | ReactiveFunction<VueApolloComposable.UseSubscriptionOptions<OnProjectUpdatedSubscription, OnProjectUpdatedSubscriptionVariables>> = {}) {
  return VueApolloComposable.useSubscription<OnProjectUpdatedSubscription, OnProjectUpdatedSubscriptionVariables>(OnProjectUpdatedDocument, variables, options);
}
export type OnProjectUpdatedSubscriptionCompositionFunctionResult = VueApolloComposable.UseSubscriptionReturn<OnProjectUpdatedSubscription, OnProjectUpdatedSubscriptionVariables>;