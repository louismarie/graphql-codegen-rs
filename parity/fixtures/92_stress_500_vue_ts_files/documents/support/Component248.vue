<template>
  <section class="panel-248">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: support, component #248
const title = 'Panel 248';
const DOC_248 = graphql(`
  query FetchAccount248($id: ID!) {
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
.panel-248 { padding: 8px; }
</style>
