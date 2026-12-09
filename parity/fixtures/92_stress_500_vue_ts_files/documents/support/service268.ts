// Service module #268 (support)
const ignored = `not graphql 268`;
export const DOC_268 = /* GraphQL */ `
  query FetchAccount268($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`;
export function getTag268(): string {
  return ignored;
}
