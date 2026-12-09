/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type AvailabilityState =
  | 'BACKORDER'
  | 'DISCONTINUED'
  | 'IN_STOCK';

export type PublishReviewInput = {
  body: string;
  productUpc: string | number;
  rating: number;
};

export type FederatedProductCardFragment = { upc: string, sku: string, name: string, price: string, availability: AvailabilityState, shippingEstimate: string | null };

export type CatalogReviewsQueryVariables = Exact<{
  limit?: number | null | undefined;
}>;


export type CatalogReviewsQuery = { recentReviews: Array<{ id: string, rating: number, body: string, publishedAt: string, author: { id: string, handle: string }, product: { upc: string, sku: string, name: string, price: string, availability: AvailabilityState, shippingEstimate: string | null } }> };

export type ProductLookupQueryVariables = Exact<{
  upc: string | number;
}>;


export type ProductLookupQuery = { product: { package: string, createdAt: string, upc: string, sku: string, name: string, price: string, availability: AvailabilityState, shippingEstimate: string | null } | null };

export type PublishProductReviewMutationVariables = Exact<{
  input: PublishReviewInput;
}>;


export type PublishProductReviewMutation = { publishReview: { id: string, rating: number, body: string, product: { upc: string, name: string } } };
