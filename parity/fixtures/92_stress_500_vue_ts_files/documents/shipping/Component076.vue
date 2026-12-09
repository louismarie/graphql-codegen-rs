<template>
  <section class="panel-076">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: shipping, component #076
const title = 'Panel 076';
const DOC_076 = graphql(`
  query FetchAccount076($id: ID!) {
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
.panel-076 { padding: 8px; }
</style>
