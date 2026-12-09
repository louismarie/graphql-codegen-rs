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

export type CalendarEvent = {
  __typename?: 'CalendarEvent';
  endsAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  startsAt: Scalars['DateTime']['output'];
  visibility: EventVisibility;
};

export type EventVisibility =
  | 'PRIVATE'
  | 'PUBLIC'
  | 'TEAM';

export type EventWindow = {
  endsAt: Scalars['DateTime']['input'];
  startsAt: Scalars['DateTime']['input'];
  visibility?: InputMaybe<EventVisibility>;
};

export type Query = {
  __typename?: 'Query';
  calendarEvents: Array<CalendarEvent>;
};


export type QueryCalendarEventsArgs = {
  window: EventWindow;
};
