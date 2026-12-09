// React view #384 (inventory)
export const DOC_384 = graphql(`
  query FetchAccount384($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`);

export function View384() {
  return <div data-id="384" />;
}
