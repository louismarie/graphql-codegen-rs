export const FreightOps = {
  Query: {
    TrackShipment: 'TrackShipment' as const
  },
  Subscription: {
    LiveCheckpoints: 'LiveCheckpoints' as const
  },
  Fragment: {
    CheckpointRow: 'CheckpointRow' as const
  }
}