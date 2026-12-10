import type { GetMemberQuery, ListMembersQuery } from './team/operations.generated';
import type { MemberHandleFragment, MemberRoleFragment } from './shared/operations.generated';

export type Check = [GetMemberQuery, ListMembersQuery, MemberHandleFragment, MemberRoleFragment];
