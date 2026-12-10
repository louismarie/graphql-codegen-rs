export interface AccountRecord {
  id: string;
  email: string;
  plan: 'FREE' | 'PRO' | 'ENTERPRISE';
  createdAt: string;
}

export interface ServerContext {
  viewerId: string | null;
}
