<script setup lang="ts">
import { graphql } from '../gql';
const CHARGE = graphql(/* GraphQL */ `
  mutation ChargeCustomerVue(
    $customer: LookupCustomerInput!
    $method: PaymentMethodInput!
    $amountCents: Int!
    $currency: Currency = USD
  ) {
    chargeCustomer(
      customer: $customer
      method: $method
      amountCents: $amountCents
      currency: $currency
    ) {
      id
      amountCents
      currency
      settledAt
    }
  }
`);
void CHARGE;
</script>
<template><div /></template>
