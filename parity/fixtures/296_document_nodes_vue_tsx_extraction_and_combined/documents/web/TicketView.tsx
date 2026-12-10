import gql from 'graphql-tag';

export const VIEW_TICKET = gql`
  query ViewTicket($id: ID!) {
    ticket(id: $id) {
      ...TicketCore
    }
  }
`;
