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
  Money: { input: number; output: number; }
};

export type Encounter = {
  __typename?: 'Encounter';
  admittedAt: Scalars['DateTime']['output'];
  copayDue: Scalars['Money']['output'];
  id: Scalars['ID']['output'];
  insuranceClaimId?: Maybe<Scalars['String']['output']>;
  notes: Scalars['String']['output'];
  patient: Patient;
  triage: TriageLevel;
};

export type IssueRxInput = {
  dosageMg: Scalars['Int']['input'];
  medication: Scalars['String']['input'];
  mrn: Scalars['ID']['input'];
};

export type Mutation = {
  __typename?: 'Mutation';
  issuePrescription: Prescription;
};


export type MutationIssuePrescriptionArgs = {
  input: IssueRxInput;
};

export type Patient = {
  __typename?: 'Patient';
  birthYear: Scalars['Int']['output'];
  encounters: Array<Encounter>;
  fullName: Scalars['String']['output'];
  mrn: Scalars['ID']['output'];
  pediatricDosingEligible: Scalars['Boolean']['output'];
  prescriptions: Array<Prescription>;
};

export type Prescription = {
  __typename?: 'Prescription';
  dosageMg: Scalars['Int']['output'];
  issuedAt: Scalars['DateTime']['output'];
  medication: Scalars['String']['output'];
  rxNumber: Scalars['ID']['output'];
};

export type Query = {
  __typename?: 'Query';
  encounter?: Maybe<Encounter>;
  patient?: Maybe<Patient>;
};


export type QueryEncounterArgs = {
  id: Scalars['ID']['input'];
};


export type QueryPatientArgs = {
  mrn: Scalars['ID']['input'];
};

export type Subscription = {
  __typename?: 'Subscription';
  encounterStatusChanged: Encounter;
};


export type SubscriptionEncounterStatusChangedArgs = {
  mrn: Scalars['ID']['input'];
};

export enum TriageLevel {
  Emergent = 'EMERGENT',
  Routine = 'ROUTINE',
  Urgent = 'URGENT'
}
