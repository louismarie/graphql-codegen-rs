import type { StrictTypedTypePolicies } from './apollo-helpers';
import { CustomsErpOps } from './named-operations';
import { ErpFragShipmentCardDoc, ErpListCustomsShipmentsDoc, ErpApproveCustomsDoc, ErpWatchCustomsDoc } from './document-nodes';
import { graphql, unmask } from './gql';
import type { Resolvers } from './resolvers';
import possibleTypes from './possibleTypes';
export const policies: StrictTypedTypePolicies = {
  ContainerShipment: { keyFields: ['id'] },
  PageInfo: { keyFields: false },
  ShipmentConnection: { keyFields: false },
  ShipmentEdge: { keyFields: ['cursor'] },
  TrackableCargo: { keyFields: ['id'] },
};
export const out = { CustomsErpOps, docs: [ErpFragShipmentCardDoc, ErpListCustomsShipmentsDoc, ErpApproveCustomsDoc, ErpWatchCustomsDoc], graphql, unmask, possibleTypes };
export type EResolvers = Resolvers;
