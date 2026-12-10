import { ExecutionResult } from 'graphql';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type AuditSinceQueryVariables = Exact<{
  since: string;
}>;


export type AuditSinceQuery = { auditLog: Array<{ id: string, occurredAt: Date, actor: string }> };


export const AuditSinceDocument = `
    query AuditSince($since: DateTime!) {
  auditLog(since: $since) {
    id
    occurredAt
    actor
  }
}
    `;
export type Requester<C = {}, E = unknown> = <R, V>(doc: string, vars?: V, options?: C) => Promise<ExecutionResult<R, E>> | AsyncIterable<ExecutionResult<R, E>>
export function getSdk<C, E>(requester: Requester<C, E>) {
  return {
    AuditSince(variables: AuditSinceQueryVariables, options?: C): Promise<ExecutionResult<AuditSinceQuery, E>> {
      return requester<AuditSinceQuery, AuditSinceQueryVariables>(AuditSinceDocument, variables, options) as Promise<ExecutionResult<AuditSinceQuery, E>>;
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;