// Service module #372 (orders)
const ignored = `not graphql 372`;
export const DOC_372 = /* GraphQL */ `
  query FetchAccount372($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`;
export function getTag372(): string {
  return ignored;
}
