<script setup lang="ts">
import { gql } from 'graphql-tag';

const GET_BUILD = gql`
  query GetBuild($id: ID!) {
    build(id: $id) {
      buildId
      status
      steps {
        ...BuildStepFields
      }
    }
  }
`;
</script>
<template><div /></template>
