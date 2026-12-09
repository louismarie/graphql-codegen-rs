// Service module #348 (support)
const ignored = `not graphql 348`;
export const DOC_348 = /* GraphQL */ `
  query FetchAccount348($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`;
export function getTag348(): string {
  return ignored;
}
