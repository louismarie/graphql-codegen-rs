// React view #448 (support)
export const DOC_448 = graphql(`
  query FetchAccount448($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`);

export function View448() {
  return <div data-id="448" />;
}
