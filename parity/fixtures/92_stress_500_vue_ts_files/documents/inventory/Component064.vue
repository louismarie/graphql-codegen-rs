<template>
  <section class="panel-064">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: inventory, component #064
const title = 'Panel 064';
const DOC_064 = graphql(`
  query FetchAccount064($id: ID!) {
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
.panel-064 { padding: 8px; }
</style>
