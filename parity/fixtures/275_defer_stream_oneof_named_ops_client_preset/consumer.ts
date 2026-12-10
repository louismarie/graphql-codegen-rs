import { StreamOps } from './named-operations';
import { unmaskFragment } from './gql/fragment-masking';

const q: 'StreamFeed' = StreamOps.Query.StreamFeed;
const f: 'FeedBody' = StreamOps.Fragment.FeedBody;

export const check = { q, f, unmaskFragment };
