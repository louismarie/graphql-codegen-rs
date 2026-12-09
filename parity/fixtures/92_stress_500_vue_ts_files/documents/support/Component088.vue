<template>
  <section class="panel-088">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: support, component #088
const title = 'Panel 088';
const DOC_088 = graphql(`
  query FetchAccount088($id: ID!) {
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
.panel-088 { padding: 8px; }
</style>
