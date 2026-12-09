// Service module #328 (support)
const ignored = `not graphql 328`;
export const DOC_328 = /* GraphQL */ `
  query FetchAccount328($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`;
export function getTag328(): string {
  return ignored;
}
