import type { PaymentMethodInput, LookupCustomerInput } from './graphql';

export const cardPay: PaymentMethodInput = { card: { token: 'tok_1', cvv: '123' } };
export const bankPay: PaymentMethodInput = { bankTransfer: { iban: 'DE89370400440532013000', bic: 'COBADEFFXXX' } };
export const byEmail: LookupCustomerInput = { email: 'ada@example.com' };
