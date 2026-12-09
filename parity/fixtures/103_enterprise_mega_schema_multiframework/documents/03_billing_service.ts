import { gql } from 'graphql-tag';

export const LIST_INVOICES = gql`
  query ListInvoices($where: invoice_bool_exp, $orderBy: [invoice_order_by!], $first: Int = 25) {
    invoices(where: $where, order_by: $orderBy, first: $first) {
      totalCount
      pageInfo {
        ...PageInfoFields
      }
      edges {
        cursor
        node {
          ...AuditStamp
          invoiceNumber
          status
          subtotal
          taxAmount
          dueAt
          paidAt
          organization {
            ...OrganizationSummary
          }
        }
      }
    }
  }
`;

export const GET_INVOICE = /* GraphQL */ `
  query GetInvoice($id: ID!) {
    invoice(id: $id) {
      ...AuditStamp
      invoiceNumber
      status
      subtotal
      taxAmount
      dueAt
      paidAt
    }
  }
`;

export const MARK_INVOICE_PAID = `#graphql
  mutation MarkInvoicePaid($input: MarkInvoicePaidInput!) {
    markInvoicePaid(input: $input) {
      id
      invoiceNumber
      status
      paidAt
    }
  }
`;

export const LIST_ORDERS = gql`
  query ListOrders($where: order_bool_exp, $orderBy: [order_order_by!], $first: Int) {
    orders(where: $where, order_by: $orderBy, first: $first) {
      totalCount
      pageInfo {
        ...PageInfoFields
      }
      edges {
        cursor
        node {
          ...AuditStamp
          orderNumber
          status
          totalAmount
          itemCount
          currency
          customer {
            ...UserBadge
          }
          paymentMethod {
            ...PaymentDetails
          }
          lines {
            id
            quantity
            unitPrice
            checksum
            product {
              ...ProductSummary
            }
          }
        }
      }
    }
  }
`;

export const CREATE_ORDER = gql`
  mutation CreateOrder($input: CreateOrderInput!) {
    createOrder(input: $input) {
      id
      orderNumber
      status
      totalAmount
      paymentMethod {
        ...PaymentDetails
      }
    }
  }
`;

export const UPDATE_ORDER_STATUS = gql`
  mutation UpdateOrderStatus($input: UpdateOrderStatusInput!) {
    updateOrderStatus(input: $input) {
      id
      orderNumber
      status
      updatedAt
    }
  }
`;

export const SUBSCRIBE_ORDER_STATUS = gql`
  subscription OnOrderStatusChanged($orderId: ID) {
    orderStatusChanged(orderId: $orderId) {
      id
      orderNumber
      status
      updatedAt
    }
  }
`;
