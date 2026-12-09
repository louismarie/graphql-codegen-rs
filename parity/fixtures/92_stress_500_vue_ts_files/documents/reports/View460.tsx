// React view #460 (reports)
export const DOC_460 = graphql(`
  query FetchAccount460($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`);

export function View460() {
  return <div data-id="460" />;
}
