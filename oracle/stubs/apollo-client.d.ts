// Minimal strict TypeScript declaration stubs matching @apollo/client v3 React hooks signatures
// used solely by `tsc --noEmit --strict` verification in the parity harness.
import type { TypedDocumentNode } from '@graphql-typed-document-node/core';
import type { DocumentNode } from 'graphql';

export function gql(literals: string | readonly string[], ...args: any[]): DocumentNode;

export type OperationVariables = Record<string, any>;

export interface QueryHookOptions<
  TData = any,
  TVariables extends OperationVariables = OperationVariables
> {
  variables?: TVariables;
  skip?: boolean;
  pollInterval?: number;
  fetchPolicy?: 'cache-first' | 'network-only' | 'cache-only' | 'no-cache' | 'standby';
  onCompleted?: (data: TData) => void;
}

export interface LazyQueryHookOptions<
  TData = any,
  TVariables extends OperationVariables = OperationVariables
> extends QueryHookOptions<TData, TVariables> {}

export interface QueryResult<
  TData = any,
  TVariables extends OperationVariables = OperationVariables
> {
  data: TData | undefined;
  loading: boolean;
  error?: Error;
  variables?: TVariables;
  refetch: (variables?: Partial<TVariables>) => Promise<{ data: TData }>;
}

export type LazyQueryExecFunction<
  TData = any,
  TVariables extends OperationVariables = OperationVariables
> = (options?: { variables?: TVariables }) => Promise<QueryResult<TData, TVariables>>;

export type QueryTuple<
  TData = any,
  TVariables extends OperationVariables = OperationVariables
> = [LazyQueryExecFunction<TData, TVariables>, QueryResult<TData, TVariables>];

export interface BaseMutationOptions<
  TData = any,
  TVariables extends OperationVariables = OperationVariables
> {
  variables?: TVariables;
  optimisticResponse?: TData;
  onCompleted?: (data: TData) => void;
}

export interface MutationHookOptions<
  TData = any,
  TVariables extends OperationVariables = OperationVariables
> extends BaseMutationOptions<TData, TVariables> {}

export interface MutationResult<TData = any> {
  data?: TData | null;
  loading: boolean;
  called: boolean;
  error?: Error;
  reset: () => void;
}

export type MutationFunction<
  TData = any,
  TVariables extends OperationVariables = OperationVariables
> = (options?: { variables?: TVariables }) => Promise<{ data?: TData | null }>;

export type MutationTuple<
  TData = any,
  TVariables extends OperationVariables = OperationVariables
> = [MutationFunction<TData, TVariables>, MutationResult<TData>];

export interface SubscriptionHookOptions<
  TData = any,
  TVariables extends OperationVariables = OperationVariables
> {
  variables?: TVariables;
  skip?: boolean;
  onData?: (options: { data: { data?: TData } }) => void;
}

export interface SubscriptionResult<TData = any> {
  data?: TData;
  loading: boolean;
  error?: Error;
}

export function useQuery<
  TData = any,
  TVariables extends OperationVariables = OperationVariables
>(
  query: TypedDocumentNode<TData, TVariables>,
  options?: QueryHookOptions<TData, TVariables>
): QueryResult<TData, TVariables>;

export function useLazyQuery<
  TData = any,
  TVariables extends OperationVariables = OperationVariables
>(
  query: TypedDocumentNode<TData, TVariables>,
  options?: LazyQueryHookOptions<TData, TVariables>
): QueryTuple<TData, TVariables>;

export function useMutation<
  TData = any,
  TVariables extends OperationVariables = OperationVariables
>(
  mutation: TypedDocumentNode<TData, TVariables>,
  options?: MutationHookOptions<TData, TVariables>
): MutationTuple<TData, TVariables>;

export function useSubscription<
  TData = any,
  TVariables extends OperationVariables = OperationVariables
>(
  subscription: TypedDocumentNode<TData, TVariables>,
  options?: SubscriptionHookOptions<TData, TVariables>
): SubscriptionResult<TData>;
