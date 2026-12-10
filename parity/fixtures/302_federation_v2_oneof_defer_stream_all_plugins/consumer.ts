import type { TypedTypePolicies } from './apollo-helpers';
import { WatchVideo } from './document-nodes';
import { namedOperations } from './named-operations';
import { StreamQuality } from './resolvers';

export const quality: StreamQuality = StreamQuality.Uhd;
export const policies: TypedTypePolicies = {
  Video: { keyFields: ['id'] },
  Chapter: { keyFields: false },
};
export const meta = [namedOperations.Query.WatchVideo, WatchVideo] as const;
