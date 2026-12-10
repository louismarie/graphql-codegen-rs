import type * as Types from '../types';

import type { MemberBadgeFragment } from '../shared/member.generated';
import type { DocumentTypeDecoration } from '@graphql-typed-document-node/core';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type Priority =
  | 'HIGH'
  | 'LOW'
  | 'MEDIUM'
  | 'URGENT';

export type IssueDetailQueryVariables = Exact<{
  id: string | number;
}>;


export type IssueDetailQuery = { issue: { id: string, title: string, priority: Types.Priority, assignee: { ' $fragmentRefs'?: { 'MemberBadgeFragment': MemberBadgeFragment } } | null } | null };

export class TypedDocumentString<TResult, TVariables>
  extends String
  implements DocumentTypeDecoration<TResult, TVariables>
{
  __apiType?: NonNullable<DocumentTypeDecoration<TResult, TVariables>['__apiType']>;
  private value: string;
  public __meta__?: Record<string, any> | undefined;

  constructor(value: string, __meta__?: Record<string, any> | undefined) {
    super(value);
    this.value = value;
    this.__meta__ = __meta__;
  }

  override toString(): string & DocumentTypeDecoration<TResult, TVariables> {
    return this.value;
  }
}

export const IssueDetailDocument = new TypedDocumentString(`
    query IssueDetail($id: ID!) {
  issue(id: $id) {
    id
    title
    priority
    assignee {
      ...MemberBadge
    }
  }
}
    fragment MemberBadge on Member {
  id
  handle
}`) as unknown as TypedDocumentString<IssueDetailQuery, IssueDetailQueryVariables>;