<template>
  <section class="panel-236">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: shipping, component #236
const title = 'Panel 236';
const DOC_236 = graphql(`
  query FetchAccount236($id: ID!) {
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
.panel-236 { padding: 8px; }
</style>
