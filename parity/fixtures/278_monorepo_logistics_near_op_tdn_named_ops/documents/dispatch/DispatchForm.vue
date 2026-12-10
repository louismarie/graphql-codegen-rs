<template><form /></template>
<script setup lang="ts">
import { gql } from 'graphql-tag';
const DISPATCH = gql`
  mutation DispatchVehicle($vehicleId: ID!, $destination: String!) {
    dispatchVehicle(vehicleId: $vehicleId, destination: $destination) {
      ...RouteBrief
    }
  }
`;
void DISPATCH;
</script>
