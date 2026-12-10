export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  DateTime: { input: string; output: string; }
};

export const FleetState = {
  Idle: 'IDLE',
  InTransit: 'IN_TRANSIT',
  Maintenance: 'MAINTENANCE'
} as const;

export type FleetState = typeof FleetState[keyof typeof FleetState];
export type Mutation = {
  readonly __typename?: 'Mutation';
  readonly dispatchVehicle: RouteLeg;
};


export type MutationDispatchVehicleArgs = {
  destination: Scalars['String']['input'];
  vehicleId: Scalars['ID']['input'];
};

export type Query = {
  readonly __typename?: 'Query';
  readonly activeRoutes: ReadonlyArray<RouteLeg>;
  readonly routeLeg?: Maybe<RouteLeg>;
  readonly vehicle?: Maybe<Vehicle>;
  readonly vehicles: ReadonlyArray<Vehicle>;
};


export type QueryRouteLegArgs = {
  id: Scalars['ID']['input'];
};


export type QueryVehicleArgs = {
  id: Scalars['ID']['input'];
};


export type QueryVehiclesArgs = {
  state?: InputMaybe<FleetState>;
};

export type RouteLeg = {
  readonly __typename?: 'RouteLeg';
  readonly destination: Scalars['String']['output'];
  readonly eta: Scalars['DateTime']['output'];
  readonly id: Scalars['ID']['output'];
  readonly origin: Scalars['String']['output'];
  readonly vehicle: Vehicle;
};

export type Vehicle = {
  readonly __typename?: 'Vehicle';
  readonly id: Scalars['ID']['output'];
  readonly plate: Scalars['String']['output'];
  readonly state: FleetState;
};
