<template>
  <section class="panel-040">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: reports, component #040
const title = 'Panel 040';
const DOC_040 = graphql(`
  query FetchAccount040($id: ID!) {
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
.panel-040 { padding: 8px; }
</style>
