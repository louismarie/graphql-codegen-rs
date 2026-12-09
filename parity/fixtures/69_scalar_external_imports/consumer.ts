import type { Scalars } from './types';
import type { CreatePaymentMutation, CreatePaymentMutationVariables, GetPaymentQuery } from './operations';
import type { DateTime, MoneyInput, MoneyOutput, UuidBrand } from './scalars';

export const testInput: CreatePaymentMutationVariables = {
  input: {
    amount: { cents: 1200, currency: 'EUR' } as MoneyInput,
    scheduledFor: '2026-12-09T12:00:00Z' as DateTime,
  },
};

export const testResult: CreatePaymentMutation = {
  createPayment: {
    id: '00000000-0000-0000-0000-000000000001' as UuidBrand,
    amount: { cents: 1200, currency: 'EUR', formatted: '€12.00' } as MoneyOutput,
    settledAt: null,
  },
};

export type CheckScalarMap = Scalars['DateTime']['output'] extends DateTime ? true : never;
export type CheckQueryOutput = NonNullable<GetPaymentQuery['payment']>['amount'] extends MoneyOutput ? true : never;
