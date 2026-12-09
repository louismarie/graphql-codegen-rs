// React view #412 (orders)
export const DOC_412 = graphql(`
  query FetchAccount412($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`);

export function View412() {
  return <div data-id="412" />;
}
