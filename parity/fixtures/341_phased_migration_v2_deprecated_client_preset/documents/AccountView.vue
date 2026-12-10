<script setup lang="ts">
import { gql } from '../gql';
const AccountDoc = gql(/* GraphQL */ `
  fragment MemberRow on Member { id displayName role createdAt }
  query LoadAccountV2($lookup: AccountLookupInput!) {
    account(lookup: $lookup) {
      id
      slug
      tier
      members(first: 20, statusFilter: "ACTIVE") { ...MemberRow }
    }
  }
`);
</script>
<template><div /></template>
