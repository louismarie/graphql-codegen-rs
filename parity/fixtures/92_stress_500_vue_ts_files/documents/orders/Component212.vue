<template>
  <section class="panel-212">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: orders, component #212
const title = 'Panel 212';
const DOC_212 = graphql(`
  query FetchAccount212($id: ID!) {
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
.panel-212 { padding: 8px; }
</style>
