<template>
  <section class="panel-136">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: shipping, component #136
const title = 'Panel 136';
const DOC_136 = graphql(`
  query FetchAccount136($id: ID!) {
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
.panel-136 { padding: 8px; }
</style>
