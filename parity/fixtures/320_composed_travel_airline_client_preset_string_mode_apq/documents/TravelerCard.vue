<script setup lang="ts">
import { gql } from '../gql';
const FetchTraveler = gql`
  query FetchTraveler($id: UUID!) {
    traveler(id: $id) {
      id
      fullName
      passportCountry
      milesBalance
    }
  }
`;
</script>
<template><div /></template>
