<template>
  <section class="panel-224">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: inventory, component #224
const title = 'Panel 224';
const DOC_224 = graphql(`
  query FetchAccount224($id: ID!) {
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
.panel-224 { padding: 8px; }
</style>
