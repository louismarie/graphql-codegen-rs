import gql from 'graphql-tag';
export const frag_customer_core_Node = gql`
    fragment customer_core on Customer {
  id
  email
}
    `;
export const gql_fetch_customer_Op = gql`
    query fetch_customer($id: ID!) {
  customer(id: $id) {
    ...customer_core
  }
}
    ${frag_customer_core_Node}`;
export const gql_deactivateCustomer_Op = gql`
    mutation deactivateCustomer($id: ID!) {
  deactivateCustomer(id: $id)
}
    `;