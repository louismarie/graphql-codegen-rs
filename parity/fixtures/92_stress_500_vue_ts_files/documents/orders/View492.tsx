// React view #492 (orders)
export const DOC_492 = graphql(`
  query FetchAccount492($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`);

export function View492() {
  return <div data-id="492" />;
}
