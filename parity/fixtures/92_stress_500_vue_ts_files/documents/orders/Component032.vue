<template>
  <section class="panel-032">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: orders, component #032
const title = 'Panel 032';
const DOC_032 = graphql(`
  query FetchAccount032($id: ID!) {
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
.panel-032 { padding: 8px; }
</style>
