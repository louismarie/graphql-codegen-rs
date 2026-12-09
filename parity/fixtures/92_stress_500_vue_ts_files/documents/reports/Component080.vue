<template>
  <section class="panel-080">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: reports, component #080
const title = 'Panel 080';
const DOC_080 = graphql(`
  query FetchAccount080($id: ID!) {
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
.panel-080 { padding: 8px; }
</style>
