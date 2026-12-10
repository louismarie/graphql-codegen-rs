<template><div /></template>
<script setup lang="ts">
import { gql } from 'graphql-tag';
const BILLING = gql`
  query GetBillingSummary($customerId: ID!) {
    billingSummary(customerId: $customerId) {
      customerId
      balanceCents
    }
  }
`;
void BILLING;
</script>
