/* eslint-disable */
import * as types from './graphql';



/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "fragment AlertBadge on Alert {\n  id\n  level\n  message\n}": typeof types.AlertBadgeFragmentDoc,
    "\n  query ActiveAlerts($level: AlertLevel) {\n    alerts(level: $level) {\n      ...AlertBadge\n    }\n  }\n": typeof types.ActiveAlertsDocument,
    "\n  query CriticalAlerts {\n    alerts(level: CRITICAL) {\n      ...AlertBadge\n    }\n  }\n": typeof types.CriticalAlertsDocument,
};
const documents: Documents = {
    "fragment AlertBadge on Alert {\n  id\n  level\n  message\n}": types.AlertBadgeFragmentDoc,
    "\n  query ActiveAlerts($level: AlertLevel) {\n    alerts(level: $level) {\n      ...AlertBadge\n    }\n  }\n": types.ActiveAlertsDocument,
    "\n  query CriticalAlerts {\n    alerts(level: CRITICAL) {\n      ...AlertBadge\n    }\n  }\n": types.CriticalAlertsDocument,
};

/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "fragment AlertBadge on Alert {\n  id\n  level\n  message\n}"): typeof import('./graphql').AlertBadgeFragmentDoc;
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query ActiveAlerts($level: AlertLevel) {\n    alerts(level: $level) {\n      ...AlertBadge\n    }\n  }\n"): typeof import('./graphql').ActiveAlertsDocument;
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query CriticalAlerts {\n    alerts(level: CRITICAL) {\n      ...AlertBadge\n    }\n  }\n"): typeof import('./graphql').CriticalAlertsDocument;


export function gql(source: string) {
  return (documents as any)[source] ?? {};
}
