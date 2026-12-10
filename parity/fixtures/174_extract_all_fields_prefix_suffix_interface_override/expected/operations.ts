/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type ApiCustomerDetailQueryRes_customer_Customer_billing_Address = { readonly city: string, readonly zip: string | null };

export type ApiCustomerDetailQueryRes_customer_Customer_shipping_Address = { readonly city: string };

export type ApiCustomerDetailQueryRes_customer_Customer = { readonly id: string, readonly name: string, readonly billing: ApiCustomerDetailQueryRes_customer_Customer_billing_Address | null, readonly shipping: ApiCustomerDetailQueryRes_customer_Customer_shipping_Address };

export type ApiCustomerDetailQueryRes_Query = { readonly customer: ApiCustomerDetailQueryRes_customer_Customer | null };


export type ApiCustomerDetailQueryVariablesRes = Exact<{
  id: string | number;
}>;


export type ApiCustomerDetailQueryRes = ApiCustomerDetailQueryRes_Query;
