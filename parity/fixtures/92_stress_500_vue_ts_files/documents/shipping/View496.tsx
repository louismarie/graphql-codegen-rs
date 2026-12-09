// React view #496 (shipping)
export const DOC_496 = graphql(`
  query FetchAccount496($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`);

export function View496() {
  return <div data-id="496" />;
}
