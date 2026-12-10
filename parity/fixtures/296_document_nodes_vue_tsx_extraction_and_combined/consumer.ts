import type { DocumentNode } from 'graphql';
import {
  namedOperations,
  TicketCoreFrag,
  ViewTicketGql,
  ListTicketsGql,
  type ViewTicketQuery,
} from './document-nodes';

export const opName: 'ViewTicket' = namedOperations.Query.ViewTicket;
export const docs: readonly DocumentNode[] = [TicketCoreFrag, ViewTicketGql, ListTicketsGql];
export type ResultShape = ViewTicketQuery;
