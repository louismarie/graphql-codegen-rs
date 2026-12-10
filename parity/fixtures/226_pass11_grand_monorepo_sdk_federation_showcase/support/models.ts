export interface WorkspaceRecord {
  id: string;
  slug: string;
  name: string;
  plan: 'FREE' | 'PRO' | 'ENTERPRISE';
  createdAt: Date;
}
