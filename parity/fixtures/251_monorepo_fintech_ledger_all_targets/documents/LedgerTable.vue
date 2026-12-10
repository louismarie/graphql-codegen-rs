<script setup lang="ts">
const Q = /* GraphQL */ `
  query GetLedger($accountId: ID!, $limit: Int = 50) {
    ledger(accountId: $accountId, limit: $limit) {
      ...LedgerItemRow
    }
  }
`;
void Q;
</script>
<template><div /></template>
