<template>
  <section class="panel-208">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: support, component #208
const title = 'Panel 208';
const DOC_208 = graphql(`
  query FetchAccount208($id: ID!) {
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
.panel-208 { padding: 8px; }
</style>
