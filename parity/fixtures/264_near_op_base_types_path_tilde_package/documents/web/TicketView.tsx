import { gql } from 'graphql-tag';
export const GET_TICKET = gql`
  query GetTicket($id: ID!) {
    ticket(id: $id) {
      ...TicketCore
    }
  }
`;
