export interface AccountRow {
  id: string;
  orgId: string;
  email: string;
}
export interface OrderRow {
  id: string;
  buyerId: string;
  amountCents: number;
  currency: string;
}
