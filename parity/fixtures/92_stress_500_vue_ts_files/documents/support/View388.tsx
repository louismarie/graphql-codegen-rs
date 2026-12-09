// React view #388 (support)
export const DOC_388 = graphql(`
  query FetchAccount388($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`);

export function View388() {
  return <div data-id="388" />;
}
