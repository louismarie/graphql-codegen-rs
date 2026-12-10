import gql from 'graphql-tag';

export const Q = gql`
  query GetCourseDetail($id: ID!) {
    course(id: $id) {
      ...CourseBrief
    }
  }
`;
