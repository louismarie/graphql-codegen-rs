// Service module #292 (orders)
const ignored = `not graphql 292`;
export const DOC_292 = /* GraphQL */ `
  query FetchAccount292($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`;
export function getTag292(): string {
  return ignored;
}
