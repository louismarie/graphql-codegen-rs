<template><section /></template>
<script setup lang="ts">
import { gql } from 'graphql-tag';
const GET_PROJECT = gql`
  query GetProject($slug: String!) {
    project(slug: $slug) {
      ...ProjectSummary
      archived
    }
  }
`;
const ARCHIVE_PROJECT = gql`
  mutation ArchiveProject($id: ID!) {
    archiveProject(id: $id) {
      id
      archived
    }
  }
`;
void GET_PROJECT;
void ARCHIVE_PROJECT;
</script>
