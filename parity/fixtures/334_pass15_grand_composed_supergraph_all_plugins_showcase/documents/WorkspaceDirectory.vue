<script setup lang="ts">
import { graphql } from '../gql';
const ListWorkspaces = graphql`
  query ListWorkspaces($first: Int = 20, $after: String) {
    workspaces(first: $first, after: $after) {
      totalCount
      pageInfo { hasNextPage endCursor }
      edges {
        cursor
        node { ...WorkspaceCard }
      }
    }
  }
`;
</script>
<template><div /></template>
