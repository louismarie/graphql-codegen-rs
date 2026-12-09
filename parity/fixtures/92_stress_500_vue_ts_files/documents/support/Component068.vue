<template>
  <section class="panel-068">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: support, component #068
const title = 'Panel 068';
const DOC_068 = graphql(`
  query FetchAccount068($id: ID!) {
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
.panel-068 { padding: 8px; }
</style>
