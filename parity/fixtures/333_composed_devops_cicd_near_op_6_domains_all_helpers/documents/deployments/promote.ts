import gql from 'graphql-tag';
export const PromoteCheck = gql`
  query CheckPromote($id: ID!) {
    pipelineRun(id: $id) { id status environment eligibleForProduction }
  }
`;
