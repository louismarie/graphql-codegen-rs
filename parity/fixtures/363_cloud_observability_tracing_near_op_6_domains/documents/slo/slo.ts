export const Q3 = /* GraphQL */ `query GetServiceSlo($svc: String!) { sloReport(serviceName: $svc) { id serviceName availabilityPct } }`;
