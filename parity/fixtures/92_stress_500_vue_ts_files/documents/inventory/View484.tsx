// React view #484 (inventory)
export const DOC_484 = graphql(`
  query FetchAccount484($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`);

export function View484() {
  return <div data-id="484" />;
}
