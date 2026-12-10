import type { DocumentNode } from 'graphql';
import {
  frag_customer_core_Node,
  gql_fetch_customer_Op,
  gql_deactivateCustomer_Op,
} from './document-nodes';

export const ops: readonly DocumentNode[] = [
  frag_customer_core_Node,
  gql_fetch_customer_Op,
  gql_deactivateCustomer_Op,
];
