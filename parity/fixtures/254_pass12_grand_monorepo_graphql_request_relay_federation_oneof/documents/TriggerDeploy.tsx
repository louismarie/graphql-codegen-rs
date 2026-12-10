const M = /* GraphQL */ `
  mutation TriggerServiceDeploy($service: String!, $target: DeployTargetInput!, $metadata: JSON) {
    triggerDeploy(service: $service, target: $target, metadata: $metadata) {
      ...DeployCard
    }
  }
`;
const S = /* GraphQL */ `
  subscription WatchDeployments($service: String!) {
    deploymentChanged(service: $service) {
      ...DeployCard
    }
  }
`;
export { M, S };
