// React view #500 (reports)
export const DOC_500 = graphql(`
  query FetchAccount500($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`);

export function View500() {
  return <div data-id="500" />;
}
