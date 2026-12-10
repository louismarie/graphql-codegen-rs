import type * as Types from '../../types';

import { type GraphQLClient, type RequestOptions } from 'graphql-request';
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type WarehouseLookup =
  {   byCode: string; byId?: never; }
  |  { byCode?: never;   byId: string | number; };

export type FindWarehouseQueryVariables = Exact<{
  lookup: Types.WarehouseLookup;
}>;


export type FindWarehouseQuery = { warehouse: { id: string, code: string, updatedAt: string } | null };


export const FindWarehouseDocument = `
    query FindWarehouse($lookup: WarehouseLookup!) {
  warehouse(lookup: $lookup) {
    ...WarehouseInfo
  }
}
    fragment WarehouseInfo on Warehouse {
  id
  code
  updatedAt
}`;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    FindWarehouse(variables: FindWarehouseQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<FindWarehouseQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<FindWarehouseQuery>({ document: FindWarehouseDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'FindWarehouse', 'query', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;
export const namedOperations = {
  Query: {
    FindWarehouse: 'FindWarehouse' as const
  }
}