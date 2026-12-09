<template>
  <section class="panel-096">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: shipping, component #096
const title = 'Panel 096';
const DOC_096 = graphql(`
  query FetchAccount096($id: ID!) {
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
.panel-096 { padding: 8px; }
</style>
