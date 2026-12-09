<template>
  <section class="panel-160">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: reports, component #160
const title = 'Panel 160';
const DOC_160 = graphql(`
  query FetchAccount160($id: ID!) {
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
.panel-160 { padding: 8px; }
</style>
