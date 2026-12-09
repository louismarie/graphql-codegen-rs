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
};

export type AlertEvent = Event & {
  readonly __typename?: 'AlertEvent';
  readonly at: Scalars['DateTime']['output'];
  readonly channel: Channel;
  readonly id: Scalars['ID']['output'];
  readonly tags: ReadonlyArray<Scalars['String']['output']>;
};

export type AuditEvent = Event & {
  readonly __typename?: 'AuditEvent';
  readonly actor: Scalars['String']['output'];
  readonly at: Scalars['DateTime']['output'];
  readonly id: Scalars['ID']['output'];
};

export const enum Channel {
  Email = 'EMAIL',
  Push = 'PUSH',
  Sms = 'SMS'
};

export type Event = {
  readonly at: Scalars['DateTime']['output'];
  readonly id: Scalars['ID']['output'];
};

export type LookupBy =
  { readonly actor: Scalars['String']['input']; readonly id?: never; }
  |  { readonly actor?: never; readonly id: Scalars['ID']['input']; };

export type Query = {
  readonly __typename?: 'Query';
  readonly timeline: ReadonlyArray<TimelineEntry>;
};


export type QueryTimelineArgs = {
  channels?: InputMaybe<ReadonlyArray<Channel>>;
  lookup?: InputMaybe<LookupBy>;
};

export type TimelineEntry = AlertEvent | AuditEvent;
