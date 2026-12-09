// Service module #276 (shipping)
const ignored = `not graphql 276`;
export const DOC_276 = /* GraphQL */ `
  query FetchAccount276($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`;
export function getTag276(): string {
  return ignored;
}
