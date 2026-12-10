export interface StorefrontContext {
  storefrontToken: string;
  country: 'US' | 'FR' | 'GB' | 'CA' | 'JP';
}

export interface ProductModel {
  id: string;
  handle: string;
  title: string;
  description: string;
  vendor: string;
  availableForSale: boolean;
}

export interface CartModel {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  note?: string | null;
  createdAt: string;
  updatedAt: string;
}
