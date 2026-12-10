import { gql } from 'graphql-tag';

export const LIST_PROJECTS = gql`
  query ListProjects {
    projects {
      ...ProjectSummary
    }
  }
`;

export const ANON_HEALTH = gql`
  {
    __typename
  }
`;
