// React view #392 (orders)
export const DOC_392 = graphql(`
  query FetchAccount392($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`);

export function View392() {
  return <div data-id="392" />;
}
