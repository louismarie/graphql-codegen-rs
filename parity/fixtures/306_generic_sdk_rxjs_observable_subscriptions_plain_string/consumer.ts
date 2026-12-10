import { getSdk, type Requester } from './sdk';

export function makeTelemetrySdk(requester: Requester<{ traceId: string }, { code: string }>) {
  const sdk = getSdk(requester);
  return {
    fetch: (id: string) => sdk.GetSeries({ id }, { traceId: 't1' }),
    stream: (seriesId: string) => sdk.StreamPoints({ seriesId }, { traceId: 't2' }),
  };
}
