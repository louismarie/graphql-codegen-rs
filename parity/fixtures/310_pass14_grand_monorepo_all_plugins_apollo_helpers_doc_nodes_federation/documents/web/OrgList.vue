<template><main /></template>
<script setup lang="ts">
import gql from 'graphql-tag';

const LIST_ORGS = gql`
  query ListOrganizations($first: Int!, $after: String) {
    organizations(first: $first, after: $after) {
      totalCount
      pageInfo {
        hasNextPage
        endCursor
      }
      edges {
        cursor
        node {
          ...OrgCard
        }
      }
    }
  }
`;
</script>
