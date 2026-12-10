import type { StrictTypedTypePolicies } from './apollo-helpers';
import { TrackShipment, LiveCheckpoints } from './document-nodes';
import { FreightOps } from './named-operations';

export const policies: StrictTypedTypePolicies = {
  Carrier: { keyFields: ['scac'] },
  Checkpoint: { keyFields: false },
  Shipment: { keyFields: ['trackingId'] },
};
export const meta = [TrackShipment.kind, LiveCheckpoints.kind, FreightOps.Subscription.LiveCheckpoints] as const;
