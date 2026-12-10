<script setup lang="ts">
import { graphql } from '../gql';
const SaveBill = graphql(/* GraphQL */ `
  mutation UpdateMigratedBilling($accountId: UUID!, $input: UpdateBillingInput!) {
    updateBilling(accountId: $accountId, input: $input) { ...AccSummary }
  }
`);
</script>
<template><div /></template>
