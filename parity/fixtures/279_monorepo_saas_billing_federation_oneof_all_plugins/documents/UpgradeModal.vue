<template><div /></template>
<script setup lang="ts">
import { gql } from 'graphql-tag';
const UPGRADE = gql`
  mutation UpgradePlan($target: SubscriptionTarget!, $tier: PlanTier!) {
    upgradePlan(target: $target, tier: $tier) {
      id
      tier
    }
  }
`;
const WATCH_INV = gql`
  subscription OnInvoiceIssued($orgId: ID!) {
    invoiceIssued(orgId: $orgId) {
      id
      amount
      issuedAt
    }
  }
`;
void UPGRADE;
void WATCH_INV;
</script>
