<template>
  <section class="panel-052">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: orders, component #052
const title = 'Panel 052';
const DOC_052 = graphql(`
  query FetchAccount052($id: ID!) {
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
.panel-052 { padding: 8px; }
</style>
