import type { StrictTypedTypePolicies } from './apollo-helpers';
import { RoboticsFleetOps } from './named-operations';
import { RobFragBotBadgeDoc, RobQueryFleetDoc, RobAssignBotMissionDoc, RobWatchTelemetryDoc } from './document-nodes';
import { graphql, unmask } from './gql';
import type { Resolvers } from './resolvers';
import possibleTypes from './possibleTypes';
export const policies: StrictTypedTypePolicies = {
  AutonomousBot: { keyFields: ['id'] },
  BotConnection: { keyFields: false },
  BotEdge: { keyFields: ['cursor'] },
  PageInfo: { keyFields: false },
  RobotUnit: { keyFields: ['id'] },
  TelemetryFrame: { keyFields: ['id'] },
};
export const out = { RoboticsFleetOps, docs: [RobFragBotBadgeDoc, RobQueryFleetDoc, RobAssignBotMissionDoc, RobWatchTelemetryDoc], graphql, unmask, possibleTypes };
export type RResolvers = Resolvers;
