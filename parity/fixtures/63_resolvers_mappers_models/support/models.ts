export interface UserRow {
  user_id: string;
  first_name: string;
  last_name: string;
}

export interface OrderRecord {
  order_id: string;
  buyer_id: string;
  total_cents: number;
}

export interface ResolverContext {
  loadUser(id: string): Promise<UserRow | null>;
  loadOrdersForUser(userId: string): Promise<OrderRecord[]>;
}
