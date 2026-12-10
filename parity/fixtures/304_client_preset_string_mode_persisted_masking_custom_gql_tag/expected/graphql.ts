/* eslint-disable */
import type { DocumentTypeDecoration } from '@graphql-typed-document-node/core';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type AlertLevel =
  | 'CRITICAL'
  | 'INFO'
  | 'WARN';

export type AlertBadgeFragment = { id: string, level: AlertLevel, message: string } & { ' $fragmentName'?: 'AlertBadgeFragment' };

export type ActiveAlertsQueryVariables = Exact<{
  level?: AlertLevel | null | undefined;
}>;


export type ActiveAlertsQuery = { alerts: Array<{ ' $fragmentRefs'?: { 'AlertBadgeFragment': AlertBadgeFragment } }> };

export type CriticalAlertsQueryVariables = Exact<{ [key: string]: never; }>;


export type CriticalAlertsQuery = { alerts: Array<{ ' $fragmentRefs'?: { 'AlertBadgeFragment': AlertBadgeFragment } }> };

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
export const AlertBadgeFragmentDoc = new TypedDocumentString(`
    fragment AlertBadge on Alert {
  id
  level
  message
}
    `, {"fragmentName":"AlertBadge"}) as unknown as TypedDocumentString<AlertBadgeFragment, unknown>;
export const ActiveAlertsDocument = {"__meta__":{"documentId":"sha256:cfc09dc7126c88d4fd3f93cf66138868564c57e076f4e980ec7469a4880431bc"}} as unknown as TypedDocumentString<ActiveAlertsQuery, ActiveAlertsQueryVariables>;
export const CriticalAlertsDocument = {"__meta__":{"documentId":"sha256:66d08d254287ea23a9db74efca4dea0625e2fb80b7a826d2793b5fdb0dff066b"}} as unknown as TypedDocumentString<CriticalAlertsQuery, CriticalAlertsQueryVariables>;