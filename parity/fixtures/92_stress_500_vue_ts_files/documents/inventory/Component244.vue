<template>
  <section class="panel-244">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: inventory, component #244
const title = 'Panel 244';
const DOC_244 = graphql(`
  query FetchAccount244($id: ID!) {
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
.panel-244 { padding: 8px; }
</style>
