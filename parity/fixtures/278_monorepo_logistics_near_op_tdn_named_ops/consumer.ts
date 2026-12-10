import { FleetState } from './types';
import { ListFleetDocument, namedOperations as FleetOps } from './fleet/__generated__/FleetTable.gql';
import { DispatchVehicleDocument, namedOperations as DispatchOps } from './dispatch/__generated__/DispatchForm.gql';
import { ActiveRoutesDocument, GetRouteLegDocument } from './dispatch/__generated__/routes.gql';

const q: 'ListFleet' = FleetOps.Query.ListFleet;
const m: 'DispatchVehicle' = DispatchOps.Mutation.DispatchVehicle;

export const logistics = {
  state: FleetState.InTransit,
  q,
  m,
  ListFleetDocument,
  DispatchVehicleDocument,
  ActiveRoutesDocument,
  GetRouteLegDocument,
};
