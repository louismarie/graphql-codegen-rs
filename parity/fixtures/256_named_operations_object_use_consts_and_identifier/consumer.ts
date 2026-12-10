import { OperationsCatalog } from './named-operations';

const q: 'GetOrder' = OperationsCatalog.Query.GetOrder;
const rq: 'RecentOrders' = OperationsCatalog.Query.RecentOrders;
const m: 'CancelOrder' = OperationsCatalog.Mutation.CancelOrder;
const s: 'WatchOrderStatus' = OperationsCatalog.Subscription.WatchOrderStatus;
const f: 'OrderCore' = OperationsCatalog.Fragment.OrderCore;

export const verified = { q, rq, m, s, f };
