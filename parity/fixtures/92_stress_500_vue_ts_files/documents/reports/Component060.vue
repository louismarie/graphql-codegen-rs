<template>
  <section class="panel-060">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: reports, component #060
const title = 'Panel 060';
const DOC_060 = graphql(`
  query FetchAccount060($id: ID!) {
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
.panel-060 { padding: 8px; }
</style>
