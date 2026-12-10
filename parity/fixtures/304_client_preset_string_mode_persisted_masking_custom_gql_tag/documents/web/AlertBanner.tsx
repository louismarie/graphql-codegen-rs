import { gql } from '../gql';

export const QUERY = gql(`
  query ActiveAlerts($level: AlertLevel) {
    alerts(level: $level) {
      ...AlertBadge
    }
  }
`);
