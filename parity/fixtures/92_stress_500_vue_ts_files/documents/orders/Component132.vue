<template>
  <section class="panel-132">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: orders, component #132
const title = 'Panel 132';
const DOC_132 = graphql(`
  query FetchAccount132($id: ID!) {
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
.panel-132 { padding: 8px; }
</style>
