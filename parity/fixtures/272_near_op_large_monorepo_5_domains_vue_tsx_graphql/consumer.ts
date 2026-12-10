import { CurrentSessionDocument, namedOperations as AuthOps } from './auth/__generated__/session.generated';
import { GetBillingSummaryDocument } from './billing/__generated__/BillingWidget.generated';
import { ListCatalogDocument } from './catalog/__generated__/CatalogGrid.generated';
import { GetCatalogItemDocument } from './catalog/__generated__/item-detail.generated';
import { GetOrderDetailDocument } from './orders/__generated__/OrderDetail.generated';
import { ListOrdersByStatusDocument, PlaceNewOrderDocument, namedOperations as OrderOps } from './orders/__generated__/OrderList.generated';

const qAuth: 'CurrentSession' = AuthOps.Query.CurrentSession;
const mOrder: 'PlaceNewOrder' = OrderOps.Mutation.PlaceNewOrder;

export const monorepo = {
  qAuth,
  mOrder,
  CurrentSessionDocument,
  GetBillingSummaryDocument,
  ListCatalogDocument,
  GetCatalogItemDocument,
  GetOrderDetailDocument,
  ListOrdersByStatusDocument,
  PlaceNewOrderDocument,
};
