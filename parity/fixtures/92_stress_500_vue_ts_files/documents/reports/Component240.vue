<template>
  <section class="panel-240">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: reports, component #240
const title = 'Panel 240';
const DOC_240 = graphql(`
  query FetchAccount240($id: ID!) {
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
.panel-240 { padding: 8px; }
</style>
