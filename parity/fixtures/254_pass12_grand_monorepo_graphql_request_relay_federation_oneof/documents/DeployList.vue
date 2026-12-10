<script setup lang="ts">
const Q = /* GraphQL */ `
  query ListDeployments($service: String!, $first: Int = 20, $after: String) {
    deployments(service: $service, first: $first, after: $after) {
      totalCount
      pageInfo {
        hasNextPage
        endCursor
      }
      edges {
        cursor
        node {
          ...DeployCard
          metadata
        }
      }
    }
  }
`;
void Q;
</script>
<template><div /></template>
