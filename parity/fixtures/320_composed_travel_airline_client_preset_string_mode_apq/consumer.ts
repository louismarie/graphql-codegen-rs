import { gql, readFragment } from './index';
export const doc = gql(`
  query FetchTraveler($id: UUID!) {
    traveler(id: $id) {
      id
      fullName
      passportCountry
      milesBalance
    }
  }
`);
export const unmask = readFragment;
