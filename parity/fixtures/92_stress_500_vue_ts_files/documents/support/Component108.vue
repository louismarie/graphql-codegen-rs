<template>
  <section class="panel-108">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: support, component #108
const title = 'Panel 108';
const DOC_108 = graphql(`
  query FetchAccount108($id: ID!) {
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
.panel-108 { padding: 8px; }
</style>
