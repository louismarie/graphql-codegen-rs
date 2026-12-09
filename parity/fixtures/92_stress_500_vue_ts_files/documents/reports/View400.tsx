// React view #400 (reports)
export const DOC_400 = graphql(`
  query FetchAccount400($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`);

export function View400() {
  return <div data-id="400" />;
}
