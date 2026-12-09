<template>
  <section class="panel-112">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: orders, component #112
const title = 'Panel 112';
const DOC_112 = graphql(`
  query FetchAccount112($id: ID!) {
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
.panel-112 { padding: 8px; }
</style>
