<template>
  <section class="panel-104">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: inventory, component #104
const title = 'Panel 104';
const DOC_104 = graphql(`
  query FetchAccount104($id: ID!) {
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
.panel-104 { padding: 8px; }
</style>
