// React view #436 (shipping)
export const DOC_436 = graphql(`
  query FetchAccount436($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`);

export function View436() {
  return <div data-id="436" />;
}
