// React view #420 (reports)
export const DOC_420 = graphql(`
  query FetchAccount420($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`);

export function View420() {
  return <div data-id="420" />;
}
