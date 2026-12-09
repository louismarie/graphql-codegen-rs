<template>
  <section class="panel-220">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: reports, component #220
const title = 'Panel 220';
const DOC_220 = graphql(`
  query FetchAccount220($id: ID!) {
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
.panel-220 { padding: 8px; }
</style>
