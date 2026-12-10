<script setup lang="ts">
import { graphql } from '../gql';

const CustomerOverview = graphql(`
  query CustomerOverview($id: ID!) {
    customer(id: $id) {
      id
      email
      displayName
      tier
      defaultAddress { city countryCode }
    }
  }
`);
</script>
<template><div /></template>
