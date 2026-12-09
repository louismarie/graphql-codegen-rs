<template>
  <section class="panel-024">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: inventory, component #024
const title = 'Panel 024';
const DOC_024 = graphql(`
  query FetchAccount024($id: ID!) {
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
.panel-024 { padding: 8px; }
</style>
