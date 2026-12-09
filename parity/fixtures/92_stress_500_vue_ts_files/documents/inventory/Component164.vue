<template>
  <section class="panel-164">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: inventory, component #164
const title = 'Panel 164';
const DOC_164 = graphql(`
  query FetchAccount164($id: ID!) {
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
.panel-164 { padding: 8px; }
</style>
