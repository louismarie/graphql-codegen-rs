// React view #440 (reports)
export const DOC_440 = graphql(`
  query FetchAccount440($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`);

export function View440() {
  return <div data-id="440" />;
}
