// React view #408 (support)
export const DOC_408 = graphql(`
  query FetchAccount408($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`);

export function View408() {
  return <div data-id="408" />;
}
