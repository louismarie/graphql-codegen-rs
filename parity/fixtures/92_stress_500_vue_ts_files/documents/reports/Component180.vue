<template>
  <section class="panel-180">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: reports, component #180
const title = 'Panel 180';
const DOC_180 = graphql(`
  query FetchAccount180($id: ID!) {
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
.panel-180 { padding: 8px; }
</style>
