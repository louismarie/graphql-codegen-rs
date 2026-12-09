<template>
  <section class="panel-124">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: inventory, component #124
const title = 'Panel 124';
const DOC_124 = graphql(`
  query FetchAccount124($id: ID!) {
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
.panel-124 { padding: 8px; }
</style>
