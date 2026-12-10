export const EhrOperations = {
  Query: {
    LoadPatientChart: 'LoadPatientChart' as const
  },
  Mutation: {
    WritePrescription: 'WritePrescription' as const
  },
  Subscription: {
    WatchPatientEncounters: 'WatchPatientEncounters' as const
  },
  Fragment: {
    PatientChart: 'PatientChart' as const
  }
}