<template>
  <section class="panel-084">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: inventory, component #084
const title = 'Panel 084';
const DOC_084 = graphql(`
  query FetchAccount084($id: ID!) {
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
.panel-084 { padding: 8px; }
</style>
