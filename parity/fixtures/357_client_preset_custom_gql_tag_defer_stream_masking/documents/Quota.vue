<script setup lang="ts">
import { gqlDoc } from '../gql';
const UpdateQuota = gqlDoc(/* GraphQL */ `
  mutation SetClusterQuota($clusterId: ID!, $allocation: QuotaAllocationInput!) {
    updateClusterQuota(clusterId: $clusterId, allocation: $allocation) { ...ClusterCard }
  }
`);
</script>
<template><div /></template>
