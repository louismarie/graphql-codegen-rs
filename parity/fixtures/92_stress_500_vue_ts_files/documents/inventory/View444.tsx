// React view #444 (inventory)
export const DOC_444 = graphql(`
  query FetchAccount444($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`);

export function View444() {
  return <div data-id="444" />;
}
