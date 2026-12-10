/* generated plainString document nodes */
export const HealthFields = `
    fragment HealthFields on Health {
  ok
  version
}
    `;
 const PingQuery = `
    query Ping {
  health {
    ...HealthFields
  }
}
    fragment HealthFields on Health {
  ok
  version
}`;
export const exportedQuery: string = PingQuery;