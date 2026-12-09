<template>
  <section class="panel-048">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: support, component #048
const title = 'Panel 048';
const DOC_048 = graphql(`
  query FetchAccount048($id: ID!) {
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
.panel-048 { padding: 8px; }
</style>
