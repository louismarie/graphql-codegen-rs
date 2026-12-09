<template>
  <section class="panel-016">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: shipping, component #016
const title = 'Panel 016';
const DOC_016 = graphql(`
  query FetchAccount016($id: ID!) {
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
.panel-016 { padding: 8px; }
</style>
