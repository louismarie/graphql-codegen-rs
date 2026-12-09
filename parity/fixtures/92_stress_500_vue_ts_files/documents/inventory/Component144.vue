<template>
  <section class="panel-144">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: inventory, component #144
const title = 'Panel 144';
const DOC_144 = graphql(`
  query FetchAccount144($id: ID!) {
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
.panel-144 { padding: 8px; }
</style>
