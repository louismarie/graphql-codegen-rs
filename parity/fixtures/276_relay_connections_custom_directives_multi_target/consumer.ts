import { RelayOps } from './named-operations';
import type { ListAuditEventsQuery, ListAuditEventsQueryVariables } from './graphql-request-sdk';

const q: 'ListAuditEvents' = RelayOps.Query.ListAuditEvents;
export const vars: ListAuditEventsQueryVariables = { first: 20, since: '2026-01-01T00:00:00Z' };
export const checkDate = (data: ListAuditEventsQuery): Date | undefined =>
  data.auditEvents.edges[0]?.node.occurredAt;
export { q };
