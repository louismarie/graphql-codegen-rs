import { Priority } from './enums';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
};

export enum OrderState {
  Cancelled = 'cancelled',
  Draft = 'draft',
  Paid = 'paid'
}

export { Priority };

export type Query = {
  __typename?: 'Query';
  tickets: Array<Ticket>;
};


export type QueryTicketsArgs = {
  priority?: InputMaybe<Priority>;
  severity?: InputMaybe<Severity>;
  state?: InputMaybe<OrderState>;
};

export enum Severity {
  High = 3,
  Low = 1,
  Medium = 2
}

export type Ticket = {
  __typename?: 'Ticket';
  id: Scalars['ID']['output'];
  priority: Priority;
  severity: Severity;
  state: OrderState;
};
