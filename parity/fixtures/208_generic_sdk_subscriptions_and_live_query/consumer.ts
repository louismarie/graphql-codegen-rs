import { getSdk, type Requester } from './sdk';

export async function consume(requester: Requester) {
  const sdk = getSdk(requester);
  const liveIter = sdk.LiveAlerts();
  const subIter = sdk.WatchAlerts({ channel: 'ops' });
  const collected: string[] = [];
  for await (const item of liveIter) {
    collected.push(...item.activeAlerts.map(a => a.id));
    break;
  }
  for await (const ev of subIter) {
    collected.push(ev.alertStream.message);
    break;
  }
  return collected;
}
