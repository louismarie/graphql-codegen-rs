import { getSdk, type Requester } from './sdk';

export async function run(requester: Requester) {
  const sdk = getSdk(requester);
  const res = await sdk.AuditSince({ since: '2026-01-01T00:00:00Z' });
  const firstDate: Date | undefined = res.data?.auditLog[0]?.occurredAt;
  return firstDate;
}
