<template>
  <article class="task-card">
    <template v-if="true">
      <span>gql`query IgnoredInTemplate { tasks { id } }`</span>
    </template>
  </article>
</template>

<script lang="ts">
export const TASK_CARD_FRAG = /* GraphQL */ `
  fragment TaskCardInfo on Task {
    id
    title
    status
  }
`;
</script>

<script setup lang="ts">
const FETCH_BOARD = gql`
  query VueTaskBoard($limit: Int = 10) {
    tasks(limit: $limit) {
      ...TaskCardInfo
      notes
    }
  }
`;
</script>

<style scoped>
.task-card { padding: 8px; }
</style>
