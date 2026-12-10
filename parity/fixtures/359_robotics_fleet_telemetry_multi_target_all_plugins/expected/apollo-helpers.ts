import type { FieldPolicy, FieldReadFunction, TypePolicies, TypePolicy } from '@apollo/client/cache';
export type AutonomousBotKeySpecifier = ('batteryPct' | 'callsign' | 'frames' | 'id' | 'role' | AutonomousBotKeySpecifier)[];
export type AutonomousBotFieldPolicy = {
	batteryPct?: FieldPolicy<any> | FieldReadFunction<any>,
	callsign?: FieldPolicy<any> | FieldReadFunction<any>,
	frames?: FieldPolicy<any> | FieldReadFunction<any>,
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	role?: FieldPolicy<any> | FieldReadFunction<any>
};
export type BotConnectionKeySpecifier = ('edges' | 'nodes' | 'pageInfo' | 'totalCount' | BotConnectionKeySpecifier)[];
export type BotConnectionFieldPolicy = {
	edges?: FieldPolicy<any> | FieldReadFunction<any>,
	nodes?: FieldPolicy<any> | FieldReadFunction<any>,
	pageInfo?: FieldPolicy<any> | FieldReadFunction<any>,
	totalCount?: FieldPolicy<any> | FieldReadFunction<any>
};
export type BotEdgeKeySpecifier = ('cursor' | 'node' | BotEdgeKeySpecifier)[];
export type BotEdgeFieldPolicy = {
	cursor?: FieldPolicy<any> | FieldReadFunction<any>,
	node?: FieldPolicy<any> | FieldReadFunction<any>
};
export type MutationKeySpecifier = ('assignMission' | MutationKeySpecifier)[];
export type MutationFieldPolicy = {
	assignMission?: FieldPolicy<any> | FieldReadFunction<any>
};
export type PageInfoKeySpecifier = ('endCursor' | 'hasNextPage' | PageInfoKeySpecifier)[];
export type PageInfoFieldPolicy = {
	endCursor?: FieldPolicy<any> | FieldReadFunction<any>,
	hasNextPage?: FieldPolicy<any> | FieldReadFunction<any>
};
export type QueryKeySpecifier = ('bot' | 'fleet' | QueryKeySpecifier)[];
export type QueryFieldPolicy = {
	bot?: FieldPolicy<any> | FieldReadFunction<any>,
	fleet?: FieldPolicy<any> | FieldReadFunction<any>
};
export type RobotUnitKeySpecifier = ('callsign' | 'id' | RobotUnitKeySpecifier)[];
export type RobotUnitFieldPolicy = {
	callsign?: FieldPolicy<any> | FieldReadFunction<any>,
	id?: FieldPolicy<any> | FieldReadFunction<any>
};
export type SubscriptionKeySpecifier = ('botTelemetry' | SubscriptionKeySpecifier)[];
export type SubscriptionFieldPolicy = {
	botTelemetry?: FieldPolicy<any> | FieldReadFunction<any>
};
export type TelemetryFrameKeySpecifier = ('batteryPct' | 'id' | 'recordedAt' | 'speedMps' | TelemetryFrameKeySpecifier)[];
export type TelemetryFrameFieldPolicy = {
	batteryPct?: FieldPolicy<any> | FieldReadFunction<any>,
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	recordedAt?: FieldPolicy<any> | FieldReadFunction<any>,
	speedMps?: FieldPolicy<any> | FieldReadFunction<any>
};
export type StrictTypedTypePolicies = {
	AutonomousBot: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | AutonomousBotKeySpecifier | (() => undefined | AutonomousBotKeySpecifier),
		fields?: AutonomousBotFieldPolicy,
	},
	BotConnection: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | BotConnectionKeySpecifier | (() => undefined | BotConnectionKeySpecifier),
		fields?: BotConnectionFieldPolicy,
	},
	BotEdge: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | BotEdgeKeySpecifier | (() => undefined | BotEdgeKeySpecifier),
		fields?: BotEdgeFieldPolicy,
	},
	Mutation?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | MutationKeySpecifier | (() => undefined | MutationKeySpecifier),
		fields?: MutationFieldPolicy,
	},
	PageInfo: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | PageInfoKeySpecifier | (() => undefined | PageInfoKeySpecifier),
		fields?: PageInfoFieldPolicy,
	},
	Query?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | QueryKeySpecifier | (() => undefined | QueryKeySpecifier),
		fields?: QueryFieldPolicy,
	},
	RobotUnit: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | RobotUnitKeySpecifier | (() => undefined | RobotUnitKeySpecifier),
		fields?: RobotUnitFieldPolicy,
	},
	Subscription?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | SubscriptionKeySpecifier | (() => undefined | SubscriptionKeySpecifier),
		fields?: SubscriptionFieldPolicy,
	},
	TelemetryFrame: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | TelemetryFrameKeySpecifier | (() => undefined | TelemetryFrameKeySpecifier),
		fields?: TelemetryFrameFieldPolicy,
	}
};
export type TypedTypePolicies = StrictTypedTypePolicies & TypePolicies;