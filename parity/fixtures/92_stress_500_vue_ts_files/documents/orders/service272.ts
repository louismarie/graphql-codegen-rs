// Service module #272 (orders)
const ignored = `not graphql 272`;
export const DOC_272 = /* GraphQL */ `
  query FetchAccount272($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`;
export function getTag272(): string {
  return ignored;
}
