const Q = /* GraphQL */ `
  query ListWorkItemsString($priority: Priority) {
    workItems(priority: $priority) {
      __typename
      ... on Issue {
        id
        title
        assignee {
          ...MemberBadge
        }
      }
    }
  }
`;
export default Q;
