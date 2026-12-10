export interface DeploymentModel {
  id: string;
  service: string;
  state: 'QUEUED' | 'BUILDING' | 'LIVE' | 'FAILED';
  metadata?: unknown;
  internalRunnerIp?: string | null;
  createdAt: Date;
}
