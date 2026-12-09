<template>
  <ul>
    <li v-for="row in rows" :key="String(row.id)">
      <!-- gql`query IgnoredInTemplate { items { id } }` -->
      <span>{{ row.label }}</span>
    </li>
  </ul>
</template>

<script lang="ts">
export interface BaseItem {
  id: string;
  label: string;
}

export const ITEM_FRAGMENT = (/* GraphQL */ `
  fragment ItemFields on Item {
    id
    label
  }
`) as const;

export const IGNORED_BARE_CAST = /* GraphQL */ `
  query IgnoredBareCast {
    items { id }
  }
` as const;
</script>

<script setup lang="ts" generic="T extends Record<string, unknown>, U extends BaseItem = BaseItem">
const props = defineProps<{ rows: T[]; selected?: U }>();

const LIST_ITEMS = graphql<Record<string, unknown>>(`
  query VueGenericListItems {
    items {
      ...ItemFields
      score
    }
  }
`);

const GET_ITEM = gql<U>`
  query VueGenericGetItem($id: ID!) {
    item(id: $id) {
      ...ItemFields
    }
  }
`;

const debugMsg = `Selected ${props.selected ? `item ${String(props.selected.id)}` : "none"}`;
</script>
