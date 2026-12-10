/* eslint-disable */
import type { DocumentTypeDecoration } from '@graphql-typed-document-node/core';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type AccountLookupInput =
  {   accountId: string; orgSlug?: never; }
  |  { accountId?: never;   orgSlug: string; };

export type SubscriptionTier =
  | 'ENTERPRISE'
  | 'GROWTH'
  | 'LEGACY_TEAM'
  | 'STARTER';

export type UpdateBillingInput = {
  billingContactEmail?: string | null | undefined;
  /** @deprecated Use billingContactEmail instead */
  legacyBillingEmail?: string | null | undefined;
  plan: SubscriptionTier;
};

export type MemberRowFragment = { id: string, displayName: string, role: string, createdAt: string } & { ' $fragmentName'?: 'MemberRowFragment' };

export type LoadAccountV2QueryVariables = Exact<{
  lookup: AccountLookupInput;
}>;


export type LoadAccountV2Query = { account: { id: string, slug: string, tier: SubscriptionTier, members: Array<{ ' $fragmentRefs'?: { 'MemberRowFragment': MemberRowFragment } }> } | null };

export type SaveBillingV2MutationVariables = Exact<{
  accountId: string;
  input: UpdateBillingInput;
}>;


export type SaveBillingV2Mutation = { updateBilling: { id: string, slug: string, tier: SubscriptionTier } };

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
export const MemberRowFragmentDoc = new TypedDocumentString(`
    fragment MemberRow on Member {
  id
  displayName
  role
  createdAt
}
    `, {"fragmentName":"MemberRow"}) as unknown as TypedDocumentString<MemberRowFragment, unknown>;
export const LoadAccountV2Document = {"__meta__":{"documentId":"sha256:3ca6be43f7fca9b17899cb04fa5ee83de77a9eb189e3b2d976ee0672ed1f21a9"}} as unknown as TypedDocumentString<LoadAccountV2Query, LoadAccountV2QueryVariables>;
export const SaveBillingV2Document = {"__meta__":{"documentId":"sha256:05093ba759998b843a65c558cb09b4ec8270ef1de733f5d186a6b5807b6df6c8"}} as unknown as TypedDocumentString<SaveBillingV2Mutation, SaveBillingV2MutationVariables>;