<template>
  <section class="panel-200">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: reports, component #200
const title = 'Panel 200';
const DOC_200 = graphql(`
  query FetchAccount200($id: ID!) {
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
.panel-200 { padding: 8px; }
</style>
