<script setup lang="ts">
import { graphql } from '../gql';
const FeedDoc = graphql(/* GraphQL */ `
  query LoadPlatformFeed($limit: Int = 10) {
    platformFeed(limit: $limit) {
      __typename
      ... on ServiceCluster { ...GrandClusterCard }
      ... on IncidentNotice { id summary createdAt }
    }
  }
`);
</script>
<template><div /></template>
