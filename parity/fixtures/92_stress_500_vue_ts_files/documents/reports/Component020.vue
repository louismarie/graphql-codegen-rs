<template>
  <section class="panel-020">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: reports, component #020
const title = 'Panel 020';
const DOC_020 = graphql(`
  query FetchAccount020($id: ID!) {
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
.panel-020 { padding: 8px; }
</style>
