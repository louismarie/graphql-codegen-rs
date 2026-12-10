/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type GqlPaymentMethodOneOfDto =
  {   readonly bankIban: string; readonly cardToken?: never; readonly regionWallet?: never; }
  |  { readonly bankIban?: never;   readonly cardToken: string; readonly regionWallet?: never; }
  |  { readonly bankIban?: never; readonly cardToken?: never;   readonly regionWallet: GqlRegionDto; };

export type GqlRegionDto =
  | 'APAC'
  | 'EU'
  | 'US';

/** Single-field @oneOf input */
export interface GqlSingleKeyOneOfDto
  {   /** Primary identifier */
  readonly id: string | number; }

export type GqlGetPaymentQueryVariablesDto = Exact<{
  key: GqlSingleKeyOneOfDto;
  method: GqlPaymentMethodOneOfDto | null | undefined;
}>;


export interface GqlGetPaymentQueryDto { readonly payment: { readonly id: string, readonly status: string } | null }
