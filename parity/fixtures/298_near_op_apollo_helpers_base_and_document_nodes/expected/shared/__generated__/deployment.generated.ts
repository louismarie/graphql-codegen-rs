import type * as Schema from '../../schema-types';

import gql from 'graphql-tag';
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type DeploymentState =
  | 'FAILED'
  | 'LIVE'
  | 'QUEUED';

export type DeploymentRowFragment = { id: string, commitSha: string, state: Schema.DeploymentState };

export const DeploymentRowFragmentDoc = gql`
    fragment DeploymentRow on Deployment {
  id
  commitSha
  state
}
    `;
export const namedOperations = {
  Fragment: {
    DeploymentRow: 'DeploymentRow' as const
  }
}