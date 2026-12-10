import type { StrictTypedTypePolicies } from './apollo-helpers';
import { WatchCatalog, ViewerWatchlist } from './document-nodes';
import { MediaOps } from './named-operations';
import possibleTypes from './possibleTypes';

export const policies: StrictTypedTypePolicies = {
  Film: { keyFields: ['id'] },
  Media: { keyFields: ['id'] },
  Series: { keyFields: ['id'] },
  Viewer: { keyFields: ['id'] },
};
export const mediaUnion = possibleTypes.possibleTypes.Media;
export const check = [WatchCatalog, ViewerWatchlist, MediaOps.Query.WatchCatalog] as const;
