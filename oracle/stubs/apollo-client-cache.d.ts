// Minimal strict TypeScript declaration stub matching `@apollo/client/cache` TypePolicies API
// used solely by `tsc --noEmit --strict` verification in the parity harness.

export type Reference = {
  readonly __ref: string;
};

export type StoreObject = {
  __typename?: string;
  [storeFieldName: string]: any;
};

export type KeySpecifier = ReadonlyArray<string | KeySpecifier>;

export type KeyFieldsContext = {
  typename: string;
  storeObject: StoreObject;
  readField: (fieldName: string, from?: StoreObject | Reference) => any;
};

export type KeyFieldsFunction = (
  object: Readonly<StoreObject>,
  context: KeyFieldsContext,
) => KeySpecifier | false | string | undefined;

export type FieldFunctionOptions<TArgs = Record<string, any>> = {
  args: TArgs | null;
  fieldName: string;
  readField: (fieldName: string, from?: StoreObject | Reference) => any;
  mergeObjects: <T>(existing: T, incoming: T) => T;
};

export type FieldReadFunction<TExisting = any, TReadResult = TExisting> = (
  existing: Readonly<TExisting> | undefined,
  options: FieldFunctionOptions,
) => TReadResult;

export type FieldMergeFunction<
  TExisting = any,
  TIncoming = TExisting,
  TReadResult = TExisting,
> = (
  existing: Readonly<TExisting> | undefined,
  incoming: Readonly<TIncoming>,
  options: FieldFunctionOptions,
) => TReadResult;

export type FieldPolicy<
  TExisting = any,
  TIncoming = TExisting,
  TReadResult = TExisting,
> = {
  keyArgs?:
    | false
    | KeySpecifier
    | ((args: Record<string, any> | null) => KeySpecifier | false | string);
  read?: FieldReadFunction<TExisting, TReadResult>;
  merge?: FieldMergeFunction<TExisting, TIncoming, TReadResult> | boolean;
};

export type TypePolicy = {
  keyFields?: KeySpecifier | KeyFieldsFunction | false;
  merge?: FieldMergeFunction | boolean;
  queryType?: true;
  mutationType?: true;
  subscriptionType?: true;
  fields?: {
    [fieldName: string]: FieldPolicy<any> | FieldReadFunction<any>;
  };
};

export type TypePolicies = {
  [__typename: string]: TypePolicy;
};
