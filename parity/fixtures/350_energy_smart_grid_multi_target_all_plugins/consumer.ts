import type { StrictTypedTypePolicies } from './apollo-helpers';
import { SmartGridOps } from './named-operations';
import { GridFragMeterCardDoc, GridListSmartMetersDoc, GridDispatchGridCurtailmentDoc, GridMeterHistoryDoc, GridLiveReadingDoc } from './document-nodes';
import { graphql, unmask } from './gql';
import type { Resolvers } from './resolvers';
import possibleTypes from './possibleTypes';
export const policies: StrictTypedTypePolicies = {
  GridAsset: { keyFields: ['id'] },
  MeterConnection: { keyFields: false },
  MeterEdge: { keyFields: ['cursor'] },
  MeterReading: { keyFields: ['id'] },
  PageInfo: { keyFields: false },
  SmartMeter: { keyFields: ['id'] },
};
export const out = { SmartGridOps, docs: [GridFragMeterCardDoc, GridListSmartMetersDoc, GridDispatchGridCurtailmentDoc, GridMeterHistoryDoc, GridLiveReadingDoc], graphql, unmask, possibleTypes };
export type GResolvers = Resolvers;
