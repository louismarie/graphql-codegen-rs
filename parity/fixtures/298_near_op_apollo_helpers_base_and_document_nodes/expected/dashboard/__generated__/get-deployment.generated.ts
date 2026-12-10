import type * as Schema from '../../schema-types';

import gql from 'graphql-tag';
import { DeploymentRowFragmentDoc } from '../../shared/__generated__/deployment.generated';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type DeploymentState =
  | 'FAILED'
  | 'LIVE'
  | 'QUEUED';

export type GetDeploymentQueryVariables = Exact<{
  id: string | number;
}>;


export type GetDeploymentQuery = { deployment: { id: string, commitSha: string, state: Schema.DeploymentState } | null };


export const GetDeploymentDocument = gql`
    query GetDeployment($id: ID!) {
  deployment(id: $id) {
    ...DeploymentRow
  }
}
    ${DeploymentRowFragmentDoc}`;
export const namedOperations = {
  Query: {
    GetDeployment: 'GetDeployment' as const
  }
}