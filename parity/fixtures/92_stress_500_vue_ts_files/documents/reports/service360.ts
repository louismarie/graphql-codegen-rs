// Service module #360 (reports)
const ignored = `not graphql 360`;
export const DOC_360 = /* GraphQL */ `
  query FetchAccount360($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`;
export function getTag360(): string {
  return ignored;
}
