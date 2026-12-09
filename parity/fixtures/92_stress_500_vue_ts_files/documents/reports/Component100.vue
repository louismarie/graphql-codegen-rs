<template>
  <section class="panel-100">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: reports, component #100
const title = 'Panel 100';
const DOC_100 = graphql(`
  query FetchAccount100($id: ID!) {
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
.panel-100 { padding: 8px; }
</style>
