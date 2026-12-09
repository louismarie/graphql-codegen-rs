<template>
  <section class="panel-092">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: orders, component #092
const title = 'Panel 092';
const DOC_092 = graphql(`
  query FetchAccount092($id: ID!) {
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
.panel-092 { padding: 8px; }
</style>
