<template>
  <section class="panel-120">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: reports, component #120
const title = 'Panel 120';
const DOC_120 = graphql(`
  query FetchAccount120($id: ID!) {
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
.panel-120 { padding: 8px; }
</style>
