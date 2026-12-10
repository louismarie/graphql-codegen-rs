import type { StrictTypedTypePolicies } from './apollo-helpers';
import { TradingDeskOps } from './named-operations';
import { DeskFragFillSummaryDoc, DeskListDeskFillsDoc, DeskSubmitDeskOrderDoc, DeskWatchMarketTapeDoc } from './document-nodes';
import { graphql, unmask } from './gql';
import type { Resolvers } from './resolvers';
import possibleTypes from './possibleTypes';
export const policies: StrictTypedTypePolicies = {
  FillConnection: { keyFields: false },
  FillEdge: { keyFields: ['cursor'] },
  PageInfo: { keyFields: false },
  TradeFill: { keyFields: ['id'] },
};
export const out = { TradingDeskOps, docs: [DeskFragFillSummaryDoc, DeskListDeskFillsDoc, DeskSubmitDeskOrderDoc, DeskWatchMarketTapeDoc], graphql, unmask, possibleTypes };
export type TResolvers = Resolvers;
