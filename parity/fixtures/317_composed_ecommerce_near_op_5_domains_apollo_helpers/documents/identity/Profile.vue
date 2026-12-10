<script setup lang="ts">
import gql from 'graphql-tag';
const ProfileQuery = gql`
  query LoadProfile($id: ID!) {
    customer(id: $id) {
      id
      email
      displayName
      tier
    }
  }
`;
</script>
<template><div /></template>
