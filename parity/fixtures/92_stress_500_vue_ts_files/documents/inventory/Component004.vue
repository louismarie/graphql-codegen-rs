<template>
  <section class="panel-004">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: inventory, component #004
const title = 'Panel 004';
const DOC_004 = graphql(`
  query FetchAccount004($id: ID!) {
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
.panel-004 { padding: 8px; }
</style>
