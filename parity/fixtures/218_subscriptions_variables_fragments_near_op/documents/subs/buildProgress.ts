import { gql } from 'graphql-tag';

export const BUILD_PROGRESS_SUB = gql`
  subscription OnBuildProgress($buildId: ID!, $verbose: Boolean = false) {
    buildProgress(buildId: $buildId, verbose: $verbose) {
      buildId
      status
      steps {
        ...BuildStepFields
      }
    }
  }
`;
