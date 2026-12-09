<template>
  <section class="panel-184">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: inventory, component #184
const title = 'Panel 184';
const DOC_184 = graphql(`
  query FetchAccount184($id: ID!) {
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
.panel-184 { padding: 8px; }
</style>
