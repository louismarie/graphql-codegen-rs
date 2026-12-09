/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type GqlAccountStatusDto =
  | 'ACTIVE'
  | 'CLOSED'
  | 'SUSPENDED';

export type GqlCustomerFilterDto = {
  search?: string | null | undefined;
  status?: GqlAccountStatusDto | null | undefined;
};

export type GqlCustomerCardFragmentDto = { id: string, fullName: string, status: GqlAccountStatusDto };

export type GqlCustomerDetailQueryVariablesDto = Exact<{
  id: string | number;
  filter?: GqlCustomerFilterDto | null | undefined;
}>;


export type GqlCustomerDetailQueryDto = { customer: { id: string, fullName: string, status: GqlAccountStatusDto, orders: Array<{ id: string, totalCents: number, placedAt: string }> } | null, customers: Array<{ id: string, fullName: string, status: GqlAccountStatusDto }>, lookup: Array<
    | { __typename: 'Customer', id: string, fullName: string }
    | { __typename: 'Order', id: string, totalCents: number }
  > };
