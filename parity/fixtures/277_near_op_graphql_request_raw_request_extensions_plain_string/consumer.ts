import type { GraphQLClient } from 'graphql-request';
import { getSdk } from './tracking/track.sdk';

export async function track(client: GraphQLClient) {
  const sdk = getSdk(client);
  const raw = await sdk.TrackShipment({ id: 'sh_1' });
  const ext: unknown = raw.extensions;
  return { status: raw.status, ext, carrier: raw.data.shipment?.carrier };
}
