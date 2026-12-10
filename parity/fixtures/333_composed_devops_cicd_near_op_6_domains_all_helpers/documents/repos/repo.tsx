import gql from 'graphql-tag';
export const RepoQuery = gql`
  query LoadRepo($fullName: ID!) {
    repository(fullName: $fullName) {
      fullName
      defaultBranch
      archived
      latestRuns(limit: 5) { ...SharedRun }
    }
  }
`;
