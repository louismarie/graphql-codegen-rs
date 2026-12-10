<script setup lang="ts">
import { graphql } from '../gql';
const ScaleDoc = graphql(/* GraphQL */ `
  mutation ScaleMlEndpoint($target: ModelTargetInput!, $minReplicas: Int!) {
    scaleEndpoint(target: $target, minReplicas: $minReplicas) { ...EndpointInfo }
  }
`);
</script>
<template><div /></template>
