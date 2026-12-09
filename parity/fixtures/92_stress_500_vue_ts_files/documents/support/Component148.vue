<template>
  <section class="panel-148">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: support, component #148
const title = 'Panel 148';
const DOC_148 = graphql(`
  query FetchAccount148($id: ID!) {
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
.panel-148 { padding: 8px; }
</style>
