<template>
  <section class="panel-072">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: orders, component #072
const title = 'Panel 072';
const DOC_072 = graphql(`
  query FetchAccount072($id: ID!) {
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
.panel-072 { padding: 8px; }
</style>
