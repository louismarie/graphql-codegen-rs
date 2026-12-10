import { getSdk, type Requester } from './sdk';

export function wire(requester: Requester<Record<string, never>, { lagMs: number }>) {
  const sdk = getSdk(requester);
  const qObs = sdk.LiveQuote({ symbol: 'RUST' });
  const sObs = sdk.WatchTicker({ symbols: ['RUST', 'GQL'] });
  const u1 = qObs.subscribe(r => {
    void r.data?.quote.price;
    void r.extensions?.lagMs;
  });
  const u2 = sObs.subscribe(r => {
    void r.data?.ticker.symbol;
  });
  return [u1, u2];
}
