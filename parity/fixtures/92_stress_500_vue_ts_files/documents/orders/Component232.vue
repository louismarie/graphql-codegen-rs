<template>
  <section class="panel-232">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: orders, component #232
const title = 'Panel 232';
const DOC_232 = graphql(`
  query FetchAccount232($id: ID!) {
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
.panel-232 { padding: 8px; }
</style>
