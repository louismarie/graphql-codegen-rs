// Service module #316 (shipping)
const ignored = `not graphql 316`;
export const DOC_316 = /* GraphQL */ `
  query FetchAccount316($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`;
export function getTag316(): string {
  return ignored;
}
