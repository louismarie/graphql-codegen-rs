/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type NestedGqlInTemplateQueryVariables = Exact<{ [key: string]: never; }>;


export type NestedGqlInTemplateQuery = { users: Array<{ id: string }> };

export type NestedHashInTemplateQueryVariables = Exact<{ [key: string]: never; }>;


export type NestedHashInTemplateQuery = { users: Array<{ name: string }> };

export type TsxGenericCallQueryVariables = Exact<{
  id: string | number;
}>;


export type TsxGenericCallQuery = { user: { id: string, active: boolean } | null };

export type GenericGqlCallQueryVariables = Exact<{
  id: string | number;
}>;


export type GenericGqlCallQuery = { user: { id: string, name: string } | null };

export type GenericGraphqlCallQueryVariables = Exact<{ [key: string]: never; }>;


export type GenericGraphqlCallQuery = { users: Array<{ id: string, active: boolean }> };

export type GenericTaggedGqlQueryVariables = Exact<{ [key: string]: never; }>;


export type GenericTaggedGqlQuery = { users: Array<{ id: string }> };

export type ParenCommentAsConstQueryVariables = Exact<{ [key: string]: never; }>;


export type ParenCommentAsConstQuery = { users: Array<{ name: string }> };
