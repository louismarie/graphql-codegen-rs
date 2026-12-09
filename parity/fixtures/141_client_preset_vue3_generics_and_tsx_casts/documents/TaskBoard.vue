<template>
  <section><slot /></section>
</template>

<script setup lang="ts" generic="T extends Record<string, unknown>">
const TASK_CARD = graphql(`
  fragment TaskCard on Task {
    id
    title
  }
`);

const LIST_TASKS = graphql<T>(`
  query ListTasks {
    tasks {
      ...TaskCard
      done
    }
  }
`);
</script>
