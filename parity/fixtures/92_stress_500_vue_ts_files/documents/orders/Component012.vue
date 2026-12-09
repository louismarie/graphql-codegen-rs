<template>
  <section class="panel-012">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: orders, component #012
const title = 'Panel 012';
const DOC_012 = graphql(`
  query FetchAccount012($id: ID!) {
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
.panel-012 { padding: 8px; }
</style>
