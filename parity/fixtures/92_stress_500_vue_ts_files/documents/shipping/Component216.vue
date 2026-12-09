<template>
  <section class="panel-216">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: shipping, component #216
const title = 'Panel 216';
const DOC_216 = graphql(`
  query FetchAccount216($id: ID!) {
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
.panel-216 { padding: 8px; }
</style>
