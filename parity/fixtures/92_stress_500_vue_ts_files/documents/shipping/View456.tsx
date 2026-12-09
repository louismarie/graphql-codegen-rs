// React view #456 (shipping)
export const DOC_456 = graphql(`
  query FetchAccount456($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`);

export function View456() {
  return <div data-id="456" />;
}
