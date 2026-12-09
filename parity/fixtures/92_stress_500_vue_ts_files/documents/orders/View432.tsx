// React view #432 (orders)
export const DOC_432 = graphql(`
  query FetchAccount432($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`);

export function View432() {
  return <div data-id="432" />;
}
