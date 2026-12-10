<script setup lang="ts">
import { graphql } from '../gql';
const ClearM = graphql(/* GraphQL */ `
  mutation ApproveCustoms($shipmentId: ID!, $note: String) {
    clearCustoms(shipmentId: $shipmentId, inspectorNote: $note) { ...ShipmentCard }
  }
`);
</script>
<template><div /></template>
