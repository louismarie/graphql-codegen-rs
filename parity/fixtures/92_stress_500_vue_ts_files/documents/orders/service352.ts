// Service module #352 (orders)
const ignored = `not graphql 352`;
export const DOC_352 = /* GraphQL */ `
  query FetchAccount352($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`;
export function getTag352(): string {
  return ignored;
}
