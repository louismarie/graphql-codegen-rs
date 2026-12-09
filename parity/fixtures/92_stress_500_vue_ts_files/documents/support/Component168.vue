<template>
  <section class="panel-168">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: support, component #168
const title = 'Panel 168';
const DOC_168 = graphql(`
  query FetchAccount168($id: ID!) {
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
.panel-168 { padding: 8px; }
</style>
