import { graphql } from './gql';

export const MoneyFragment = graphql(/* GraphQL */ `
  fragment MoneyFields on MoneyV2 {
    amount
    currencyCode
  }
`);

export const ProductDetailQuery = graphql(/* GraphQL */ `
  query GetStorefrontProduct($handle: String!, $metaIds: [HasMetafieldsIdentifier!]!) {
    product(handle: $handle) {
      id
      handle
      title
      vendor
      availableForSale
      metafields(identifiers: $metaIds) {
        id
        namespace
        key
        value
        type
      }
      media(first: 6) {
        __typename
        alt
        mediaContentType
        ... on MediaImage {
          id
          image {
            url
            width
            height
          }
        }
        ... on Video {
          id
          previewImage {
            url
          }
        }
      }
      variants(first: 10) {
        id
        sku
        title
        availableForSale
        price {
          ...MoneyFields
        }
        selectedOptions {
          name
          value
        }
      }
    }
  }
`);

export const CreateCartMutation = graphql(/* GraphQL */ `
  mutation CreateStorefrontCart($input: CartInput) {
    cartCreate(input: $input) {
      cart {
        id
        checkoutUrl
        totalQuantity
        cost {
          subtotalAmount {
            ...MoneyFields
          }
          totalAmount {
            ...MoneyFields
          }
        }
        lines(first: 20) {
          id
          quantity
          merchandise {
            __typename
            ... on ProductVariant {
              id
              title
              price {
                ...MoneyFields
              }
            }
          }
        }
      }
      userErrors {
        field
        message
      }
    }
  }
`);
