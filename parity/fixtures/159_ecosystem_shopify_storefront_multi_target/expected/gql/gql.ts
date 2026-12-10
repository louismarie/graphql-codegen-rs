/* eslint-disable */
import * as types from './graphql';
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "\n  fragment MoneyFields on MoneyV2 {\n    amount\n    currencyCode\n  }\n": typeof types.MoneyFieldsFragmentDoc,
    "\n  query GetStorefrontProduct($handle: String!, $metaIds: [HasMetafieldsIdentifier!]!) {\n    product(handle: $handle) {\n      id\n      handle\n      title\n      vendor\n      availableForSale\n      metafields(identifiers: $metaIds) {\n        id\n        namespace\n        key\n        value\n        type\n      }\n      media(first: 6) {\n        __typename\n        alt\n        mediaContentType\n        ... on MediaImage {\n          id\n          image {\n            url\n            width\n            height\n          }\n        }\n        ... on Video {\n          id\n          previewImage {\n            url\n          }\n        }\n      }\n      variants(first: 10) {\n        id\n        sku\n        title\n        availableForSale\n        price {\n          ...MoneyFields\n        }\n        selectedOptions {\n          name\n          value\n        }\n      }\n    }\n  }\n": typeof types.GetStorefrontProductDocument,
    "\n  mutation CreateStorefrontCart($input: CartInput) {\n    cartCreate(input: $input) {\n      cart {\n        id\n        checkoutUrl\n        totalQuantity\n        cost {\n          subtotalAmount {\n            ...MoneyFields\n          }\n          totalAmount {\n            ...MoneyFields\n          }\n        }\n        lines(first: 20) {\n          id\n          quantity\n          merchandise {\n            __typename\n            ... on ProductVariant {\n              id\n              title\n              price {\n                ...MoneyFields\n              }\n            }\n          }\n        }\n      }\n      userErrors {\n        field\n        message\n      }\n    }\n  }\n": typeof types.CreateStorefrontCartDocument,
};
const documents: Documents = {
    "\n  fragment MoneyFields on MoneyV2 {\n    amount\n    currencyCode\n  }\n": types.MoneyFieldsFragmentDoc,
    "\n  query GetStorefrontProduct($handle: String!, $metaIds: [HasMetafieldsIdentifier!]!) {\n    product(handle: $handle) {\n      id\n      handle\n      title\n      vendor\n      availableForSale\n      metafields(identifiers: $metaIds) {\n        id\n        namespace\n        key\n        value\n        type\n      }\n      media(first: 6) {\n        __typename\n        alt\n        mediaContentType\n        ... on MediaImage {\n          id\n          image {\n            url\n            width\n            height\n          }\n        }\n        ... on Video {\n          id\n          previewImage {\n            url\n          }\n        }\n      }\n      variants(first: 10) {\n        id\n        sku\n        title\n        availableForSale\n        price {\n          ...MoneyFields\n        }\n        selectedOptions {\n          name\n          value\n        }\n      }\n    }\n  }\n": types.GetStorefrontProductDocument,
    "\n  mutation CreateStorefrontCart($input: CartInput) {\n    cartCreate(input: $input) {\n      cart {\n        id\n        checkoutUrl\n        totalQuantity\n        cost {\n          subtotalAmount {\n            ...MoneyFields\n          }\n          totalAmount {\n            ...MoneyFields\n          }\n        }\n        lines(first: 20) {\n          id\n          quantity\n          merchandise {\n            __typename\n            ... on ProductVariant {\n              id\n              title\n              price {\n                ...MoneyFields\n              }\n            }\n          }\n        }\n      }\n      userErrors {\n        field\n        message\n      }\n    }\n  }\n": types.CreateStorefrontCartDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown;

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment MoneyFields on MoneyV2 {\n    amount\n    currencyCode\n  }\n"): (typeof documents)["\n  fragment MoneyFields on MoneyV2 {\n    amount\n    currencyCode\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetStorefrontProduct($handle: String!, $metaIds: [HasMetafieldsIdentifier!]!) {\n    product(handle: $handle) {\n      id\n      handle\n      title\n      vendor\n      availableForSale\n      metafields(identifiers: $metaIds) {\n        id\n        namespace\n        key\n        value\n        type\n      }\n      media(first: 6) {\n        __typename\n        alt\n        mediaContentType\n        ... on MediaImage {\n          id\n          image {\n            url\n            width\n            height\n          }\n        }\n        ... on Video {\n          id\n          previewImage {\n            url\n          }\n        }\n      }\n      variants(first: 10) {\n        id\n        sku\n        title\n        availableForSale\n        price {\n          ...MoneyFields\n        }\n        selectedOptions {\n          name\n          value\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetStorefrontProduct($handle: String!, $metaIds: [HasMetafieldsIdentifier!]!) {\n    product(handle: $handle) {\n      id\n      handle\n      title\n      vendor\n      availableForSale\n      metafields(identifiers: $metaIds) {\n        id\n        namespace\n        key\n        value\n        type\n      }\n      media(first: 6) {\n        __typename\n        alt\n        mediaContentType\n        ... on MediaImage {\n          id\n          image {\n            url\n            width\n            height\n          }\n        }\n        ... on Video {\n          id\n          previewImage {\n            url\n          }\n        }\n      }\n      variants(first: 10) {\n        id\n        sku\n        title\n        availableForSale\n        price {\n          ...MoneyFields\n        }\n        selectedOptions {\n          name\n          value\n        }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation CreateStorefrontCart($input: CartInput) {\n    cartCreate(input: $input) {\n      cart {\n        id\n        checkoutUrl\n        totalQuantity\n        cost {\n          subtotalAmount {\n            ...MoneyFields\n          }\n          totalAmount {\n            ...MoneyFields\n          }\n        }\n        lines(first: 20) {\n          id\n          quantity\n          merchandise {\n            __typename\n            ... on ProductVariant {\n              id\n              title\n              price {\n                ...MoneyFields\n              }\n            }\n          }\n        }\n      }\n      userErrors {\n        field\n        message\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation CreateStorefrontCart($input: CartInput) {\n    cartCreate(input: $input) {\n      cart {\n        id\n        checkoutUrl\n        totalQuantity\n        cost {\n          subtotalAmount {\n            ...MoneyFields\n          }\n          totalAmount {\n            ...MoneyFields\n          }\n        }\n        lines(first: 20) {\n          id\n          quantity\n          merchandise {\n            __typename\n            ... on ProductVariant {\n              id\n              title\n              price {\n                ...MoneyFields\n              }\n            }\n          }\n        }\n      }\n      userErrors {\n        field\n        message\n      }\n    }\n  }\n"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;