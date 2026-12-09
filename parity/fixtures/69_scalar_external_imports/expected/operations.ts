import type { DateTime, MoneyInput, MoneyOutput, UuidBrand } from './scalars';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type CreatePaymentInput = {
  amount: MoneyInput;
  scheduledFor?: DateTime | null | undefined;
};

export type GetPaymentQueryVariables = Exact<{
  id: UuidBrand;
}>;


export type GetPaymentQuery = { payment: { id: UuidBrand, amount: MoneyOutput, settledAt: DateTime | null } | null };

export type CreatePaymentMutationVariables = Exact<{
  input: CreatePaymentInput;
}>;


export type CreatePaymentMutation = { createPayment: { id: UuidBrand, amount: MoneyOutput, settledAt: DateTime | null } };
