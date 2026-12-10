import gql from 'graphql-tag';
export const TagLeafFragmentDoc = gql`
    fragment TagLeaf on Tag {
  id
  label
}
    `;
export const CommentMidFragmentDoc = gql`
    fragment CommentMid on Comment {
  id
  body
  tags {
    ...TagLeaf
  }
}
    ${TagLeafFragmentDoc}`;
export const ThreadTopFragmentDoc = gql`
    fragment ThreadTop on Thread {
  id
  subject
  comments {
    ...CommentMid
  }
}
    ${CommentMidFragmentDoc}`;
export const LoadThreadDocument = gql`
    query LoadThread($id: ID!) {
  thread(id: $id) {
    ...ThreadTop
  }
}
    ${ThreadTopFragmentDoc}
${CommentMidFragmentDoc}
${TagLeafFragmentDoc}`;