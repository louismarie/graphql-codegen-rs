/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type OrgBadgeFragment = { __typename: 'Organization', id: string, slug: string } & { ' $fragmentName'?: 'OrgBadgeFragment' };

export type MemberDetailsFragment = { __typename: 'Member', id: string, email: string, org: (
    { __typename: 'Organization' }
    & { ' $fragmentRefs'?: { 'OrgBadgeFragment': OrgBadgeFragment } }
  ) } & { ' $fragmentName'?: 'MemberDetailsFragment' };

export type LoadActorQueryVariables = Exact<{
  id: string | number;
  withDetails: boolean;
}>;


export type LoadActorQuery = { __typename: 'Query', actor:
    | (
      { __typename: 'Member' }
      & { ' $fragmentRefs'?: { 'MemberDetailsFragment': MemberDetailsFragment } }
    )
    | (
      { __typename: 'Organization', seats: number }
      & { ' $fragmentRefs'?: { 'OrgBadgeFragment': OrgBadgeFragment } }
    )
   | null, entities: Array<
    | (
      { __typename: 'Member', id: string }
      & { ' $fragmentRefs'?: { 'MemberDetailsFragment': MemberDetailsFragment } }
    )
    | (
      { __typename: 'Organization', id: string }
      & { ' $fragmentRefs'?: { 'OrgBadgeFragment': OrgBadgeFragment } }
    )
  > };
