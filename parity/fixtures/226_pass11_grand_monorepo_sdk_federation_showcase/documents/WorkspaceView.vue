<script setup lang="ts">
import { gql } from 'graphql-tag';

const GET_WORKSPACE = gql`
  query FetchWorkspace($by: LookupWorkspaceInput!) {
    workspace(by: $by) {
      ...WorkspaceSummary
      metadata
    }
  }
`;
</script>
<template><main /></template>
