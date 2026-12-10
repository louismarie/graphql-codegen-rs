<script setup lang="ts">
import { graphql } from '../gql';
const CurtailDoc = graphql(/* GraphQL */ `
  mutation DispatchGridCurtailment($meterId: ID!, $targetKw: Decimal!) {
    dispatchCurtailment(meterId: $meterId, targetKw: $targetKw) { ...MeterCard }
  }
`);
</script>
<template><div /></template>
