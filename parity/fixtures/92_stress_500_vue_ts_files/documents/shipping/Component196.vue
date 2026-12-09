<template>
  <section class="panel-196">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: shipping, component #196
const title = 'Panel 196';
const DOC_196 = graphql(`
  query FetchAccount196($id: ID!) {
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
.panel-196 { padding: 8px; }
</style>
