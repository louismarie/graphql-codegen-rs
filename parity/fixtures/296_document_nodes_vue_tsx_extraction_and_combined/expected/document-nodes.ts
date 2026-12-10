import gql from 'graphql-tag';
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

export type Query = {
  __typename?: 'Query';
  ticket?: Maybe<Ticket>;
  tickets: Array<Ticket>;
};


export type QueryTicketArgs = {
  id: Scalars['ID']['input'];
};

export type Ticket = {
  __typename?: 'Ticket';
  id: Scalars['ID']['output'];
  priority: Scalars['Int']['output'];
  title: Scalars['String']['output'];
};

/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type TicketCoreFragment = { id: string, title: string, priority: number };

export type ListTicketsQueryVariables = Exact<{ [key: string]: never; }>;


export type ListTicketsQuery = { tickets: Array<{ id: string, title: string, priority: number }> };

export type ViewTicketQueryVariables = Exact<{
  id: string | number;
}>;


export type ViewTicketQuery = { ticket: { id: string, title: string, priority: number } | null };

export const namedOperations = {
  Query: {
    ListTickets: 'ListTickets' as const,
    ViewTicket: 'ViewTicket' as const
  },
  Fragment: {
    TicketCore: 'TicketCore' as const
  }
}
export const TicketCoreFrag = gql`
    fragment TicketCore on Ticket {
  id
  title
  priority
}
    `;
export const ListTicketsGql = gql`
    query ListTickets {
  tickets {
    ...TicketCore
  }
}
    ${TicketCoreFrag}`;
export const ViewTicketGql = gql`
    query ViewTicket($id: ID!) {
  ticket(id: $id) {
    ...TicketCore
  }
}
    ${TicketCoreFrag}`;