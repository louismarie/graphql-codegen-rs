/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type AccessGrantFilter = {
  and?: Array<AccessGrantFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<AccessGrantState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type AccessGrantState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type AccountCodeState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type AccountProfileFilter = {
  and?: Array<AccountProfileFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<AccountProfileState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type AccountProfileState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type AlertIncidentFilter = {
  and?: Array<AlertIncidentFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<AlertIncidentState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type AlertIncidentState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type AlertRuleFilter = {
  and?: Array<AlertRuleFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<AlertRuleState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type AlertRuleState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type AmortizationEntryState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type AnnouncementPostFilter = {
  and?: Array<AnnouncementPostFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<AnnouncementPostState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type AnnouncementPostState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type AnomalySignalFilter = {
  and?: Array<AnomalySignalFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<AnomalySignalState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type AnomalySignalState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type ApiKeyFilter = {
  and?: Array<ApiKeyFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<ApiKeyState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type ApiKeyState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type ApprovalRequestFilter = {
  and?: Array<ApprovalRequestFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<ApprovalRequestState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type ApprovalRequestState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type ArticleRevisionFilter = {
  and?: Array<ArticleRevisionFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<ArticleRevisionState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type ArticleRevisionState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type ArtifactBuildFilter = {
  and?: Array<ArtifactBuildFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<ArtifactBuildState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type ArtifactBuildState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type AssetRegisterState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type AuditEventFilter = {
  and?: Array<AuditEventFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<AuditEventState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type AuditEventState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type BackupArchiveFilter = {
  and?: Array<BackupArchiveFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<BackupArchiveState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type BackupArchiveState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type BadgeSwipeState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type BankFeedState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type BenefitEnrollmentState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type BillingAccountFilter = {
  and?: Array<BillingAccountFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<BillingAccountState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type BillingAccountState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type BinLocationState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type BoardColumnFilter = {
  and?: Array<BoardColumnFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<BoardColumnState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type BoardColumnState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type BranchRuleFilter = {
  and?: Array<BranchRuleFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<BranchRuleState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type BranchRuleState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type BudgetLineState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type BuildPipelineFilter = {
  and?: Array<BuildPipelineFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<BuildPipelineState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type BuildPipelineState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type CacheClusterFilter = {
  and?: Array<CacheClusterFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<CacheClusterState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type CacheClusterState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type CacheKeyFilter = {
  and?: Array<CacheKeyFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<CacheKeyState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type CacheKeyState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type CalibrationRecordState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type CanaryMetricFilter = {
  and?: Array<CanaryMetricFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<CanaryMetricState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type CanaryMetricState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type CandidateProfileState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type CarrierLabelState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type CaseMessageFilter = {
  and?: Array<CaseMessageFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<CaseMessageState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type CaseMessageState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type CashPositionState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type CatalogAssetFilter = {
  and?: Array<CatalogAssetFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<CatalogAssetState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type CatalogAssetState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type CatalogProductFilter = {
  and?: Array<CatalogProductFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<CatalogProductState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type CatalogProductState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type CertificateFilter = {
  and?: Array<CertificateFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<CertificateState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type CertificateState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type CertificationBadgeState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type ChangelogEntryFilter = {
  and?: Array<ChangelogEntryFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<ChangelogEntryState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type ChangelogEntryState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type ChannelMemberFilter = {
  and?: Array<ChannelMemberFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<ChannelMemberState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type ChannelMemberState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type ChatChannelFilter = {
  and?: Array<ChatChannelFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<ChatChannelState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type ChatChannelState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type CircuitBreakerFilter = {
  and?: Array<CircuitBreakerFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<CircuitBreakerState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type CircuitBreakerState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type ClusterFilter = {
  and?: Array<ClusterFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<ClusterState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type ClusterState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type CodeRepositoryFilter = {
  and?: Array<CodeRepositoryFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<CodeRepositoryState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type CodeRepositoryState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type CommitRecordFilter = {
  and?: Array<CommitRecordFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<CommitRecordState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type CommitRecordState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type CompensationBandState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type ComplianceFilingState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type ComplianceReportFilter = {
  and?: Array<ComplianceReportFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<ComplianceReportState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type ComplianceReportState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type ComputeNodeFilter = {
  and?: Array<ComputeNodeFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<ComputeNodeState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type ComputeNodeState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type ConflictRecordFilter = {
  and?: Array<ConflictRecordFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<ConflictRecordState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type ConflictRecordState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type ContactPersonFilter = {
  and?: Array<ContactPersonFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<ContactPersonState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type ContactPersonState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type ContainerImageFilter = {
  and?: Array<ContainerImageFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<ContainerImageState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type ContainerImageState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type ContractTermFilter = {
  and?: Array<ContractTermFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<ContractTermState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type ContractTermState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type ControlTestState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type CorrectivePlanState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type CostAllocationState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type CouponCodeFilter = {
  and?: Array<CouponCodeFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<CouponCodeState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type CouponCodeState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type CreditNoteFilter = {
  and?: Array<CreditNoteFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<CreditNoteState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type CreditNoteState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type CronScheduleFilter = {
  and?: Array<CronScheduleFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<CronScheduleState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type CronScheduleState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type CustomsManifestState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type DashboardPanelFilter = {
  and?: Array<DashboardPanelFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<DashboardPanelState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type DashboardPanelState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type DataPipelineFilter = {
  and?: Array<DataPipelineFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<DataPipelineState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type DataPipelineState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type DataSourceFilter = {
  and?: Array<DataSourceFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<DataSourceState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type DataSourceState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type DatasetSnapshotFilter = {
  and?: Array<DatasetSnapshotFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<DatasetSnapshotState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type DatasetSnapshotState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type DeadLetterItemFilter = {
  and?: Array<DeadLetterItemFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<DeadLetterItemState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type DeadLetterItemState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type DeductionRuleState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type DefectReportFilter = {
  and?: Array<DefectReportFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<DefectReportState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type DefectReportState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type DependencyAlertFilter = {
  and?: Array<DependencyAlertFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<DependencyAlertState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type DependencyAlertState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type DeploymentPlanFilter = {
  and?: Array<DeploymentPlanFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<DeploymentPlanState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type DeploymentPlanState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type DesignAssetFilter = {
  and?: Array<DesignAssetFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<DesignAssetState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type DesignAssetState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type DeskBookingState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type DirectMessageFilter = {
  and?: Array<DirectMessageFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<DirectMessageState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type DirectMessageState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type DirectoryGroupFilter = {
  and?: Array<DirectoryGroupFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<DirectoryGroupState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type DirectoryGroupState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type DispatchStopState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type DnsRecordFilter = {
  and?: Array<DnsRecordFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<DnsRecordState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type DnsRecordState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type DnsZoneFilter = {
  and?: Array<DnsZoneFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<DnsZoneState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type DnsZoneState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type DocumentFolderFilter = {
  and?: Array<DocumentFolderFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<DocumentFolderState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type DocumentFolderState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type DocumentPageFilter = {
  and?: Array<DocumentPageFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<DocumentPageState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type DocumentPageState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type EmailTemplateFilter = {
  and?: Array<EmailTemplateFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<EmailTemplateState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type EmailTemplateState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type EnvironmentFilter = {
  and?: Array<EnvironmentFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<EnvironmentState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type EnvironmentState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type EquipmentAssetState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type EscalationPolicyFilter = {
  and?: Array<EscalationPolicyFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<EscalationPolicyState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type EscalationPolicyState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type EventStreamFilter = {
  and?: Array<EventStreamFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<EventStreamState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type EventStreamState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type EventSubscriptionFilter = {
  and?: Array<EventSubscriptionFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<EventSubscriptionState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type EventSubscriptionState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type EvidenceFileState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type ExpenseReportState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type ExperimentArmFilter = {
  and?: Array<ExperimentArmFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<ExperimentArmState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type ExperimentArmState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type ExportTaskFilter = {
  and?: Array<ExportTaskFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<ExportTaskState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type ExportTaskState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type FacilityZoneState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type FeatureFlagFilter = {
  and?: Array<FeatureFlagFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<FeatureFlagState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type FeatureFlagState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type FeedbackEntryFilter = {
  and?: Array<FeedbackEntryFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<FeedbackEntryState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type FeedbackEntryState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type FieldMappingFilter = {
  and?: Array<FieldMappingFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<FieldMappingState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type FieldMappingState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type FileAttachmentFilter = {
  and?: Array<FileAttachmentFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<FileAttachmentState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type FileAttachmentState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type FirewallRuleFilter = {
  and?: Array<FirewallRuleFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<FirewallRuleState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type FirewallRuleState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type FiscalQuarterState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type FlagRuleFilter = {
  and?: Array<FlagRuleFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<FlagRuleState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type FlagRuleState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type FleetAssetState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type FloorPlanState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type ForecastScenarioState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type FreightQuoteState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type FuelLogState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type FulfillmentOrderState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type GatewayPeerFilter = {
  and?: Array<GatewayPeerFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<GatewayPeerState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type GatewayPeerState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type GlossaryTermFilter = {
  and?: Array<GlossaryTermFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<GlossaryTermState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type GlossaryTermState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type GoalCheckinState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type GpuAllocationFilter = {
  and?: Array<GpuAllocationFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<GpuAllocationState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type GpuAllocationState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type IdentityProviderFilter = {
  and?: Array<IdentityProviderFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<IdentityProviderState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type IdentityProviderState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type ImportBatchFilter = {
  and?: Array<ImportBatchFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<ImportBatchState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type ImportBatchState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type InboxThreadFilter = {
  and?: Array<InboxThreadFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<InboxThreadState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type InboxThreadState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type IncidentClaimState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type IngressRuleFilter = {
  and?: Array<IngressRuleFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<IngressRuleState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type IngressRuleState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type InspectionLotState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type InsurancePolicyState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type InterviewStageState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type InventoryLotState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type InvoiceCycleFilter = {
  and?: Array<InvoiceCycleFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<InvoiceCycleState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type InvoiceCycleState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type InvoiceItemFilter = {
  and?: Array<InvoiceItemFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<InvoiceItemState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type InvoiceItemState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type JobDefinitionFilter = {
  and?: Array<JobDefinitionFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<JobDefinitionState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type JobDefinitionState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type JobExecutionFilter = {
  and?: Array<JobExecutionFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<JobExecutionState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type JobExecutionState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type JobPositionState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type JournalBatchState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type KnowledgeArticleFilter = {
  and?: Array<KnowledgeArticleFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<KnowledgeArticleState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type KnowledgeArticleState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type LeaveBalanceState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type LedgerBookState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type LegalEntityState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type LicenseKeyFilter = {
  and?: Array<LicenseKeyFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<LicenseKeyState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type LicenseKeyState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type LifecycleRuleFilter = {
  and?: Array<LifecycleRuleFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<LifecycleRuleState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type LifecycleRuleState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type LineageEdgeFilter = {
  and?: Array<LineageEdgeFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<LineageEdgeState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type LineageEdgeState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type LoadBalancerFilter = {
  and?: Array<LoadBalancerFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<LoadBalancerState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type LoadBalancerState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type LogArchiveFilter = {
  and?: Array<LogArchiveFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<LogArchiveState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type LogArchiveState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type MailingAddressFilter = {
  and?: Array<MailingAddressFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<MailingAddressState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type MailingAddressState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type MaintenanceLogState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type MaintenanceWindowFilter = {
  and?: Array<MaintenanceWindowFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<MaintenanceWindowState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type MaintenanceWindowState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type MatchRuleState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type MergeRequestFilter = {
  and?: Array<MergeRequestFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<MergeRequestState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type MergeRequestState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type MetricRollupState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type MetricSeriesFilter = {
  and?: Array<MetricSeriesFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<MetricSeriesState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type MetricSeriesState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type MilestoneGoalFilter = {
  and?: Array<MilestoneGoalFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<MilestoneGoalState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type MilestoneGoalState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type NamespaceFilter = {
  and?: Array<NamespaceFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<NamespaceState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type NamespaceState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type NodePoolFilter = {
  and?: Array<NodePoolFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<NodePoolState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type NodePoolState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type NotificationLogFilter = {
  and?: Array<NotificationLogFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<NotificationLogState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type NotificationLogState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type NotificationRuleFilter = {
  and?: Array<NotificationRuleFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<NotificationRuleState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type NotificationRuleState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type ObjectVersionFilter = {
  and?: Array<ObjectVersionFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<ObjectVersionState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type ObjectVersionState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type OfferLetterState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type OnCallShiftFilter = {
  and?: Array<OnCallShiftFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<OnCallShiftState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type OnCallShiftState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type OnboardingTaskState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type OrgUnitState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type OwnershipTagFilter = {
  and?: Array<OwnershipTagFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<OwnershipTagState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type OwnershipTagState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type PackageVersionFilter = {
  and?: Array<PackageVersionFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<PackageVersionState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type PackageVersionState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type PackingCartonState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type PageCommentFilter = {
  and?: Array<PageCommentFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<PageCommentState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type PageCommentState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type PartitionIndexFilter = {
  and?: Array<PartitionIndexFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<PartitionIndexState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type PartitionIndexState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type PatchSetFilter = {
  and?: Array<PatchSetFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<PatchSetState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type PatchSetState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type PaymentMethodFilter = {
  and?: Array<PaymentMethodFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<PaymentMethodState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type PaymentMethodState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type PayoutTransferFilter = {
  and?: Array<PayoutTransferFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<PayoutTransferState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type PayoutTransferState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type PayrollBatchState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type PerDiemPolicyState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type PerformanceCycleState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type PickListState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type PipelineStageFilter = {
  and?: Array<PipelineStageFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<PipelineStageState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type PipelineStageState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type PlanEntitlementFilter = {
  and?: Array<PlanEntitlementFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<PlanEntitlementState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type PlanEntitlementState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type PolicyFilter = {
  and?: Array<PolicyFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<PolicyState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type PolicyState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type PostingLineState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type PricingPlanFilter = {
  and?: Array<PricingPlanFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<PricingPlanState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type PricingPlanState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type ProductFamilyFilter = {
  and?: Array<ProductFamilyFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<ProductFamilyState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type ProductFamilyState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type PrototypeFrameFilter = {
  and?: Array<PrototypeFrameFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<PrototypeFrameState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type PrototypeFrameState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type PurchaseDraftState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type PushDeviceFilter = {
  and?: Array<PushDeviceFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<PushDeviceState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type PushDeviceState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type QualityCheckFilter = {
  and?: Array<QualityCheckFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<QualityCheckState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type QualityCheckState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type QualityDefectState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type QueuePartitionFilter = {
  and?: Array<QueuePartitionFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<QueuePartitionState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type QueuePartitionState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type QuotaUsageFilter = {
  and?: Array<QuotaUsageFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<QuotaUsageState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type QuotaUsageState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type RateCardFilter = {
  and?: Array<RateCardFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<RateCardState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type RateCardState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type RateLimitBucketFilter = {
  and?: Array<RateLimitBucketFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<RateLimitBucketState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type RateLimitBucketState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type ReactionBadgeFilter = {
  and?: Array<ReactionBadgeFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<ReactionBadgeState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type ReactionBadgeState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type ReceiptScanState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type ReceivingDockState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type RecruitingRoleState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type RefundLedgerState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type RegionFilter = {
  and?: Array<RegionFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<RegionState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type RegionState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type ReleaseChannelFilter = {
  and?: Array<ReleaseChannelFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<ReleaseChannelState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type ReleaseChannelState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type RenewalQuoteFilter = {
  and?: Array<RenewalQuoteFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<RenewalQuoteState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type RenewalQuoteState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type ReplicationLinkFilter = {
  and?: Array<ReplicationLinkFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<ReplicationLinkState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type ReplicationLinkState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type RequirementSpecFilter = {
  and?: Array<RequirementSpecFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<RequirementSpecState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type RequirementSpecState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type RestorePointFilter = {
  and?: Array<RestorePointFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<RestorePointState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type RestorePointState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type RetentionPolicyFilter = {
  and?: Array<RetentionPolicyFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<RetentionPolicyState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type RetentionPolicyState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type ReturnRequestState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type ReviewChecklistFilter = {
  and?: Array<ReviewChecklistFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<ReviewChecklistState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type ReviewChecklistState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type ReviewThreadFilter = {
  and?: Array<ReviewThreadFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<ReviewThreadState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type ReviewThreadState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type RiskAssessmentFilter = {
  and?: Array<RiskAssessmentFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<RiskAssessmentState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type RiskAssessmentState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type RiskMitigationState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type RoadmapItemFilter = {
  and?: Array<RoadmapItemFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<RoadmapItemState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type RoadmapItemState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type RoleBindingFilter = {
  and?: Array<RoleBindingFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<RoleBindingState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type RoleBindingState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type RolloutStageFilter = {
  and?: Array<RolloutStageFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<RolloutStageState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type RolloutStageState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type RouteManifestState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type RunnerAgentFilter = {
  and?: Array<RunnerAgentFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<RunnerAgentState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type RunnerAgentState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type SavedQueryFilter = {
  and?: Array<SavedQueryFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<SavedQueryState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type SavedQueryState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type SchemaRegistryFilter = {
  and?: Array<SchemaRegistryFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<SchemaRegistryState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type SchemaRegistryState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type SeatAllocationFilter = {
  and?: Array<SeatAllocationFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<SeatAllocationState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type SeatAllocationState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type SecretFilter = {
  and?: Array<SecretFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<SecretState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type SecretState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type SensorReadingState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type ServiceAccountFilter = {
  and?: Array<ServiceAccountFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<ServiceAccountState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type ServiceAccountState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type SessionTokenFilter = {
  and?: Array<SessionTokenFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<SessionTokenState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type SessionTokenState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type SlaTargetFilter = {
  and?: Array<SlaTargetFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<SlaTargetState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type SlaTargetState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type SmsDispatchFilter = {
  and?: Array<SmsDispatchFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<SmsDispatchState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type SmsDispatchState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type SnapshotScheduleFilter = {
  and?: Array<SnapshotScheduleFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<SnapshotScheduleState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type SnapshotScheduleState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type SprintCycleFilter = {
  and?: Array<SprintCycleFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<SprintCycleState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type SprintCycleState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type StaffMemberState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type StatusComponentFilter = {
  and?: Array<StatusComponentFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<StatusComponentState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type StatusComponentState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type StatusPageFilter = {
  and?: Array<StatusPageFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<StatusPageState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type StatusPageState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type StockLedgerState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type StorageBucketFilter = {
  and?: Array<StorageBucketFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<StorageBucketState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type StorageBucketState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type SubnetAllocationFilter = {
  and?: Array<SubnetAllocationFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<SubnetAllocationState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type SubnetAllocationState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type SupplierCatalogState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type SupplierProfileState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type SupportCaseFilter = {
  and?: Array<SupportCaseFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<SupportCaseState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type SupportCaseState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type SurveyResponseFilter = {
  and?: Array<SurveyResponseFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<SurveyResponseState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type SurveyResponseState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type SyncConnectorFilter = {
  and?: Array<SyncConnectorFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<SyncConnectorState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type SyncConnectorState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type SyncCursorFilter = {
  and?: Array<SyncCursorFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<SyncCursorState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type SyncCursorState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type TariffScheduleState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type TaskBoardFilter = {
  and?: Array<TaskBoardFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<TaskBoardState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type TaskBoardState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type TaxExemptionFilter = {
  and?: Array<TaxExemptionFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<TaxExemptionState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type TaxExemptionState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type TaxJurisdictionFilter = {
  and?: Array<TaxJurisdictionFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<TaxJurisdictionState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type TaxJurisdictionState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type TelemetrySpanFilter = {
  and?: Array<TelemetrySpanFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<TelemetrySpanState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type TelemetrySpanState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type TenantFilter = {
  and?: Array<TenantFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<TenantState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type TenantState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type TestCaseFilter = {
  and?: Array<TestCaseFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<TestCaseState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type TestCaseState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type TestRunFilter = {
  and?: Array<TestRunFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<TestRunState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type TestRunState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type TestSuiteFilter = {
  and?: Array<TestSuiteFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<TestSuiteState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type TestSuiteState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type TierBracketFilter = {
  and?: Array<TierBracketFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<TierBracketState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type TierBracketState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type TimeSheetState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type TraceSampleFilter = {
  and?: Array<TraceSampleFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<TraceSampleState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type TraceSampleState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type TrackingCheckpointState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type TrafficRouteFilter = {
  and?: Array<TrafficRouteFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<TrafficRouteState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type TrafficRouteState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type TrainingCourseState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type TransformRuleFilter = {
  and?: Array<TransformRuleFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<TransformRuleState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type TransformRuleState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type TreasuryTransferState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type TunnelEndpointFilter = {
  and?: Array<TunnelEndpointFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<TunnelEndpointState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type TunnelEndpointState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type UsageMeterFilter = {
  and?: Array<UsageMeterFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<UsageMeterState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type UsageMeterState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type VariantOptionState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type VendorContractState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type VisitorPassState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type VolumeClaimFilter = {
  and?: Array<VolumeClaimFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<VolumeClaimState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type VolumeClaimState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type VpcNetworkFilter = {
  and?: Array<VpcNetworkFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<VpcNetworkState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type VpcNetworkState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type WarehouseAisleState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type WebhookDeliveryFilter = {
  and?: Array<WebhookDeliveryFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<WebhookDeliveryState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type WebhookDeliveryState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type WebhookEndpointFilter = {
  and?: Array<WebhookEndpointFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<WebhookEndpointState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type WebhookEndpointState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type WorkerPoolFilter = {
  and?: Array<WorkerPoolFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<WorkerPoolState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type WorkerPoolState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type WorkflowGraphFilter = {
  and?: Array<WorkflowGraphFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<WorkflowGraphState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type WorkflowGraphState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type WorkflowRunFilter = {
  and?: Array<WorkflowRunFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<WorkflowRunState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type WorkflowRunState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type WorkflowStepFilter = {
  and?: Array<WorkflowStepFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<WorkflowStepState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type WorkflowStepState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type WorkspaceFilter = {
  and?: Array<WorkspaceFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<WorkspaceState> | null | undefined;
  updatedAfter?: string | null | undefined;
};

export type WorkspaceState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PAUSED';

export type TenantCoreFragment = { id: string, publicId: string, code: string, state: TenantState, updatedAt: string, score: string, labels: Array<string> };

export type WorkspaceCoreFragment = { id: string, publicId: string, code: string, state: WorkspaceState, updatedAt: string, score: string, labels: Array<string> };

export type RegionCoreFragment = { id: string, publicId: string, code: string, state: RegionState, updatedAt: string, score: string, labels: Array<string> };

export type ClusterCoreFragment = { id: string, publicId: string, code: string, state: ClusterState, updatedAt: string, score: string, labels: Array<string> };

export type NamespaceCoreFragment = { id: string, publicId: string, code: string, state: NamespaceState, updatedAt: string, score: string, labels: Array<string> };

export type EnvironmentCoreFragment = { id: string, publicId: string, code: string, state: EnvironmentState, updatedAt: string, score: string, labels: Array<string> };

export type SecretCoreFragment = { id: string, publicId: string, code: string, state: SecretState, updatedAt: string, score: string, labels: Array<string> };

export type CertificateCoreFragment = { id: string, publicId: string, code: string, state: CertificateState, updatedAt: string, score: string, labels: Array<string> };

export type PolicyCoreFragment = { id: string, publicId: string, code: string, state: PolicyState, updatedAt: string, score: string, labels: Array<string> };

export type RoleBindingCoreFragment = { id: string, publicId: string, code: string, state: RoleBindingState, updatedAt: string, score: string, labels: Array<string> };

export type ServiceAccountCoreFragment = { id: string, publicId: string, code: string, state: ServiceAccountState, updatedAt: string, score: string, labels: Array<string> };

export type AuditEventCoreFragment = { id: string, publicId: string, code: string, state: AuditEventState, updatedAt: string, score: string, labels: Array<string> };

export type ComplianceReportCoreFragment = { id: string, publicId: string, code: string, state: ComplianceReportState, updatedAt: string, score: string, labels: Array<string> };

export type RiskAssessmentCoreFragment = { id: string, publicId: string, code: string, state: RiskAssessmentState, updatedAt: string, score: string, labels: Array<string> };

export type AccessGrantCoreFragment = { id: string, publicId: string, code: string, state: AccessGrantState, updatedAt: string, score: string, labels: Array<string> };

export type SessionTokenCoreFragment = { id: string, publicId: string, code: string, state: SessionTokenState, updatedAt: string, score: string, labels: Array<string> };

export type IdentityProviderCoreFragment = { id: string, publicId: string, code: string, state: IdentityProviderState, updatedAt: string, score: string, labels: Array<string> };

export type DirectoryGroupCoreFragment = { id: string, publicId: string, code: string, state: DirectoryGroupState, updatedAt: string, score: string, labels: Array<string> };

export type ApiKeyCoreFragment = { id: string, publicId: string, code: string, state: ApiKeyState, updatedAt: string, score: string, labels: Array<string> };

export type WebhookEndpointCoreFragment = { id: string, publicId: string, code: string, state: WebhookEndpointState, updatedAt: string, score: string, labels: Array<string> };

export type WebhookDeliveryCoreFragment = { id: string, publicId: string, code: string, state: WebhookDeliveryState, updatedAt: string, score: string, labels: Array<string> };

export type EventStreamCoreFragment = { id: string, publicId: string, code: string, state: EventStreamState, updatedAt: string, score: string, labels: Array<string> };

export type EventSubscriptionCoreFragment = { id: string, publicId: string, code: string, state: EventSubscriptionState, updatedAt: string, score: string, labels: Array<string> };

export type DeadLetterItemCoreFragment = { id: string, publicId: string, code: string, state: DeadLetterItemState, updatedAt: string, score: string, labels: Array<string> };

export type QueuePartitionCoreFragment = { id: string, publicId: string, code: string, state: QueuePartitionState, updatedAt: string, score: string, labels: Array<string> };

export type WorkerPoolCoreFragment = { id: string, publicId: string, code: string, state: WorkerPoolState, updatedAt: string, score: string, labels: Array<string> };

export type JobDefinitionCoreFragment = { id: string, publicId: string, code: string, state: JobDefinitionState, updatedAt: string, score: string, labels: Array<string> };

export type JobExecutionCoreFragment = { id: string, publicId: string, code: string, state: JobExecutionState, updatedAt: string, score: string, labels: Array<string> };

export type CronScheduleCoreFragment = { id: string, publicId: string, code: string, state: CronScheduleState, updatedAt: string, score: string, labels: Array<string> };

export type WorkflowGraphCoreFragment = { id: string, publicId: string, code: string, state: WorkflowGraphState, updatedAt: string, score: string, labels: Array<string> };

export type WorkflowStepCoreFragment = { id: string, publicId: string, code: string, state: WorkflowStepState, updatedAt: string, score: string, labels: Array<string> };

export type WorkflowRunCoreFragment = { id: string, publicId: string, code: string, state: WorkflowRunState, updatedAt: string, score: string, labels: Array<string> };

export type ArtifactBuildCoreFragment = { id: string, publicId: string, code: string, state: ArtifactBuildState, updatedAt: string, score: string, labels: Array<string> };

export type ContainerImageCoreFragment = { id: string, publicId: string, code: string, state: ContainerImageState, updatedAt: string, score: string, labels: Array<string> };

export type ReleaseChannelCoreFragment = { id: string, publicId: string, code: string, state: ReleaseChannelState, updatedAt: string, score: string, labels: Array<string> };

export type DeploymentPlanCoreFragment = { id: string, publicId: string, code: string, state: DeploymentPlanState, updatedAt: string, score: string, labels: Array<string> };

export type RolloutStageCoreFragment = { id: string, publicId: string, code: string, state: RolloutStageState, updatedAt: string, score: string, labels: Array<string> };

export type CanaryMetricCoreFragment = { id: string, publicId: string, code: string, state: CanaryMetricState, updatedAt: string, score: string, labels: Array<string> };

export type FeatureFlagCoreFragment = { id: string, publicId: string, code: string, state: FeatureFlagState, updatedAt: string, score: string, labels: Array<string> };

export type FlagRuleCoreFragment = { id: string, publicId: string, code: string, state: FlagRuleState, updatedAt: string, score: string, labels: Array<string> };

export type ExperimentArmCoreFragment = { id: string, publicId: string, code: string, state: ExperimentArmState, updatedAt: string, score: string, labels: Array<string> };

export type TelemetrySpanCoreFragment = { id: string, publicId: string, code: string, state: TelemetrySpanState, updatedAt: string, score: string, labels: Array<string> };

export type MetricSeriesCoreFragment = { id: string, publicId: string, code: string, state: MetricSeriesState, updatedAt: string, score: string, labels: Array<string> };

export type AlertRuleCoreFragment = { id: string, publicId: string, code: string, state: AlertRuleState, updatedAt: string, score: string, labels: Array<string> };

export type AlertIncidentCoreFragment = { id: string, publicId: string, code: string, state: AlertIncidentState, updatedAt: string, score: string, labels: Array<string> };

export type EscalationPolicyCoreFragment = { id: string, publicId: string, code: string, state: EscalationPolicyState, updatedAt: string, score: string, labels: Array<string> };

export type OnCallShiftCoreFragment = { id: string, publicId: string, code: string, state: OnCallShiftState, updatedAt: string, score: string, labels: Array<string> };

export type StatusPageCoreFragment = { id: string, publicId: string, code: string, state: StatusPageState, updatedAt: string, score: string, labels: Array<string> };

export type StatusComponentCoreFragment = { id: string, publicId: string, code: string, state: StatusComponentState, updatedAt: string, score: string, labels: Array<string> };

export type MaintenanceWindowCoreFragment = { id: string, publicId: string, code: string, state: MaintenanceWindowState, updatedAt: string, score: string, labels: Array<string> };

export type LogArchiveCoreFragment = { id: string, publicId: string, code: string, state: LogArchiveState, updatedAt: string, score: string, labels: Array<string> };

export type TraceSampleCoreFragment = { id: string, publicId: string, code: string, state: TraceSampleState, updatedAt: string, score: string, labels: Array<string> };

export type DashboardPanelCoreFragment = { id: string, publicId: string, code: string, state: DashboardPanelState, updatedAt: string, score: string, labels: Array<string> };

export type SavedQueryCoreFragment = { id: string, publicId: string, code: string, state: SavedQueryState, updatedAt: string, score: string, labels: Array<string> };

export type DataSourceCoreFragment = { id: string, publicId: string, code: string, state: DataSourceState, updatedAt: string, score: string, labels: Array<string> };

export type DataPipelineCoreFragment = { id: string, publicId: string, code: string, state: DataPipelineState, updatedAt: string, score: string, labels: Array<string> };

export type PipelineStageCoreFragment = { id: string, publicId: string, code: string, state: PipelineStageState, updatedAt: string, score: string, labels: Array<string> };

export type TransformRuleCoreFragment = { id: string, publicId: string, code: string, state: TransformRuleState, updatedAt: string, score: string, labels: Array<string> };

export type SchemaRegistryCoreFragment = { id: string, publicId: string, code: string, state: SchemaRegistryState, updatedAt: string, score: string, labels: Array<string> };

export type DatasetSnapshotCoreFragment = { id: string, publicId: string, code: string, state: DatasetSnapshotState, updatedAt: string, score: string, labels: Array<string> };

export type PartitionIndexCoreFragment = { id: string, publicId: string, code: string, state: PartitionIndexState, updatedAt: string, score: string, labels: Array<string> };

export type LineageEdgeCoreFragment = { id: string, publicId: string, code: string, state: LineageEdgeState, updatedAt: string, score: string, labels: Array<string> };

export type QualityCheckCoreFragment = { id: string, publicId: string, code: string, state: QualityCheckState, updatedAt: string, score: string, labels: Array<string> };

export type AnomalySignalCoreFragment = { id: string, publicId: string, code: string, state: AnomalySignalState, updatedAt: string, score: string, labels: Array<string> };

export type CatalogAssetCoreFragment = { id: string, publicId: string, code: string, state: CatalogAssetState, updatedAt: string, score: string, labels: Array<string> };

export type GlossaryTermCoreFragment = { id: string, publicId: string, code: string, state: GlossaryTermState, updatedAt: string, score: string, labels: Array<string> };

export type OwnershipTagCoreFragment = { id: string, publicId: string, code: string, state: OwnershipTagState, updatedAt: string, score: string, labels: Array<string> };

export type RetentionPolicyCoreFragment = { id: string, publicId: string, code: string, state: RetentionPolicyState, updatedAt: string, score: string, labels: Array<string> };

export type ExportTaskCoreFragment = { id: string, publicId: string, code: string, state: ExportTaskState, updatedAt: string, score: string, labels: Array<string> };

export type ImportBatchCoreFragment = { id: string, publicId: string, code: string, state: ImportBatchState, updatedAt: string, score: string, labels: Array<string> };

export type SyncConnectorCoreFragment = { id: string, publicId: string, code: string, state: SyncConnectorState, updatedAt: string, score: string, labels: Array<string> };

export type SyncCursorCoreFragment = { id: string, publicId: string, code: string, state: SyncCursorState, updatedAt: string, score: string, labels: Array<string> };

export type FieldMappingCoreFragment = { id: string, publicId: string, code: string, state: FieldMappingState, updatedAt: string, score: string, labels: Array<string> };

export type ConflictRecordCoreFragment = { id: string, publicId: string, code: string, state: ConflictRecordState, updatedAt: string, score: string, labels: Array<string> };

export type BackupArchiveCoreFragment = { id: string, publicId: string, code: string, state: BackupArchiveState, updatedAt: string, score: string, labels: Array<string> };

export type RestorePointCoreFragment = { id: string, publicId: string, code: string, state: RestorePointState, updatedAt: string, score: string, labels: Array<string> };

export type StorageBucketCoreFragment = { id: string, publicId: string, code: string, state: StorageBucketState, updatedAt: string, score: string, labels: Array<string> };

export type ObjectVersionCoreFragment = { id: string, publicId: string, code: string, state: ObjectVersionState, updatedAt: string, score: string, labels: Array<string> };

export type LifecycleRuleCoreFragment = { id: string, publicId: string, code: string, state: LifecycleRuleState, updatedAt: string, score: string, labels: Array<string> };

export type ReplicationLinkCoreFragment = { id: string, publicId: string, code: string, state: ReplicationLinkState, updatedAt: string, score: string, labels: Array<string> };

export type CacheClusterCoreFragment = { id: string, publicId: string, code: string, state: CacheClusterState, updatedAt: string, score: string, labels: Array<string> };

export type CacheKeyCoreFragment = { id: string, publicId: string, code: string, state: CacheKeyState, updatedAt: string, score: string, labels: Array<string> };

export type RateLimitBucketCoreFragment = { id: string, publicId: string, code: string, state: RateLimitBucketState, updatedAt: string, score: string, labels: Array<string> };

export type CircuitBreakerCoreFragment = { id: string, publicId: string, code: string, state: CircuitBreakerState, updatedAt: string, score: string, labels: Array<string> };

export type TrafficRouteCoreFragment = { id: string, publicId: string, code: string, state: TrafficRouteState, updatedAt: string, score: string, labels: Array<string> };

export type LoadBalancerCoreFragment = { id: string, publicId: string, code: string, state: LoadBalancerState, updatedAt: string, score: string, labels: Array<string> };

export type IngressRuleCoreFragment = { id: string, publicId: string, code: string, state: IngressRuleState, updatedAt: string, score: string, labels: Array<string> };

export type FirewallRuleCoreFragment = { id: string, publicId: string, code: string, state: FirewallRuleState, updatedAt: string, score: string, labels: Array<string> };

export type DnsZoneCoreFragment = { id: string, publicId: string, code: string, state: DnsZoneState, updatedAt: string, score: string, labels: Array<string> };

export type DnsRecordCoreFragment = { id: string, publicId: string, code: string, state: DnsRecordState, updatedAt: string, score: string, labels: Array<string> };

export type VpcNetworkCoreFragment = { id: string, publicId: string, code: string, state: VpcNetworkState, updatedAt: string, score: string, labels: Array<string> };

export type SubnetAllocationCoreFragment = { id: string, publicId: string, code: string, state: SubnetAllocationState, updatedAt: string, score: string, labels: Array<string> };

export type GatewayPeerCoreFragment = { id: string, publicId: string, code: string, state: GatewayPeerState, updatedAt: string, score: string, labels: Array<string> };

export type TunnelEndpointCoreFragment = { id: string, publicId: string, code: string, state: TunnelEndpointState, updatedAt: string, score: string, labels: Array<string> };

export type ComputeNodeCoreFragment = { id: string, publicId: string, code: string, state: ComputeNodeState, updatedAt: string, score: string, labels: Array<string> };

export type NodePoolCoreFragment = { id: string, publicId: string, code: string, state: NodePoolState, updatedAt: string, score: string, labels: Array<string> };

export type VolumeClaimCoreFragment = { id: string, publicId: string, code: string, state: VolumeClaimState, updatedAt: string, score: string, labels: Array<string> };

export type SnapshotScheduleCoreFragment = { id: string, publicId: string, code: string, state: SnapshotScheduleState, updatedAt: string, score: string, labels: Array<string> };

export type GpuAllocationCoreFragment = { id: string, publicId: string, code: string, state: GpuAllocationState, updatedAt: string, score: string, labels: Array<string> };

export type QuotaUsageCoreFragment = { id: string, publicId: string, code: string, state: QuotaUsageState, updatedAt: string, score: string, labels: Array<string> };

export type BillingAccountCoreFragment = { id: string, publicId: string, code: string, state: BillingAccountState, updatedAt: string, score: string, labels: Array<string> };

export type UsageMeterCoreFragment = { id: string, publicId: string, code: string, state: UsageMeterState, updatedAt: string, score: string, labels: Array<string> };

export type RateCardCoreFragment = { id: string, publicId: string, code: string, state: RateCardState, updatedAt: string, score: string, labels: Array<string> };

export type TierBracketCoreFragment = { id: string, publicId: string, code: string, state: TierBracketState, updatedAt: string, score: string, labels: Array<string> };

export type InvoiceCycleCoreFragment = { id: string, publicId: string, code: string, state: InvoiceCycleState, updatedAt: string, score: string, labels: Array<string> };

export type InvoiceItemCoreFragment = { id: string, publicId: string, code: string, state: InvoiceItemState, updatedAt: string, score: string, labels: Array<string> };

export type CreditNoteCoreFragment = { id: string, publicId: string, code: string, state: CreditNoteState, updatedAt: string, score: string, labels: Array<string> };

export type PaymentMethodCoreFragment = { id: string, publicId: string, code: string, state: PaymentMethodState, updatedAt: string, score: string, labels: Array<string> };

export type PayoutTransferCoreFragment = { id: string, publicId: string, code: string, state: PayoutTransferState, updatedAt: string, score: string, labels: Array<string> };

export type TaxJurisdictionCoreFragment = { id: string, publicId: string, code: string, state: TaxJurisdictionState, updatedAt: string, score: string, labels: Array<string> };

export type TaxExemptionCoreFragment = { id: string, publicId: string, code: string, state: TaxExemptionState, updatedAt: string, score: string, labels: Array<string> };

export type CouponCodeCoreFragment = { id: string, publicId: string, code: string, state: CouponCodeState, updatedAt: string, score: string, labels: Array<string> };

export type PricingPlanCoreFragment = { id: string, publicId: string, code: string, state: PricingPlanState, updatedAt: string, score: string, labels: Array<string> };

export type PlanEntitlementCoreFragment = { id: string, publicId: string, code: string, state: PlanEntitlementState, updatedAt: string, score: string, labels: Array<string> };

export type SeatAllocationCoreFragment = { id: string, publicId: string, code: string, state: SeatAllocationState, updatedAt: string, score: string, labels: Array<string> };

export type LicenseKeyCoreFragment = { id: string, publicId: string, code: string, state: LicenseKeyState, updatedAt: string, score: string, labels: Array<string> };

export type ContractTermCoreFragment = { id: string, publicId: string, code: string, state: ContractTermState, updatedAt: string, score: string, labels: Array<string> };

export type RenewalQuoteCoreFragment = { id: string, publicId: string, code: string, state: RenewalQuoteState, updatedAt: string, score: string, labels: Array<string> };

export type AccountProfileCoreFragment = { id: string, publicId: string, code: string, state: AccountProfileState, updatedAt: string, score: string, labels: Array<string> };

export type ContactPersonCoreFragment = { id: string, publicId: string, code: string, state: ContactPersonState, updatedAt: string, score: string, labels: Array<string> };

export type MailingAddressCoreFragment = { id: string, publicId: string, code: string, state: MailingAddressState, updatedAt: string, score: string, labels: Array<string> };

export type SupportCaseCoreFragment = { id: string, publicId: string, code: string, state: SupportCaseState, updatedAt: string, score: string, labels: Array<string> };

export type CaseMessageCoreFragment = { id: string, publicId: string, code: string, state: CaseMessageState, updatedAt: string, score: string, labels: Array<string> };

export type SlaTargetCoreFragment = { id: string, publicId: string, code: string, state: SlaTargetState, updatedAt: string, score: string, labels: Array<string> };

export type KnowledgeArticleCoreFragment = { id: string, publicId: string, code: string, state: KnowledgeArticleState, updatedAt: string, score: string, labels: Array<string> };

export type ArticleRevisionCoreFragment = { id: string, publicId: string, code: string, state: ArticleRevisionState, updatedAt: string, score: string, labels: Array<string> };

export type FeedbackEntryCoreFragment = { id: string, publicId: string, code: string, state: FeedbackEntryState, updatedAt: string, score: string, labels: Array<string> };

export type SurveyResponseCoreFragment = { id: string, publicId: string, code: string, state: SurveyResponseState, updatedAt: string, score: string, labels: Array<string> };

export type AnnouncementPostCoreFragment = { id: string, publicId: string, code: string, state: AnnouncementPostState, updatedAt: string, score: string, labels: Array<string> };

export type ChangelogEntryCoreFragment = { id: string, publicId: string, code: string, state: ChangelogEntryState, updatedAt: string, score: string, labels: Array<string> };

export type NotificationRuleCoreFragment = { id: string, publicId: string, code: string, state: NotificationRuleState, updatedAt: string, score: string, labels: Array<string> };

export type NotificationLogCoreFragment = { id: string, publicId: string, code: string, state: NotificationLogState, updatedAt: string, score: string, labels: Array<string> };

export type EmailTemplateCoreFragment = { id: string, publicId: string, code: string, state: EmailTemplateState, updatedAt: string, score: string, labels: Array<string> };

export type SmsDispatchCoreFragment = { id: string, publicId: string, code: string, state: SmsDispatchState, updatedAt: string, score: string, labels: Array<string> };

export type PushDeviceCoreFragment = { id: string, publicId: string, code: string, state: PushDeviceState, updatedAt: string, score: string, labels: Array<string> };

export type InboxThreadCoreFragment = { id: string, publicId: string, code: string, state: InboxThreadState, updatedAt: string, score: string, labels: Array<string> };

export type ChatChannelCoreFragment = { id: string, publicId: string, code: string, state: ChatChannelState, updatedAt: string, score: string, labels: Array<string> };

export type ChannelMemberCoreFragment = { id: string, publicId: string, code: string, state: ChannelMemberState, updatedAt: string, score: string, labels: Array<string> };

export type DirectMessageCoreFragment = { id: string, publicId: string, code: string, state: DirectMessageState, updatedAt: string, score: string, labels: Array<string> };

export type ReactionBadgeCoreFragment = { id: string, publicId: string, code: string, state: ReactionBadgeState, updatedAt: string, score: string, labels: Array<string> };

export type FileAttachmentCoreFragment = { id: string, publicId: string, code: string, state: FileAttachmentState, updatedAt: string, score: string, labels: Array<string> };

export type DocumentFolderCoreFragment = { id: string, publicId: string, code: string, state: DocumentFolderState, updatedAt: string, score: string, labels: Array<string> };

export type DocumentPageCoreFragment = { id: string, publicId: string, code: string, state: DocumentPageState, updatedAt: string, score: string, labels: Array<string> };

export type PageCommentCoreFragment = { id: string, publicId: string, code: string, state: PageCommentState, updatedAt: string, score: string, labels: Array<string> };

export type ApprovalRequestCoreFragment = { id: string, publicId: string, code: string, state: ApprovalRequestState, updatedAt: string, score: string, labels: Array<string> };

export type ReviewChecklistCoreFragment = { id: string, publicId: string, code: string, state: ReviewChecklistState, updatedAt: string, score: string, labels: Array<string> };

export type TaskBoardCoreFragment = { id: string, publicId: string, code: string, state: TaskBoardState, updatedAt: string, score: string, labels: Array<string> };

export type BoardColumnCoreFragment = { id: string, publicId: string, code: string, state: BoardColumnState, updatedAt: string, score: string, labels: Array<string> };

export type SprintCycleCoreFragment = { id: string, publicId: string, code: string, state: SprintCycleState, updatedAt: string, score: string, labels: Array<string> };

export type MilestoneGoalCoreFragment = { id: string, publicId: string, code: string, state: MilestoneGoalState, updatedAt: string, score: string, labels: Array<string> };

export type RoadmapItemCoreFragment = { id: string, publicId: string, code: string, state: RoadmapItemState, updatedAt: string, score: string, labels: Array<string> };

export type RequirementSpecCoreFragment = { id: string, publicId: string, code: string, state: RequirementSpecState, updatedAt: string, score: string, labels: Array<string> };

export type DesignAssetCoreFragment = { id: string, publicId: string, code: string, state: DesignAssetState, updatedAt: string, score: string, labels: Array<string> };

export type PrototypeFrameCoreFragment = { id: string, publicId: string, code: string, state: PrototypeFrameState, updatedAt: string, score: string, labels: Array<string> };

export type TestSuiteCoreFragment = { id: string, publicId: string, code: string, state: TestSuiteState, updatedAt: string, score: string, labels: Array<string> };

export type TestCaseCoreFragment = { id: string, publicId: string, code: string, state: TestCaseState, updatedAt: string, score: string, labels: Array<string> };

export type TestRunCoreFragment = { id: string, publicId: string, code: string, state: TestRunState, updatedAt: string, score: string, labels: Array<string> };

export type DefectReportCoreFragment = { id: string, publicId: string, code: string, state: DefectReportState, updatedAt: string, score: string, labels: Array<string> };

export type PatchSetCoreFragment = { id: string, publicId: string, code: string, state: PatchSetState, updatedAt: string, score: string, labels: Array<string> };

export type CodeRepositoryCoreFragment = { id: string, publicId: string, code: string, state: CodeRepositoryState, updatedAt: string, score: string, labels: Array<string> };

export type BranchRuleCoreFragment = { id: string, publicId: string, code: string, state: BranchRuleState, updatedAt: string, score: string, labels: Array<string> };

export type CommitRecordCoreFragment = { id: string, publicId: string, code: string, state: CommitRecordState, updatedAt: string, score: string, labels: Array<string> };

export type MergeRequestCoreFragment = { id: string, publicId: string, code: string, state: MergeRequestState, updatedAt: string, score: string, labels: Array<string> };

export type ReviewThreadCoreFragment = { id: string, publicId: string, code: string, state: ReviewThreadState, updatedAt: string, score: string, labels: Array<string> };

export type PackageVersionCoreFragment = { id: string, publicId: string, code: string, state: PackageVersionState, updatedAt: string, score: string, labels: Array<string> };

export type DependencyAlertCoreFragment = { id: string, publicId: string, code: string, state: DependencyAlertState, updatedAt: string, score: string, labels: Array<string> };

export type BuildPipelineCoreFragment = { id: string, publicId: string, code: string, state: BuildPipelineState, updatedAt: string, score: string, labels: Array<string> };

export type RunnerAgentCoreFragment = { id: string, publicId: string, code: string, state: RunnerAgentState, updatedAt: string, score: string, labels: Array<string> };

export type CatalogProductCoreFragment = { id: string, publicId: string, code: string, state: CatalogProductState, updatedAt: string, score: string, labels: Array<string> };

export type ProductFamilyCoreFragment = { id: string, publicId: string, code: string, state: ProductFamilyState, updatedAt: string, score: string, labels: Array<string> };

export type VariantOptionCoreFragment = { id: string, publicId: string, code: string, state: VariantOptionState, updatedAt: string, score: string, labels: Array<string> };

export type InventoryLotCoreFragment = { id: string, publicId: string, code: string, state: InventoryLotState, updatedAt: string, score: string, labels: Array<string> };

export type StockLedgerCoreFragment = { id: string, publicId: string, code: string, state: StockLedgerState, updatedAt: string, score: string, labels: Array<string> };

export type WarehouseAisleCoreFragment = { id: string, publicId: string, code: string, state: WarehouseAisleState, updatedAt: string, score: string, labels: Array<string> };

export type BinLocationCoreFragment = { id: string, publicId: string, code: string, state: BinLocationState, updatedAt: string, score: string, labels: Array<string> };

export type FulfillmentOrderCoreFragment = { id: string, publicId: string, code: string, state: FulfillmentOrderState, updatedAt: string, score: string, labels: Array<string> };

export type PickListCoreFragment = { id: string, publicId: string, code: string, state: PickListState, updatedAt: string, score: string, labels: Array<string> };

export type PackingCartonCoreFragment = { id: string, publicId: string, code: string, state: PackingCartonState, updatedAt: string, score: string, labels: Array<string> };

export type CarrierLabelCoreFragment = { id: string, publicId: string, code: string, state: CarrierLabelState, updatedAt: string, score: string, labels: Array<string> };

export type TrackingCheckpointCoreFragment = { id: string, publicId: string, code: string, state: TrackingCheckpointState, updatedAt: string, score: string, labels: Array<string> };

export type ReturnRequestCoreFragment = { id: string, publicId: string, code: string, state: ReturnRequestState, updatedAt: string, score: string, labels: Array<string> };

export type RefundLedgerCoreFragment = { id: string, publicId: string, code: string, state: RefundLedgerState, updatedAt: string, score: string, labels: Array<string> };

export type SupplierProfileCoreFragment = { id: string, publicId: string, code: string, state: SupplierProfileState, updatedAt: string, score: string, labels: Array<string> };

export type SupplierCatalogCoreFragment = { id: string, publicId: string, code: string, state: SupplierCatalogState, updatedAt: string, score: string, labels: Array<string> };

export type PurchaseDraftCoreFragment = { id: string, publicId: string, code: string, state: PurchaseDraftState, updatedAt: string, score: string, labels: Array<string> };

export type ReceivingDockCoreFragment = { id: string, publicId: string, code: string, state: ReceivingDockState, updatedAt: string, score: string, labels: Array<string> };

export type InspectionLotCoreFragment = { id: string, publicId: string, code: string, state: InspectionLotState, updatedAt: string, score: string, labels: Array<string> };

export type QualityDefectCoreFragment = { id: string, publicId: string, code: string, state: QualityDefectState, updatedAt: string, score: string, labels: Array<string> };

export type CorrectivePlanCoreFragment = { id: string, publicId: string, code: string, state: CorrectivePlanState, updatedAt: string, score: string, labels: Array<string> };

export type EquipmentAssetCoreFragment = { id: string, publicId: string, code: string, state: EquipmentAssetState, updatedAt: string, score: string, labels: Array<string> };

export type SensorReadingCoreFragment = { id: string, publicId: string, code: string, state: SensorReadingState, updatedAt: string, score: string, labels: Array<string> };

export type MaintenanceLogCoreFragment = { id: string, publicId: string, code: string, state: MaintenanceLogState, updatedAt: string, score: string, labels: Array<string> };

export type CalibrationRecordCoreFragment = { id: string, publicId: string, code: string, state: CalibrationRecordState, updatedAt: string, score: string, labels: Array<string> };

export type FacilityZoneCoreFragment = { id: string, publicId: string, code: string, state: FacilityZoneState, updatedAt: string, score: string, labels: Array<string> };

export type FloorPlanCoreFragment = { id: string, publicId: string, code: string, state: FloorPlanState, updatedAt: string, score: string, labels: Array<string> };

export type DeskBookingCoreFragment = { id: string, publicId: string, code: string, state: DeskBookingState, updatedAt: string, score: string, labels: Array<string> };

export type VisitorPassCoreFragment = { id: string, publicId: string, code: string, state: VisitorPassState, updatedAt: string, score: string, labels: Array<string> };

export type BadgeSwipeCoreFragment = { id: string, publicId: string, code: string, state: BadgeSwipeState, updatedAt: string, score: string, labels: Array<string> };

export type FleetAssetCoreFragment = { id: string, publicId: string, code: string, state: FleetAssetState, updatedAt: string, score: string, labels: Array<string> };

export type RouteManifestCoreFragment = { id: string, publicId: string, code: string, state: RouteManifestState, updatedAt: string, score: string, labels: Array<string> };

export type DispatchStopCoreFragment = { id: string, publicId: string, code: string, state: DispatchStopState, updatedAt: string, score: string, labels: Array<string> };

export type FuelLogCoreFragment = { id: string, publicId: string, code: string, state: FuelLogState, updatedAt: string, score: string, labels: Array<string> };

export type CustomsManifestCoreFragment = { id: string, publicId: string, code: string, state: CustomsManifestState, updatedAt: string, score: string, labels: Array<string> };

export type TariffScheduleCoreFragment = { id: string, publicId: string, code: string, state: TariffScheduleState, updatedAt: string, score: string, labels: Array<string> };

export type FreightQuoteCoreFragment = { id: string, publicId: string, code: string, state: FreightQuoteState, updatedAt: string, score: string, labels: Array<string> };

export type LedgerBookCoreFragment = { id: string, publicId: string, code: string, state: LedgerBookState, updatedAt: string, score: string, labels: Array<string> };

export type AccountCodeCoreFragment = { id: string, publicId: string, code: string, state: AccountCodeState, updatedAt: string, score: string, labels: Array<string> };

export type JournalBatchCoreFragment = { id: string, publicId: string, code: string, state: JournalBatchState, updatedAt: string, score: string, labels: Array<string> };

export type PostingLineCoreFragment = { id: string, publicId: string, code: string, state: PostingLineState, updatedAt: string, score: string, labels: Array<string> };

export type FiscalQuarterCoreFragment = { id: string, publicId: string, code: string, state: FiscalQuarterState, updatedAt: string, score: string, labels: Array<string> };

export type BudgetLineCoreFragment = { id: string, publicId: string, code: string, state: BudgetLineState, updatedAt: string, score: string, labels: Array<string> };

export type ForecastScenarioCoreFragment = { id: string, publicId: string, code: string, state: ForecastScenarioState, updatedAt: string, score: string, labels: Array<string> };

export type CashPositionCoreFragment = { id: string, publicId: string, code: string, state: CashPositionState, updatedAt: string, score: string, labels: Array<string> };

export type TreasuryTransferCoreFragment = { id: string, publicId: string, code: string, state: TreasuryTransferState, updatedAt: string, score: string, labels: Array<string> };

export type BankFeedCoreFragment = { id: string, publicId: string, code: string, state: BankFeedState, updatedAt: string, score: string, labels: Array<string> };

export type MatchRuleCoreFragment = { id: string, publicId: string, code: string, state: MatchRuleState, updatedAt: string, score: string, labels: Array<string> };

export type AssetRegisterCoreFragment = { id: string, publicId: string, code: string, state: AssetRegisterState, updatedAt: string, score: string, labels: Array<string> };

export type AmortizationEntryCoreFragment = { id: string, publicId: string, code: string, state: AmortizationEntryState, updatedAt: string, score: string, labels: Array<string> };

export type CostAllocationCoreFragment = { id: string, publicId: string, code: string, state: CostAllocationState, updatedAt: string, score: string, labels: Array<string> };

export type ExpenseReportCoreFragment = { id: string, publicId: string, code: string, state: ExpenseReportState, updatedAt: string, score: string, labels: Array<string> };

export type ReceiptScanCoreFragment = { id: string, publicId: string, code: string, state: ReceiptScanState, updatedAt: string, score: string, labels: Array<string> };

export type PerDiemPolicyCoreFragment = { id: string, publicId: string, code: string, state: PerDiemPolicyState, updatedAt: string, score: string, labels: Array<string> };

export type StaffMemberCoreFragment = { id: string, publicId: string, code: string, state: StaffMemberState, updatedAt: string, score: string, labels: Array<string> };

export type OrgUnitCoreFragment = { id: string, publicId: string, code: string, state: OrgUnitState, updatedAt: string, score: string, labels: Array<string> };

export type JobPositionCoreFragment = { id: string, publicId: string, code: string, state: JobPositionState, updatedAt: string, score: string, labels: Array<string> };

export type CompensationBandCoreFragment = { id: string, publicId: string, code: string, state: CompensationBandState, updatedAt: string, score: string, labels: Array<string> };

export type LeaveBalanceCoreFragment = { id: string, publicId: string, code: string, state: LeaveBalanceState, updatedAt: string, score: string, labels: Array<string> };

export type TimeSheetCoreFragment = { id: string, publicId: string, code: string, state: TimeSheetState, updatedAt: string, score: string, labels: Array<string> };

export type TrainingCourseCoreFragment = { id: string, publicId: string, code: string, state: TrainingCourseState, updatedAt: string, score: string, labels: Array<string> };

export type CertificationBadgeCoreFragment = { id: string, publicId: string, code: string, state: CertificationBadgeState, updatedAt: string, score: string, labels: Array<string> };

export type PerformanceCycleCoreFragment = { id: string, publicId: string, code: string, state: PerformanceCycleState, updatedAt: string, score: string, labels: Array<string> };

export type GoalCheckinCoreFragment = { id: string, publicId: string, code: string, state: GoalCheckinState, updatedAt: string, score: string, labels: Array<string> };

export type RecruitingRoleCoreFragment = { id: string, publicId: string, code: string, state: RecruitingRoleState, updatedAt: string, score: string, labels: Array<string> };

export type CandidateProfileCoreFragment = { id: string, publicId: string, code: string, state: CandidateProfileState, updatedAt: string, score: string, labels: Array<string> };

export type InterviewStageCoreFragment = { id: string, publicId: string, code: string, state: InterviewStageState, updatedAt: string, score: string, labels: Array<string> };

export type OfferLetterCoreFragment = { id: string, publicId: string, code: string, state: OfferLetterState, updatedAt: string, score: string, labels: Array<string> };

export type OnboardingTaskCoreFragment = { id: string, publicId: string, code: string, state: OnboardingTaskState, updatedAt: string, score: string, labels: Array<string> };

export type PayrollBatchCoreFragment = { id: string, publicId: string, code: string, state: PayrollBatchState, updatedAt: string, score: string, labels: Array<string> };

export type DeductionRuleCoreFragment = { id: string, publicId: string, code: string, state: DeductionRuleState, updatedAt: string, score: string, labels: Array<string> };

export type BenefitEnrollmentCoreFragment = { id: string, publicId: string, code: string, state: BenefitEnrollmentState, updatedAt: string, score: string, labels: Array<string> };

export type ComplianceFilingCoreFragment = { id: string, publicId: string, code: string, state: ComplianceFilingState, updatedAt: string, score: string, labels: Array<string> };

export type LegalEntityCoreFragment = { id: string, publicId: string, code: string, state: LegalEntityState, updatedAt: string, score: string, labels: Array<string> };

export type VendorContractCoreFragment = { id: string, publicId: string, code: string, state: VendorContractState, updatedAt: string, score: string, labels: Array<string> };

export type InsurancePolicyCoreFragment = { id: string, publicId: string, code: string, state: InsurancePolicyState, updatedAt: string, score: string, labels: Array<string> };

export type IncidentClaimCoreFragment = { id: string, publicId: string, code: string, state: IncidentClaimState, updatedAt: string, score: string, labels: Array<string> };

export type RiskMitigationCoreFragment = { id: string, publicId: string, code: string, state: RiskMitigationState, updatedAt: string, score: string, labels: Array<string> };

export type ControlTestCoreFragment = { id: string, publicId: string, code: string, state: ControlTestState, updatedAt: string, score: string, labels: Array<string> };

export type EvidenceFileCoreFragment = { id: string, publicId: string, code: string, state: EvidenceFileState, updatedAt: string, score: string, labels: Array<string> };

export type MetricRollupCoreFragment = { id: string, publicId: string, code: string, state: MetricRollupState, updatedAt: string, score: string, labels: Array<string> };

export type ListTenantQueryVariables = Exact<{
  filter?: TenantFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListTenantQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: TenantState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'Tenant', id: string, publicId: string, code: string, state: TenantState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'TenantEntry', summary: string, owner: { id: string } }
  > };

export type UpdateTenantStateMutationVariables = Exact<{
  id: string | number;
  state: TenantState;
}>;


export type UpdateTenantStateMutation = { event: { occurredAt: string, previousState: TenantState | null, entity: { id: string, publicId: string, code: string, state: TenantState, updatedAt: string, score: string, labels: Array<string> } } };

export type OnTenantChangedSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type OnTenantChangedSubscription = { onTenantChanged: { occurredAt: string, entity: { id: string, publicId: string, code: string, state: TenantState, updatedAt: string, score: string, labels: Array<string> } } };

export type ListWorkspaceQueryVariables = Exact<{
  filter?: WorkspaceFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListWorkspaceQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: WorkspaceState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'Workspace', id: string, publicId: string, code: string, state: WorkspaceState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'WorkspaceEntry', summary: string, owner: { id: string } }
  > };

export type UpdateWorkspaceStateMutationVariables = Exact<{
  id: string | number;
  state: WorkspaceState;
}>;


export type UpdateWorkspaceStateMutation = { event: { occurredAt: string, previousState: WorkspaceState | null, entity: { id: string, publicId: string, code: string, state: WorkspaceState, updatedAt: string, score: string, labels: Array<string> } } };

export type OnWorkspaceChangedSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type OnWorkspaceChangedSubscription = { onWorkspaceChanged: { occurredAt: string, entity: { id: string, publicId: string, code: string, state: WorkspaceState, updatedAt: string, score: string, labels: Array<string> } } };

export type ListRegionQueryVariables = Exact<{
  filter?: RegionFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListRegionQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: RegionState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'Region', id: string, publicId: string, code: string, state: RegionState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'RegionEntry', summary: string, owner: { id: string } }
  > };

export type UpdateRegionStateMutationVariables = Exact<{
  id: string | number;
  state: RegionState;
}>;


export type UpdateRegionStateMutation = { event: { occurredAt: string, previousState: RegionState | null, entity: { id: string, publicId: string, code: string, state: RegionState, updatedAt: string, score: string, labels: Array<string> } } };

export type OnRegionChangedSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type OnRegionChangedSubscription = { onRegionChanged: { occurredAt: string, entity: { id: string, publicId: string, code: string, state: RegionState, updatedAt: string, score: string, labels: Array<string> } } };

export type ListClusterQueryVariables = Exact<{
  filter?: ClusterFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListClusterQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: ClusterState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'Cluster', id: string, publicId: string, code: string, state: ClusterState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'ClusterEntry', summary: string, owner: { id: string } }
  > };

export type UpdateClusterStateMutationVariables = Exact<{
  id: string | number;
  state: ClusterState;
}>;


export type UpdateClusterStateMutation = { event: { occurredAt: string, previousState: ClusterState | null, entity: { id: string, publicId: string, code: string, state: ClusterState, updatedAt: string, score: string, labels: Array<string> } } };

export type OnClusterChangedSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type OnClusterChangedSubscription = { onClusterChanged: { occurredAt: string, entity: { id: string, publicId: string, code: string, state: ClusterState, updatedAt: string, score: string, labels: Array<string> } } };

export type ListNamespaceQueryVariables = Exact<{
  filter?: NamespaceFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListNamespaceQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: NamespaceState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'Namespace', id: string, publicId: string, code: string, state: NamespaceState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'NamespaceEntry', summary: string, owner: { id: string } }
  > };

export type UpdateNamespaceStateMutationVariables = Exact<{
  id: string | number;
  state: NamespaceState;
}>;


export type UpdateNamespaceStateMutation = { event: { occurredAt: string, previousState: NamespaceState | null, entity: { id: string, publicId: string, code: string, state: NamespaceState, updatedAt: string, score: string, labels: Array<string> } } };

export type OnNamespaceChangedSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type OnNamespaceChangedSubscription = { onNamespaceChanged: { occurredAt: string, entity: { id: string, publicId: string, code: string, state: NamespaceState, updatedAt: string, score: string, labels: Array<string> } } };

export type ListEnvironmentQueryVariables = Exact<{
  filter?: EnvironmentFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListEnvironmentQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: EnvironmentState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'Environment', id: string, publicId: string, code: string, state: EnvironmentState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'EnvironmentEntry', summary: string, owner: { id: string } }
  > };

export type UpdateEnvironmentStateMutationVariables = Exact<{
  id: string | number;
  state: EnvironmentState;
}>;


export type UpdateEnvironmentStateMutation = { event: { occurredAt: string, previousState: EnvironmentState | null, entity: { id: string, publicId: string, code: string, state: EnvironmentState, updatedAt: string, score: string, labels: Array<string> } } };

export type OnEnvironmentChangedSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type OnEnvironmentChangedSubscription = { onEnvironmentChanged: { occurredAt: string, entity: { id: string, publicId: string, code: string, state: EnvironmentState, updatedAt: string, score: string, labels: Array<string> } } };

export type ListSecretQueryVariables = Exact<{
  filter?: SecretFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListSecretQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: SecretState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'Secret', id: string, publicId: string, code: string, state: SecretState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'SecretEntry', summary: string, owner: { id: string } }
  > };

export type UpdateSecretStateMutationVariables = Exact<{
  id: string | number;
  state: SecretState;
}>;


export type UpdateSecretStateMutation = { event: { occurredAt: string, previousState: SecretState | null, entity: { id: string, publicId: string, code: string, state: SecretState, updatedAt: string, score: string, labels: Array<string> } } };

export type OnSecretChangedSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type OnSecretChangedSubscription = { onSecretChanged: { occurredAt: string, entity: { id: string, publicId: string, code: string, state: SecretState, updatedAt: string, score: string, labels: Array<string> } } };

export type ListCertificateQueryVariables = Exact<{
  filter?: CertificateFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListCertificateQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: CertificateState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'Certificate', id: string, publicId: string, code: string, state: CertificateState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'CertificateEntry', summary: string, owner: { id: string } }
  > };

export type UpdateCertificateStateMutationVariables = Exact<{
  id: string | number;
  state: CertificateState;
}>;


export type UpdateCertificateStateMutation = { event: { occurredAt: string, previousState: CertificateState | null, entity: { id: string, publicId: string, code: string, state: CertificateState, updatedAt: string, score: string, labels: Array<string> } } };

export type OnCertificateChangedSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type OnCertificateChangedSubscription = { onCertificateChanged: { occurredAt: string, entity: { id: string, publicId: string, code: string, state: CertificateState, updatedAt: string, score: string, labels: Array<string> } } };

export type ListPolicyQueryVariables = Exact<{
  filter?: PolicyFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListPolicyQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: PolicyState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'Policy', id: string, publicId: string, code: string, state: PolicyState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'PolicyEntry', summary: string, owner: { id: string } }
  > };

export type UpdatePolicyStateMutationVariables = Exact<{
  id: string | number;
  state: PolicyState;
}>;


export type UpdatePolicyStateMutation = { event: { occurredAt: string, previousState: PolicyState | null, entity: { id: string, publicId: string, code: string, state: PolicyState, updatedAt: string, score: string, labels: Array<string> } } };

export type OnPolicyChangedSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type OnPolicyChangedSubscription = { onPolicyChanged: { occurredAt: string, entity: { id: string, publicId: string, code: string, state: PolicyState, updatedAt: string, score: string, labels: Array<string> } } };

export type ListRoleBindingQueryVariables = Exact<{
  filter?: RoleBindingFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListRoleBindingQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: RoleBindingState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'RoleBinding', id: string, publicId: string, code: string, state: RoleBindingState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'RoleBindingEntry', summary: string, owner: { id: string } }
  > };

export type UpdateRoleBindingStateMutationVariables = Exact<{
  id: string | number;
  state: RoleBindingState;
}>;


export type UpdateRoleBindingStateMutation = { event: { occurredAt: string, previousState: RoleBindingState | null, entity: { id: string, publicId: string, code: string, state: RoleBindingState, updatedAt: string, score: string, labels: Array<string> } } };

export type OnRoleBindingChangedSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type OnRoleBindingChangedSubscription = { onRoleBindingChanged: { occurredAt: string, entity: { id: string, publicId: string, code: string, state: RoleBindingState, updatedAt: string, score: string, labels: Array<string> } } };

export type ListServiceAccountQueryVariables = Exact<{
  filter?: ServiceAccountFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListServiceAccountQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: ServiceAccountState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'ServiceAccount', id: string, publicId: string, code: string, state: ServiceAccountState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'ServiceAccountEntry', summary: string, owner: { id: string } }
  > };

export type UpdateServiceAccountStateMutationVariables = Exact<{
  id: string | number;
  state: ServiceAccountState;
}>;


export type UpdateServiceAccountStateMutation = { event: { occurredAt: string, previousState: ServiceAccountState | null, entity: { id: string, publicId: string, code: string, state: ServiceAccountState, updatedAt: string, score: string, labels: Array<string> } } };

export type OnServiceAccountChangedSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type OnServiceAccountChangedSubscription = { onServiceAccountChanged: { occurredAt: string, entity: { id: string, publicId: string, code: string, state: ServiceAccountState, updatedAt: string, score: string, labels: Array<string> } } };

export type ListAuditEventQueryVariables = Exact<{
  filter?: AuditEventFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListAuditEventQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: AuditEventState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'AuditEvent', id: string, publicId: string, code: string, state: AuditEventState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'AuditEventEntry', summary: string, owner: { id: string } }
  > };

export type UpdateAuditEventStateMutationVariables = Exact<{
  id: string | number;
  state: AuditEventState;
}>;


export type UpdateAuditEventStateMutation = { event: { occurredAt: string, previousState: AuditEventState | null, entity: { id: string, publicId: string, code: string, state: AuditEventState, updatedAt: string, score: string, labels: Array<string> } } };

export type OnAuditEventChangedSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type OnAuditEventChangedSubscription = { onAuditEventChanged: { occurredAt: string, entity: { id: string, publicId: string, code: string, state: AuditEventState, updatedAt: string, score: string, labels: Array<string> } } };

export type ListComplianceReportQueryVariables = Exact<{
  filter?: ComplianceReportFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListComplianceReportQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: ComplianceReportState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'ComplianceReport', id: string, publicId: string, code: string, state: ComplianceReportState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'ComplianceReportEntry', summary: string, owner: { id: string } }
  > };

export type UpdateComplianceReportStateMutationVariables = Exact<{
  id: string | number;
  state: ComplianceReportState;
}>;


export type UpdateComplianceReportStateMutation = { event: { occurredAt: string, previousState: ComplianceReportState | null, entity: { id: string, publicId: string, code: string, state: ComplianceReportState, updatedAt: string, score: string, labels: Array<string> } } };

export type OnComplianceReportChangedSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type OnComplianceReportChangedSubscription = { onComplianceReportChanged: { occurredAt: string, entity: { id: string, publicId: string, code: string, state: ComplianceReportState, updatedAt: string, score: string, labels: Array<string> } } };

export type ListRiskAssessmentQueryVariables = Exact<{
  filter?: RiskAssessmentFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListRiskAssessmentQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: RiskAssessmentState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'RiskAssessment', id: string, publicId: string, code: string, state: RiskAssessmentState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'RiskAssessmentEntry', summary: string, owner: { id: string } }
  > };

export type UpdateRiskAssessmentStateMutationVariables = Exact<{
  id: string | number;
  state: RiskAssessmentState;
}>;


export type UpdateRiskAssessmentStateMutation = { event: { occurredAt: string, previousState: RiskAssessmentState | null, entity: { id: string, publicId: string, code: string, state: RiskAssessmentState, updatedAt: string, score: string, labels: Array<string> } } };

export type OnRiskAssessmentChangedSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type OnRiskAssessmentChangedSubscription = { onRiskAssessmentChanged: { occurredAt: string, entity: { id: string, publicId: string, code: string, state: RiskAssessmentState, updatedAt: string, score: string, labels: Array<string> } } };

export type ListAccessGrantQueryVariables = Exact<{
  filter?: AccessGrantFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListAccessGrantQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: AccessGrantState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'AccessGrant', id: string, publicId: string, code: string, state: AccessGrantState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'AccessGrantEntry', summary: string, owner: { id: string } }
  > };

export type UpdateAccessGrantStateMutationVariables = Exact<{
  id: string | number;
  state: AccessGrantState;
}>;


export type UpdateAccessGrantStateMutation = { event: { occurredAt: string, previousState: AccessGrantState | null, entity: { id: string, publicId: string, code: string, state: AccessGrantState, updatedAt: string, score: string, labels: Array<string> } } };

export type OnAccessGrantChangedSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type OnAccessGrantChangedSubscription = { onAccessGrantChanged: { occurredAt: string, entity: { id: string, publicId: string, code: string, state: AccessGrantState, updatedAt: string, score: string, labels: Array<string> } } };

export type ListSessionTokenQueryVariables = Exact<{
  filter?: SessionTokenFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListSessionTokenQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: SessionTokenState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'SessionToken', id: string, publicId: string, code: string, state: SessionTokenState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'SessionTokenEntry', summary: string, owner: { id: string } }
  > };

export type UpdateSessionTokenStateMutationVariables = Exact<{
  id: string | number;
  state: SessionTokenState;
}>;


export type UpdateSessionTokenStateMutation = { event: { occurredAt: string, previousState: SessionTokenState | null, entity: { id: string, publicId: string, code: string, state: SessionTokenState, updatedAt: string, score: string, labels: Array<string> } } };

export type OnSessionTokenChangedSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type OnSessionTokenChangedSubscription = { onSessionTokenChanged: { occurredAt: string, entity: { id: string, publicId: string, code: string, state: SessionTokenState, updatedAt: string, score: string, labels: Array<string> } } };

export type ListIdentityProviderQueryVariables = Exact<{
  filter?: IdentityProviderFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListIdentityProviderQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: IdentityProviderState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'IdentityProvider', id: string, publicId: string, code: string, state: IdentityProviderState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'IdentityProviderEntry', summary: string, owner: { id: string } }
  > };

export type UpdateIdentityProviderStateMutationVariables = Exact<{
  id: string | number;
  state: IdentityProviderState;
}>;


export type UpdateIdentityProviderStateMutation = { event: { occurredAt: string, previousState: IdentityProviderState | null, entity: { id: string, publicId: string, code: string, state: IdentityProviderState, updatedAt: string, score: string, labels: Array<string> } } };

export type OnIdentityProviderChangedSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type OnIdentityProviderChangedSubscription = { onIdentityProviderChanged: { occurredAt: string, entity: { id: string, publicId: string, code: string, state: IdentityProviderState, updatedAt: string, score: string, labels: Array<string> } } };

export type ListDirectoryGroupQueryVariables = Exact<{
  filter?: DirectoryGroupFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListDirectoryGroupQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: DirectoryGroupState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'DirectoryGroup', id: string, publicId: string, code: string, state: DirectoryGroupState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'DirectoryGroupEntry', summary: string, owner: { id: string } }
  > };

export type UpdateDirectoryGroupStateMutationVariables = Exact<{
  id: string | number;
  state: DirectoryGroupState;
}>;


export type UpdateDirectoryGroupStateMutation = { event: { occurredAt: string, previousState: DirectoryGroupState | null, entity: { id: string, publicId: string, code: string, state: DirectoryGroupState, updatedAt: string, score: string, labels: Array<string> } } };

export type OnDirectoryGroupChangedSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type OnDirectoryGroupChangedSubscription = { onDirectoryGroupChanged: { occurredAt: string, entity: { id: string, publicId: string, code: string, state: DirectoryGroupState, updatedAt: string, score: string, labels: Array<string> } } };

export type ListApiKeyQueryVariables = Exact<{
  filter?: ApiKeyFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListApiKeyQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: ApiKeyState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'ApiKey', id: string, publicId: string, code: string, state: ApiKeyState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'ApiKeyEntry', summary: string, owner: { id: string } }
  > };

export type UpdateApiKeyStateMutationVariables = Exact<{
  id: string | number;
  state: ApiKeyState;
}>;


export type UpdateApiKeyStateMutation = { event: { occurredAt: string, previousState: ApiKeyState | null, entity: { id: string, publicId: string, code: string, state: ApiKeyState, updatedAt: string, score: string, labels: Array<string> } } };

export type OnApiKeyChangedSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type OnApiKeyChangedSubscription = { onApiKeyChanged: { occurredAt: string, entity: { id: string, publicId: string, code: string, state: ApiKeyState, updatedAt: string, score: string, labels: Array<string> } } };

export type ListWebhookEndpointQueryVariables = Exact<{
  filter?: WebhookEndpointFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListWebhookEndpointQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: WebhookEndpointState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'WebhookEndpoint', id: string, publicId: string, code: string, state: WebhookEndpointState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'WebhookEndpointEntry', summary: string, owner: { id: string } }
  > };

export type UpdateWebhookEndpointStateMutationVariables = Exact<{
  id: string | number;
  state: WebhookEndpointState;
}>;


export type UpdateWebhookEndpointStateMutation = { event: { occurredAt: string, previousState: WebhookEndpointState | null, entity: { id: string, publicId: string, code: string, state: WebhookEndpointState, updatedAt: string, score: string, labels: Array<string> } } };

export type OnWebhookEndpointChangedSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type OnWebhookEndpointChangedSubscription = { onWebhookEndpointChanged: { occurredAt: string, entity: { id: string, publicId: string, code: string, state: WebhookEndpointState, updatedAt: string, score: string, labels: Array<string> } } };

export type ListWebhookDeliveryQueryVariables = Exact<{
  filter?: WebhookDeliveryFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListWebhookDeliveryQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: WebhookDeliveryState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'WebhookDelivery', id: string, publicId: string, code: string, state: WebhookDeliveryState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'WebhookDeliveryEntry', summary: string, owner: { id: string } }
  > };

export type UpdateWebhookDeliveryStateMutationVariables = Exact<{
  id: string | number;
  state: WebhookDeliveryState;
}>;


export type UpdateWebhookDeliveryStateMutation = { event: { occurredAt: string, previousState: WebhookDeliveryState | null, entity: { id: string, publicId: string, code: string, state: WebhookDeliveryState, updatedAt: string, score: string, labels: Array<string> } } };

export type OnWebhookDeliveryChangedSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type OnWebhookDeliveryChangedSubscription = { onWebhookDeliveryChanged: { occurredAt: string, entity: { id: string, publicId: string, code: string, state: WebhookDeliveryState, updatedAt: string, score: string, labels: Array<string> } } };

export type ListEventStreamQueryVariables = Exact<{
  filter?: EventStreamFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListEventStreamQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: EventStreamState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'EventStream', id: string, publicId: string, code: string, state: EventStreamState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'EventStreamEntry', summary: string, owner: { id: string } }
  > };

export type UpdateEventStreamStateMutationVariables = Exact<{
  id: string | number;
  state: EventStreamState;
}>;


export type UpdateEventStreamStateMutation = { event: { occurredAt: string, previousState: EventStreamState | null, entity: { id: string, publicId: string, code: string, state: EventStreamState, updatedAt: string, score: string, labels: Array<string> } } };

export type OnEventStreamChangedSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type OnEventStreamChangedSubscription = { onEventStreamChanged: { occurredAt: string, entity: { id: string, publicId: string, code: string, state: EventStreamState, updatedAt: string, score: string, labels: Array<string> } } };

export type ListEventSubscriptionQueryVariables = Exact<{
  filter?: EventSubscriptionFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListEventSubscriptionQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: EventSubscriptionState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'EventSubscription', id: string, publicId: string, code: string, state: EventSubscriptionState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'EventSubscriptionEntry', summary: string, owner: { id: string } }
  > };

export type UpdateEventSubscriptionStateMutationVariables = Exact<{
  id: string | number;
  state: EventSubscriptionState;
}>;


export type UpdateEventSubscriptionStateMutation = { event: { occurredAt: string, previousState: EventSubscriptionState | null, entity: { id: string, publicId: string, code: string, state: EventSubscriptionState, updatedAt: string, score: string, labels: Array<string> } } };

export type OnEventSubscriptionChangedSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type OnEventSubscriptionChangedSubscription = { onEventSubscriptionChanged: { occurredAt: string, entity: { id: string, publicId: string, code: string, state: EventSubscriptionState, updatedAt: string, score: string, labels: Array<string> } } };

export type ListDeadLetterItemQueryVariables = Exact<{
  filter?: DeadLetterItemFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListDeadLetterItemQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: DeadLetterItemState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'DeadLetterItem', id: string, publicId: string, code: string, state: DeadLetterItemState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'DeadLetterItemEntry', summary: string, owner: { id: string } }
  > };

export type UpdateDeadLetterItemStateMutationVariables = Exact<{
  id: string | number;
  state: DeadLetterItemState;
}>;


export type UpdateDeadLetterItemStateMutation = { event: { occurredAt: string, previousState: DeadLetterItemState | null, entity: { id: string, publicId: string, code: string, state: DeadLetterItemState, updatedAt: string, score: string, labels: Array<string> } } };

export type OnDeadLetterItemChangedSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type OnDeadLetterItemChangedSubscription = { onDeadLetterItemChanged: { occurredAt: string, entity: { id: string, publicId: string, code: string, state: DeadLetterItemState, updatedAt: string, score: string, labels: Array<string> } } };

export type ListQueuePartitionQueryVariables = Exact<{
  filter?: QueuePartitionFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListQueuePartitionQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: QueuePartitionState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'QueuePartition', id: string, publicId: string, code: string, state: QueuePartitionState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'QueuePartitionEntry', summary: string, owner: { id: string } }
  > };

export type UpdateQueuePartitionStateMutationVariables = Exact<{
  id: string | number;
  state: QueuePartitionState;
}>;


export type UpdateQueuePartitionStateMutation = { event: { occurredAt: string, previousState: QueuePartitionState | null, entity: { id: string, publicId: string, code: string, state: QueuePartitionState, updatedAt: string, score: string, labels: Array<string> } } };

export type OnQueuePartitionChangedSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type OnQueuePartitionChangedSubscription = { onQueuePartitionChanged: { occurredAt: string, entity: { id: string, publicId: string, code: string, state: QueuePartitionState, updatedAt: string, score: string, labels: Array<string> } } };

export type ListWorkerPoolQueryVariables = Exact<{
  filter?: WorkerPoolFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListWorkerPoolQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: WorkerPoolState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'WorkerPool', id: string, publicId: string, code: string, state: WorkerPoolState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'WorkerPoolEntry', summary: string, owner: { id: string } }
  > };

export type UpdateWorkerPoolStateMutationVariables = Exact<{
  id: string | number;
  state: WorkerPoolState;
}>;


export type UpdateWorkerPoolStateMutation = { event: { occurredAt: string, previousState: WorkerPoolState | null, entity: { id: string, publicId: string, code: string, state: WorkerPoolState, updatedAt: string, score: string, labels: Array<string> } } };

export type OnWorkerPoolChangedSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type OnWorkerPoolChangedSubscription = { onWorkerPoolChanged: { occurredAt: string, entity: { id: string, publicId: string, code: string, state: WorkerPoolState, updatedAt: string, score: string, labels: Array<string> } } };

export type ListJobDefinitionQueryVariables = Exact<{
  filter?: JobDefinitionFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListJobDefinitionQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: JobDefinitionState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'JobDefinition', id: string, publicId: string, code: string, state: JobDefinitionState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'JobDefinitionEntry', summary: string, owner: { id: string } }
  > };

export type UpdateJobDefinitionStateMutationVariables = Exact<{
  id: string | number;
  state: JobDefinitionState;
}>;


export type UpdateJobDefinitionStateMutation = { event: { occurredAt: string, previousState: JobDefinitionState | null, entity: { id: string, publicId: string, code: string, state: JobDefinitionState, updatedAt: string, score: string, labels: Array<string> } } };

export type OnJobDefinitionChangedSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type OnJobDefinitionChangedSubscription = { onJobDefinitionChanged: { occurredAt: string, entity: { id: string, publicId: string, code: string, state: JobDefinitionState, updatedAt: string, score: string, labels: Array<string> } } };

export type ListJobExecutionQueryVariables = Exact<{
  filter?: JobExecutionFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListJobExecutionQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: JobExecutionState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'JobExecution', id: string, publicId: string, code: string, state: JobExecutionState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'JobExecutionEntry', summary: string, owner: { id: string } }
  > };

export type UpdateJobExecutionStateMutationVariables = Exact<{
  id: string | number;
  state: JobExecutionState;
}>;


export type UpdateJobExecutionStateMutation = { event: { occurredAt: string, previousState: JobExecutionState | null, entity: { id: string, publicId: string, code: string, state: JobExecutionState, updatedAt: string, score: string, labels: Array<string> } } };

export type OnJobExecutionChangedSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type OnJobExecutionChangedSubscription = { onJobExecutionChanged: { occurredAt: string, entity: { id: string, publicId: string, code: string, state: JobExecutionState, updatedAt: string, score: string, labels: Array<string> } } };

export type ListCronScheduleQueryVariables = Exact<{
  filter?: CronScheduleFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListCronScheduleQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: CronScheduleState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'CronSchedule', id: string, publicId: string, code: string, state: CronScheduleState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'CronScheduleEntry', summary: string, owner: { id: string } }
  > };

export type UpdateCronScheduleStateMutationVariables = Exact<{
  id: string | number;
  state: CronScheduleState;
}>;


export type UpdateCronScheduleStateMutation = { event: { occurredAt: string, previousState: CronScheduleState | null, entity: { id: string, publicId: string, code: string, state: CronScheduleState, updatedAt: string, score: string, labels: Array<string> } } };

export type OnCronScheduleChangedSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type OnCronScheduleChangedSubscription = { onCronScheduleChanged: { occurredAt: string, entity: { id: string, publicId: string, code: string, state: CronScheduleState, updatedAt: string, score: string, labels: Array<string> } } };

export type ListWorkflowGraphQueryVariables = Exact<{
  filter?: WorkflowGraphFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListWorkflowGraphQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: WorkflowGraphState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'WorkflowGraph', id: string, publicId: string, code: string, state: WorkflowGraphState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'WorkflowGraphEntry', summary: string, owner: { id: string } }
  > };

export type UpdateWorkflowGraphStateMutationVariables = Exact<{
  id: string | number;
  state: WorkflowGraphState;
}>;


export type UpdateWorkflowGraphStateMutation = { event: { occurredAt: string, previousState: WorkflowGraphState | null, entity: { id: string, publicId: string, code: string, state: WorkflowGraphState, updatedAt: string, score: string, labels: Array<string> } } };

export type OnWorkflowGraphChangedSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type OnWorkflowGraphChangedSubscription = { onWorkflowGraphChanged: { occurredAt: string, entity: { id: string, publicId: string, code: string, state: WorkflowGraphState, updatedAt: string, score: string, labels: Array<string> } } };

export type ListWorkflowStepQueryVariables = Exact<{
  filter?: WorkflowStepFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListWorkflowStepQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: WorkflowStepState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'WorkflowStep', id: string, publicId: string, code: string, state: WorkflowStepState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'WorkflowStepEntry', summary: string, owner: { id: string } }
  > };

export type UpdateWorkflowStepStateMutationVariables = Exact<{
  id: string | number;
  state: WorkflowStepState;
}>;


export type UpdateWorkflowStepStateMutation = { event: { occurredAt: string, previousState: WorkflowStepState | null, entity: { id: string, publicId: string, code: string, state: WorkflowStepState, updatedAt: string, score: string, labels: Array<string> } } };

export type OnWorkflowStepChangedSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type OnWorkflowStepChangedSubscription = { onWorkflowStepChanged: { occurredAt: string, entity: { id: string, publicId: string, code: string, state: WorkflowStepState, updatedAt: string, score: string, labels: Array<string> } } };

export type ListWorkflowRunQueryVariables = Exact<{
  filter?: WorkflowRunFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListWorkflowRunQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: WorkflowRunState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'WorkflowRun', id: string, publicId: string, code: string, state: WorkflowRunState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'WorkflowRunEntry', summary: string, owner: { id: string } }
  > };

export type UpdateWorkflowRunStateMutationVariables = Exact<{
  id: string | number;
  state: WorkflowRunState;
}>;


export type UpdateWorkflowRunStateMutation = { event: { occurredAt: string, previousState: WorkflowRunState | null, entity: { id: string, publicId: string, code: string, state: WorkflowRunState, updatedAt: string, score: string, labels: Array<string> } } };

export type OnWorkflowRunChangedSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type OnWorkflowRunChangedSubscription = { onWorkflowRunChanged: { occurredAt: string, entity: { id: string, publicId: string, code: string, state: WorkflowRunState, updatedAt: string, score: string, labels: Array<string> } } };

export type ListArtifactBuildQueryVariables = Exact<{
  filter?: ArtifactBuildFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListArtifactBuildQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: ArtifactBuildState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'ArtifactBuild', id: string, publicId: string, code: string, state: ArtifactBuildState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'ArtifactBuildEntry', summary: string, owner: { id: string } }
  > };

export type UpdateArtifactBuildStateMutationVariables = Exact<{
  id: string | number;
  state: ArtifactBuildState;
}>;


export type UpdateArtifactBuildStateMutation = { event: { occurredAt: string, previousState: ArtifactBuildState | null, entity: { id: string, publicId: string, code: string, state: ArtifactBuildState, updatedAt: string, score: string, labels: Array<string> } } };

export type OnArtifactBuildChangedSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type OnArtifactBuildChangedSubscription = { onArtifactBuildChanged: { occurredAt: string, entity: { id: string, publicId: string, code: string, state: ArtifactBuildState, updatedAt: string, score: string, labels: Array<string> } } };

export type ListContainerImageQueryVariables = Exact<{
  filter?: ContainerImageFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListContainerImageQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: ContainerImageState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'ContainerImage', id: string, publicId: string, code: string, state: ContainerImageState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'ContainerImageEntry', summary: string, owner: { id: string } }
  > };

export type UpdateContainerImageStateMutationVariables = Exact<{
  id: string | number;
  state: ContainerImageState;
}>;


export type UpdateContainerImageStateMutation = { event: { occurredAt: string, previousState: ContainerImageState | null, entity: { id: string, publicId: string, code: string, state: ContainerImageState, updatedAt: string, score: string, labels: Array<string> } } };

export type OnContainerImageChangedSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type OnContainerImageChangedSubscription = { onContainerImageChanged: { occurredAt: string, entity: { id: string, publicId: string, code: string, state: ContainerImageState, updatedAt: string, score: string, labels: Array<string> } } };

export type ListReleaseChannelQueryVariables = Exact<{
  filter?: ReleaseChannelFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListReleaseChannelQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: ReleaseChannelState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'ReleaseChannel', id: string, publicId: string, code: string, state: ReleaseChannelState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'ReleaseChannelEntry', summary: string, owner: { id: string } }
  > };

export type UpdateReleaseChannelStateMutationVariables = Exact<{
  id: string | number;
  state: ReleaseChannelState;
}>;


export type UpdateReleaseChannelStateMutation = { event: { occurredAt: string, previousState: ReleaseChannelState | null, entity: { id: string, publicId: string, code: string, state: ReleaseChannelState, updatedAt: string, score: string, labels: Array<string> } } };

export type OnReleaseChannelChangedSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type OnReleaseChannelChangedSubscription = { onReleaseChannelChanged: { occurredAt: string, entity: { id: string, publicId: string, code: string, state: ReleaseChannelState, updatedAt: string, score: string, labels: Array<string> } } };

export type ListDeploymentPlanQueryVariables = Exact<{
  filter?: DeploymentPlanFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListDeploymentPlanQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: DeploymentPlanState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'DeploymentPlan', id: string, publicId: string, code: string, state: DeploymentPlanState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'DeploymentPlanEntry', summary: string, owner: { id: string } }
  > };

export type UpdateDeploymentPlanStateMutationVariables = Exact<{
  id: string | number;
  state: DeploymentPlanState;
}>;


export type UpdateDeploymentPlanStateMutation = { event: { occurredAt: string, previousState: DeploymentPlanState | null, entity: { id: string, publicId: string, code: string, state: DeploymentPlanState, updatedAt: string, score: string, labels: Array<string> } } };

export type OnDeploymentPlanChangedSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type OnDeploymentPlanChangedSubscription = { onDeploymentPlanChanged: { occurredAt: string, entity: { id: string, publicId: string, code: string, state: DeploymentPlanState, updatedAt: string, score: string, labels: Array<string> } } };

export type ListRolloutStageQueryVariables = Exact<{
  filter?: RolloutStageFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListRolloutStageQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: RolloutStageState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'RolloutStage', id: string, publicId: string, code: string, state: RolloutStageState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'RolloutStageEntry', summary: string, owner: { id: string } }
  > };

export type UpdateRolloutStageStateMutationVariables = Exact<{
  id: string | number;
  state: RolloutStageState;
}>;


export type UpdateRolloutStageStateMutation = { event: { occurredAt: string, previousState: RolloutStageState | null, entity: { id: string, publicId: string, code: string, state: RolloutStageState, updatedAt: string, score: string, labels: Array<string> } } };

export type OnRolloutStageChangedSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type OnRolloutStageChangedSubscription = { onRolloutStageChanged: { occurredAt: string, entity: { id: string, publicId: string, code: string, state: RolloutStageState, updatedAt: string, score: string, labels: Array<string> } } };

export type ListCanaryMetricQueryVariables = Exact<{
  filter?: CanaryMetricFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListCanaryMetricQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: CanaryMetricState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'CanaryMetric', id: string, publicId: string, code: string, state: CanaryMetricState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'CanaryMetricEntry', summary: string, owner: { id: string } }
  > };

export type UpdateCanaryMetricStateMutationVariables = Exact<{
  id: string | number;
  state: CanaryMetricState;
}>;


export type UpdateCanaryMetricStateMutation = { event: { occurredAt: string, previousState: CanaryMetricState | null, entity: { id: string, publicId: string, code: string, state: CanaryMetricState, updatedAt: string, score: string, labels: Array<string> } } };

export type OnCanaryMetricChangedSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type OnCanaryMetricChangedSubscription = { onCanaryMetricChanged: { occurredAt: string, entity: { id: string, publicId: string, code: string, state: CanaryMetricState, updatedAt: string, score: string, labels: Array<string> } } };

export type ListFeatureFlagQueryVariables = Exact<{
  filter?: FeatureFlagFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListFeatureFlagQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: FeatureFlagState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'FeatureFlag', id: string, publicId: string, code: string, state: FeatureFlagState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'FeatureFlagEntry', summary: string, owner: { id: string } }
  > };

export type UpdateFeatureFlagStateMutationVariables = Exact<{
  id: string | number;
  state: FeatureFlagState;
}>;


export type UpdateFeatureFlagStateMutation = { event: { occurredAt: string, previousState: FeatureFlagState | null, entity: { id: string, publicId: string, code: string, state: FeatureFlagState, updatedAt: string, score: string, labels: Array<string> } } };

export type OnFeatureFlagChangedSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type OnFeatureFlagChangedSubscription = { onFeatureFlagChanged: { occurredAt: string, entity: { id: string, publicId: string, code: string, state: FeatureFlagState, updatedAt: string, score: string, labels: Array<string> } } };

export type ListFlagRuleQueryVariables = Exact<{
  filter?: FlagRuleFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListFlagRuleQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: FlagRuleState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'FlagRule', id: string, publicId: string, code: string, state: FlagRuleState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'FlagRuleEntry', summary: string, owner: { id: string } }
  > };

export type UpdateFlagRuleStateMutationVariables = Exact<{
  id: string | number;
  state: FlagRuleState;
}>;


export type UpdateFlagRuleStateMutation = { event: { occurredAt: string, previousState: FlagRuleState | null, entity: { id: string, publicId: string, code: string, state: FlagRuleState, updatedAt: string, score: string, labels: Array<string> } } };

export type OnFlagRuleChangedSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type OnFlagRuleChangedSubscription = { onFlagRuleChanged: { occurredAt: string, entity: { id: string, publicId: string, code: string, state: FlagRuleState, updatedAt: string, score: string, labels: Array<string> } } };

export type ListExperimentArmQueryVariables = Exact<{
  filter?: ExperimentArmFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListExperimentArmQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: ExperimentArmState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'ExperimentArm', id: string, publicId: string, code: string, state: ExperimentArmState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'ExperimentArmEntry', summary: string, owner: { id: string } }
  > };

export type ListTelemetrySpanQueryVariables = Exact<{
  filter?: TelemetrySpanFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListTelemetrySpanQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: TelemetrySpanState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'TelemetrySpan', id: string, publicId: string, code: string, state: TelemetrySpanState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'TelemetrySpanEntry', summary: string, owner: { id: string } }
  > };

export type ListMetricSeriesQueryVariables = Exact<{
  filter?: MetricSeriesFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListMetricSeriesQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: MetricSeriesState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'MetricSeries', id: string, publicId: string, code: string, state: MetricSeriesState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'MetricSeriesEntry', summary: string, owner: { id: string } }
  > };

export type ListAlertRuleQueryVariables = Exact<{
  filter?: AlertRuleFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListAlertRuleQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: AlertRuleState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'AlertRule', id: string, publicId: string, code: string, state: AlertRuleState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'AlertRuleEntry', summary: string, owner: { id: string } }
  > };

export type ListAlertIncidentQueryVariables = Exact<{
  filter?: AlertIncidentFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListAlertIncidentQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: AlertIncidentState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'AlertIncident', id: string, publicId: string, code: string, state: AlertIncidentState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'AlertIncidentEntry', summary: string, owner: { id: string } }
  > };

export type ListEscalationPolicyQueryVariables = Exact<{
  filter?: EscalationPolicyFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListEscalationPolicyQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: EscalationPolicyState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'EscalationPolicy', id: string, publicId: string, code: string, state: EscalationPolicyState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'EscalationPolicyEntry', summary: string, owner: { id: string } }
  > };

export type ListOnCallShiftQueryVariables = Exact<{
  filter?: OnCallShiftFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListOnCallShiftQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: OnCallShiftState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'OnCallShift', id: string, publicId: string, code: string, state: OnCallShiftState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'OnCallShiftEntry', summary: string, owner: { id: string } }
  > };

export type ListStatusPageQueryVariables = Exact<{
  filter?: StatusPageFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListStatusPageQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: StatusPageState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'StatusPage', id: string, publicId: string, code: string, state: StatusPageState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'StatusPageEntry', summary: string, owner: { id: string } }
  > };

export type ListStatusComponentQueryVariables = Exact<{
  filter?: StatusComponentFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListStatusComponentQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: StatusComponentState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'StatusComponent', id: string, publicId: string, code: string, state: StatusComponentState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'StatusComponentEntry', summary: string, owner: { id: string } }
  > };

export type ListMaintenanceWindowQueryVariables = Exact<{
  filter?: MaintenanceWindowFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListMaintenanceWindowQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: MaintenanceWindowState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'MaintenanceWindow', id: string, publicId: string, code: string, state: MaintenanceWindowState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'MaintenanceWindowEntry', summary: string, owner: { id: string } }
  > };

export type ListLogArchiveQueryVariables = Exact<{
  filter?: LogArchiveFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListLogArchiveQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: LogArchiveState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'LogArchive', id: string, publicId: string, code: string, state: LogArchiveState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'LogArchiveEntry', summary: string, owner: { id: string } }
  > };

export type ListTraceSampleQueryVariables = Exact<{
  filter?: TraceSampleFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListTraceSampleQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: TraceSampleState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'TraceSample', id: string, publicId: string, code: string, state: TraceSampleState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'TraceSampleEntry', summary: string, owner: { id: string } }
  > };

export type ListDashboardPanelQueryVariables = Exact<{
  filter?: DashboardPanelFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListDashboardPanelQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: DashboardPanelState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'DashboardPanel', id: string, publicId: string, code: string, state: DashboardPanelState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'DashboardPanelEntry', summary: string, owner: { id: string } }
  > };

export type ListSavedQueryQueryVariables = Exact<{
  filter?: SavedQueryFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListSavedQueryQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: SavedQueryState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'SavedQuery', id: string, publicId: string, code: string, state: SavedQueryState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'SavedQueryEntry', summary: string, owner: { id: string } }
  > };

export type ListDataSourceQueryVariables = Exact<{
  filter?: DataSourceFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListDataSourceQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: DataSourceState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'DataSource', id: string, publicId: string, code: string, state: DataSourceState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'DataSourceEntry', summary: string, owner: { id: string } }
  > };

export type ListDataPipelineQueryVariables = Exact<{
  filter?: DataPipelineFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListDataPipelineQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: DataPipelineState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'DataPipeline', id: string, publicId: string, code: string, state: DataPipelineState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'DataPipelineEntry', summary: string, owner: { id: string } }
  > };

export type ListPipelineStageQueryVariables = Exact<{
  filter?: PipelineStageFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListPipelineStageQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: PipelineStageState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'PipelineStage', id: string, publicId: string, code: string, state: PipelineStageState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'PipelineStageEntry', summary: string, owner: { id: string } }
  > };

export type ListTransformRuleQueryVariables = Exact<{
  filter?: TransformRuleFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListTransformRuleQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: TransformRuleState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'TransformRule', id: string, publicId: string, code: string, state: TransformRuleState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'TransformRuleEntry', summary: string, owner: { id: string } }
  > };

export type ListSchemaRegistryQueryVariables = Exact<{
  filter?: SchemaRegistryFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListSchemaRegistryQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: SchemaRegistryState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'SchemaRegistry', id: string, publicId: string, code: string, state: SchemaRegistryState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'SchemaRegistryEntry', summary: string, owner: { id: string } }
  > };

export type ListDatasetSnapshotQueryVariables = Exact<{
  filter?: DatasetSnapshotFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListDatasetSnapshotQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: DatasetSnapshotState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'DatasetSnapshot', id: string, publicId: string, code: string, state: DatasetSnapshotState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'DatasetSnapshotEntry', summary: string, owner: { id: string } }
  > };

export type ListPartitionIndexQueryVariables = Exact<{
  filter?: PartitionIndexFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListPartitionIndexQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: PartitionIndexState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'PartitionIndex', id: string, publicId: string, code: string, state: PartitionIndexState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'PartitionIndexEntry', summary: string, owner: { id: string } }
  > };

export type ListLineageEdgeQueryVariables = Exact<{
  filter?: LineageEdgeFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListLineageEdgeQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: LineageEdgeState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'LineageEdge', id: string, publicId: string, code: string, state: LineageEdgeState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'LineageEdgeEntry', summary: string, owner: { id: string } }
  > };

export type ListQualityCheckQueryVariables = Exact<{
  filter?: QualityCheckFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListQualityCheckQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: QualityCheckState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'QualityCheck', id: string, publicId: string, code: string, state: QualityCheckState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'QualityCheckEntry', summary: string, owner: { id: string } }
  > };

export type ListAnomalySignalQueryVariables = Exact<{
  filter?: AnomalySignalFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListAnomalySignalQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: AnomalySignalState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'AnomalySignal', id: string, publicId: string, code: string, state: AnomalySignalState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'AnomalySignalEntry', summary: string, owner: { id: string } }
  > };

export type ListCatalogAssetQueryVariables = Exact<{
  filter?: CatalogAssetFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListCatalogAssetQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: CatalogAssetState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'CatalogAsset', id: string, publicId: string, code: string, state: CatalogAssetState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'CatalogAssetEntry', summary: string, owner: { id: string } }
  > };

export type ListGlossaryTermQueryVariables = Exact<{
  filter?: GlossaryTermFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListGlossaryTermQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: GlossaryTermState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'GlossaryTerm', id: string, publicId: string, code: string, state: GlossaryTermState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'GlossaryTermEntry', summary: string, owner: { id: string } }
  > };

export type ListOwnershipTagQueryVariables = Exact<{
  filter?: OwnershipTagFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListOwnershipTagQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: OwnershipTagState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'OwnershipTag', id: string, publicId: string, code: string, state: OwnershipTagState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'OwnershipTagEntry', summary: string, owner: { id: string } }
  > };

export type ListRetentionPolicyQueryVariables = Exact<{
  filter?: RetentionPolicyFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListRetentionPolicyQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: RetentionPolicyState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'RetentionPolicy', id: string, publicId: string, code: string, state: RetentionPolicyState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'RetentionPolicyEntry', summary: string, owner: { id: string } }
  > };

export type ListExportTaskQueryVariables = Exact<{
  filter?: ExportTaskFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListExportTaskQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: ExportTaskState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'ExportTask', id: string, publicId: string, code: string, state: ExportTaskState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'ExportTaskEntry', summary: string, owner: { id: string } }
  > };

export type ListImportBatchQueryVariables = Exact<{
  filter?: ImportBatchFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListImportBatchQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: ImportBatchState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'ImportBatch', id: string, publicId: string, code: string, state: ImportBatchState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'ImportBatchEntry', summary: string, owner: { id: string } }
  > };

export type ListSyncConnectorQueryVariables = Exact<{
  filter?: SyncConnectorFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListSyncConnectorQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: SyncConnectorState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'SyncConnector', id: string, publicId: string, code: string, state: SyncConnectorState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'SyncConnectorEntry', summary: string, owner: { id: string } }
  > };

export type ListSyncCursorQueryVariables = Exact<{
  filter?: SyncCursorFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListSyncCursorQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: SyncCursorState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'SyncCursor', id: string, publicId: string, code: string, state: SyncCursorState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'SyncCursorEntry', summary: string, owner: { id: string } }
  > };

export type ListFieldMappingQueryVariables = Exact<{
  filter?: FieldMappingFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListFieldMappingQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: FieldMappingState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'FieldMapping', id: string, publicId: string, code: string, state: FieldMappingState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'FieldMappingEntry', summary: string, owner: { id: string } }
  > };

export type ListConflictRecordQueryVariables = Exact<{
  filter?: ConflictRecordFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListConflictRecordQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: ConflictRecordState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'ConflictRecord', id: string, publicId: string, code: string, state: ConflictRecordState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'ConflictRecordEntry', summary: string, owner: { id: string } }
  > };

export type ListBackupArchiveQueryVariables = Exact<{
  filter?: BackupArchiveFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListBackupArchiveQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: BackupArchiveState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'BackupArchive', id: string, publicId: string, code: string, state: BackupArchiveState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'BackupArchiveEntry', summary: string, owner: { id: string } }
  > };

export type ListRestorePointQueryVariables = Exact<{
  filter?: RestorePointFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListRestorePointQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: RestorePointState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'RestorePoint', id: string, publicId: string, code: string, state: RestorePointState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'RestorePointEntry', summary: string, owner: { id: string } }
  > };

export type ListStorageBucketQueryVariables = Exact<{
  filter?: StorageBucketFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListStorageBucketQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: StorageBucketState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'StorageBucket', id: string, publicId: string, code: string, state: StorageBucketState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'StorageBucketEntry', summary: string, owner: { id: string } }
  > };

export type ListObjectVersionQueryVariables = Exact<{
  filter?: ObjectVersionFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListObjectVersionQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: ObjectVersionState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'ObjectVersion', id: string, publicId: string, code: string, state: ObjectVersionState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'ObjectVersionEntry', summary: string, owner: { id: string } }
  > };

export type ListLifecycleRuleQueryVariables = Exact<{
  filter?: LifecycleRuleFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListLifecycleRuleQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: LifecycleRuleState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'LifecycleRule', id: string, publicId: string, code: string, state: LifecycleRuleState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'LifecycleRuleEntry', summary: string, owner: { id: string } }
  > };

export type ListReplicationLinkQueryVariables = Exact<{
  filter?: ReplicationLinkFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListReplicationLinkQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: ReplicationLinkState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'ReplicationLink', id: string, publicId: string, code: string, state: ReplicationLinkState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'ReplicationLinkEntry', summary: string, owner: { id: string } }
  > };

export type ListCacheClusterQueryVariables = Exact<{
  filter?: CacheClusterFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListCacheClusterQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: CacheClusterState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'CacheCluster', id: string, publicId: string, code: string, state: CacheClusterState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'CacheClusterEntry', summary: string, owner: { id: string } }
  > };

export type ListCacheKeyQueryVariables = Exact<{
  filter?: CacheKeyFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListCacheKeyQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: CacheKeyState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'CacheKey', id: string, publicId: string, code: string, state: CacheKeyState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'CacheKeyEntry', summary: string, owner: { id: string } }
  > };

export type ListRateLimitBucketQueryVariables = Exact<{
  filter?: RateLimitBucketFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListRateLimitBucketQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: RateLimitBucketState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'RateLimitBucket', id: string, publicId: string, code: string, state: RateLimitBucketState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'RateLimitBucketEntry', summary: string, owner: { id: string } }
  > };

export type ListCircuitBreakerQueryVariables = Exact<{
  filter?: CircuitBreakerFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListCircuitBreakerQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: CircuitBreakerState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'CircuitBreaker', id: string, publicId: string, code: string, state: CircuitBreakerState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'CircuitBreakerEntry', summary: string, owner: { id: string } }
  > };

export type ListTrafficRouteQueryVariables = Exact<{
  filter?: TrafficRouteFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListTrafficRouteQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: TrafficRouteState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'TrafficRoute', id: string, publicId: string, code: string, state: TrafficRouteState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'TrafficRouteEntry', summary: string, owner: { id: string } }
  > };

export type ListLoadBalancerQueryVariables = Exact<{
  filter?: LoadBalancerFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListLoadBalancerQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: LoadBalancerState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'LoadBalancer', id: string, publicId: string, code: string, state: LoadBalancerState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'LoadBalancerEntry', summary: string, owner: { id: string } }
  > };

export type ListIngressRuleQueryVariables = Exact<{
  filter?: IngressRuleFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListIngressRuleQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: IngressRuleState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'IngressRule', id: string, publicId: string, code: string, state: IngressRuleState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'IngressRuleEntry', summary: string, owner: { id: string } }
  > };

export type ListFirewallRuleQueryVariables = Exact<{
  filter?: FirewallRuleFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListFirewallRuleQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: FirewallRuleState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'FirewallRule', id: string, publicId: string, code: string, state: FirewallRuleState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'FirewallRuleEntry', summary: string, owner: { id: string } }
  > };

export type ListDnsZoneQueryVariables = Exact<{
  filter?: DnsZoneFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListDnsZoneQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: DnsZoneState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'DnsZone', id: string, publicId: string, code: string, state: DnsZoneState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'DnsZoneEntry', summary: string, owner: { id: string } }
  > };

export type ListDnsRecordQueryVariables = Exact<{
  filter?: DnsRecordFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListDnsRecordQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: DnsRecordState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'DnsRecord', id: string, publicId: string, code: string, state: DnsRecordState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'DnsRecordEntry', summary: string, owner: { id: string } }
  > };

export type ListVpcNetworkQueryVariables = Exact<{
  filter?: VpcNetworkFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListVpcNetworkQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: VpcNetworkState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'VpcNetwork', id: string, publicId: string, code: string, state: VpcNetworkState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'VpcNetworkEntry', summary: string, owner: { id: string } }
  > };

export type ListSubnetAllocationQueryVariables = Exact<{
  filter?: SubnetAllocationFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListSubnetAllocationQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: SubnetAllocationState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'SubnetAllocation', id: string, publicId: string, code: string, state: SubnetAllocationState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'SubnetAllocationEntry', summary: string, owner: { id: string } }
  > };

export type ListGatewayPeerQueryVariables = Exact<{
  filter?: GatewayPeerFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListGatewayPeerQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: GatewayPeerState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'GatewayPeer', id: string, publicId: string, code: string, state: GatewayPeerState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'GatewayPeerEntry', summary: string, owner: { id: string } }
  > };

export type ListTunnelEndpointQueryVariables = Exact<{
  filter?: TunnelEndpointFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListTunnelEndpointQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: TunnelEndpointState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'TunnelEndpoint', id: string, publicId: string, code: string, state: TunnelEndpointState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'TunnelEndpointEntry', summary: string, owner: { id: string } }
  > };

export type ListComputeNodeQueryVariables = Exact<{
  filter?: ComputeNodeFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListComputeNodeQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: ComputeNodeState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'ComputeNode', id: string, publicId: string, code: string, state: ComputeNodeState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'ComputeNodeEntry', summary: string, owner: { id: string } }
  > };

export type ListNodePoolQueryVariables = Exact<{
  filter?: NodePoolFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListNodePoolQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: NodePoolState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'NodePool', id: string, publicId: string, code: string, state: NodePoolState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'NodePoolEntry', summary: string, owner: { id: string } }
  > };

export type ListVolumeClaimQueryVariables = Exact<{
  filter?: VolumeClaimFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListVolumeClaimQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: VolumeClaimState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'VolumeClaim', id: string, publicId: string, code: string, state: VolumeClaimState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'VolumeClaimEntry', summary: string, owner: { id: string } }
  > };

export type ListSnapshotScheduleQueryVariables = Exact<{
  filter?: SnapshotScheduleFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListSnapshotScheduleQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: SnapshotScheduleState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'SnapshotSchedule', id: string, publicId: string, code: string, state: SnapshotScheduleState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'SnapshotScheduleEntry', summary: string, owner: { id: string } }
  > };

export type ListGpuAllocationQueryVariables = Exact<{
  filter?: GpuAllocationFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListGpuAllocationQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: GpuAllocationState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'GpuAllocation', id: string, publicId: string, code: string, state: GpuAllocationState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'GpuAllocationEntry', summary: string, owner: { id: string } }
  > };

export type ListQuotaUsageQueryVariables = Exact<{
  filter?: QuotaUsageFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListQuotaUsageQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: QuotaUsageState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'QuotaUsage', id: string, publicId: string, code: string, state: QuotaUsageState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'QuotaUsageEntry', summary: string, owner: { id: string } }
  > };

export type ListBillingAccountQueryVariables = Exact<{
  filter?: BillingAccountFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListBillingAccountQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: BillingAccountState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'BillingAccount', id: string, publicId: string, code: string, state: BillingAccountState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'BillingAccountEntry', summary: string, owner: { id: string } }
  > };

export type ListUsageMeterQueryVariables = Exact<{
  filter?: UsageMeterFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListUsageMeterQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: UsageMeterState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'UsageMeter', id: string, publicId: string, code: string, state: UsageMeterState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'UsageMeterEntry', summary: string, owner: { id: string } }
  > };

export type ListRateCardQueryVariables = Exact<{
  filter?: RateCardFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListRateCardQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: RateCardState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'RateCard', id: string, publicId: string, code: string, state: RateCardState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'RateCardEntry', summary: string, owner: { id: string } }
  > };

export type ListTierBracketQueryVariables = Exact<{
  filter?: TierBracketFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListTierBracketQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: TierBracketState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'TierBracket', id: string, publicId: string, code: string, state: TierBracketState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'TierBracketEntry', summary: string, owner: { id: string } }
  > };

export type ListInvoiceCycleQueryVariables = Exact<{
  filter?: InvoiceCycleFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListInvoiceCycleQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: InvoiceCycleState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'InvoiceCycle', id: string, publicId: string, code: string, state: InvoiceCycleState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'InvoiceCycleEntry', summary: string, owner: { id: string } }
  > };

export type ListInvoiceItemQueryVariables = Exact<{
  filter?: InvoiceItemFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListInvoiceItemQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: InvoiceItemState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'InvoiceItem', id: string, publicId: string, code: string, state: InvoiceItemState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'InvoiceItemEntry', summary: string, owner: { id: string } }
  > };

export type ListCreditNoteQueryVariables = Exact<{
  filter?: CreditNoteFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListCreditNoteQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: CreditNoteState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'CreditNote', id: string, publicId: string, code: string, state: CreditNoteState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'CreditNoteEntry', summary: string, owner: { id: string } }
  > };

export type ListPaymentMethodQueryVariables = Exact<{
  filter?: PaymentMethodFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListPaymentMethodQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: PaymentMethodState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'PaymentMethod', id: string, publicId: string, code: string, state: PaymentMethodState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'PaymentMethodEntry', summary: string, owner: { id: string } }
  > };

export type ListPayoutTransferQueryVariables = Exact<{
  filter?: PayoutTransferFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListPayoutTransferQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: PayoutTransferState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'PayoutTransfer', id: string, publicId: string, code: string, state: PayoutTransferState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'PayoutTransferEntry', summary: string, owner: { id: string } }
  > };

export type ListTaxJurisdictionQueryVariables = Exact<{
  filter?: TaxJurisdictionFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListTaxJurisdictionQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: TaxJurisdictionState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'TaxJurisdiction', id: string, publicId: string, code: string, state: TaxJurisdictionState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'TaxJurisdictionEntry', summary: string, owner: { id: string } }
  > };

export type ListTaxExemptionQueryVariables = Exact<{
  filter?: TaxExemptionFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListTaxExemptionQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: TaxExemptionState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'TaxExemption', id: string, publicId: string, code: string, state: TaxExemptionState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'TaxExemptionEntry', summary: string, owner: { id: string } }
  > };

export type ListCouponCodeQueryVariables = Exact<{
  filter?: CouponCodeFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListCouponCodeQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: CouponCodeState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'CouponCode', id: string, publicId: string, code: string, state: CouponCodeState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'CouponCodeEntry', summary: string, owner: { id: string } }
  > };

export type ListPricingPlanQueryVariables = Exact<{
  filter?: PricingPlanFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListPricingPlanQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: PricingPlanState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'PricingPlan', id: string, publicId: string, code: string, state: PricingPlanState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'PricingPlanEntry', summary: string, owner: { id: string } }
  > };

export type ListPlanEntitlementQueryVariables = Exact<{
  filter?: PlanEntitlementFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListPlanEntitlementQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: PlanEntitlementState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'PlanEntitlement', id: string, publicId: string, code: string, state: PlanEntitlementState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'PlanEntitlementEntry', summary: string, owner: { id: string } }
  > };

export type ListSeatAllocationQueryVariables = Exact<{
  filter?: SeatAllocationFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListSeatAllocationQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: SeatAllocationState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'SeatAllocation', id: string, publicId: string, code: string, state: SeatAllocationState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'SeatAllocationEntry', summary: string, owner: { id: string } }
  > };

export type ListLicenseKeyQueryVariables = Exact<{
  filter?: LicenseKeyFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListLicenseKeyQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: LicenseKeyState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'LicenseKey', id: string, publicId: string, code: string, state: LicenseKeyState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'LicenseKeyEntry', summary: string, owner: { id: string } }
  > };

export type ListContractTermQueryVariables = Exact<{
  filter?: ContractTermFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListContractTermQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: ContractTermState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'ContractTerm', id: string, publicId: string, code: string, state: ContractTermState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'ContractTermEntry', summary: string, owner: { id: string } }
  > };

export type ListRenewalQuoteQueryVariables = Exact<{
  filter?: RenewalQuoteFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListRenewalQuoteQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: RenewalQuoteState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'RenewalQuote', id: string, publicId: string, code: string, state: RenewalQuoteState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'RenewalQuoteEntry', summary: string, owner: { id: string } }
  > };

export type ListAccountProfileQueryVariables = Exact<{
  filter?: AccountProfileFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListAccountProfileQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: AccountProfileState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'AccountProfile', id: string, publicId: string, code: string, state: AccountProfileState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'AccountProfileEntry', summary: string, owner: { id: string } }
  > };

export type ListContactPersonQueryVariables = Exact<{
  filter?: ContactPersonFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListContactPersonQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: ContactPersonState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'ContactPerson', id: string, publicId: string, code: string, state: ContactPersonState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'ContactPersonEntry', summary: string, owner: { id: string } }
  > };

export type ListMailingAddressQueryVariables = Exact<{
  filter?: MailingAddressFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListMailingAddressQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: MailingAddressState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'MailingAddress', id: string, publicId: string, code: string, state: MailingAddressState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'MailingAddressEntry', summary: string, owner: { id: string } }
  > };

export type ListSupportCaseQueryVariables = Exact<{
  filter?: SupportCaseFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListSupportCaseQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: SupportCaseState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'SupportCase', id: string, publicId: string, code: string, state: SupportCaseState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'SupportCaseEntry', summary: string, owner: { id: string } }
  > };

export type ListCaseMessageQueryVariables = Exact<{
  filter?: CaseMessageFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListCaseMessageQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: CaseMessageState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'CaseMessage', id: string, publicId: string, code: string, state: CaseMessageState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'CaseMessageEntry', summary: string, owner: { id: string } }
  > };

export type ListSlaTargetQueryVariables = Exact<{
  filter?: SlaTargetFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListSlaTargetQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: SlaTargetState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'SlaTarget', id: string, publicId: string, code: string, state: SlaTargetState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'SlaTargetEntry', summary: string, owner: { id: string } }
  > };

export type ListKnowledgeArticleQueryVariables = Exact<{
  filter?: KnowledgeArticleFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListKnowledgeArticleQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: KnowledgeArticleState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'KnowledgeArticle', id: string, publicId: string, code: string, state: KnowledgeArticleState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'KnowledgeArticleEntry', summary: string, owner: { id: string } }
  > };

export type ListArticleRevisionQueryVariables = Exact<{
  filter?: ArticleRevisionFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListArticleRevisionQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: ArticleRevisionState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'ArticleRevision', id: string, publicId: string, code: string, state: ArticleRevisionState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'ArticleRevisionEntry', summary: string, owner: { id: string } }
  > };

export type ListFeedbackEntryQueryVariables = Exact<{
  filter?: FeedbackEntryFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListFeedbackEntryQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: FeedbackEntryState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'FeedbackEntry', id: string, publicId: string, code: string, state: FeedbackEntryState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'FeedbackEntryEntry', summary: string, owner: { id: string } }
  > };

export type ListSurveyResponseQueryVariables = Exact<{
  filter?: SurveyResponseFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListSurveyResponseQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: SurveyResponseState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'SurveyResponse', id: string, publicId: string, code: string, state: SurveyResponseState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'SurveyResponseEntry', summary: string, owner: { id: string } }
  > };

export type ListAnnouncementPostQueryVariables = Exact<{
  filter?: AnnouncementPostFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListAnnouncementPostQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: AnnouncementPostState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'AnnouncementPost', id: string, publicId: string, code: string, state: AnnouncementPostState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'AnnouncementPostEntry', summary: string, owner: { id: string } }
  > };

export type ListChangelogEntryQueryVariables = Exact<{
  filter?: ChangelogEntryFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListChangelogEntryQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: ChangelogEntryState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'ChangelogEntry', id: string, publicId: string, code: string, state: ChangelogEntryState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'ChangelogEntryEntry', summary: string, owner: { id: string } }
  > };

export type ListNotificationRuleQueryVariables = Exact<{
  filter?: NotificationRuleFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListNotificationRuleQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: NotificationRuleState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'NotificationRule', id: string, publicId: string, code: string, state: NotificationRuleState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'NotificationRuleEntry', summary: string, owner: { id: string } }
  > };

export type ListNotificationLogQueryVariables = Exact<{
  filter?: NotificationLogFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListNotificationLogQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: NotificationLogState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'NotificationLog', id: string, publicId: string, code: string, state: NotificationLogState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'NotificationLogEntry', summary: string, owner: { id: string } }
  > };

export type ListEmailTemplateQueryVariables = Exact<{
  filter?: EmailTemplateFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListEmailTemplateQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: EmailTemplateState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'EmailTemplate', id: string, publicId: string, code: string, state: EmailTemplateState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'EmailTemplateEntry', summary: string, owner: { id: string } }
  > };

export type ListSmsDispatchQueryVariables = Exact<{
  filter?: SmsDispatchFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListSmsDispatchQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: SmsDispatchState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'SmsDispatch', id: string, publicId: string, code: string, state: SmsDispatchState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'SmsDispatchEntry', summary: string, owner: { id: string } }
  > };

export type ListPushDeviceQueryVariables = Exact<{
  filter?: PushDeviceFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListPushDeviceQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: PushDeviceState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'PushDevice', id: string, publicId: string, code: string, state: PushDeviceState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'PushDeviceEntry', summary: string, owner: { id: string } }
  > };

export type ListInboxThreadQueryVariables = Exact<{
  filter?: InboxThreadFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListInboxThreadQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: InboxThreadState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'InboxThread', id: string, publicId: string, code: string, state: InboxThreadState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'InboxThreadEntry', summary: string, owner: { id: string } }
  > };

export type ListChatChannelQueryVariables = Exact<{
  filter?: ChatChannelFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListChatChannelQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: ChatChannelState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'ChatChannel', id: string, publicId: string, code: string, state: ChatChannelState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'ChatChannelEntry', summary: string, owner: { id: string } }
  > };

export type ListChannelMemberQueryVariables = Exact<{
  filter?: ChannelMemberFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListChannelMemberQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: ChannelMemberState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'ChannelMember', id: string, publicId: string, code: string, state: ChannelMemberState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'ChannelMemberEntry', summary: string, owner: { id: string } }
  > };

export type ListDirectMessageQueryVariables = Exact<{
  filter?: DirectMessageFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListDirectMessageQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: DirectMessageState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'DirectMessage', id: string, publicId: string, code: string, state: DirectMessageState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'DirectMessageEntry', summary: string, owner: { id: string } }
  > };

export type ListReactionBadgeQueryVariables = Exact<{
  filter?: ReactionBadgeFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListReactionBadgeQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: ReactionBadgeState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'ReactionBadge', id: string, publicId: string, code: string, state: ReactionBadgeState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'ReactionBadgeEntry', summary: string, owner: { id: string } }
  > };

export type ListFileAttachmentQueryVariables = Exact<{
  filter?: FileAttachmentFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListFileAttachmentQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: FileAttachmentState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'FileAttachment', id: string, publicId: string, code: string, state: FileAttachmentState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'FileAttachmentEntry', summary: string, owner: { id: string } }
  > };

export type ListDocumentFolderQueryVariables = Exact<{
  filter?: DocumentFolderFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListDocumentFolderQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: DocumentFolderState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'DocumentFolder', id: string, publicId: string, code: string, state: DocumentFolderState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'DocumentFolderEntry', summary: string, owner: { id: string } }
  > };

export type ListDocumentPageQueryVariables = Exact<{
  filter?: DocumentPageFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListDocumentPageQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: DocumentPageState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'DocumentPage', id: string, publicId: string, code: string, state: DocumentPageState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'DocumentPageEntry', summary: string, owner: { id: string } }
  > };

export type ListPageCommentQueryVariables = Exact<{
  filter?: PageCommentFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListPageCommentQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: PageCommentState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'PageComment', id: string, publicId: string, code: string, state: PageCommentState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'PageCommentEntry', summary: string, owner: { id: string } }
  > };

export type ListApprovalRequestQueryVariables = Exact<{
  filter?: ApprovalRequestFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListApprovalRequestQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: ApprovalRequestState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'ApprovalRequest', id: string, publicId: string, code: string, state: ApprovalRequestState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'ApprovalRequestEntry', summary: string, owner: { id: string } }
  > };

export type ListReviewChecklistQueryVariables = Exact<{
  filter?: ReviewChecklistFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListReviewChecklistQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: ReviewChecklistState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'ReviewChecklist', id: string, publicId: string, code: string, state: ReviewChecklistState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'ReviewChecklistEntry', summary: string, owner: { id: string } }
  > };

export type ListTaskBoardQueryVariables = Exact<{
  filter?: TaskBoardFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListTaskBoardQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: TaskBoardState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'TaskBoard', id: string, publicId: string, code: string, state: TaskBoardState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'TaskBoardEntry', summary: string, owner: { id: string } }
  > };

export type ListBoardColumnQueryVariables = Exact<{
  filter?: BoardColumnFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListBoardColumnQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: BoardColumnState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'BoardColumn', id: string, publicId: string, code: string, state: BoardColumnState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'BoardColumnEntry', summary: string, owner: { id: string } }
  > };

export type ListSprintCycleQueryVariables = Exact<{
  filter?: SprintCycleFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListSprintCycleQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: SprintCycleState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'SprintCycle', id: string, publicId: string, code: string, state: SprintCycleState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'SprintCycleEntry', summary: string, owner: { id: string } }
  > };

export type ListMilestoneGoalQueryVariables = Exact<{
  filter?: MilestoneGoalFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListMilestoneGoalQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: MilestoneGoalState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'MilestoneGoal', id: string, publicId: string, code: string, state: MilestoneGoalState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'MilestoneGoalEntry', summary: string, owner: { id: string } }
  > };

export type ListRoadmapItemQueryVariables = Exact<{
  filter?: RoadmapItemFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListRoadmapItemQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: RoadmapItemState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'RoadmapItem', id: string, publicId: string, code: string, state: RoadmapItemState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'RoadmapItemEntry', summary: string, owner: { id: string } }
  > };

export type ListRequirementSpecQueryVariables = Exact<{
  filter?: RequirementSpecFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListRequirementSpecQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: RequirementSpecState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'RequirementSpec', id: string, publicId: string, code: string, state: RequirementSpecState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'RequirementSpecEntry', summary: string, owner: { id: string } }
  > };

export type ListDesignAssetQueryVariables = Exact<{
  filter?: DesignAssetFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListDesignAssetQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: DesignAssetState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'DesignAsset', id: string, publicId: string, code: string, state: DesignAssetState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'DesignAssetEntry', summary: string, owner: { id: string } }
  > };

export type ListPrototypeFrameQueryVariables = Exact<{
  filter?: PrototypeFrameFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListPrototypeFrameQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: PrototypeFrameState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'PrototypeFrame', id: string, publicId: string, code: string, state: PrototypeFrameState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'PrototypeFrameEntry', summary: string, owner: { id: string } }
  > };

export type ListTestSuiteQueryVariables = Exact<{
  filter?: TestSuiteFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListTestSuiteQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: TestSuiteState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'TestSuite', id: string, publicId: string, code: string, state: TestSuiteState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'TestSuiteEntry', summary: string, owner: { id: string } }
  > };

export type ListTestCaseQueryVariables = Exact<{
  filter?: TestCaseFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListTestCaseQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: TestCaseState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'TestCase', id: string, publicId: string, code: string, state: TestCaseState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'TestCaseEntry', summary: string, owner: { id: string } }
  > };

export type ListTestRunQueryVariables = Exact<{
  filter?: TestRunFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListTestRunQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: TestRunState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'TestRun', id: string, publicId: string, code: string, state: TestRunState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'TestRunEntry', summary: string, owner: { id: string } }
  > };

export type ListDefectReportQueryVariables = Exact<{
  filter?: DefectReportFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListDefectReportQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: DefectReportState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'DefectReport', id: string, publicId: string, code: string, state: DefectReportState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'DefectReportEntry', summary: string, owner: { id: string } }
  > };

export type ListPatchSetQueryVariables = Exact<{
  filter?: PatchSetFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListPatchSetQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: PatchSetState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'PatchSet', id: string, publicId: string, code: string, state: PatchSetState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'PatchSetEntry', summary: string, owner: { id: string } }
  > };

export type ListCodeRepositoryQueryVariables = Exact<{
  filter?: CodeRepositoryFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListCodeRepositoryQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: CodeRepositoryState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'CodeRepository', id: string, publicId: string, code: string, state: CodeRepositoryState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'CodeRepositoryEntry', summary: string, owner: { id: string } }
  > };

export type ListBranchRuleQueryVariables = Exact<{
  filter?: BranchRuleFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListBranchRuleQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: BranchRuleState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'BranchRule', id: string, publicId: string, code: string, state: BranchRuleState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'BranchRuleEntry', summary: string, owner: { id: string } }
  > };

export type ListCommitRecordQueryVariables = Exact<{
  filter?: CommitRecordFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListCommitRecordQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: CommitRecordState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'CommitRecord', id: string, publicId: string, code: string, state: CommitRecordState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'CommitRecordEntry', summary: string, owner: { id: string } }
  > };

export type ListMergeRequestQueryVariables = Exact<{
  filter?: MergeRequestFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListMergeRequestQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: MergeRequestState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'MergeRequest', id: string, publicId: string, code: string, state: MergeRequestState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'MergeRequestEntry', summary: string, owner: { id: string } }
  > };

export type ListReviewThreadQueryVariables = Exact<{
  filter?: ReviewThreadFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListReviewThreadQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: ReviewThreadState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'ReviewThread', id: string, publicId: string, code: string, state: ReviewThreadState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'ReviewThreadEntry', summary: string, owner: { id: string } }
  > };

export type ListPackageVersionQueryVariables = Exact<{
  filter?: PackageVersionFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListPackageVersionQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: PackageVersionState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'PackageVersion', id: string, publicId: string, code: string, state: PackageVersionState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'PackageVersionEntry', summary: string, owner: { id: string } }
  > };

export type ListDependencyAlertQueryVariables = Exact<{
  filter?: DependencyAlertFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListDependencyAlertQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: DependencyAlertState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'DependencyAlert', id: string, publicId: string, code: string, state: DependencyAlertState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'DependencyAlertEntry', summary: string, owner: { id: string } }
  > };

export type ListBuildPipelineQueryVariables = Exact<{
  filter?: BuildPipelineFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListBuildPipelineQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: BuildPipelineState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'BuildPipeline', id: string, publicId: string, code: string, state: BuildPipelineState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'BuildPipelineEntry', summary: string, owner: { id: string } }
  > };

export type ListRunnerAgentQueryVariables = Exact<{
  filter?: RunnerAgentFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListRunnerAgentQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: RunnerAgentState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'RunnerAgent', id: string, publicId: string, code: string, state: RunnerAgentState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'RunnerAgentEntry', summary: string, owner: { id: string } }
  > };

export type ListCatalogProductQueryVariables = Exact<{
  filter?: CatalogProductFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListCatalogProductQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: CatalogProductState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'CatalogProduct', id: string, publicId: string, code: string, state: CatalogProductState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'CatalogProductEntry', summary: string, owner: { id: string } }
  > };

export type ListProductFamilyQueryVariables = Exact<{
  filter?: ProductFamilyFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  query: string;
}>;


export type ListProductFamilyQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: string, code: string, state: ProductFamilyState, updatedAt: string, score: string, labels: Array<string>, latestEntries: Array<{ summary: string, recordedAt: string }>, linked: { id: string, code: string } | null } }> }, matches: Array<
    | { __typename: 'ProductFamily', id: string, publicId: string, code: string, state: ProductFamilyState, updatedAt: string, score: string, labels: Array<string> }
    | { __typename: 'ProductFamilyEntry', summary: string, owner: { id: string } }
  > };
