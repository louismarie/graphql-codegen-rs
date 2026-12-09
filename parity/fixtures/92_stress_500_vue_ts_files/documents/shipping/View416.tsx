// React view #416 (shipping)
export const DOC_416 = graphql(`
  query FetchAccount416($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`);

export function View416() {
  return <div data-id="416" />;
}
