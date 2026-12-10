import type { FieldPolicy, FieldReadFunction, TypePolicies, TypePolicy } from '@apollo/client/cache';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  DateTime: { input: string; output: string; }
  DurationMs: { input: number; output: number; }
};

export type AlertRule = TelemetrySignal & {
  __typename?: 'AlertRule';
  id: Scalars['ID']['output'];
  serviceName: Scalars['String']['output'];
  severity: AlertSeverity;
  thresholdMs: Scalars['DurationMs']['output'];
};

export enum AlertSeverity {
  Critical = 'CRITICAL',
  Info = 'INFO',
  Warn = 'WARN'
}

export type Mutation = {
  __typename?: 'Mutation';
  acknowledgeAlert: AlertRule;
};


export type MutationAcknowledgeAlertArgs = {
  id: Scalars['ID']['input'];
};

export type Query = {
  __typename?: 'Query';
  alerts: Array<AlertRule>;
  sloReport?: Maybe<SloReport>;
  traces: Array<SpanTrace>;
};


export type QueryAlertsArgs = {
  severity?: InputMaybe<AlertSeverity>;
};


export type QuerySloReportArgs = {
  serviceName: Scalars['String']['input'];
};


export type QueryTracesArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  serviceName: Scalars['String']['input'];
};

export type SloReport = {
  __typename?: 'SloReport';
  availabilityPct: Scalars['Float']['output'];
  id: Scalars['ID']['output'];
  serviceName: Scalars['String']['output'];
};

export type SpanTrace = TelemetrySignal & {
  __typename?: 'SpanTrace';
  duration: Scalars['DurationMs']['output'];
  id: Scalars['ID']['output'];
  serviceName: Scalars['String']['output'];
  startedAt: Scalars['DateTime']['output'];
  traceId: Scalars['String']['output'];
};

export type Subscription = {
  __typename?: 'Subscription';
  liveAlerts: AlertRule;
};


export type SubscriptionLiveAlertsArgs = {
  serviceName: Scalars['String']['input'];
};

export type TelemetrySignal = {
  id: Scalars['ID']['output'];
  serviceName: Scalars['String']['output'];
};

export type AlertRuleKeySpecifier = ('id' | 'serviceName' | 'severity' | 'thresholdMs' | AlertRuleKeySpecifier)[];
export type AlertRuleFieldPolicy = {
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	serviceName?: FieldPolicy<any> | FieldReadFunction<any>,
	severity?: FieldPolicy<any> | FieldReadFunction<any>,
	thresholdMs?: FieldPolicy<any> | FieldReadFunction<any>
};
export type MutationKeySpecifier = ('acknowledgeAlert' | MutationKeySpecifier)[];
export type MutationFieldPolicy = {
	acknowledgeAlert?: FieldPolicy<any> | FieldReadFunction<any>
};
export type QueryKeySpecifier = ('alerts' | 'sloReport' | 'traces' | QueryKeySpecifier)[];
export type QueryFieldPolicy = {
	alerts?: FieldPolicy<any> | FieldReadFunction<any>,
	sloReport?: FieldPolicy<any> | FieldReadFunction<any>,
	traces?: FieldPolicy<any> | FieldReadFunction<any>
};
export type SloReportKeySpecifier = ('availabilityPct' | 'id' | 'serviceName' | SloReportKeySpecifier)[];
export type SloReportFieldPolicy = {
	availabilityPct?: FieldPolicy<any> | FieldReadFunction<any>,
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	serviceName?: FieldPolicy<any> | FieldReadFunction<any>
};
export type SpanTraceKeySpecifier = ('duration' | 'id' | 'serviceName' | 'startedAt' | 'traceId' | SpanTraceKeySpecifier)[];
export type SpanTraceFieldPolicy = {
	duration?: FieldPolicy<any> | FieldReadFunction<any>,
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	serviceName?: FieldPolicy<any> | FieldReadFunction<any>,
	startedAt?: FieldPolicy<any> | FieldReadFunction<any>,
	traceId?: FieldPolicy<any> | FieldReadFunction<any>
};
export type SubscriptionKeySpecifier = ('liveAlerts' | SubscriptionKeySpecifier)[];
export type SubscriptionFieldPolicy = {
	liveAlerts?: FieldPolicy<any> | FieldReadFunction<any>
};
export type TelemetrySignalKeySpecifier = ('id' | 'serviceName' | TelemetrySignalKeySpecifier)[];
export type TelemetrySignalFieldPolicy = {
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	serviceName?: FieldPolicy<any> | FieldReadFunction<any>
};
export type StrictTypedTypePolicies = {
	AlertRule?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | AlertRuleKeySpecifier | (() => undefined | AlertRuleKeySpecifier),
		fields?: AlertRuleFieldPolicy,
	},
	Mutation?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | MutationKeySpecifier | (() => undefined | MutationKeySpecifier),
		fields?: MutationFieldPolicy,
	},
	Query?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | QueryKeySpecifier | (() => undefined | QueryKeySpecifier),
		fields?: QueryFieldPolicy,
	},
	SloReport?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | SloReportKeySpecifier | (() => undefined | SloReportKeySpecifier),
		fields?: SloReportFieldPolicy,
	},
	SpanTrace?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | SpanTraceKeySpecifier | (() => undefined | SpanTraceKeySpecifier),
		fields?: SpanTraceFieldPolicy,
	},
	Subscription?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | SubscriptionKeySpecifier | (() => undefined | SubscriptionKeySpecifier),
		fields?: SubscriptionFieldPolicy,
	},
	TelemetrySignal?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | TelemetrySignalKeySpecifier | (() => undefined | TelemetrySignalKeySpecifier),
		fields?: TelemetrySignalFieldPolicy,
	}
};
export type TypedTypePolicies = StrictTypedTypePolicies & TypePolicies;