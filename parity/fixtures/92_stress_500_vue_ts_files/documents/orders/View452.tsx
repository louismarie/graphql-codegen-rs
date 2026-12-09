// React view #452 (orders)
export const DOC_452 = graphql(`
  query FetchAccount452($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`);

export function View452() {
  return <div data-id="452" />;
}
