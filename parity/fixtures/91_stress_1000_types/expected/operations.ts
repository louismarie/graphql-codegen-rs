/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type ApprovalChainFilter = {
  and?: Array<ApprovalChainFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<ApprovalChainStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type ApprovalChainStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type AuditTrailFilter = {
  and?: Array<AuditTrailFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<AuditTrailStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type AuditTrailStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type BankAccountFilter = {
  and?: Array<BankAccountFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<BankAccountStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type BankAccountStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type BankStatementFilter = {
  and?: Array<BankStatementFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<BankStatementStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type BankStatementStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type BarcodeRecordFilter = {
  and?: Array<BarcodeRecordFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<BarcodeRecordStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type BarcodeRecordStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type BenefitPlanFilter = {
  and?: Array<BenefitPlanFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<BenefitPlanStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type BenefitPlanStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type BillOfMaterialsFilter = {
  and?: Array<BillOfMaterialsFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<BillOfMaterialsStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type BillOfMaterialsStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type BillingScheduleFilter = {
  and?: Array<BillingScheduleFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<BillingScheduleStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type BillingScheduleStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type BomComponentFilter = {
  and?: Array<BomComponentFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<BomComponentStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type BomComponentStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type BudgetAllocationFilter = {
  and?: Array<BudgetAllocationFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<BudgetAllocationStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type BudgetAllocationStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type BudgetPlanFilter = {
  and?: Array<BudgetPlanFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<BudgetPlanStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type BudgetPlanStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type BusinessUnitFilter = {
  and?: Array<BusinessUnitFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<BusinessUnitStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type BusinessUnitStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type CalibrationLogStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type CarrierStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type CashFlowItemFilter = {
  and?: Array<CashFlowItemFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<CashFlowItemStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type CashFlowItemStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type CommissionRuleFilter = {
  and?: Array<CommissionRuleFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<CommissionRuleStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type CommissionRuleStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type ComplianceCertStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type ContractorFilter = {
  and?: Array<ContractorFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<ContractorStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type ContractorStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type CorrectiveActionStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type CostCenterFilter = {
  and?: Array<CostCenterFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<CostCenterStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type CostCenterStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type CreditLimitFilter = {
  and?: Array<CreditLimitFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<CreditLimitStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type CreditLimitStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type CreditMemoFilter = {
  and?: Array<CreditMemoFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<CreditMemoStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type CreditMemoStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type CurrencyRateFilter = {
  and?: Array<CurrencyRateFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<CurrencyRateStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type CurrencyRateStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type CustomerAccountFilter = {
  and?: Array<CustomerAccountFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<CustomerAccountStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type CustomerAccountStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type CustomerAddressFilter = {
  and?: Array<CustomerAddressFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<CustomerAddressStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type CustomerAddressStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type CustomerContactFilter = {
  and?: Array<CustomerContactFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<CustomerContactStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type CustomerContactStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type CustomsDeclarationStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type CycleCountFilter = {
  and?: Array<CycleCountFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<CycleCountStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type CycleCountStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type DebitMemoFilter = {
  and?: Array<DebitMemoFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<DebitMemoStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type DebitMemoStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type DeliveryRouteStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type DepartmentFilter = {
  and?: Array<DepartmentFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<DepartmentStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type DepartmentStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type DepreciationRuleFilter = {
  and?: Array<DepreciationRuleFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<DepreciationRuleStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type DepreciationRuleStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type DiscountRuleFilter = {
  and?: Array<DiscountRuleFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<DiscountRuleStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type DiscountRuleStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type DriverLogStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type DunningNoticeFilter = {
  and?: Array<DunningNoticeFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<DunningNoticeStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type DunningNoticeStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type EmployeeFilter = {
  and?: Array<EmployeeFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<EmployeeStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type EmployeeStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type EquipmentMeterStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type ExpenseClaimFilter = {
  and?: Array<ExpenseClaimFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<ExpenseClaimStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type ExpenseClaimStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type ExpensePolicyFilter = {
  and?: Array<ExpensePolicyFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<ExpensePolicyStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type ExpensePolicyStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type ExpiryAlertFilter = {
  and?: Array<ExpiryAlertFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<ExpiryAlertStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type ExpiryAlertStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type FiscalPeriodFilter = {
  and?: Array<FiscalPeriodFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<FiscalPeriodStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type FiscalPeriodStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type FixedAssetFilter = {
  and?: Array<FixedAssetFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<FixedAssetStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type FixedAssetStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type FleetVehicleStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type ForecastModelFilter = {
  and?: Array<ForecastModelFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<ForecastModelStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type ForecastModelStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type GoodsReceiptFilter = {
  and?: Array<GoodsReceiptFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<GoodsReceiptStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type GoodsReceiptStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type InspectionCheckStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type InventoryBalanceFilter = {
  and?: Array<InventoryBalanceFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<InventoryBalanceStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type InventoryBalanceStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type InvoiceFilter = {
  and?: Array<InvoiceFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<InvoiceStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type InvoiceLineFilter = {
  and?: Array<InvoiceLineFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<InvoiceLineStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type InvoiceLineStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type InvoiceStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type ItemAttributeFilter = {
  and?: Array<ItemAttributeFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<ItemAttributeStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type ItemAttributeStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type ItemCategoryFilter = {
  and?: Array<ItemCategoryFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<ItemCategoryStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type ItemCategoryStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type ItemMasterFilter = {
  and?: Array<ItemMasterFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<ItemMasterStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type ItemMasterStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type ItemVariantFilter = {
  and?: Array<ItemVariantFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<ItemVariantStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type ItemVariantStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type JournalEntryFilter = {
  and?: Array<JournalEntryFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<JournalEntryStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type JournalEntryStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type JournalLineFilter = {
  and?: Array<JournalLineFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<JournalLineStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type JournalLineStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type KpiSnapshotStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type LedgerAccountFilter = {
  and?: Array<LedgerAccountFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<LedgerAccountStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type LedgerAccountStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type LotBatchFilter = {
  and?: Array<LotBatchFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<LotBatchStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type LotBatchStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type MachineAssetFilter = {
  and?: Array<MachineAssetFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<MachineAssetStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type MachineAssetStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type MaintenancePlanStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type MaintenanceTicketStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type MaterialIssueFilter = {
  and?: Array<MaterialIssueFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<MaterialIssueStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type MaterialIssueStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type NonConformanceStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type OrganizationFilter = {
  and?: Array<OrganizationFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<OrganizationStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type OrganizationStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type PackSlipStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type PayStubFilter = {
  and?: Array<PayStubFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<PayStubStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type PayStubStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type PaymentAllocationFilter = {
  and?: Array<PaymentAllocationFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<PaymentAllocationStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type PaymentAllocationStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type PaymentReceiptFilter = {
  and?: Array<PaymentReceiptFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<PaymentReceiptStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type PaymentReceiptStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type PayrollRunFilter = {
  and?: Array<PayrollRunFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<PayrollRunStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type PayrollRunStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type PickWaveStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type PriceListFilter = {
  and?: Array<PriceListFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<PriceListStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type PriceListStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type ProductionPlanFilter = {
  and?: Array<ProductionPlanFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<ProductionPlanStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type ProductionPlanStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type ProfitCenterFilter = {
  and?: Array<ProfitCenterFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<ProfitCenterStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type ProfitCenterStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type PurchaseOrderFilter = {
  and?: Array<PurchaseOrderFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<PurchaseOrderStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type PurchaseOrderLineFilter = {
  and?: Array<PurchaseOrderLineFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<PurchaseOrderLineStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type PurchaseOrderLineStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type PurchaseOrderStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type PurchaseRequisitionFilter = {
  and?: Array<PurchaseRequisitionFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<PurchaseRequisitionStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type PurchaseRequisitionStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type QualityPlanStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type QuoteFilter = {
  and?: Array<QuoteFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<QuoteStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type QuoteLineFilter = {
  and?: Array<QuoteLineFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<QuoteLineStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type QuoteLineStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type QuoteStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type ReconciliationFilter = {
  and?: Array<ReconciliationFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<ReconciliationStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type ReconciliationStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type RenewalNoticeFilter = {
  and?: Array<RenewalNoticeFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<RenewalNoticeStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type RenewalNoticeStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type ReorderPolicyFilter = {
  and?: Array<ReorderPolicyFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<ReorderPolicyStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type ReorderPolicyStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type RequestForQuoteFilter = {
  and?: Array<RequestForQuoteFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<RequestForQuoteStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type RequestForQuoteStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type RoutingStepFilter = {
  and?: Array<RoutingStepFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<RoutingStepStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type RoutingStepStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type SalesOrderFilter = {
  and?: Array<SalesOrderFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<SalesOrderStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type SalesOrderLineFilter = {
  and?: Array<SalesOrderLineFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<SalesOrderLineStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type SalesOrderLineStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type SalesOrderStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type SalesReturnFilter = {
  and?: Array<SalesReturnFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<SalesReturnStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type SalesReturnStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type SalesTerritoryFilter = {
  and?: Array<SalesTerritoryFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<SalesTerritoryStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type SalesTerritoryStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type ScrapReportStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type SerialNumberFilter = {
  and?: Array<SerialNumberFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<SerialNumberStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type SerialNumberStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type ShiftScheduleFilter = {
  and?: Array<ShiftScheduleFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<ShiftScheduleStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type ShiftScheduleStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type ShipmentParcelStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type ShipmentStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type ShippingRateStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type ShopFloorLogFilter = {
  and?: Array<ShopFloorLogFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<ShopFloorLogStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type ShopFloorLogStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type SparePartStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type StockAdjustmentFilter = {
  and?: Array<StockAdjustmentFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<StockAdjustmentStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type StockAdjustmentStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type StockMovementFilter = {
  and?: Array<StockMovementFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<StockMovementStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type StockMovementStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type StockReservationFilter = {
  and?: Array<StockReservationFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<StockReservationStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type StockReservationStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type StorageBinFilter = {
  and?: Array<StorageBinFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<StorageBinStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type StorageBinStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type SubscriptionContractFilter = {
  and?: Array<SubscriptionContractFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<SubscriptionContractStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type SubscriptionContractStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type SubscriptionPlanFilter = {
  and?: Array<SubscriptionPlanFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<SubscriptionPlanStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type SubscriptionPlanStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type SubsidiaryFilter = {
  and?: Array<SubsidiaryFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<SubsidiaryStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type SubsidiaryStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type TaxCodeFilter = {
  and?: Array<TaxCodeFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<TaxCodeStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type TaxCodeStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type TaxReturnFilter = {
  and?: Array<TaxReturnFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<TaxReturnStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type TaxReturnStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type TeamFilter = {
  and?: Array<TeamFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<TeamStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type TeamStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type TimeEntryFilter = {
  and?: Array<TimeEntryFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<TimeEntryStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type TimeEntryStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type TravelRequestFilter = {
  and?: Array<TravelRequestFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<TravelRequestStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type TravelRequestStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type TrialBalanceFilter = {
  and?: Array<TrialBalanceFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<TrialBalanceStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type TrialBalanceStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type UnitOfMeasureFilter = {
  and?: Array<UnitOfMeasureFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<UnitOfMeasureStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type UnitOfMeasureStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type UsageRecordFilter = {
  and?: Array<UsageRecordFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<UsageRecordStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type UsageRecordStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type VendorBidFilter = {
  and?: Array<VendorBidFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<VendorBidStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type VendorBidStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type VendorBillFilter = {
  and?: Array<VendorBillFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<VendorBillStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type VendorBillStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type VendorContactFilter = {
  and?: Array<VendorContactFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<VendorContactStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type VendorContactStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type VendorFilter = {
  and?: Array<VendorFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<VendorStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type VendorPaymentFilter = {
  and?: Array<VendorPaymentFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<VendorPaymentStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type VendorPaymentStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type VendorRatingFilter = {
  and?: Array<VendorRatingFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<VendorRatingStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type VendorRatingStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type VendorStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type WarehouseFilter = {
  and?: Array<WarehouseFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<WarehouseStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type WarehouseStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type WarehouseTransferStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type WarehouseZoneFilter = {
  and?: Array<WarehouseZoneFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<WarehouseZoneStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type WarehouseZoneStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type WorkCenterFilter = {
  and?: Array<WorkCenterFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<WorkCenterStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type WorkCenterStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type WorkOrderFilter = {
  and?: Array<WorkOrderFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<WorkOrderStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type WorkOrderStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type WorkOrderTaskFilter = {
  and?: Array<WorkOrderTaskFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  statuses?: Array<WorkOrderTaskStatus> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type WorkOrderTaskStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type YieldMetricStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type OrganizationSummaryFragment = { id: string, publicId: string, code: string, status: OrganizationStatus, updatedAt: string, amount: string, tags: Array<string> };

export type BusinessUnitSummaryFragment = { id: string, publicId: string, code: string, status: BusinessUnitStatus, updatedAt: string, amount: string, tags: Array<string> };

export type SubsidiarySummaryFragment = { id: string, publicId: string, code: string, status: SubsidiaryStatus, updatedAt: string, amount: string, tags: Array<string> };

export type CostCenterSummaryFragment = { id: string, publicId: string, code: string, status: CostCenterStatus, updatedAt: string, amount: string, tags: Array<string> };

export type ProfitCenterSummaryFragment = { id: string, publicId: string, code: string, status: ProfitCenterStatus, updatedAt: string, amount: string, tags: Array<string> };

export type DepartmentSummaryFragment = { id: string, publicId: string, code: string, status: DepartmentStatus, updatedAt: string, amount: string, tags: Array<string> };

export type EmployeeSummaryFragment = { id: string, publicId: string, code: string, status: EmployeeStatus, updatedAt: string, amount: string, tags: Array<string> };

export type ContractorSummaryFragment = { id: string, publicId: string, code: string, status: ContractorStatus, updatedAt: string, amount: string, tags: Array<string> };

export type TeamSummaryFragment = { id: string, publicId: string, code: string, status: TeamStatus, updatedAt: string, amount: string, tags: Array<string> };

export type ShiftScheduleSummaryFragment = { id: string, publicId: string, code: string, status: ShiftScheduleStatus, updatedAt: string, amount: string, tags: Array<string> };

export type TimeEntrySummaryFragment = { id: string, publicId: string, code: string, status: TimeEntryStatus, updatedAt: string, amount: string, tags: Array<string> };

export type PayrollRunSummaryFragment = { id: string, publicId: string, code: string, status: PayrollRunStatus, updatedAt: string, amount: string, tags: Array<string> };

export type PayStubSummaryFragment = { id: string, publicId: string, code: string, status: PayStubStatus, updatedAt: string, amount: string, tags: Array<string> };

export type BenefitPlanSummaryFragment = { id: string, publicId: string, code: string, status: BenefitPlanStatus, updatedAt: string, amount: string, tags: Array<string> };

export type ExpenseClaimSummaryFragment = { id: string, publicId: string, code: string, status: ExpenseClaimStatus, updatedAt: string, amount: string, tags: Array<string> };

export type ExpensePolicySummaryFragment = { id: string, publicId: string, code: string, status: ExpensePolicyStatus, updatedAt: string, amount: string, tags: Array<string> };

export type TravelRequestSummaryFragment = { id: string, publicId: string, code: string, status: TravelRequestStatus, updatedAt: string, amount: string, tags: Array<string> };

export type ApprovalChainSummaryFragment = { id: string, publicId: string, code: string, status: ApprovalChainStatus, updatedAt: string, amount: string, tags: Array<string> };

export type LedgerAccountSummaryFragment = { id: string, publicId: string, code: string, status: LedgerAccountStatus, updatedAt: string, amount: string, tags: Array<string> };

export type JournalEntrySummaryFragment = { id: string, publicId: string, code: string, status: JournalEntryStatus, updatedAt: string, amount: string, tags: Array<string> };

export type JournalLineSummaryFragment = { id: string, publicId: string, code: string, status: JournalLineStatus, updatedAt: string, amount: string, tags: Array<string> };

export type FiscalPeriodSummaryFragment = { id: string, publicId: string, code: string, status: FiscalPeriodStatus, updatedAt: string, amount: string, tags: Array<string> };

export type TrialBalanceSummaryFragment = { id: string, publicId: string, code: string, status: TrialBalanceStatus, updatedAt: string, amount: string, tags: Array<string> };

export type BudgetPlanSummaryFragment = { id: string, publicId: string, code: string, status: BudgetPlanStatus, updatedAt: string, amount: string, tags: Array<string> };

export type BudgetAllocationSummaryFragment = { id: string, publicId: string, code: string, status: BudgetAllocationStatus, updatedAt: string, amount: string, tags: Array<string> };

export type ForecastModelSummaryFragment = { id: string, publicId: string, code: string, status: ForecastModelStatus, updatedAt: string, amount: string, tags: Array<string> };

export type CashFlowItemSummaryFragment = { id: string, publicId: string, code: string, status: CashFlowItemStatus, updatedAt: string, amount: string, tags: Array<string> };

export type BankAccountSummaryFragment = { id: string, publicId: string, code: string, status: BankAccountStatus, updatedAt: string, amount: string, tags: Array<string> };

export type BankStatementSummaryFragment = { id: string, publicId: string, code: string, status: BankStatementStatus, updatedAt: string, amount: string, tags: Array<string> };

export type ReconciliationSummaryFragment = { id: string, publicId: string, code: string, status: ReconciliationStatus, updatedAt: string, amount: string, tags: Array<string> };

export type TaxCodeSummaryFragment = { id: string, publicId: string, code: string, status: TaxCodeStatus, updatedAt: string, amount: string, tags: Array<string> };

export type TaxReturnSummaryFragment = { id: string, publicId: string, code: string, status: TaxReturnStatus, updatedAt: string, amount: string, tags: Array<string> };

export type CurrencyRateSummaryFragment = { id: string, publicId: string, code: string, status: CurrencyRateStatus, updatedAt: string, amount: string, tags: Array<string> };

export type FixedAssetSummaryFragment = { id: string, publicId: string, code: string, status: FixedAssetStatus, updatedAt: string, amount: string, tags: Array<string> };

export type DepreciationRuleSummaryFragment = { id: string, publicId: string, code: string, status: DepreciationRuleStatus, updatedAt: string, amount: string, tags: Array<string> };

export type AuditTrailSummaryFragment = { id: string, publicId: string, code: string, status: AuditTrailStatus, updatedAt: string, amount: string, tags: Array<string> };

export type CustomerAccountSummaryFragment = { id: string, publicId: string, code: string, status: CustomerAccountStatus, updatedAt: string, amount: string, tags: Array<string> };

export type CustomerContactSummaryFragment = { id: string, publicId: string, code: string, status: CustomerContactStatus, updatedAt: string, amount: string, tags: Array<string> };

export type CustomerAddressSummaryFragment = { id: string, publicId: string, code: string, status: CustomerAddressStatus, updatedAt: string, amount: string, tags: Array<string> };

export type CreditLimitSummaryFragment = { id: string, publicId: string, code: string, status: CreditLimitStatus, updatedAt: string, amount: string, tags: Array<string> };

export type PriceListSummaryFragment = { id: string, publicId: string, code: string, status: PriceListStatus, updatedAt: string, amount: string, tags: Array<string> };

export type DiscountRuleSummaryFragment = { id: string, publicId: string, code: string, status: DiscountRuleStatus, updatedAt: string, amount: string, tags: Array<string> };

export type QuoteSummaryFragment = { id: string, publicId: string, code: string, status: QuoteStatus, updatedAt: string, amount: string, tags: Array<string> };

export type QuoteLineSummaryFragment = { id: string, publicId: string, code: string, status: QuoteLineStatus, updatedAt: string, amount: string, tags: Array<string> };

export type SalesOrderSummaryFragment = { id: string, publicId: string, code: string, status: SalesOrderStatus, updatedAt: string, amount: string, tags: Array<string> };

export type SalesOrderLineSummaryFragment = { id: string, publicId: string, code: string, status: SalesOrderLineStatus, updatedAt: string, amount: string, tags: Array<string> };

export type SalesReturnSummaryFragment = { id: string, publicId: string, code: string, status: SalesReturnStatus, updatedAt: string, amount: string, tags: Array<string> };

export type CreditMemoSummaryFragment = { id: string, publicId: string, code: string, status: CreditMemoStatus, updatedAt: string, amount: string, tags: Array<string> };

export type BillingScheduleSummaryFragment = { id: string, publicId: string, code: string, status: BillingScheduleStatus, updatedAt: string, amount: string, tags: Array<string> };

export type InvoiceSummaryFragment = { id: string, publicId: string, code: string, status: InvoiceStatus, updatedAt: string, amount: string, tags: Array<string> };

export type InvoiceLineSummaryFragment = { id: string, publicId: string, code: string, status: InvoiceLineStatus, updatedAt: string, amount: string, tags: Array<string> };

export type PaymentReceiptSummaryFragment = { id: string, publicId: string, code: string, status: PaymentReceiptStatus, updatedAt: string, amount: string, tags: Array<string> };

export type PaymentAllocationSummaryFragment = { id: string, publicId: string, code: string, status: PaymentAllocationStatus, updatedAt: string, amount: string, tags: Array<string> };

export type DunningNoticeSummaryFragment = { id: string, publicId: string, code: string, status: DunningNoticeStatus, updatedAt: string, amount: string, tags: Array<string> };

export type SubscriptionPlanSummaryFragment = { id: string, publicId: string, code: string, status: SubscriptionPlanStatus, updatedAt: string, amount: string, tags: Array<string> };

export type SubscriptionContractSummaryFragment = { id: string, publicId: string, code: string, status: SubscriptionContractStatus, updatedAt: string, amount: string, tags: Array<string> };

export type UsageRecordSummaryFragment = { id: string, publicId: string, code: string, status: UsageRecordStatus, updatedAt: string, amount: string, tags: Array<string> };

export type RenewalNoticeSummaryFragment = { id: string, publicId: string, code: string, status: RenewalNoticeStatus, updatedAt: string, amount: string, tags: Array<string> };

export type CommissionRuleSummaryFragment = { id: string, publicId: string, code: string, status: CommissionRuleStatus, updatedAt: string, amount: string, tags: Array<string> };

export type SalesTerritorySummaryFragment = { id: string, publicId: string, code: string, status: SalesTerritoryStatus, updatedAt: string, amount: string, tags: Array<string> };

export type VendorSummaryFragment = { id: string, publicId: string, code: string, status: VendorStatus, updatedAt: string, amount: string, tags: Array<string> };

export type VendorContactSummaryFragment = { id: string, publicId: string, code: string, status: VendorContactStatus, updatedAt: string, amount: string, tags: Array<string> };

export type VendorRatingSummaryFragment = { id: string, publicId: string, code: string, status: VendorRatingStatus, updatedAt: string, amount: string, tags: Array<string> };

export type PurchaseRequisitionSummaryFragment = { id: string, publicId: string, code: string, status: PurchaseRequisitionStatus, updatedAt: string, amount: string, tags: Array<string> };

export type RequestForQuoteSummaryFragment = { id: string, publicId: string, code: string, status: RequestForQuoteStatus, updatedAt: string, amount: string, tags: Array<string> };

export type VendorBidSummaryFragment = { id: string, publicId: string, code: string, status: VendorBidStatus, updatedAt: string, amount: string, tags: Array<string> };

export type PurchaseOrderSummaryFragment = { id: string, publicId: string, code: string, status: PurchaseOrderStatus, updatedAt: string, amount: string, tags: Array<string> };

export type PurchaseOrderLineSummaryFragment = { id: string, publicId: string, code: string, status: PurchaseOrderLineStatus, updatedAt: string, amount: string, tags: Array<string> };

export type GoodsReceiptSummaryFragment = { id: string, publicId: string, code: string, status: GoodsReceiptStatus, updatedAt: string, amount: string, tags: Array<string> };

export type VendorBillSummaryFragment = { id: string, publicId: string, code: string, status: VendorBillStatus, updatedAt: string, amount: string, tags: Array<string> };

export type VendorPaymentSummaryFragment = { id: string, publicId: string, code: string, status: VendorPaymentStatus, updatedAt: string, amount: string, tags: Array<string> };

export type DebitMemoSummaryFragment = { id: string, publicId: string, code: string, status: DebitMemoStatus, updatedAt: string, amount: string, tags: Array<string> };

export type ItemMasterSummaryFragment = { id: string, publicId: string, code: string, status: ItemMasterStatus, updatedAt: string, amount: string, tags: Array<string> };

export type ItemVariantSummaryFragment = { id: string, publicId: string, code: string, status: ItemVariantStatus, updatedAt: string, amount: string, tags: Array<string> };

export type ItemCategorySummaryFragment = { id: string, publicId: string, code: string, status: ItemCategoryStatus, updatedAt: string, amount: string, tags: Array<string> };

export type ItemAttributeSummaryFragment = { id: string, publicId: string, code: string, status: ItemAttributeStatus, updatedAt: string, amount: string, tags: Array<string> };

export type UnitOfMeasureSummaryFragment = { id: string, publicId: string, code: string, status: UnitOfMeasureStatus, updatedAt: string, amount: string, tags: Array<string> };

export type BarcodeRecordSummaryFragment = { id: string, publicId: string, code: string, status: BarcodeRecordStatus, updatedAt: string, amount: string, tags: Array<string> };

export type WarehouseSummaryFragment = { id: string, publicId: string, code: string, status: WarehouseStatus, updatedAt: string, amount: string, tags: Array<string> };

export type WarehouseZoneSummaryFragment = { id: string, publicId: string, code: string, status: WarehouseZoneStatus, updatedAt: string, amount: string, tags: Array<string> };

export type StorageBinSummaryFragment = { id: string, publicId: string, code: string, status: StorageBinStatus, updatedAt: string, amount: string, tags: Array<string> };

export type InventoryBalanceSummaryFragment = { id: string, publicId: string, code: string, status: InventoryBalanceStatus, updatedAt: string, amount: string, tags: Array<string> };

export type StockMovementSummaryFragment = { id: string, publicId: string, code: string, status: StockMovementStatus, updatedAt: string, amount: string, tags: Array<string> };

export type StockReservationSummaryFragment = { id: string, publicId: string, code: string, status: StockReservationStatus, updatedAt: string, amount: string, tags: Array<string> };

export type CycleCountSummaryFragment = { id: string, publicId: string, code: string, status: CycleCountStatus, updatedAt: string, amount: string, tags: Array<string> };

export type StockAdjustmentSummaryFragment = { id: string, publicId: string, code: string, status: StockAdjustmentStatus, updatedAt: string, amount: string, tags: Array<string> };

export type LotBatchSummaryFragment = { id: string, publicId: string, code: string, status: LotBatchStatus, updatedAt: string, amount: string, tags: Array<string> };

export type SerialNumberSummaryFragment = { id: string, publicId: string, code: string, status: SerialNumberStatus, updatedAt: string, amount: string, tags: Array<string> };

export type ExpiryAlertSummaryFragment = { id: string, publicId: string, code: string, status: ExpiryAlertStatus, updatedAt: string, amount: string, tags: Array<string> };

export type ReorderPolicySummaryFragment = { id: string, publicId: string, code: string, status: ReorderPolicyStatus, updatedAt: string, amount: string, tags: Array<string> };

export type BillOfMaterialsSummaryFragment = { id: string, publicId: string, code: string, status: BillOfMaterialsStatus, updatedAt: string, amount: string, tags: Array<string> };

export type BomComponentSummaryFragment = { id: string, publicId: string, code: string, status: BomComponentStatus, updatedAt: string, amount: string, tags: Array<string> };

export type WorkCenterSummaryFragment = { id: string, publicId: string, code: string, status: WorkCenterStatus, updatedAt: string, amount: string, tags: Array<string> };

export type MachineAssetSummaryFragment = { id: string, publicId: string, code: string, status: MachineAssetStatus, updatedAt: string, amount: string, tags: Array<string> };

export type RoutingStepSummaryFragment = { id: string, publicId: string, code: string, status: RoutingStepStatus, updatedAt: string, amount: string, tags: Array<string> };

export type ProductionPlanSummaryFragment = { id: string, publicId: string, code: string, status: ProductionPlanStatus, updatedAt: string, amount: string, tags: Array<string> };

export type WorkOrderSummaryFragment = { id: string, publicId: string, code: string, status: WorkOrderStatus, updatedAt: string, amount: string, tags: Array<string> };

export type WorkOrderTaskSummaryFragment = { id: string, publicId: string, code: string, status: WorkOrderTaskStatus, updatedAt: string, amount: string, tags: Array<string> };

export type MaterialIssueSummaryFragment = { id: string, publicId: string, code: string, status: MaterialIssueStatus, updatedAt: string, amount: string, tags: Array<string> };

export type ShopFloorLogSummaryFragment = { id: string, publicId: string, code: string, status: ShopFloorLogStatus, updatedAt: string, amount: string, tags: Array<string> };

export type ScrapReportSummaryFragment = { id: string, publicId: string, code: string, status: ScrapReportStatus, updatedAt: string, amount: string, tags: Array<string> };

export type YieldMetricSummaryFragment = { id: string, publicId: string, code: string, status: YieldMetricStatus, updatedAt: string, amount: string, tags: Array<string> };

export type QualityPlanSummaryFragment = { id: string, publicId: string, code: string, status: QualityPlanStatus, updatedAt: string, amount: string, tags: Array<string> };

export type InspectionCheckSummaryFragment = { id: string, publicId: string, code: string, status: InspectionCheckStatus, updatedAt: string, amount: string, tags: Array<string> };

export type NonConformanceSummaryFragment = { id: string, publicId: string, code: string, status: NonConformanceStatus, updatedAt: string, amount: string, tags: Array<string> };

export type CorrectiveActionSummaryFragment = { id: string, publicId: string, code: string, status: CorrectiveActionStatus, updatedAt: string, amount: string, tags: Array<string> };

export type CalibrationLogSummaryFragment = { id: string, publicId: string, code: string, status: CalibrationLogStatus, updatedAt: string, amount: string, tags: Array<string> };

export type ComplianceCertSummaryFragment = { id: string, publicId: string, code: string, status: ComplianceCertStatus, updatedAt: string, amount: string, tags: Array<string> };

export type MaintenancePlanSummaryFragment = { id: string, publicId: string, code: string, status: MaintenancePlanStatus, updatedAt: string, amount: string, tags: Array<string> };

export type MaintenanceTicketSummaryFragment = { id: string, publicId: string, code: string, status: MaintenanceTicketStatus, updatedAt: string, amount: string, tags: Array<string> };

export type SparePartSummaryFragment = { id: string, publicId: string, code: string, status: SparePartStatus, updatedAt: string, amount: string, tags: Array<string> };

export type EquipmentMeterSummaryFragment = { id: string, publicId: string, code: string, status: EquipmentMeterStatus, updatedAt: string, amount: string, tags: Array<string> };

export type CarrierSummaryFragment = { id: string, publicId: string, code: string, status: CarrierStatus, updatedAt: string, amount: string, tags: Array<string> };

export type ShippingRateSummaryFragment = { id: string, publicId: string, code: string, status: ShippingRateStatus, updatedAt: string, amount: string, tags: Array<string> };

export type ShipmentSummaryFragment = { id: string, publicId: string, code: string, status: ShipmentStatus, updatedAt: string, amount: string, tags: Array<string> };

export type ShipmentParcelSummaryFragment = { id: string, publicId: string, code: string, status: ShipmentParcelStatus, updatedAt: string, amount: string, tags: Array<string> };

export type PickWaveSummaryFragment = { id: string, publicId: string, code: string, status: PickWaveStatus, updatedAt: string, amount: string, tags: Array<string> };

export type PackSlipSummaryFragment = { id: string, publicId: string, code: string, status: PackSlipStatus, updatedAt: string, amount: string, tags: Array<string> };

export type DeliveryRouteSummaryFragment = { id: string, publicId: string, code: string, status: DeliveryRouteStatus, updatedAt: string, amount: string, tags: Array<string> };

export type FleetVehicleSummaryFragment = { id: string, publicId: string, code: string, status: FleetVehicleStatus, updatedAt: string, amount: string, tags: Array<string> };

export type DriverLogSummaryFragment = { id: string, publicId: string, code: string, status: DriverLogStatus, updatedAt: string, amount: string, tags: Array<string> };

export type CustomsDeclarationSummaryFragment = { id: string, publicId: string, code: string, status: CustomsDeclarationStatus, updatedAt: string, amount: string, tags: Array<string> };

export type WarehouseTransferSummaryFragment = { id: string, publicId: string, code: string, status: WarehouseTransferStatus, updatedAt: string, amount: string, tags: Array<string> };

export type KpiSnapshotSummaryFragment = { id: string, publicId: string, code: string, status: KpiSnapshotStatus, updatedAt: string, amount: string, tags: Array<string> };

export type BrowseOrganizationQueryVariables = Exact<{
  filter?: OrganizationFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseOrganizationQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: OrganizationStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'Organization', id: string, publicId: string, code: string, status: OrganizationStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'OrganizationNote', body: string, subject: { id: string } }
  > };

export type SetOrganizationStatusMutationVariables = Exact<{
  id: string | number;
  status: OrganizationStatus;
}>;


export type SetOrganizationStatusMutation = { change: { occurredAt: string, previousStatus: OrganizationStatus | null, record: { id: string, publicId: string, code: string, status: OrganizationStatus, updatedAt: string, amount: string, tags: Array<string> } } };

export type WatchOrganizationSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type WatchOrganizationSubscription = { watchOrganization: { occurredAt: string, record: { id: string, publicId: string, code: string, status: OrganizationStatus, updatedAt: string, amount: string, tags: Array<string> } } };

export type BrowseBusinessUnitQueryVariables = Exact<{
  filter?: BusinessUnitFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseBusinessUnitQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: BusinessUnitStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'BusinessUnit', id: string, publicId: string, code: string, status: BusinessUnitStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'BusinessUnitNote', body: string, subject: { id: string } }
  > };

export type SetBusinessUnitStatusMutationVariables = Exact<{
  id: string | number;
  status: BusinessUnitStatus;
}>;


export type SetBusinessUnitStatusMutation = { change: { occurredAt: string, previousStatus: BusinessUnitStatus | null, record: { id: string, publicId: string, code: string, status: BusinessUnitStatus, updatedAt: string, amount: string, tags: Array<string> } } };

export type WatchBusinessUnitSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type WatchBusinessUnitSubscription = { watchBusinessUnit: { occurredAt: string, record: { id: string, publicId: string, code: string, status: BusinessUnitStatus, updatedAt: string, amount: string, tags: Array<string> } } };

export type BrowseSubsidiaryQueryVariables = Exact<{
  filter?: SubsidiaryFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseSubsidiaryQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: SubsidiaryStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'Subsidiary', id: string, publicId: string, code: string, status: SubsidiaryStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'SubsidiaryNote', body: string, subject: { id: string } }
  > };

export type SetSubsidiaryStatusMutationVariables = Exact<{
  id: string | number;
  status: SubsidiaryStatus;
}>;


export type SetSubsidiaryStatusMutation = { change: { occurredAt: string, previousStatus: SubsidiaryStatus | null, record: { id: string, publicId: string, code: string, status: SubsidiaryStatus, updatedAt: string, amount: string, tags: Array<string> } } };

export type WatchSubsidiarySubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type WatchSubsidiarySubscription = { watchSubsidiary: { occurredAt: string, record: { id: string, publicId: string, code: string, status: SubsidiaryStatus, updatedAt: string, amount: string, tags: Array<string> } } };

export type BrowseCostCenterQueryVariables = Exact<{
  filter?: CostCenterFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseCostCenterQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: CostCenterStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'CostCenter', id: string, publicId: string, code: string, status: CostCenterStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'CostCenterNote', body: string, subject: { id: string } }
  > };

export type SetCostCenterStatusMutationVariables = Exact<{
  id: string | number;
  status: CostCenterStatus;
}>;


export type SetCostCenterStatusMutation = { change: { occurredAt: string, previousStatus: CostCenterStatus | null, record: { id: string, publicId: string, code: string, status: CostCenterStatus, updatedAt: string, amount: string, tags: Array<string> } } };

export type WatchCostCenterSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type WatchCostCenterSubscription = { watchCostCenter: { occurredAt: string, record: { id: string, publicId: string, code: string, status: CostCenterStatus, updatedAt: string, amount: string, tags: Array<string> } } };

export type BrowseProfitCenterQueryVariables = Exact<{
  filter?: ProfitCenterFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseProfitCenterQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: ProfitCenterStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'ProfitCenter', id: string, publicId: string, code: string, status: ProfitCenterStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'ProfitCenterNote', body: string, subject: { id: string } }
  > };

export type SetProfitCenterStatusMutationVariables = Exact<{
  id: string | number;
  status: ProfitCenterStatus;
}>;


export type SetProfitCenterStatusMutation = { change: { occurredAt: string, previousStatus: ProfitCenterStatus | null, record: { id: string, publicId: string, code: string, status: ProfitCenterStatus, updatedAt: string, amount: string, tags: Array<string> } } };

export type WatchProfitCenterSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type WatchProfitCenterSubscription = { watchProfitCenter: { occurredAt: string, record: { id: string, publicId: string, code: string, status: ProfitCenterStatus, updatedAt: string, amount: string, tags: Array<string> } } };

export type BrowseDepartmentQueryVariables = Exact<{
  filter?: DepartmentFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseDepartmentQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: DepartmentStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'Department', id: string, publicId: string, code: string, status: DepartmentStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'DepartmentNote', body: string, subject: { id: string } }
  > };

export type SetDepartmentStatusMutationVariables = Exact<{
  id: string | number;
  status: DepartmentStatus;
}>;


export type SetDepartmentStatusMutation = { change: { occurredAt: string, previousStatus: DepartmentStatus | null, record: { id: string, publicId: string, code: string, status: DepartmentStatus, updatedAt: string, amount: string, tags: Array<string> } } };

export type WatchDepartmentSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type WatchDepartmentSubscription = { watchDepartment: { occurredAt: string, record: { id: string, publicId: string, code: string, status: DepartmentStatus, updatedAt: string, amount: string, tags: Array<string> } } };

export type BrowseEmployeeQueryVariables = Exact<{
  filter?: EmployeeFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseEmployeeQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: EmployeeStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'Employee', id: string, publicId: string, code: string, status: EmployeeStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'EmployeeNote', body: string, subject: { id: string } }
  > };

export type SetEmployeeStatusMutationVariables = Exact<{
  id: string | number;
  status: EmployeeStatus;
}>;


export type SetEmployeeStatusMutation = { change: { occurredAt: string, previousStatus: EmployeeStatus | null, record: { id: string, publicId: string, code: string, status: EmployeeStatus, updatedAt: string, amount: string, tags: Array<string> } } };

export type WatchEmployeeSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type WatchEmployeeSubscription = { watchEmployee: { occurredAt: string, record: { id: string, publicId: string, code: string, status: EmployeeStatus, updatedAt: string, amount: string, tags: Array<string> } } };

export type BrowseContractorQueryVariables = Exact<{
  filter?: ContractorFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseContractorQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: ContractorStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'Contractor', id: string, publicId: string, code: string, status: ContractorStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'ContractorNote', body: string, subject: { id: string } }
  > };

export type SetContractorStatusMutationVariables = Exact<{
  id: string | number;
  status: ContractorStatus;
}>;


export type SetContractorStatusMutation = { change: { occurredAt: string, previousStatus: ContractorStatus | null, record: { id: string, publicId: string, code: string, status: ContractorStatus, updatedAt: string, amount: string, tags: Array<string> } } };

export type WatchContractorSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type WatchContractorSubscription = { watchContractor: { occurredAt: string, record: { id: string, publicId: string, code: string, status: ContractorStatus, updatedAt: string, amount: string, tags: Array<string> } } };

export type BrowseTeamQueryVariables = Exact<{
  filter?: TeamFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseTeamQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: TeamStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'Team', id: string, publicId: string, code: string, status: TeamStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'TeamNote', body: string, subject: { id: string } }
  > };

export type SetTeamStatusMutationVariables = Exact<{
  id: string | number;
  status: TeamStatus;
}>;


export type SetTeamStatusMutation = { change: { occurredAt: string, previousStatus: TeamStatus | null, record: { id: string, publicId: string, code: string, status: TeamStatus, updatedAt: string, amount: string, tags: Array<string> } } };

export type WatchTeamSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type WatchTeamSubscription = { watchTeam: { occurredAt: string, record: { id: string, publicId: string, code: string, status: TeamStatus, updatedAt: string, amount: string, tags: Array<string> } } };

export type BrowseShiftScheduleQueryVariables = Exact<{
  filter?: ShiftScheduleFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseShiftScheduleQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: ShiftScheduleStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'ShiftSchedule', id: string, publicId: string, code: string, status: ShiftScheduleStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'ShiftScheduleNote', body: string, subject: { id: string } }
  > };

export type SetShiftScheduleStatusMutationVariables = Exact<{
  id: string | number;
  status: ShiftScheduleStatus;
}>;


export type SetShiftScheduleStatusMutation = { change: { occurredAt: string, previousStatus: ShiftScheduleStatus | null, record: { id: string, publicId: string, code: string, status: ShiftScheduleStatus, updatedAt: string, amount: string, tags: Array<string> } } };

export type WatchShiftScheduleSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type WatchShiftScheduleSubscription = { watchShiftSchedule: { occurredAt: string, record: { id: string, publicId: string, code: string, status: ShiftScheduleStatus, updatedAt: string, amount: string, tags: Array<string> } } };

export type BrowseTimeEntryQueryVariables = Exact<{
  filter?: TimeEntryFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseTimeEntryQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: TimeEntryStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'TimeEntry', id: string, publicId: string, code: string, status: TimeEntryStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'TimeEntryNote', body: string, subject: { id: string } }
  > };

export type SetTimeEntryStatusMutationVariables = Exact<{
  id: string | number;
  status: TimeEntryStatus;
}>;


export type SetTimeEntryStatusMutation = { change: { occurredAt: string, previousStatus: TimeEntryStatus | null, record: { id: string, publicId: string, code: string, status: TimeEntryStatus, updatedAt: string, amount: string, tags: Array<string> } } };

export type WatchTimeEntrySubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type WatchTimeEntrySubscription = { watchTimeEntry: { occurredAt: string, record: { id: string, publicId: string, code: string, status: TimeEntryStatus, updatedAt: string, amount: string, tags: Array<string> } } };

export type BrowsePayrollRunQueryVariables = Exact<{
  filter?: PayrollRunFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowsePayrollRunQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: PayrollRunStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'PayrollRun', id: string, publicId: string, code: string, status: PayrollRunStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'PayrollRunNote', body: string, subject: { id: string } }
  > };

export type SetPayrollRunStatusMutationVariables = Exact<{
  id: string | number;
  status: PayrollRunStatus;
}>;


export type SetPayrollRunStatusMutation = { change: { occurredAt: string, previousStatus: PayrollRunStatus | null, record: { id: string, publicId: string, code: string, status: PayrollRunStatus, updatedAt: string, amount: string, tags: Array<string> } } };

export type WatchPayrollRunSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type WatchPayrollRunSubscription = { watchPayrollRun: { occurredAt: string, record: { id: string, publicId: string, code: string, status: PayrollRunStatus, updatedAt: string, amount: string, tags: Array<string> } } };

export type BrowsePayStubQueryVariables = Exact<{
  filter?: PayStubFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowsePayStubQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: PayStubStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'PayStub', id: string, publicId: string, code: string, status: PayStubStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'PayStubNote', body: string, subject: { id: string } }
  > };

export type SetPayStubStatusMutationVariables = Exact<{
  id: string | number;
  status: PayStubStatus;
}>;


export type SetPayStubStatusMutation = { change: { occurredAt: string, previousStatus: PayStubStatus | null, record: { id: string, publicId: string, code: string, status: PayStubStatus, updatedAt: string, amount: string, tags: Array<string> } } };

export type WatchPayStubSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type WatchPayStubSubscription = { watchPayStub: { occurredAt: string, record: { id: string, publicId: string, code: string, status: PayStubStatus, updatedAt: string, amount: string, tags: Array<string> } } };

export type BrowseBenefitPlanQueryVariables = Exact<{
  filter?: BenefitPlanFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseBenefitPlanQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: BenefitPlanStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'BenefitPlan', id: string, publicId: string, code: string, status: BenefitPlanStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'BenefitPlanNote', body: string, subject: { id: string } }
  > };

export type SetBenefitPlanStatusMutationVariables = Exact<{
  id: string | number;
  status: BenefitPlanStatus;
}>;


export type SetBenefitPlanStatusMutation = { change: { occurredAt: string, previousStatus: BenefitPlanStatus | null, record: { id: string, publicId: string, code: string, status: BenefitPlanStatus, updatedAt: string, amount: string, tags: Array<string> } } };

export type WatchBenefitPlanSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type WatchBenefitPlanSubscription = { watchBenefitPlan: { occurredAt: string, record: { id: string, publicId: string, code: string, status: BenefitPlanStatus, updatedAt: string, amount: string, tags: Array<string> } } };

export type BrowseExpenseClaimQueryVariables = Exact<{
  filter?: ExpenseClaimFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseExpenseClaimQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: ExpenseClaimStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'ExpenseClaim', id: string, publicId: string, code: string, status: ExpenseClaimStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'ExpenseClaimNote', body: string, subject: { id: string } }
  > };

export type SetExpenseClaimStatusMutationVariables = Exact<{
  id: string | number;
  status: ExpenseClaimStatus;
}>;


export type SetExpenseClaimStatusMutation = { change: { occurredAt: string, previousStatus: ExpenseClaimStatus | null, record: { id: string, publicId: string, code: string, status: ExpenseClaimStatus, updatedAt: string, amount: string, tags: Array<string> } } };

export type WatchExpenseClaimSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type WatchExpenseClaimSubscription = { watchExpenseClaim: { occurredAt: string, record: { id: string, publicId: string, code: string, status: ExpenseClaimStatus, updatedAt: string, amount: string, tags: Array<string> } } };

export type BrowseExpensePolicyQueryVariables = Exact<{
  filter?: ExpensePolicyFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseExpensePolicyQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: ExpensePolicyStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'ExpensePolicy', id: string, publicId: string, code: string, status: ExpensePolicyStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'ExpensePolicyNote', body: string, subject: { id: string } }
  > };

export type SetExpensePolicyStatusMutationVariables = Exact<{
  id: string | number;
  status: ExpensePolicyStatus;
}>;


export type SetExpensePolicyStatusMutation = { change: { occurredAt: string, previousStatus: ExpensePolicyStatus | null, record: { id: string, publicId: string, code: string, status: ExpensePolicyStatus, updatedAt: string, amount: string, tags: Array<string> } } };

export type WatchExpensePolicySubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type WatchExpensePolicySubscription = { watchExpensePolicy: { occurredAt: string, record: { id: string, publicId: string, code: string, status: ExpensePolicyStatus, updatedAt: string, amount: string, tags: Array<string> } } };

export type BrowseTravelRequestQueryVariables = Exact<{
  filter?: TravelRequestFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseTravelRequestQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: TravelRequestStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'TravelRequest', id: string, publicId: string, code: string, status: TravelRequestStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'TravelRequestNote', body: string, subject: { id: string } }
  > };

export type SetTravelRequestStatusMutationVariables = Exact<{
  id: string | number;
  status: TravelRequestStatus;
}>;


export type SetTravelRequestStatusMutation = { change: { occurredAt: string, previousStatus: TravelRequestStatus | null, record: { id: string, publicId: string, code: string, status: TravelRequestStatus, updatedAt: string, amount: string, tags: Array<string> } } };

export type WatchTravelRequestSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type WatchTravelRequestSubscription = { watchTravelRequest: { occurredAt: string, record: { id: string, publicId: string, code: string, status: TravelRequestStatus, updatedAt: string, amount: string, tags: Array<string> } } };

export type BrowseApprovalChainQueryVariables = Exact<{
  filter?: ApprovalChainFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseApprovalChainQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: ApprovalChainStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'ApprovalChain', id: string, publicId: string, code: string, status: ApprovalChainStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'ApprovalChainNote', body: string, subject: { id: string } }
  > };

export type SetApprovalChainStatusMutationVariables = Exact<{
  id: string | number;
  status: ApprovalChainStatus;
}>;


export type SetApprovalChainStatusMutation = { change: { occurredAt: string, previousStatus: ApprovalChainStatus | null, record: { id: string, publicId: string, code: string, status: ApprovalChainStatus, updatedAt: string, amount: string, tags: Array<string> } } };

export type WatchApprovalChainSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type WatchApprovalChainSubscription = { watchApprovalChain: { occurredAt: string, record: { id: string, publicId: string, code: string, status: ApprovalChainStatus, updatedAt: string, amount: string, tags: Array<string> } } };

export type BrowseLedgerAccountQueryVariables = Exact<{
  filter?: LedgerAccountFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseLedgerAccountQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: LedgerAccountStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'LedgerAccount', id: string, publicId: string, code: string, status: LedgerAccountStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'LedgerAccountNote', body: string, subject: { id: string } }
  > };

export type SetLedgerAccountStatusMutationVariables = Exact<{
  id: string | number;
  status: LedgerAccountStatus;
}>;


export type SetLedgerAccountStatusMutation = { change: { occurredAt: string, previousStatus: LedgerAccountStatus | null, record: { id: string, publicId: string, code: string, status: LedgerAccountStatus, updatedAt: string, amount: string, tags: Array<string> } } };

export type WatchLedgerAccountSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type WatchLedgerAccountSubscription = { watchLedgerAccount: { occurredAt: string, record: { id: string, publicId: string, code: string, status: LedgerAccountStatus, updatedAt: string, amount: string, tags: Array<string> } } };

export type BrowseJournalEntryQueryVariables = Exact<{
  filter?: JournalEntryFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseJournalEntryQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: JournalEntryStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'JournalEntry', id: string, publicId: string, code: string, status: JournalEntryStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'JournalEntryNote', body: string, subject: { id: string } }
  > };

export type SetJournalEntryStatusMutationVariables = Exact<{
  id: string | number;
  status: JournalEntryStatus;
}>;


export type SetJournalEntryStatusMutation = { change: { occurredAt: string, previousStatus: JournalEntryStatus | null, record: { id: string, publicId: string, code: string, status: JournalEntryStatus, updatedAt: string, amount: string, tags: Array<string> } } };

export type WatchJournalEntrySubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type WatchJournalEntrySubscription = { watchJournalEntry: { occurredAt: string, record: { id: string, publicId: string, code: string, status: JournalEntryStatus, updatedAt: string, amount: string, tags: Array<string> } } };

export type BrowseJournalLineQueryVariables = Exact<{
  filter?: JournalLineFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseJournalLineQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: JournalLineStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'JournalLine', id: string, publicId: string, code: string, status: JournalLineStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'JournalLineNote', body: string, subject: { id: string } }
  > };

export type SetJournalLineStatusMutationVariables = Exact<{
  id: string | number;
  status: JournalLineStatus;
}>;


export type SetJournalLineStatusMutation = { change: { occurredAt: string, previousStatus: JournalLineStatus | null, record: { id: string, publicId: string, code: string, status: JournalLineStatus, updatedAt: string, amount: string, tags: Array<string> } } };

export type WatchJournalLineSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type WatchJournalLineSubscription = { watchJournalLine: { occurredAt: string, record: { id: string, publicId: string, code: string, status: JournalLineStatus, updatedAt: string, amount: string, tags: Array<string> } } };

export type BrowseFiscalPeriodQueryVariables = Exact<{
  filter?: FiscalPeriodFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseFiscalPeriodQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: FiscalPeriodStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'FiscalPeriod', id: string, publicId: string, code: string, status: FiscalPeriodStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'FiscalPeriodNote', body: string, subject: { id: string } }
  > };

export type SetFiscalPeriodStatusMutationVariables = Exact<{
  id: string | number;
  status: FiscalPeriodStatus;
}>;


export type SetFiscalPeriodStatusMutation = { change: { occurredAt: string, previousStatus: FiscalPeriodStatus | null, record: { id: string, publicId: string, code: string, status: FiscalPeriodStatus, updatedAt: string, amount: string, tags: Array<string> } } };

export type WatchFiscalPeriodSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type WatchFiscalPeriodSubscription = { watchFiscalPeriod: { occurredAt: string, record: { id: string, publicId: string, code: string, status: FiscalPeriodStatus, updatedAt: string, amount: string, tags: Array<string> } } };

export type BrowseTrialBalanceQueryVariables = Exact<{
  filter?: TrialBalanceFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseTrialBalanceQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: TrialBalanceStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'TrialBalance', id: string, publicId: string, code: string, status: TrialBalanceStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'TrialBalanceNote', body: string, subject: { id: string } }
  > };

export type SetTrialBalanceStatusMutationVariables = Exact<{
  id: string | number;
  status: TrialBalanceStatus;
}>;


export type SetTrialBalanceStatusMutation = { change: { occurredAt: string, previousStatus: TrialBalanceStatus | null, record: { id: string, publicId: string, code: string, status: TrialBalanceStatus, updatedAt: string, amount: string, tags: Array<string> } } };

export type WatchTrialBalanceSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type WatchTrialBalanceSubscription = { watchTrialBalance: { occurredAt: string, record: { id: string, publicId: string, code: string, status: TrialBalanceStatus, updatedAt: string, amount: string, tags: Array<string> } } };

export type BrowseBudgetPlanQueryVariables = Exact<{
  filter?: BudgetPlanFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseBudgetPlanQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: BudgetPlanStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'BudgetPlan', id: string, publicId: string, code: string, status: BudgetPlanStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'BudgetPlanNote', body: string, subject: { id: string } }
  > };

export type SetBudgetPlanStatusMutationVariables = Exact<{
  id: string | number;
  status: BudgetPlanStatus;
}>;


export type SetBudgetPlanStatusMutation = { change: { occurredAt: string, previousStatus: BudgetPlanStatus | null, record: { id: string, publicId: string, code: string, status: BudgetPlanStatus, updatedAt: string, amount: string, tags: Array<string> } } };

export type WatchBudgetPlanSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type WatchBudgetPlanSubscription = { watchBudgetPlan: { occurredAt: string, record: { id: string, publicId: string, code: string, status: BudgetPlanStatus, updatedAt: string, amount: string, tags: Array<string> } } };

export type BrowseBudgetAllocationQueryVariables = Exact<{
  filter?: BudgetAllocationFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseBudgetAllocationQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: BudgetAllocationStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'BudgetAllocation', id: string, publicId: string, code: string, status: BudgetAllocationStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'BudgetAllocationNote', body: string, subject: { id: string } }
  > };

export type SetBudgetAllocationStatusMutationVariables = Exact<{
  id: string | number;
  status: BudgetAllocationStatus;
}>;


export type SetBudgetAllocationStatusMutation = { change: { occurredAt: string, previousStatus: BudgetAllocationStatus | null, record: { id: string, publicId: string, code: string, status: BudgetAllocationStatus, updatedAt: string, amount: string, tags: Array<string> } } };

export type WatchBudgetAllocationSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type WatchBudgetAllocationSubscription = { watchBudgetAllocation: { occurredAt: string, record: { id: string, publicId: string, code: string, status: BudgetAllocationStatus, updatedAt: string, amount: string, tags: Array<string> } } };

export type BrowseForecastModelQueryVariables = Exact<{
  filter?: ForecastModelFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseForecastModelQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: ForecastModelStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'ForecastModel', id: string, publicId: string, code: string, status: ForecastModelStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'ForecastModelNote', body: string, subject: { id: string } }
  > };

export type BrowseCashFlowItemQueryVariables = Exact<{
  filter?: CashFlowItemFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseCashFlowItemQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: CashFlowItemStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'CashFlowItem', id: string, publicId: string, code: string, status: CashFlowItemStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'CashFlowItemNote', body: string, subject: { id: string } }
  > };

export type BrowseBankAccountQueryVariables = Exact<{
  filter?: BankAccountFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseBankAccountQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: BankAccountStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'BankAccount', id: string, publicId: string, code: string, status: BankAccountStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'BankAccountNote', body: string, subject: { id: string } }
  > };

export type BrowseBankStatementQueryVariables = Exact<{
  filter?: BankStatementFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseBankStatementQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: BankStatementStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'BankStatement', id: string, publicId: string, code: string, status: BankStatementStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'BankStatementNote', body: string, subject: { id: string } }
  > };

export type BrowseReconciliationQueryVariables = Exact<{
  filter?: ReconciliationFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseReconciliationQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: ReconciliationStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'Reconciliation', id: string, publicId: string, code: string, status: ReconciliationStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'ReconciliationNote', body: string, subject: { id: string } }
  > };

export type BrowseTaxCodeQueryVariables = Exact<{
  filter?: TaxCodeFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseTaxCodeQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: TaxCodeStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'TaxCode', id: string, publicId: string, code: string, status: TaxCodeStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'TaxCodeNote', body: string, subject: { id: string } }
  > };

export type BrowseTaxReturnQueryVariables = Exact<{
  filter?: TaxReturnFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseTaxReturnQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: TaxReturnStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'TaxReturn', id: string, publicId: string, code: string, status: TaxReturnStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'TaxReturnNote', body: string, subject: { id: string } }
  > };

export type BrowseCurrencyRateQueryVariables = Exact<{
  filter?: CurrencyRateFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseCurrencyRateQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: CurrencyRateStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'CurrencyRate', id: string, publicId: string, code: string, status: CurrencyRateStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'CurrencyRateNote', body: string, subject: { id: string } }
  > };

export type BrowseFixedAssetQueryVariables = Exact<{
  filter?: FixedAssetFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseFixedAssetQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: FixedAssetStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'FixedAsset', id: string, publicId: string, code: string, status: FixedAssetStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'FixedAssetNote', body: string, subject: { id: string } }
  > };

export type BrowseDepreciationRuleQueryVariables = Exact<{
  filter?: DepreciationRuleFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseDepreciationRuleQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: DepreciationRuleStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'DepreciationRule', id: string, publicId: string, code: string, status: DepreciationRuleStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'DepreciationRuleNote', body: string, subject: { id: string } }
  > };

export type BrowseAuditTrailQueryVariables = Exact<{
  filter?: AuditTrailFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseAuditTrailQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: AuditTrailStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'AuditTrail', id: string, publicId: string, code: string, status: AuditTrailStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'AuditTrailNote', body: string, subject: { id: string } }
  > };

export type BrowseCustomerAccountQueryVariables = Exact<{
  filter?: CustomerAccountFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseCustomerAccountQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: CustomerAccountStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'CustomerAccount', id: string, publicId: string, code: string, status: CustomerAccountStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'CustomerAccountNote', body: string, subject: { id: string } }
  > };

export type BrowseCustomerContactQueryVariables = Exact<{
  filter?: CustomerContactFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseCustomerContactQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: CustomerContactStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'CustomerContact', id: string, publicId: string, code: string, status: CustomerContactStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'CustomerContactNote', body: string, subject: { id: string } }
  > };

export type BrowseCustomerAddressQueryVariables = Exact<{
  filter?: CustomerAddressFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseCustomerAddressQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: CustomerAddressStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'CustomerAddress', id: string, publicId: string, code: string, status: CustomerAddressStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'CustomerAddressNote', body: string, subject: { id: string } }
  > };

export type BrowseCreditLimitQueryVariables = Exact<{
  filter?: CreditLimitFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseCreditLimitQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: CreditLimitStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'CreditLimit', id: string, publicId: string, code: string, status: CreditLimitStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'CreditLimitNote', body: string, subject: { id: string } }
  > };

export type BrowsePriceListQueryVariables = Exact<{
  filter?: PriceListFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowsePriceListQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: PriceListStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'PriceList', id: string, publicId: string, code: string, status: PriceListStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'PriceListNote', body: string, subject: { id: string } }
  > };

export type BrowseDiscountRuleQueryVariables = Exact<{
  filter?: DiscountRuleFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseDiscountRuleQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: DiscountRuleStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'DiscountRule', id: string, publicId: string, code: string, status: DiscountRuleStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'DiscountRuleNote', body: string, subject: { id: string } }
  > };

export type BrowseQuoteQueryVariables = Exact<{
  filter?: QuoteFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseQuoteQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: QuoteStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'Quote', id: string, publicId: string, code: string, status: QuoteStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'QuoteNote', body: string, subject: { id: string } }
  > };

export type BrowseQuoteLineQueryVariables = Exact<{
  filter?: QuoteLineFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseQuoteLineQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: QuoteLineStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'QuoteLine', id: string, publicId: string, code: string, status: QuoteLineStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'QuoteLineNote', body: string, subject: { id: string } }
  > };

export type BrowseSalesOrderQueryVariables = Exact<{
  filter?: SalesOrderFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseSalesOrderQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: SalesOrderStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'SalesOrder', id: string, publicId: string, code: string, status: SalesOrderStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'SalesOrderNote', body: string, subject: { id: string } }
  > };

export type BrowseSalesOrderLineQueryVariables = Exact<{
  filter?: SalesOrderLineFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseSalesOrderLineQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: SalesOrderLineStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'SalesOrderLine', id: string, publicId: string, code: string, status: SalesOrderLineStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'SalesOrderLineNote', body: string, subject: { id: string } }
  > };

export type BrowseSalesReturnQueryVariables = Exact<{
  filter?: SalesReturnFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseSalesReturnQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: SalesReturnStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'SalesReturn', id: string, publicId: string, code: string, status: SalesReturnStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'SalesReturnNote', body: string, subject: { id: string } }
  > };

export type BrowseCreditMemoQueryVariables = Exact<{
  filter?: CreditMemoFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseCreditMemoQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: CreditMemoStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'CreditMemo', id: string, publicId: string, code: string, status: CreditMemoStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'CreditMemoNote', body: string, subject: { id: string } }
  > };

export type BrowseBillingScheduleQueryVariables = Exact<{
  filter?: BillingScheduleFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseBillingScheduleQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: BillingScheduleStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'BillingSchedule', id: string, publicId: string, code: string, status: BillingScheduleStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'BillingScheduleNote', body: string, subject: { id: string } }
  > };

export type BrowseInvoiceQueryVariables = Exact<{
  filter?: InvoiceFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseInvoiceQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: InvoiceStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'Invoice', id: string, publicId: string, code: string, status: InvoiceStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'InvoiceNote', body: string, subject: { id: string } }
  > };

export type BrowseInvoiceLineQueryVariables = Exact<{
  filter?: InvoiceLineFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseInvoiceLineQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: InvoiceLineStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'InvoiceLine', id: string, publicId: string, code: string, status: InvoiceLineStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'InvoiceLineNote', body: string, subject: { id: string } }
  > };

export type BrowsePaymentReceiptQueryVariables = Exact<{
  filter?: PaymentReceiptFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowsePaymentReceiptQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: PaymentReceiptStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'PaymentReceipt', id: string, publicId: string, code: string, status: PaymentReceiptStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'PaymentReceiptNote', body: string, subject: { id: string } }
  > };

export type BrowsePaymentAllocationQueryVariables = Exact<{
  filter?: PaymentAllocationFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowsePaymentAllocationQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: PaymentAllocationStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'PaymentAllocation', id: string, publicId: string, code: string, status: PaymentAllocationStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'PaymentAllocationNote', body: string, subject: { id: string } }
  > };

export type BrowseDunningNoticeQueryVariables = Exact<{
  filter?: DunningNoticeFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseDunningNoticeQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: DunningNoticeStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'DunningNotice', id: string, publicId: string, code: string, status: DunningNoticeStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'DunningNoticeNote', body: string, subject: { id: string } }
  > };

export type BrowseSubscriptionPlanQueryVariables = Exact<{
  filter?: SubscriptionPlanFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseSubscriptionPlanQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: SubscriptionPlanStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'SubscriptionPlan', id: string, publicId: string, code: string, status: SubscriptionPlanStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'SubscriptionPlanNote', body: string, subject: { id: string } }
  > };

export type BrowseSubscriptionContractQueryVariables = Exact<{
  filter?: SubscriptionContractFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseSubscriptionContractQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: SubscriptionContractStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'SubscriptionContract', id: string, publicId: string, code: string, status: SubscriptionContractStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'SubscriptionContractNote', body: string, subject: { id: string } }
  > };

export type BrowseUsageRecordQueryVariables = Exact<{
  filter?: UsageRecordFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseUsageRecordQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: UsageRecordStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'UsageRecord', id: string, publicId: string, code: string, status: UsageRecordStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'UsageRecordNote', body: string, subject: { id: string } }
  > };

export type BrowseRenewalNoticeQueryVariables = Exact<{
  filter?: RenewalNoticeFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseRenewalNoticeQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: RenewalNoticeStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'RenewalNotice', id: string, publicId: string, code: string, status: RenewalNoticeStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'RenewalNoticeNote', body: string, subject: { id: string } }
  > };

export type BrowseCommissionRuleQueryVariables = Exact<{
  filter?: CommissionRuleFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseCommissionRuleQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: CommissionRuleStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'CommissionRule', id: string, publicId: string, code: string, status: CommissionRuleStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'CommissionRuleNote', body: string, subject: { id: string } }
  > };

export type BrowseSalesTerritoryQueryVariables = Exact<{
  filter?: SalesTerritoryFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseSalesTerritoryQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: SalesTerritoryStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'SalesTerritory', id: string, publicId: string, code: string, status: SalesTerritoryStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'SalesTerritoryNote', body: string, subject: { id: string } }
  > };

export type BrowseVendorQueryVariables = Exact<{
  filter?: VendorFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseVendorQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: VendorStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'Vendor', id: string, publicId: string, code: string, status: VendorStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'VendorNote', body: string, subject: { id: string } }
  > };

export type BrowseVendorContactQueryVariables = Exact<{
  filter?: VendorContactFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseVendorContactQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: VendorContactStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'VendorContact', id: string, publicId: string, code: string, status: VendorContactStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'VendorContactNote', body: string, subject: { id: string } }
  > };

export type BrowseVendorRatingQueryVariables = Exact<{
  filter?: VendorRatingFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseVendorRatingQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: VendorRatingStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'VendorRating', id: string, publicId: string, code: string, status: VendorRatingStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'VendorRatingNote', body: string, subject: { id: string } }
  > };

export type BrowsePurchaseRequisitionQueryVariables = Exact<{
  filter?: PurchaseRequisitionFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowsePurchaseRequisitionQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: PurchaseRequisitionStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'PurchaseRequisition', id: string, publicId: string, code: string, status: PurchaseRequisitionStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'PurchaseRequisitionNote', body: string, subject: { id: string } }
  > };

export type BrowseRequestForQuoteQueryVariables = Exact<{
  filter?: RequestForQuoteFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseRequestForQuoteQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: RequestForQuoteStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'RequestForQuote', id: string, publicId: string, code: string, status: RequestForQuoteStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'RequestForQuoteNote', body: string, subject: { id: string } }
  > };

export type BrowseVendorBidQueryVariables = Exact<{
  filter?: VendorBidFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseVendorBidQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: VendorBidStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'VendorBid', id: string, publicId: string, code: string, status: VendorBidStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'VendorBidNote', body: string, subject: { id: string } }
  > };

export type BrowsePurchaseOrderQueryVariables = Exact<{
  filter?: PurchaseOrderFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowsePurchaseOrderQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: PurchaseOrderStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'PurchaseOrder', id: string, publicId: string, code: string, status: PurchaseOrderStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'PurchaseOrderNote', body: string, subject: { id: string } }
  > };

export type BrowsePurchaseOrderLineQueryVariables = Exact<{
  filter?: PurchaseOrderLineFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowsePurchaseOrderLineQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: PurchaseOrderLineStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'PurchaseOrderLine', id: string, publicId: string, code: string, status: PurchaseOrderLineStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'PurchaseOrderLineNote', body: string, subject: { id: string } }
  > };

export type BrowseGoodsReceiptQueryVariables = Exact<{
  filter?: GoodsReceiptFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseGoodsReceiptQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: GoodsReceiptStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'GoodsReceipt', id: string, publicId: string, code: string, status: GoodsReceiptStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'GoodsReceiptNote', body: string, subject: { id: string } }
  > };

export type BrowseVendorBillQueryVariables = Exact<{
  filter?: VendorBillFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseVendorBillQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: VendorBillStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'VendorBill', id: string, publicId: string, code: string, status: VendorBillStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'VendorBillNote', body: string, subject: { id: string } }
  > };

export type BrowseVendorPaymentQueryVariables = Exact<{
  filter?: VendorPaymentFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseVendorPaymentQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: VendorPaymentStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'VendorPayment', id: string, publicId: string, code: string, status: VendorPaymentStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'VendorPaymentNote', body: string, subject: { id: string } }
  > };

export type BrowseDebitMemoQueryVariables = Exact<{
  filter?: DebitMemoFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseDebitMemoQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: DebitMemoStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'DebitMemo', id: string, publicId: string, code: string, status: DebitMemoStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'DebitMemoNote', body: string, subject: { id: string } }
  > };

export type BrowseItemMasterQueryVariables = Exact<{
  filter?: ItemMasterFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseItemMasterQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: ItemMasterStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'ItemMaster', id: string, publicId: string, code: string, status: ItemMasterStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'ItemMasterNote', body: string, subject: { id: string } }
  > };

export type BrowseItemVariantQueryVariables = Exact<{
  filter?: ItemVariantFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseItemVariantQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: ItemVariantStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'ItemVariant', id: string, publicId: string, code: string, status: ItemVariantStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'ItemVariantNote', body: string, subject: { id: string } }
  > };

export type BrowseItemCategoryQueryVariables = Exact<{
  filter?: ItemCategoryFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseItemCategoryQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: ItemCategoryStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'ItemCategory', id: string, publicId: string, code: string, status: ItemCategoryStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'ItemCategoryNote', body: string, subject: { id: string } }
  > };

export type BrowseItemAttributeQueryVariables = Exact<{
  filter?: ItemAttributeFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseItemAttributeQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: ItemAttributeStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'ItemAttribute', id: string, publicId: string, code: string, status: ItemAttributeStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'ItemAttributeNote', body: string, subject: { id: string } }
  > };

export type BrowseUnitOfMeasureQueryVariables = Exact<{
  filter?: UnitOfMeasureFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseUnitOfMeasureQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: UnitOfMeasureStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'UnitOfMeasure', id: string, publicId: string, code: string, status: UnitOfMeasureStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'UnitOfMeasureNote', body: string, subject: { id: string } }
  > };

export type BrowseBarcodeRecordQueryVariables = Exact<{
  filter?: BarcodeRecordFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseBarcodeRecordQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: BarcodeRecordStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'BarcodeRecord', id: string, publicId: string, code: string, status: BarcodeRecordStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'BarcodeRecordNote', body: string, subject: { id: string } }
  > };

export type BrowseWarehouseQueryVariables = Exact<{
  filter?: WarehouseFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseWarehouseQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: WarehouseStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'Warehouse', id: string, publicId: string, code: string, status: WarehouseStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'WarehouseNote', body: string, subject: { id: string } }
  > };

export type BrowseWarehouseZoneQueryVariables = Exact<{
  filter?: WarehouseZoneFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseWarehouseZoneQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: WarehouseZoneStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'WarehouseZone', id: string, publicId: string, code: string, status: WarehouseZoneStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'WarehouseZoneNote', body: string, subject: { id: string } }
  > };

export type BrowseStorageBinQueryVariables = Exact<{
  filter?: StorageBinFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseStorageBinQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: StorageBinStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'StorageBin', id: string, publicId: string, code: string, status: StorageBinStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'StorageBinNote', body: string, subject: { id: string } }
  > };

export type BrowseInventoryBalanceQueryVariables = Exact<{
  filter?: InventoryBalanceFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseInventoryBalanceQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: InventoryBalanceStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'InventoryBalance', id: string, publicId: string, code: string, status: InventoryBalanceStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'InventoryBalanceNote', body: string, subject: { id: string } }
  > };

export type BrowseStockMovementQueryVariables = Exact<{
  filter?: StockMovementFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseStockMovementQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: StockMovementStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'StockMovement', id: string, publicId: string, code: string, status: StockMovementStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'StockMovementNote', body: string, subject: { id: string } }
  > };

export type BrowseStockReservationQueryVariables = Exact<{
  filter?: StockReservationFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseStockReservationQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: StockReservationStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'StockReservation', id: string, publicId: string, code: string, status: StockReservationStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'StockReservationNote', body: string, subject: { id: string } }
  > };

export type BrowseCycleCountQueryVariables = Exact<{
  filter?: CycleCountFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseCycleCountQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: CycleCountStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'CycleCount', id: string, publicId: string, code: string, status: CycleCountStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'CycleCountNote', body: string, subject: { id: string } }
  > };

export type BrowseStockAdjustmentQueryVariables = Exact<{
  filter?: StockAdjustmentFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseStockAdjustmentQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: StockAdjustmentStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'StockAdjustment', id: string, publicId: string, code: string, status: StockAdjustmentStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'StockAdjustmentNote', body: string, subject: { id: string } }
  > };

export type BrowseLotBatchQueryVariables = Exact<{
  filter?: LotBatchFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseLotBatchQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: LotBatchStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'LotBatch', id: string, publicId: string, code: string, status: LotBatchStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'LotBatchNote', body: string, subject: { id: string } }
  > };

export type BrowseSerialNumberQueryVariables = Exact<{
  filter?: SerialNumberFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseSerialNumberQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: SerialNumberStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'SerialNumber', id: string, publicId: string, code: string, status: SerialNumberStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'SerialNumberNote', body: string, subject: { id: string } }
  > };

export type BrowseExpiryAlertQueryVariables = Exact<{
  filter?: ExpiryAlertFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseExpiryAlertQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: ExpiryAlertStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'ExpiryAlert', id: string, publicId: string, code: string, status: ExpiryAlertStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'ExpiryAlertNote', body: string, subject: { id: string } }
  > };

export type BrowseReorderPolicyQueryVariables = Exact<{
  filter?: ReorderPolicyFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseReorderPolicyQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: ReorderPolicyStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'ReorderPolicy', id: string, publicId: string, code: string, status: ReorderPolicyStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'ReorderPolicyNote', body: string, subject: { id: string } }
  > };

export type BrowseBillOfMaterialsQueryVariables = Exact<{
  filter?: BillOfMaterialsFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseBillOfMaterialsQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: BillOfMaterialsStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'BillOfMaterials', id: string, publicId: string, code: string, status: BillOfMaterialsStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'BillOfMaterialsNote', body: string, subject: { id: string } }
  > };

export type BrowseBomComponentQueryVariables = Exact<{
  filter?: BomComponentFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseBomComponentQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: BomComponentStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'BomComponent', id: string, publicId: string, code: string, status: BomComponentStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'BomComponentNote', body: string, subject: { id: string } }
  > };

export type BrowseWorkCenterQueryVariables = Exact<{
  filter?: WorkCenterFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseWorkCenterQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: WorkCenterStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'WorkCenter', id: string, publicId: string, code: string, status: WorkCenterStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'WorkCenterNote', body: string, subject: { id: string } }
  > };

export type BrowseMachineAssetQueryVariables = Exact<{
  filter?: MachineAssetFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseMachineAssetQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: MachineAssetStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'MachineAsset', id: string, publicId: string, code: string, status: MachineAssetStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'MachineAssetNote', body: string, subject: { id: string } }
  > };

export type BrowseRoutingStepQueryVariables = Exact<{
  filter?: RoutingStepFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseRoutingStepQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: RoutingStepStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'RoutingStep', id: string, publicId: string, code: string, status: RoutingStepStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'RoutingStepNote', body: string, subject: { id: string } }
  > };

export type BrowseProductionPlanQueryVariables = Exact<{
  filter?: ProductionPlanFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseProductionPlanQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: ProductionPlanStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'ProductionPlan', id: string, publicId: string, code: string, status: ProductionPlanStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'ProductionPlanNote', body: string, subject: { id: string } }
  > };

export type BrowseWorkOrderQueryVariables = Exact<{
  filter?: WorkOrderFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseWorkOrderQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: WorkOrderStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'WorkOrder', id: string, publicId: string, code: string, status: WorkOrderStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'WorkOrderNote', body: string, subject: { id: string } }
  > };

export type BrowseWorkOrderTaskQueryVariables = Exact<{
  filter?: WorkOrderTaskFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseWorkOrderTaskQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: WorkOrderTaskStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'WorkOrderTask', id: string, publicId: string, code: string, status: WorkOrderTaskStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'WorkOrderTaskNote', body: string, subject: { id: string } }
  > };

export type BrowseMaterialIssueQueryVariables = Exact<{
  filter?: MaterialIssueFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseMaterialIssueQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: MaterialIssueStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'MaterialIssue', id: string, publicId: string, code: string, status: MaterialIssueStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'MaterialIssueNote', body: string, subject: { id: string } }
  > };

export type BrowseShopFloorLogQueryVariables = Exact<{
  filter?: ShopFloorLogFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseShopFloorLogQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, status: ShopFloorLogStatus, updatedAt: string, amount: string, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: string }>, related: { id: string, code: string } | null } }> }, hits: Array<
    | { __typename: 'ShopFloorLog', id: string, publicId: string, code: string, status: ShopFloorLogStatus, updatedAt: string, amount: string, tags: Array<string> }
    | { __typename: 'ShopFloorLogNote', body: string, subject: { id: string } }
  > };
