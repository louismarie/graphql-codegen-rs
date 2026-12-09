<template>
  <section class="panel-156">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: shipping, component #156
const title = 'Panel 156';
const DOC_156 = graphql(`
  query FetchAccount156($id: ID!) {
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
.panel-156 { padding: 8px; }
</style>
