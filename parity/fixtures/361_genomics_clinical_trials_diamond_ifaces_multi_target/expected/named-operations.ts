export const GenomicsOps = {
  Query: {
    ListClinicalSpecimens: 'ListClinicalSpecimens' as const
  },
  Mutation: {
    AdvanceSpecimenPhase: 'AdvanceSpecimenPhase' as const
  },
  Subscription: {
    WatchSpecimens: 'WatchSpecimens' as const
  },
  Fragment: {
    SpecimenCard: 'SpecimenCard' as const
  }
}