// React view #476 (shipping)
export const DOC_476 = graphql(`
  query FetchAccount476($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`);

export function View476() {
  return <div data-id="476" />;
}
