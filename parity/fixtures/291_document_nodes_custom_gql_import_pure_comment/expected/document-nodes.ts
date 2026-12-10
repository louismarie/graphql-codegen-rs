import { gql } from '@apollo/client';
export const SessionFieldsFragment = /*#__PURE__*/ gql`
    fragment SessionFields on Session {
  id
  active
}
    `;
export const GetCurrentSessionDoc = /*#__PURE__*/ gql`
    query GetCurrentSession {
  currentSession {
    ...SessionFields
  }
}
    ${SessionFieldsFragment}`;