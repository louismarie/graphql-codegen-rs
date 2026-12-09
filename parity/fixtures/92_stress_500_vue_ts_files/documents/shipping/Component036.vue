<template>
  <section class="panel-036">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: shipping, component #036
const title = 'Panel 036';
const DOC_036 = graphql(`
  query FetchAccount036($id: ID!) {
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
.panel-036 { padding: 8px; }
</style>
