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

export type ListRecentDeploymentsQueryVariables = Exact<{ [key: string]: never; }>;


export type ListRecentDeploymentsQuery = { recentDeployments: Array<{ id: string, commitSha: string, state: Schema.DeploymentState }> };


export const ListRecentDeploymentsDocument = gql`
    query ListRecentDeployments {
  recentDeployments {
    ...DeploymentRow
  }
}
    ${DeploymentRowFragmentDoc}`;
export const namedOperations = {
  Query: {
    ListRecentDeployments: 'ListRecentDeployments' as const
  }
}