import { isFragmentReady, useFragment } from "./fragment-masking";
import { ADescriptionFragmentDoc, ProductPageDocument, ZShippingFragmentDoc, type ProductPageQuery } from "./graphql";

export function readDeferredProduct(data: ProductPageQuery) {
  if (isFragmentReady(ProductPageDocument, ZShippingFragmentDoc, data.product)) {
    const s = useFragment(ZShippingFragmentDoc, data.product);
    return s.shippingNotes;
  }
  if (isFragmentReady(ProductPageDocument, ADescriptionFragmentDoc, data.product)) {
    const d = useFragment(ADescriptionFragmentDoc, data.product);
    return d.longDescription;
  }
  return data.product.name;
}
