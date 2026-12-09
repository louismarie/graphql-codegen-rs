export type CachedResolverFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext
) => Promise<TResult> | TResult;
