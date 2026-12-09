<template>
  <section />
</template>

<script setup lang="ts">
const GET_DEPLOYMENT = /* GraphQL */ `
  fragment SharedTags on Deployment {
    tags {
      id
      label
    }
  }

  query GetDeployment($id: ID!) {
    deployment(id: $id) {
      ...DeploymentFull
    }
  }
`;
</script>
