<template><div /></template>
<script setup lang="ts">
import gql from 'graphql-tag';

const GET_BATCH = gql`
  query GetSettlementBatch($id: ID!) {
    batch(id: $id) {
      id
      status
      account {
        ...AccountBrief
      }
      entries {
        ...LedgerRow
      }
    }
  }
`;
</script>
