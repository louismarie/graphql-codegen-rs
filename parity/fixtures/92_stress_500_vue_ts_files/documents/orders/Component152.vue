<template>
  <section class="panel-152">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: orders, component #152
const title = 'Panel 152';
const DOC_152 = graphql(`
  query FetchAccount152($id: ID!) {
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
.panel-152 { padding: 8px; }
</style>
