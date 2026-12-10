<template>
  <section class="pr-review" />
</template>

<script setup lang="ts" generic="T extends { id: string }">
const props = defineProps<{ item: T }>();
const PR_QUERY = /* GraphQL */ `
  query GetPullRequestReview($owner: String!, $name: String!, $number: Int!) {
    repository(owner: $owner, name: $name) {
      pullRequest(number: $number) {
        id
        number
        title
        state
        mergeable
        isDraft
        additions
        deletions
        author {
          ...ActorSummary
        }
      }
    }
  }
`;
void props;
void PR_QUERY;
</script>
