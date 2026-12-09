<template>
  <section class="panel-128">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: support, component #128
const title = 'Panel 128';
const DOC_128 = graphql(`
  query FetchAccount128($id: ID!) {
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
.panel-128 { padding: 8px; }
</style>
