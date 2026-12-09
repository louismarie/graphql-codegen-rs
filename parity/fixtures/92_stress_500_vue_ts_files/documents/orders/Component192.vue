<template>
  <section class="panel-192">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: orders, component #192
const title = 'Panel 192';
const DOC_192 = graphql(`
  query FetchAccount192($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`);
</script>

<style scoped>
.panel-192 { padding: 8px; }
</style>
