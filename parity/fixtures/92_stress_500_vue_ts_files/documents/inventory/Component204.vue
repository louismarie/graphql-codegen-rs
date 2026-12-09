<template>
  <section class="panel-204">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: inventory, component #204
const title = 'Panel 204';
const DOC_204 = graphql(`
  query FetchAccount204($id: ID!) {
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
.panel-204 { padding: 8px; }
</style>
