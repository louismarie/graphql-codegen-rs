// gql`query CommentedOut { tasks { id } }`
/* graphql(`query BlockCommentedOut { tasks { id } }`) */
const plainTemplate = `not a graphql document`;
const fakeInString = "gql`query FakeInString { tasks { id } }`";

export const TASK_CORE = gql`
  fragment TaskCore on Task {
    id
    title
    status
  }
`;

export const GET_TASK = graphql(`
  query GetTaskFromTs($id: ID!) {
    task(id: $id) {
      ...TaskCore
      notes
    }
  }
`);

export const LIST_TASKS = /* GraphQL */ `
  query ListTasksComment {
    tasks {
      id
      createdAt
    }
  }
`;
