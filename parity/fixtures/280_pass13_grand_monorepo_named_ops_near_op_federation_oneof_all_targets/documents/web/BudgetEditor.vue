<template><div /></template>
<script setup lang="ts">
import { gql } from 'graphql-tag';
const UPDATE_BUDGET = gql`
  mutation UpdateTenantBudget($lookup: TenantLookup!, $monthlyBudget: Money!) {
    updateBudget(lookup: $lookup, monthlyBudget: $monthlyBudget) {
      ...TenantCard
    }
  }
`;
const WATCH_TENANT = gql`
  subscription WatchTenant($id: ID!) {
    tenantUpdated(id: $id) {
      ...TenantCard
    }
  }
`;
void UPDATE_BUDGET;
void WATCH_TENANT;
</script>
