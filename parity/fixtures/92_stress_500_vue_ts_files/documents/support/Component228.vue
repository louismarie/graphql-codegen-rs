<template>
  <section class="panel-228">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: support, component #228
const title = 'Panel 228';
const DOC_228 = graphql(`
  query FetchAccount228($id: ID!) {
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
.panel-228 { padding: 8px; }
</style>
