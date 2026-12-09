<template>
  <section class="panel-140">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: reports, component #140
const title = 'Panel 140';
const DOC_140 = graphql(`
  query FetchAccount140($id: ID!) {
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
.panel-140 { padding: 8px; }
</style>
