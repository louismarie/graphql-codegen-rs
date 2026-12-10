<template><button /></template>
<script setup lang="ts">
import { gql } from 'graphql-tag';
const PUBLISH = gql`
  mutation PublishArticle($id: ID!) {
    publishArticle(id: $id) {
      id
      published
    }
  }
`;
void PUBLISH;
</script>
