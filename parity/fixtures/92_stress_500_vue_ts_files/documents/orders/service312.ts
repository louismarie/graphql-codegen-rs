// Service module #312 (orders)
const ignored = `not graphql 312`;
export const DOC_312 = /* GraphQL */ `
  query FetchAccount312($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`;
export function getTag312(): string {
  return ignored;
}
