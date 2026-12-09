// React view #488 (support)
export const DOC_488 = graphql(`
  query FetchAccount488($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`);

export function View488() {
  return <div data-id="488" />;
}
