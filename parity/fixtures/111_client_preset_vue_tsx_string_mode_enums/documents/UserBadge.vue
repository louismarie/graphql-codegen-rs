<template><div>{{ name }}</div></template>
<script setup lang="ts">
const BadgeFrag = gql(`
  fragment VueUserBadge on User {
    id
    name
    role
  }
`);
</script>
