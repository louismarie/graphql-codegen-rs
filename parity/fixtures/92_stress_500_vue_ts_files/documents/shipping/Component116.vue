<template>
  <section class="panel-116">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: shipping, component #116
const title = 'Panel 116';
const DOC_116 = graphql(`
  query FetchAccount116($id: ID!) {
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
.panel-116 { padding: 8px; }
</style>
