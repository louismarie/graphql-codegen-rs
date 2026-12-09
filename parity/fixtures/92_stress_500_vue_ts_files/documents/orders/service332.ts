// Service module #332 (orders)
const ignored = `not graphql 332`;
export const DOC_332 = /* GraphQL */ `
  query FetchAccount332($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`;
export function getTag332(): string {
  return ignored;
}
