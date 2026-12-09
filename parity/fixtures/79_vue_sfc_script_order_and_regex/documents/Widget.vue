<template>
  <div>{{ title }}</div>
</template>

<script setup lang="ts">
const doubleQuoteRe = /"[^"]*"/;
const singleQuoteRe = /'/;
const backtickRe = /`/;
const Q_SETUP = graphql(`
  query SetupQuery {
    items {
      ...ItemFrag
    }
  }
`);
</script>

<script lang="ts">
const F_REGULAR = graphql(`
  fragment ItemFrag on Item {
    id
    label
  }
`);
</script>
