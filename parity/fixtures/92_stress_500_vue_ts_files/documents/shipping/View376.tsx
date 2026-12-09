// React view #376 (shipping)
export const DOC_376 = graphql(`
  query FetchAccount376($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`);

export function View376() {
  return <div data-id="376" />;
}
