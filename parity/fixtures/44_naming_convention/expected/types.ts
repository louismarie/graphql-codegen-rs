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

export type Query = {
  __typename?: 'Query';
  list_tickets: Array<SupportTicket>;
};


export type QueryListTicketsArgs = {
  filter?: InputMaybe<TicketFilter>;
};

export type SupportAgent = {
  __typename?: 'support_agent';
  display_name: Scalars['String']['output'];
  id: Scalars['ID']['output'];
};

export type SupportTicket = {
  __typename?: 'support_ticket';
  assigned_agent?: Maybe<SupportAgent>;
  created_at: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  status: TicketStatus;
  subject: Scalars['String']['output'];
};


export type SupportTicketAssignedAgentArgs = {
  include_offline?: InputMaybe<Scalars['Boolean']['input']>;
};

export type TicketFilter = {
  min_priority?: InputMaybe<Scalars['Int']['input']>;
  status?: InputMaybe<TicketStatus>;
};

export enum TicketStatus {
  OPEN_NOW = 'OPEN_NOW',
  RESOLVED_V2 = 'RESOLVED_V2',
  in_progress = 'in_progress'
}
