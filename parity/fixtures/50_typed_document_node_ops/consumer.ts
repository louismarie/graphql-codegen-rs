import type { ResultOf, TypedDocumentNode, VariablesOf } from '@graphql-typed-document-node/core';
import {
  CreateSupportTicketDocument,
  ListTicketsDocument,
  WatchTicketsDocument,
} from './documents';

declare function execute<TResult, TVariables>(
  doc: TypedDocumentNode<TResult, TVariables>,
  variables: TVariables,
): Promise<TResult>;

export async function verifyTypedDocuments() {
  const listRes = await execute(ListTicketsDocument, { limit: 5 });
  const firstTitle: string | undefined = listRes.items[0]?.headline;

  const created = await execute(CreateSupportTicketDocument, {
    title: 'Fix timeout',
    priority: 'HIGH',
  });
  const createdId: string = created.createTicket.id;

  type WatchVars = VariablesOf<typeof WatchTicketsDocument>;
  type WatchRes = ResultOf<typeof WatchTicketsDocument>;
  const vars: WatchVars = { ids: [createdId] };
  const sub = await execute(WatchTicketsDocument, vars);
  const updated: WatchRes['ticketUpdated']['title'] = sub.ticketUpdated.title;

  return { firstTitle, createdId, updated };
}
