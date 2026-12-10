import { graphql } from "../gql";

export const ZShippingFrag = graphql(`
  fragment ZShipping on Product {
    shippingNotes
  }
`);

export const ADescriptionFrag = graphql(`
  fragment ADescription on Product {
    longDescription
    priceCents
  }
`);

export const ProductPageQuery = graphql(`
  query ProductPage($id: ID!, $enableDefer: Boolean!) {
    product(id: $id) {
      id
      name
      ...ZShipping @defer(if: $enableDefer, label: "shipping")
      ...ADescription @defer(label: "description")
      ... on Product @defer(label: "inlinePrice") {
        priceCents
      }
      reviews @stream(initialCount: 3, label: "reviewsStream") {
        id
        rating
        body
      }
    }
  }
`);
