<template><div /></template>
<script setup lang="ts" generic="T extends Record<string, unknown>">
const DIR_QUERY = graphql<T>(`
  query SearchDirectory($q: String!) {
    directory(q: $q) {
      ... on Org {
        id
        name
        tier
      }
      ... on Member {
        id
        handle
      }
    }
  }
`);
</script>
