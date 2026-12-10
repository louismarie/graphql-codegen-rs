<script setup lang="ts">
import gql from 'graphql-tag';
const LimitQuery = gql`
  query WireLimit($id: ID!) {
    accountHolder(id: $id) { id kycVerified dailyWireLimitUsd }
  }
`;
</script>
<template><div /></template>
