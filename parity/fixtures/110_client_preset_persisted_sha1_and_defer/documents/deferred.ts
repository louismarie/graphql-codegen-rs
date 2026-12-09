const DeferredDetails = graphql(`
  fragment DeferredUserDetails on User {
    email
    createdAt
  }
`);
const UserPage = graphql(`
  query UserPage($id: ID!) {
    user(id: $id) {
      id
      name
      ...DeferredUserDetails @defer
    }
  }
`);
