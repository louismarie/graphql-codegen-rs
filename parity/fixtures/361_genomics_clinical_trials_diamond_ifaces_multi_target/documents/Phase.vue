<script setup lang="ts">
import { graphql } from '../gql';
const AdvanceM = graphql(/* GraphQL */ `
  mutation AdvanceSpecimenPhase($specimenId: ID!, $phase: TrialPhase!) {
    advanceTrialPhase(specimenId: $specimenId, phase: $phase) { ...SpecimenCard }
  }
`);
</script>
<template><div /></template>
