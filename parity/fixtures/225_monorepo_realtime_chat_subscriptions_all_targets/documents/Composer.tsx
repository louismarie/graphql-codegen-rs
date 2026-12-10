import { gql } from 'graphql-tag';

export const SEND_MESSAGE = gql`
  mutation SendChatMessage($roomId: ID!, $text: String!) {
    sendMessage(roomId: $roomId, text: $text) {
      id
      roomId
      text
      author {
        ...ParticipantSummary
      }
    }
  }
`;

export const ON_MESSAGE = gql`
  subscription OnChatMessage($roomId: ID!) {
    messageAdded(roomId: $roomId) {
      id
      roomId
      text
      author {
        ...ParticipantSummary
      }
    }
  }
`;
