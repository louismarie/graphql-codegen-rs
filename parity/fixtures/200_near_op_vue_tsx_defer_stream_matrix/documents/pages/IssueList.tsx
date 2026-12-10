import { gql } from "graphql-tag";

export const LIST_ISSUES = gql`
  query ListIssuesPage($priority: Priority) {
    issues(priority: $priority) {
      id
      title
      priority
      ... on Issue @defer(label: "inlineDetails") {
        details
      }
    }
  }
`;
