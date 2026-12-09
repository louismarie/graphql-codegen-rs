<template><section /></template>
<script setup lang="ts">
import { gql } from '@apollo/client';
const QUERY = gql`
  query VueUserCardQuery($id: ID!) {
    user(id: $id) {
      ...SharedUserCard
      email
    }
  }
`;
</script>
