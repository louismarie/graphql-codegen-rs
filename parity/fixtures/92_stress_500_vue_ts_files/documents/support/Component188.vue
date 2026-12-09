<template>
  <section class="panel-188">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: support, component #188
const title = 'Panel 188';
const DOC_188 = graphql(`
  query FetchAccount188($id: ID!) {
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
.panel-188 { padding: 8px; }
</style>
