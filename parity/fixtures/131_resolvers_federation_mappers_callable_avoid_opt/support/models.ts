export interface ProductRow { id: string; sku: string; weight?: number | null; }
export default interface ReviewEntity { id: string; body: string; productId: string; }
