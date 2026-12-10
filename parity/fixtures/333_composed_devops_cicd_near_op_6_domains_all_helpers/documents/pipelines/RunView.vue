<script setup lang="ts">
import gql from 'graphql-tag';
const RunQuery = gql`
  query LoadRun($id: ID!) {
    pipelineRun(id: $id) {
      ...SharedRun
      repository { fullName defaultBranch }
    }
  }
`;
</script>
<template><div /></template>
