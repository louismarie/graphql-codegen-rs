import { gql } from './index';
import type { GetUserQuery, Role } from './graphql';

export const doc = gql(`
  query GetUser($id: ID!) {
    user(id: $id) {
      ...UserSummary
      email
    }
  }
`);

export function readName(data: GetUserQuery): { name: string; role: Role } | null {
  return data.user ? { name: data.user.name, role: data.user.role } : null;
}
