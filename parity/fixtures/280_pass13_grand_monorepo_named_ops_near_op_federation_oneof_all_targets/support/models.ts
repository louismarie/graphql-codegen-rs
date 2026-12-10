export interface TenantEntity {
  id: string;
  slug: string;
  region: 'US_EAST' | 'EU_CENTRAL' | 'AP_SOUTH';
  monthlyBudget: number;
  legacyBillingCode: string | null;
  secretKeyHash: string;
  createdAt: Date;
}
