<template>
  <section class="panel-172">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: orders, component #172
const title = 'Panel 172';
const DOC_172 = graphql(`
  query FetchAccount172($id: ID!) {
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
.panel-172 { padding: 8px; }
</style>
