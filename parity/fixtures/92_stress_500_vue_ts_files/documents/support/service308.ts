// Service module #308 (support)
const ignored = `not graphql 308`;
export const DOC_308 = /* GraphQL */ `
  query FetchAccount308($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`;
export function getTag308(): string {
  return ignored;
}
