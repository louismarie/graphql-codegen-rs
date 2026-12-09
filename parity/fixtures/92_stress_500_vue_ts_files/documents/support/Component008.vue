<template>
  <section class="panel-008">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: support, component #008
const title = 'Panel 008';
const DOC_008 = graphql(`
  query FetchAccount008($id: ID!) {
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
.panel-008 { padding: 8px; }
</style>
