import type { GetUserProfileQuery } from './users/get-user.generated';

export function formatUser(data: GetUserProfileQuery): string {
  return data.user ? `${data.user.name} <${data.user.email ?? 'none'}>`: 'missing';
}
