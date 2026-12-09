// Service module #280 (reports)
const ignored = `not graphql 280`;
export const DOC_280 = /* GraphQL */ `
  query FetchAccount280($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`;
export function getTag280(): string {
  return ignored;
}
