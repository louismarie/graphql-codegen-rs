// React view #380 (reports)
export const DOC_380 = graphql(`
  query FetchAccount380($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`);

export function View380() {
  return <div data-id="380" />;
}
