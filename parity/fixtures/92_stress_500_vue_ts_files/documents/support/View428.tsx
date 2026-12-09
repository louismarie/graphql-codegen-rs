// React view #428 (support)
export const DOC_428 = graphql(`
  query FetchAccount428($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`);

export function View428() {
  return <div data-id="428" />;
}
