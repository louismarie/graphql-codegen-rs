// React view #468 (support)
export const DOC_468 = graphql(`
  query FetchAccount468($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`);

export function View468() {
  return <div data-id="468" />;
}
