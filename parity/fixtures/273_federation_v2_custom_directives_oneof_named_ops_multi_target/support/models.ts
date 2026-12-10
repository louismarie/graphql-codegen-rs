export interface AccountRecord {
  id: string;
  email: string;
  internalFlag: boolean;
  legacyTier: string | null;
  createdAt: string;
}
