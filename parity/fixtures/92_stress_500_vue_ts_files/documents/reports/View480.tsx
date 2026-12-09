// React view #480 (reports)
export const DOC_480 = graphql(`
  query FetchAccount480($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`);

export function View480() {
  return <div data-id="480" />;
}
