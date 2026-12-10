<template><nav /></template>
<script setup lang="ts">
import { gql } from 'graphql-tag';
const LIST_WORKSPACES = gql`
  query ListWorkspaces {
    workspaces {
      ...WorkspaceFull
    }
  }
`;
void LIST_WORKSPACES;
</script>
