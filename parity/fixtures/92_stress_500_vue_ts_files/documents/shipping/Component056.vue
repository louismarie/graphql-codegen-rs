<template>
  <section class="panel-056">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: shipping, component #056
const title = 'Panel 056';
const DOC_056 = graphql(`
  query FetchAccount056($id: ID!) {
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
.panel-056 { padding: 8px; }
</style>
