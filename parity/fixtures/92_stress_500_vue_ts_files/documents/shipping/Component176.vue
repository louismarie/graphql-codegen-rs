<template>
  <section class="panel-176">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: shipping, component #176
const title = 'Panel 176';
const DOC_176 = graphql(`
  query FetchAccount176($id: ID!) {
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
.panel-176 { padding: 8px; }
</style>
