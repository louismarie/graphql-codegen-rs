<script setup lang="ts">
import { graphql } from '../gql';
const SettleDoc = graphql(/* GraphQL */ `
  mutation ExecuteSettlement($claimId: ID!, $amount: Money!, $method: SettlementMethodInput!) {
    settleClaim(claimId: $claimId, amount: $amount, method: $method) { ...ClaimSummary }
  }
`);
</script>
<template><div /></template>
