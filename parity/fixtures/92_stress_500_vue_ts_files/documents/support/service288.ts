// Service module #288 (support)
const ignored = `not graphql 288`;
export const DOC_288 = /* GraphQL */ `
  query FetchAccount288($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`;
export function getTag288(): string {
  return ignored;
}
