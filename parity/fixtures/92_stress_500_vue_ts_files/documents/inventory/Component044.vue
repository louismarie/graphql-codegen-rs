<template>
  <section class="panel-044">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: inventory, component #044
const title = 'Panel 044';
const DOC_044 = graphql(`
  query FetchAccount044($id: ID!) {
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
.panel-044 { padding: 8px; }
</style>
