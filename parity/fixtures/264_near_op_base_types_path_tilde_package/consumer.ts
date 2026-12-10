import type { GetTicketQuery } from './web/TicketView.gql';
import type { ListTicketsQueryVariables } from './web/TicketTable.gql';
import { TicketPriority } from '@acme/graphql-types';

export const vars: ListTicketsQueryVariables = { priority: TicketPriority.High };
export const subject = (q: GetTicketQuery) => q.ticket?.subject ?? '';
