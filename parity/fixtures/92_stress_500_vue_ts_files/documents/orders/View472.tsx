// React view #472 (orders)
export const DOC_472 = graphql(`
  query FetchAccount472($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`);

export function View472() {
  return <div data-id="472" />;
}
