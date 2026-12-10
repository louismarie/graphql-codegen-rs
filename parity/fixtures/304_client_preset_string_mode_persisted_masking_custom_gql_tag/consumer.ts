import { gql, getFragmentData } from './index';
import type { AlertLevel } from './graphql';

const doc = gql(`
  query CriticalAlerts {
    alerts(level: CRITICAL) {
      ...AlertBadge
    }
  }
`);
export const hashId: string = String(doc.__meta__?.documentId ?? '');
export const lvl: AlertLevel = 'CRITICAL';
export { getFragmentData };
