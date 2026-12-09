// Service module #252 (orders)
const ignored = `not graphql 252`;
export const DOC_252 = /* GraphQL */ `
  query FetchAccount252($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`;
export function getTag252(): string {
  return ignored;
}
