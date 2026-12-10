<script setup lang="ts">
import { gql } from "graphql-tag";

const GET_ISSUE = gql`
  query GetIssueCard($id: ID!) {
    issue(id: $id) {
      id
      title
      ...IssueDetails @defer(label: "details")
      comments(limit: 5) @stream(initialCount: 2) {
        id
        body
      }
    }
  }
`;
</script>
<template><div>Issue</div></template>
