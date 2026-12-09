// React view #464 (inventory)
export const DOC_464 = graphql(`
  query FetchAccount464($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`);

export function View464() {
  return <div data-id="464" />;
}
