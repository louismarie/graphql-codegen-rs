// Minimal strict TypeScript declaration stubs matching @vue/apollo-composable v4 signatures
// used solely by `tsc --noEmit --strict` verification in the parity harness.
import type { TypedDocumentNode } from '@graphql-typed-document-node/core';
import type { Ref } from 'vue';

export type ReactiveFunction<TParam> = () => TParam;
export type OperationVariables = Record<string, any>;

export interface UseQueryOptions<
  TResult = any,
  TVariables extends OperationVariables = OperationVariables
> {
  enabled?: boolean | Ref<boolean>;
  fetchPolicy?: 'cache-first' | 'network-only' | 'cache-only' | 'no-cache' | 'standby';
  pollInterval?: number;
  clientId?: string;
  debounce?: number;
  throttle?: number;
  _brand?: (r: TResult, v: TVariables) => void;
}

export interface UseQueryReturn<TResult, TVariables extends OperationVariables> {
  result: Ref<TResult | undefined>;
  loading: Ref<boolean>;
  error: Ref<Error | null>;
  variables: Ref<TVariables | undefined>;
  refetch: (variables?: TVariables) => Promise<{ data: TResult } | undefined>;
  fetchMore: (options: { variables?: Partial<TVariables> }) => Promise<{ data: TResult }>;
}

export interface UseLazyQueryReturn<TResult, TVariables extends OperationVariables>
  extends UseQueryReturn<TResult, TVariables> {
  load: (
    document?: TypedDocumentNode<TResult, TVariables> | null,
    variables?: TVariables
  ) => Promise<TResult | false>;
}

export interface UseMutationOptions<TResult, TVariables extends OperationVariables> {
  variables?: TVariables;
  clientId?: string;
  optimisticResponse?: TResult;
}

export interface UseMutationReturn<TResult, TVariables extends OperationVariables> {
  mutate: (
    variables?: TVariables,
    overrideOptions?: UseMutationOptions<TResult, TVariables>
  ) => Promise<{ data?: TResult | null } | null>;
  loading: Ref<boolean>;
  error: Ref<Error | null>;
  called: Ref<boolean>;
}

export interface UseSubscriptionOptions<TResult, TVariables extends OperationVariables> {
  enabled?: boolean | Ref<boolean>;
  clientId?: string;
  _brand?: (r: TResult, v: TVariables) => void;
}

export interface UseSubscriptionReturn<TResult, TVariables extends OperationVariables> {
  result: Ref<TResult | undefined>;
  loading: Ref<boolean>;
  error: Ref<Error | null>;
  variables: Ref<TVariables | undefined>;
  start: () => void;
  stop: () => void;
}

export function useQuery<
  TResult = any,
  TVariables extends OperationVariables = OperationVariables
>(
  document: TypedDocumentNode<TResult, TVariables>,
  variables?: TVariables | Ref<TVariables> | ReactiveFunction<TVariables>,
  options?:
    | UseQueryOptions<TResult, TVariables>
    | Ref<UseQueryOptions<TResult, TVariables>>
    | ReactiveFunction<UseQueryOptions<TResult, TVariables>>
): UseQueryReturn<TResult, TVariables>;

export function useLazyQuery<
  TResult = any,
  TVariables extends OperationVariables = OperationVariables
>(
  document: TypedDocumentNode<TResult, TVariables>,
  variables?: TVariables | Ref<TVariables> | ReactiveFunction<TVariables>,
  options?:
    | UseQueryOptions<TResult, TVariables>
    | Ref<UseQueryOptions<TResult, TVariables>>
    | ReactiveFunction<UseQueryOptions<TResult, TVariables>>
): UseLazyQueryReturn<TResult, TVariables>;

export function useMutation<
  TResult = any,
  TVariables extends OperationVariables = OperationVariables
>(
  document: TypedDocumentNode<TResult, TVariables>,
  options?:
    | UseMutationOptions<TResult, TVariables>
    | ReactiveFunction<UseMutationOptions<TResult, TVariables>>
): UseMutationReturn<TResult, TVariables>;

export function useSubscription<
  TResult = any,
  TVariables extends OperationVariables = OperationVariables
>(
  document: TypedDocumentNode<TResult, TVariables>,
  variables?: TVariables | Ref<TVariables> | ReactiveFunction<TVariables>,
  options?:
    | UseSubscriptionOptions<TResult, TVariables>
    | Ref<UseSubscriptionOptions<TResult, TVariables>>
    | ReactiveFunction<UseSubscriptionOptions<TResult, TVariables>>
): UseSubscriptionReturn<TResult, TVariables>;
