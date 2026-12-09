<template>
  <section class="panel-028">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: support, component #028
const title = 'Panel 028';
const DOC_028 = graphql(`
  query FetchAccount028($id: ID!) {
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
.panel-028 { padding: 8px; }
</style>
